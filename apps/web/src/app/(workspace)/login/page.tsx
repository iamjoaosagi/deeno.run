import { redirect } from "next/navigation"

import { LoginForm } from "@/features/auth/login-form"
import { getUser } from "@/lib/auth"

export const metadata = { title: "Sign in" }

export default async function LoginPage() {
    if (await getUser()) redirect("/app")

    return (
        <>
            <h1 className="headline text-center text-[clamp(2.25rem,6vw,3.25rem)]">
                Welcome back
            </h1>
            <p className="mt-3 text-center text-base text-white/80">
                Sign in to your Deeno workspace.
            </p>
            <LoginForm />
        </>
    )
}
