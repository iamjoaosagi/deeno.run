import { randomUUID } from "node:crypto"
import { and, eq, isNotNull, isNull } from "drizzle-orm"

import type { Database } from "../client.ts"
import { accounts, sessions, users } from "../schema/auth.ts"

export function listUsers(db: Database) {
    return db
        .select({
            name: users.name,
            email: users.email,
            revokedAt: users.revokedAt,
        })
        .from(users)
        .orderBy(users.email)
}

/** An active user's credentials can never be overwritten by auth:create. */
export function grantAccess(
    db: Database,
    user: { email: string; name: string; passwordHash: string }
) {
    return db.transaction(async (tx) => {
        const [granted] = await tx
            .insert(users)
            .values({
                id: randomUUID(),
                email: user.email.trim().toLowerCase(),
                name: user.name,
            })
            .onConflictDoUpdate({
                target: users.email,
                set: { name: user.name, revokedAt: null },
                setWhere: isNotNull(users.revokedAt),
            })
            .returning({ id: users.id })
        if (!granted) return false

        await tx.delete(sessions).where(eq(sessions.userId, granted.id))
        await tx.insert(accounts).values({
            id: randomUUID(),
            userId: granted.id,
            providerId: "credential",
            accountId: granted.id,
            password: user.passwordHash,
        })
        return true
    })
}

/** Keep the identity, but remove its credentials and all open sessions. */
export function revokeAccess(db: Database, email: string) {
    return db.transaction(async (tx) => {
        const [revoked] = await tx
            .update(users)
            .set({ revokedAt: new Date() })
            .where(
                and(
                    eq(users.email, email.trim().toLowerCase()),
                    isNull(users.revokedAt)
                )
            )
            .returning({ id: users.id })
        if (!revoked) return false

        await tx.delete(accounts).where(eq(accounts.userId, revoked.id))
        await tx.delete(sessions).where(eq(sessions.userId, revoked.id))
        return true
    })
}
