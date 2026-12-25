import { createDatabase } from "@deeno/db"

type Database = ReturnType<typeof createDatabase>

// Survives hot reloads, which would otherwise open a new pool each time.
const store = globalThis as { database?: Database }

export function db() {
    const url = process.env.DATABASE_URL
    if (!url) {
        throw new Error(
            "Set DATABASE_URL in packages/db/.env, or on your server"
        )
    }

    return (store.database ??= createDatabase(url))
}
