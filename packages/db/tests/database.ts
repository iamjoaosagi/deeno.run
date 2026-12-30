import { PGlite } from "@electric-sql/pglite"
import { drizzle } from "drizzle-orm/pglite"
import { migrate } from "drizzle-orm/pglite/migrator"
import { readFile } from "node:fs/promises"
import { resolve } from "node:path"

/** Exercise the real migrations and the restricted website role in memory. */
export async function testDatabase() {
    const db = drizzle(new PGlite())
    await migrate(db, {
        migrationsFolder: resolve(import.meta.dirname, "../migrations"),
    })
    await db.$client.exec("create role deeno_web")
    await db.$client.exec(
        await readFile(new URL("../grants/auth.sql", import.meta.url), "utf8")
    )
    return db
}
