"use client"

import { useActionState, useId } from "react"

import { joinWaitlist, type WaitlistState } from "./actions"
import { WaitlistQuestion } from "./waitlist-question"

const initialState: WaitlistState = { status: "idle" }

export function WaitlistForm({ note }: { note?: string }) {
    const [state, action, pending] = useActionState(joinWaitlist, initialState)
    // The form is on the page more than once.
    const id = useId()

    if (state.status === "joined") {
        return <WaitlistQuestion ticket={state.ticket} />
    }

    return (
        <div>
            <form
                action={action}
                noValidate
                className="text-ink on-light flex bg-white p-1 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-3 has-[input:focus-visible]:outline-white"
            >
                <label htmlFor={`${id}-email`} className="sr-only">
                    Your email address
                </label>

                <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    defaultValue={state.email}
                    aria-invalid={state.status === "error"}
                    aria-describedby={`${id}-message`}
                    className="placeholder:text-ink/60 h-12 min-w-0 flex-1 px-3 text-base outline-none"
                />

                <button
                    disabled={pending}
                    className="bg-brand h-12 px-4 text-[15px] font-semibold whitespace-nowrap text-white hover:bg-[#0253af] disabled:opacity-70 sm:px-5"
                >
                    {pending ? "Joining…" : "Join the waitlist"}
                </button>

                <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label htmlFor={`${id}-website`}>Leave this empty</label>

                    <input
                        id={`${id}-website`}
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                    />
                </div>
            </form>

            <div id={`${id}-message`} role="status">
                {state.status === "error" && (
                    <p className="mt-3 font-medium">{state.message}</p>
                )}

                {state.status === "idle" && note && (
                    <p className="mt-3 text-(length:--note) text-balance">
                        {note}
                    </p>
                )}
            </div>
        </div>
    )
}
