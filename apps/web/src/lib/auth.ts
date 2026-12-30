import "server-only"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"

import { createAuth, currentUser } from "@/features/auth/server"
import { db } from "./db"

// Resolve secrets only when a private route is requested.
let instance: ReturnType<typeof createAuth> | undefined
export function auth() {
    const secret = process.env.BETTER_AUTH_SECRET
    const url = process.env.BETTER_AUTH_URL
    if (!secret || secret.length < 32 || !url) {
        throw new Error(
            "Set BETTER_AUTH_URL and a random BETTER_AUTH_SECRET of at least 32 characters."
        )
    }
    return (instance ??= createAuth(db(), secret, url))
}

export const getUser = cache(async () => {
    const requestHeaders = await headers()
    return currentUser(auth(), requestHeaders)
})

/** Call at the point of use in each private page, action and data request. */
export async function requireUser() {
    const user = await getUser()
    if (!user) redirect("/login")
    return user
}
