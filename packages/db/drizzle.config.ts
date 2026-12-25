import { defineConfig } from "drizzle-kit"

import { databaseUrl } from "./env"

export default defineConfig({
    dialect: "postgresql",
    schema: "./src/schema/*.ts",
    out: "./migrations",
    ...(!process.argv.includes("generate") && {
        dbCredentials: { url: databaseUrl() },
    }),
})
