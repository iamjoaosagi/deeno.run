import { drizzle } from "drizzle-orm/node-postgres"
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core"

export type Database = PgDatabase<PgQueryResultHKT>

export function createDatabase(connectionString: string) {
    return drizzle({
        connection: { connectionString, max: 3, idleTimeoutMillis: 10000 },
    })
}
