import { SignOut } from "@/features/auth/sign-out"
import { Portrait } from "@/features/team/portrait"
import { requireUser } from "@/lib/auth"

export const metadata = { title: "Workspace" }

export default async function WorkspacePage() {
    const user = await requireUser()
    return (
        <div className="text-center">
            <Portrait who="deeno" className="mx-auto size-20" />
            <h1 className="headline mt-5 text-4xl wrap-anywhere sm:text-5xl">
                Welcome, {user.name}
            </h1>
            <p className="mt-4 text-base wrap-anywhere text-white/80">
                Signed in as {user.email}
            </p>
            <SignOut />
        </div>
    )
}
