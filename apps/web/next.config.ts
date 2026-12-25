import { existsSync } from "node:fs"
import path from "node:path"
import type { NextConfig } from "next"

// Locally, DATABASE_URL comes from the db package. Variables that are already
// set, such as the ones on a server, win.
const databaseEnv = path.resolve(__dirname, "../../packages/db/.env")
if (existsSync(databaseEnv)) process.loadEnvFile(databaseEnv)

const nextConfig: NextConfig = {
    turbopack: { root: path.resolve(__dirname, "../..") },
    transpilePackages: ["@deeno/db"],
}

export default nextConfig
