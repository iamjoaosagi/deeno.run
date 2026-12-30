import {
    bigint,
    boolean,
    index,
    integer,
    pgTable,
    text,
    timestamp,
    unique,
} from "drizzle-orm/pg-core"

const date = (name: string) => timestamp(name, { withTimezone: true })
const timestamps = {
    createdAt: date("created_at").notNull().defaultNow(),
    updatedAt: date("updated_at")
        .notNull()
        .defaultNow()
        .$onUpdate(() => new Date()),
}

export const users = pgTable("users", {
    id: text().primaryKey(),
    name: text().notNull(),
    email: text().notNull().unique(),
    emailVerified: boolean("email_verified").notNull().default(false),
    image: text(),
    revokedAt: date("revoked_at"),
    ...timestamps,
})

const userId = () =>
    text("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" })

export const sessions = pgTable(
    "sessions",
    {
        id: text().primaryKey(),
        userId: userId(),
        token: text().notNull().unique(),
        expiresAt: date("expires_at").notNull(),
        ipAddress: text("ip_address"),
        userAgent: text("user_agent"),
        ...timestamps,
    },
    (table) => [index("sessions_user_id_idx").on(table.userId)]
)

export const accounts = pgTable(
    "accounts",
    {
        id: text().primaryKey(),
        userId: userId(),
        accountId: text("account_id").notNull(),
        providerId: text("provider_id").notNull(),
        password: text(),
        accessToken: text("access_token"),
        refreshToken: text("refresh_token"),
        idToken: text("id_token"),
        accessTokenExpiresAt: date("access_token_expires_at"),
        refreshTokenExpiresAt: date("refresh_token_expires_at"),
        scope: text(),
        ...timestamps,
    },
    (table) => [
        index("accounts_user_id_idx").on(table.userId),
        unique().on(table.providerId, table.accountId),
    ]
)

export const verifications = pgTable(
    "verifications",
    {
        id: text().primaryKey(),
        identifier: text().notNull(),
        value: text().notNull(),
        expiresAt: date("expires_at").notNull(),
        ...timestamps,
    },
    (table) => [index("verifications_identifier_idx").on(table.identifier)]
)

export const rateLimits = pgTable("rate_limits", {
    id: text().primaryKey(),
    key: text().notNull().unique(),
    count: integer().notNull(),
    lastRequest: bigint("last_request", { mode: "number" }).notNull(),
})
