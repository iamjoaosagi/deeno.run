import { drizzleAdapter } from "@better-auth/drizzle-adapter"
import { betterAuth } from "better-auth"

import type { Database } from "@deeno/db"
import {
    accounts,
    rateLimits,
    sessions,
    users,
    verifications,
} from "@deeno/db/auth"

export function createAuth(db: Database, secret: string, baseURL: string) {
    return betterAuth({
        appName: "Deeno",
        baseURL,
        secret,
        database: drizzleAdapter(db, {
            provider: "pg",
            schema: {
                user: users,
                account: accounts,
                session: sessions,
                verification: verifications,
                rateLimit: rateLimits,
            },
        }),
        emailAndPassword: {
            enabled: true,
            disableSignUp: true,
            minPasswordLength: 15,
        },
        user: {
            additionalFields: {
                revokedAt: { type: "date", required: false, input: false },
            },
        },
        session: { disableSessionRefresh: true },
        advanced: { cookiePrefix: "deeno" },
        rateLimit: {
            enabled: true,
            storage: "database",
            customRules: { "/sign-in/email": { window: 60, max: 5 } },
        },
        // Keep query parameters and credentials out of server logs.
        logger: {
            level: "error",
            log: () => console.error("Authentication failed."),
        },
    })
}

export async function currentUser(
    auth: ReturnType<typeof createAuth>,
    headers: Headers
) {
    const session = await auth.api.getSession({ headers })
    if (!session || session.user.revokedAt) return null
    const { id, name, email } = session.user
    return { id, name, email }
}
