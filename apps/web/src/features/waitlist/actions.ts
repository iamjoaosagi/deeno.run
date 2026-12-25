"use server"

import { randomUUID } from "node:crypto"

import { addSignup, updateSignup } from "@deeno/db/queries/waitlist"
import { promotingOptions } from "@deeno/db/waitlist"

import { db } from "@/lib/db"
import { parseDetails, parseEmail, parseTicket } from "./signup"

export type WaitlistState = {
    status: "idle" | "joined" | "error"
    message?: string
    /** What they typed, so an error doesn't clear the field. */
    email?: string
    /** Lets this person, and nobody else, add an answer to their signup. */
    ticket?: string
}

export type AnswerState = {
    step: "promoting" | "details" | "done"
    message?: string
}

/** Runs a query. Returns whether it worked. */
async function save(what: string, query: () => Promise<void>) {
    if (!process.env.DATABASE_URL && process.env.NODE_ENV === "development") {
        console.warn(`No database yet, so this ${what} is not saved.`)
        return true
    }

    try {
        await query()
        return true
    } catch (error) {
        // The error itself contains what they typed. Its cause doesn't.
        console.error(
            `Could not save a waitlist ${what}:`,
            error instanceof Error ? (error.cause ?? error.name) : "unknown"
        )

        return false
    }
}

export async function joinWaitlist(
    _previous: WaitlistState,
    formData: FormData
): Promise<WaitlistState> {
    const ticket = randomUUID()
    // People never see this field. Bots fill it in, and get no hint.
    if (formData.get("website")) return { status: "joined", ticket }

    const typed = String(formData.get("email") ?? "").slice(0, 300)
    const email = parseEmail(typed)
    if (!email) {
        return {
            status: "error",
            message:
                "Check your email address. It should look like you@example.com.",
            email: typed,
        }
    }

    // Joining twice looks the same as joining once, so nobody can use the form
    // to find out who is on the list. The second ticket just doesn't work.
    const saved = await save("signup", () =>
        addSignup(db(), { id: ticket, email })
    )

    if (saved) {
        return { status: "joined", ticket }
    }

    return {
        status: "error",
        message: "We couldn’t save your email. Please try again in a minute.",
        email: typed,
    }
}

export async function answerWaitlist(
    previous: AnswerState,
    formData: FormData
): Promise<AnswerState> {
    const ticket = parseTicket(formData.get("ticket"))
    const promoting = promotingOptions.find(
        (option) => option === formData.get("promoting")
    )

    const details = parseDetails(formData.get("details"))
    if (!ticket || (!promoting && !details)) return { step: "done" }

    const saved = await save("answer", () =>
        updateSignup(db(), ticket, promoting ? { promoting } : { details })
    )

    if (!saved) {
        return {
            step: previous.step,
            message: "We couldn’t save your answer. You’re still on the list.",
        }
    }

    return { step: promoting ? "details" : "done" }
}
