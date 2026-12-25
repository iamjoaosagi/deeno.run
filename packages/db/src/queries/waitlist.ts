import { eq } from "drizzle-orm"

import type { createDatabase } from "../client"
import { waitlistSignups } from "../schema/waitlist"

type Database = ReturnType<typeof createDatabase>
type Signup = typeof waitlistSignups.$inferSelect

/** Does nothing if the address is already on the list. */
export async function addSignup(
    db: Database,
    signup: Pick<Signup, "id" | "email">
) {
    await db.insert(waitlistSignups).values(signup).onConflictDoNothing()
}

/** Does nothing if there is no signup with this id. */
export async function updateSignup(
    db: Database,
    id: string,
    answer: Partial<Pick<Signup, "promoting" | "details">>
) {
    await db
        .update(waitlistSignups)
        .set(answer)
        .where(eq(waitlistSignups.id, id))
}
