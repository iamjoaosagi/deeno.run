import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import screening from "@/features/closing/art/screening.webp"
import { site } from "@/lib/site"

export const metadata: Metadata = {
    title: { template: `%s · ${site.name}`, default: site.name },
    robots: { index: false, follow: false },
    alternates: null,
    openGraph: null,
    twitter: null,
}

export default function WorkspaceLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-[#000b53] text-white">
            <header className="mx-auto flex h-20 w-full max-w-[1280px] shrink-0 items-center px-6 sm:px-8">
                <Link className="headline text-[1.75rem]" href="/">
                    {site.name}
                </Link>
            </header>
            <main className="mx-auto flex w-full max-w-[29rem] grow flex-col justify-center px-6 pt-6 pb-[max(12rem,18vw)]">
                {children}
            </main>
            <Image
                src={screening}
                alt=""
                unoptimized
                loading="eager"
                className="fade-top absolute bottom-0 left-1/2 -z-10 w-[max(100%,58rem)] max-w-none -translate-x-1/2"
            />
        </div>
    )
}
