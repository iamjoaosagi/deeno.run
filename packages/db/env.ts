import { existsSync } from "node:fs"
import path from "node:path"
import { z } from "zod"

// Variables that are already set win over the file.
const envFile = path.resolve(process.cwd(), ".env")
if (existsSync(envFile)) process.loadEnvFile(envFile)

/** Read only when a command connects, so `generate` works without a database. */
export function databaseUrl() {
    return z
        .url({
            protocol: /^postgres(ql)?$/,
            error: "Set DATABASE_URL in packages/db/.env to a postgresql:// URL",
        })
        .parse(process.env.DATABASE_URL)
}
