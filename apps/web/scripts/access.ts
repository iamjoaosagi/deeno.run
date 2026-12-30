import { confirm, input, password } from "@inquirer/prompts"
import { hashPassword } from "better-auth/crypto"
import { z } from "zod"

import { createDatabase } from "@deeno/db"
import { grantAccess, listUsers, revokeAccess } from "@deeno/db/queries/access"

const command = process.argv[2]
const url = process.env.DATABASE_URL
if (!url) throw new Error("Set DATABASE_URL in packages/db/.env")
const db = createDatabase(url)

async function run() {
    if (command === "list") {
        const users = await listUsers(db)
        if (!users.length) console.log("No users yet.")
        for (const user of users) {
            console.log(
                user.revokedAt ? "Revoked" : "Active",
                user.email,
                user.name
            )
        }
        return
    }

    if (command !== "create" && command !== "revoke") {
        throw new Error("Expected create, list or revoke")
    }

    const email = await input({
        message: "Email",
        transformer: (value) => value.trim().toLowerCase(),
        validate: (value) =>
            z.email().max(254).safeParse(value.trim()).success ||
            "Enter a valid email address.",
    })

    if (command === "revoke") {
        if (
            !(await confirm({
                message: `Revoke access and sign out ${email.trim()} everywhere?`,
                default: false,
            }))
        )
            return
        const revoked = await revokeAccess(db, email)
        console.log(
            revoked ? "Access revoked." : "No active account with that address."
        )
        return
    }

    const name = await input({
        message: "Name",
        validate: (value) =>
            (value.trim().length > 0 && value.trim().length <= 100) ||
            "Enter a name of up to 100 characters.",
    })
    const secret = await password({
        message: "Password (15–128 characters)",
        validate: (value) =>
            (value.length >= 15 && value.length <= 128) ||
            "Use 15–128 characters.",
    })
    await password({
        message: "Repeat password",
        validate: (value) => value === secret || "Passwords don't match.",
    })
    const created = await grantAccess(db, {
        name: name.trim(),
        email,
        passwordHash: await hashPassword(secret),
    })
    console.log(
        created
            ? "Access granted."
            : "That account is already active. Nothing changed."
    )
}

try {
    await run()
} catch (error) {
    // Database errors can include query parameters, including password hashes.
    if (error instanceof Error && error.name === "ExitPromptError") {
        process.exitCode = 130
    } else {
        console.error(
            "Could not manage access. Check the database login and migrations."
        )
        process.exitCode = 1
    }
} finally {
    await db.$client.end()
}
