"use client"

import { ArrowRight, Eye, EyeOff } from "lucide-react"
import { useState, type SubmitEvent } from "react"

import { authClient } from "./client"

export function LoginForm() {
    const [visible, setVisible] = useState(false)
    const [pending, setPending] = useState(false)
    const [message, setMessage] = useState("")

    async function signIn(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (pending) return
        const form = new FormData(event.currentTarget)
        setPending(true)
        setMessage("")
        try {
            const { error } = await authClient.signIn.email({
                email: String(form.get("email")).trim(),
                password: String(form.get("password")),
            })
            if (!error) {
                window.location.replace("/app")
                return
            }
            if (error.status === 429) {
                setMessage("Too many attempts. Try again in a minute.")
            } else if (error.status === 401) {
                setMessage("Incorrect email or password.")
            } else {
                setMessage("Couldn’t sign in. Please try again.")
            }
        } catch {
            setMessage("Check your connection and try again.")
        }
        setPending(false)
    }

    return (
        <form method="post" onSubmit={signIn} className="mt-8 text-base">
            <label htmlFor="email" className="font-medium">
                Email
            </label>
            <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                required
                maxLength={254}
                className="text-ink mt-2 mb-5 block h-12 w-full bg-white px-4"
            />
            <label htmlFor="password" className="font-medium">
                Password
            </label>
            <div className="relative mt-2">
                <input
                    id="password"
                    name="password"
                    type={visible ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    maxLength={128}
                    className="text-ink block h-12 w-full bg-white pr-14 pl-4"
                />
                <button
                    type="button"
                    aria-label={visible ? "Hide password" : "Show password"}
                    onClick={() => setVisible(!visible)}
                    className="text-ink/60 hover:text-brand focus-visible:outline-brand! absolute inset-y-0 right-0 grid size-12 place-items-center focus-visible:outline-offset-[-4px]"
                >
                    {visible ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
            </div>
            <button
                type="submit"
                disabled={pending}
                className="bg-brand mt-7 flex h-13 w-full items-center justify-center gap-2 font-semibold hover:bg-[#0253af] disabled:opacity-70"
            >
                {pending ? "Signing in…" : "Sign in"}
                <ArrowRight size={19} aria-hidden="true" />
            </button>
            <p
                role="alert"
                className="mt-3 min-h-6 text-center text-sm font-medium"
            >
                {message}
            </p>
        </form>
    )
}
