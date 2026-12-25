import { sql } from "drizzle-orm"
import { check, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"

export const promotingOptions = [
    "business",
    "product",
    "clients",
    "myself",
    "other",
] as const

export type Promoting = (typeof promotingOptions)[number]

/** People waiting for Deeno Cloud. */
export const waitlistSignups = pgTable(
    "waitlist_signups",
    {
        id: uuid().primaryKey().defaultRandom(),
        email: text().notNull().unique(),
        /** What they want to promote. Asked after joining, and optional. */
        promoting: text().$type<Promoting>(),
        /** A link or a few words about it. */
        details: text(),
        createdAt: timestamp("created_at", { withTimezone: true })
            .notNull()
            .defaultNow(),
    },
    (table) => [
        // Keeps the same address from joining twice with different capitals.
        check(
            "waitlist_signups_email_lowercase",
            sql`${table.email} = lower(${table.email})`
        ),
    ]
)
