import { drizzle } from "drizzle-orm/node-postgres"

export function createDatabase(connectionString: string) {
    return drizzle({
        connection: { connectionString, max: 3, idleTimeoutMillis: 10000 },
    })
}
