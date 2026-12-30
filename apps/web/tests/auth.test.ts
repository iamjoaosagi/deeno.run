import assert from "node:assert/strict"
import { randomBytes } from "node:crypto"
import { test } from "node:test"

import { hashPassword } from "better-auth/crypto"
import { grantAccess, listUsers, revokeAccess } from "@deeno/db/queries/access"
import { waitlistSignups } from "@deeno/db/waitlist"
import { testDatabase } from "../../../packages/db/tests/database.ts"
import { createAuth, currentUser } from "../src/features/auth/server.ts"

const origin = "https://deeno.test"
const user = { email: "ana@example.com", name: "Ana" }
const credentials = { email: user.email, password: "only for this test" }

test("only locally provisioned accounts can access Deeno", async (t) => {
    const db = await testDatabase()
    t.after(() => db.$client.close())
    const secret = randomBytes(32).toString("hex")
    const auth = createAuth(db, secret, origin)
    const client = db.$client

    function post(path: string, body: object, cookie = "", ip = "192.0.2.1") {
        return new Request(origin + "/api/auth/" + path, {
            method: "POST",
            headers: {
                origin,
                "content-type": "application/json",
                "x-forwarded-for": ip,
                cookie,
            },
            body: JSON.stringify(body),
        })
    }
    async function login(ip: string) {
        const result = await auth.handler(
            post("sign-in/email", credentials, "", ip)
        )
        assert.equal(result.status, 200)
        const cookie = result.headers.get("set-cookie")
        assert.match(cookie ?? "", /HttpOnly/i)
        assert.match(cookie ?? "", /Secure/i)
        return cookie!.split(";")[0]
    }

    await t.test(
        "a waitlist entry cannot log in or register, even through the auth handler",
        async () => {
            await db.insert(waitlistSignups).values({ email: user.email })
            await client.exec("set role deeno_web")
            const signup = await auth.handler(
                post("sign-up/email", { ...credentials, name: user.name })
            )
            assert.equal(signup.status, 400)
            assert.equal(
                (await signup.json()).code,
                "EMAIL_PASSWORD_SIGN_UP_DISABLED"
            )
            const login = await auth.handler(post("sign-in/email", credentials))
            assert.equal(login.status, 401)
            assert.deepEqual(await listUsers(db), [])
            assert.equal(await currentUser(auth, new Headers()), null)
            await assert.rejects(client.exec("delete from users"))
            await assert.rejects(client.exec("select * from waitlist_signups"))
        }
    )

    const grant = {
        ...user,
        email: " Ana@Example.com ",
        passwordHash: await hashPassword(credentials.password),
    }
    await t.test(
        "provisioning is case-insensitive and cannot replace active credentials",
        async (t) => {
            await client.exec("reset role")
            assert.equal(await grantAccess(db, grant), true)
            assert.equal(
                await grantAccess(db, {
                    ...grant,
                    email: user.email,
                    passwordHash: "invalid",
                }),
                false
            )
            assert.deepEqual(await listUsers(db), [
                { ...user, revokedAt: null },
            ])
            await client.exec("set role deeno_web")
            const wrong = await auth.handler(
                post("sign-in/email", { ...credentials, password: "wrong" })
            )
            assert.equal(wrong.status, 401)
            const foreign = post("sign-in/email", credentials)
            foreign.headers.set("origin", "https://other.test")
            // Better Auth logs an error when it rejects this origin.
            t.mock.method(console, "error", () => {})
            assert.equal((await auth.handler(foreign)).status, 403)
        }
    )

    await t.test("sign-out invalidates the cookie on the server", async () => {
        const cookie = await login("192.0.2.2")
        const session = new Headers({ cookie })
        assert.equal((await currentUser(auth, session))?.email, user.email)
        const logout = await auth.handler(post("sign-out", {}, cookie))
        assert.equal(logout.status, 200)
        assert.equal(await currentUser(auth, session), null)
    })

    await t.test(
        "tampered and expired sessions cannot access the workspace",
        async () => {
            const cookie = await login("192.0.2.6")
            const tampered = new Headers({ cookie: cookie + "x" })
            assert.equal(await currentUser(auth, tampered), null)
            await client.exec(
                "update sessions set expires_at = now() - interval '1 minute'"
            )
            assert.equal(await currentUser(auth, new Headers({ cookie })), null)
        }
    )

    await t.test(
        "revocation signs out every device and blocks login until restored",
        async () => {
            const first = new Headers({ cookie: await login("192.0.2.3") })
            const second = new Headers({ cookie: await login("192.0.2.4") })
            const original = await currentUser(auth, first)
            assert.ok(original)
            assert.deepEqual(await currentUser(auth, second), original)
            await client.exec("reset role")
            assert.equal(await revokeAccess(db, user.email), true)
            assert.equal(await revokeAccess(db, user.email), false)
            await client.exec("set role deeno_web")
            assert.equal(await currentUser(auth, first), null)
            assert.equal(await currentUser(auth, second), null)
            assert.equal(
                (await auth.handler(post("sign-in/email", credentials))).status,
                401
            )
            await client.exec("reset role")
            assert.equal(await grantAccess(db, grant), true)
            await client.exec("set role deeno_web")
            assert.equal(await currentUser(auth, first), null)
            assert.deepEqual(
                await currentUser(
                    auth,
                    new Headers({ cookie: await login("192.0.2.5") })
                ),
                original
            )
        }
    )

    await t.test("login limits are shared across instances", async () => {
        const other = createAuth(db, secret, origin)
        const attempt = () =>
            post(
                "sign-in/email",
                { ...credentials, password: "wrong" },
                "",
                "192.0.2.9"
            )
        for (let i = 0; i < 5; i++)
            assert.equal((await auth.handler(attempt())).status, 401)
        assert.equal((await other.handler(attempt())).status, 429)
    })
})
