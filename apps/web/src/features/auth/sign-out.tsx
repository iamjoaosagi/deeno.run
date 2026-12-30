"use client"

import { LogOut } from "lucide-react"
import { useState } from "react"

import { authClient } from "./client"

export function SignOut() {
    const [state, setState] = useState<"idle" | "pending" | "error">("idle")

    async function signOut() {
        setState("pending")
        try {
            const { error } = await authClient.signOut()
            if (!error) {
                window.location.replace("/login")
                return
            }
        } catch {
            // A failed request may leave the session active.
        }
        setState("error")
    }

    return (
        <>
            <button
                type="button"
                onClick={signOut}
                disabled={state === "pending"}
                className="text-ink hover:bg-mist mt-8 inline-flex h-12 items-center gap-2 bg-white px-6 text-base font-semibold disabled:opacity-70"
            >
                <LogOut size={18} aria-hidden="true" />
                {state === "pending" ? "Signing out…" : "Sign out"}
            </button>
            {state === "error" && (
                <p role="alert" className="mt-3 text-base">
                    Couldn’t sign out. Please try again.
                </p>
            )}
        </>
    )
}
