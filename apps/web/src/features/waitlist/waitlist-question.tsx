"use client"

import type { Promoting } from "@deeno/db/waitlist"
import { useActionState, useId } from "react"

import { answerWaitlist, type AnswerState } from "./actions"

const options: { value: Promoting; label: string }[] = [
    { value: "business", label: "My business" },
    { value: "product", label: "My product or app" },
    { value: "clients", label: "My clients" },
    { value: "myself", label: "Myself" },
    { value: "other", label: "Something else" },
]

const firstStep: AnswerState = { step: "promoting" }

/** Shown right after joining. One click is enough, and skipping is fine. */
export function WaitlistQuestion({ ticket }: { ticket?: string }) {
    const [state, action, pending] = useActionState(answerWaitlist, firstStep)
    const id = useId()

    return (
        <div className="text-ink on-light bg-white p-5">
            <p
                // The form that had the focus is gone.
                ref={(node) => node?.focus()}
                tabIndex={-1}
                className="text-xl font-semibold outline-none"
            >
                {state.step === "done"
                    ? "Thank you, that helps a lot."
                    : "You’re on the list."}
            </p>

            <form action={action}>
                <input type="hidden" name="ticket" value={ticket} />

                {state.step === "promoting" && (
                    <>
                        <p className="mt-1 text-balance">
                            One quick question: what do you want to promote?
                        </p>

                        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                            {options.map(({ value, label }) => (
                                <button
                                    key={value}
                                    name="promoting"
                                    value={value}
                                    disabled={pending}
                                    className="hover:bg-brand h-11 bg-[#e2ebf8] px-3.5 text-[15px] font-semibold hover:text-white disabled:opacity-60"
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </>
                )}
                {state.step === "details" && (
                    <>
                        <label htmlFor={id} className="mt-1 block">
                            What is it? A link or a few words is enough.
                        </label>

                        <div className="border-ink/30 mt-4 flex border p-1">
                            <input
                                id={id}
                                name="details"
                                maxLength={300}
                                autoComplete="off"
                                className="h-11 min-w-0 flex-1 px-3 outline-none"
                            />

                            <button
                                disabled={pending}
                                className="bg-brand h-11 px-5 text-[15px] font-semibold text-white hover:bg-[#0253af] disabled:opacity-60"
                            >
                                Send
                            </button>
                        </div>
                    </>
                )}

                {state.step === "done" && (
                    <p className="mt-1">
                        We’ll write to you as soon as Deeno opens.
                    </p>
                )}
            </form>

            {state.message && (
                <p role="alert" className="mt-3 font-medium">
                    {state.message}
                </p>
            )}
        </div>
    )
}
