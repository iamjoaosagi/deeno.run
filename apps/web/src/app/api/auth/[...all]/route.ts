import { auth } from "@/lib/auth"

// Only the two browser operations are public. Session checks run on the server.
export function POST(request: Request) {
    const path = new URL(request.url).pathname
    if (path !== "/api/auth/sign-in/email" && path !== "/api/auth/sign-out") {
        return new Response(null, { status: 404 })
    }
    return auth().handler(request)
}
