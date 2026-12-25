import type { Metadata, Viewport } from "next"
import { Mona_Sans } from "next/font/google"

import { site } from "@/lib/site"
import "./globals.css"

const mona = Mona_Sans({
    variable: "--font-mona",
    subsets: ["latin", "latin-ext"],
    axes: ["wdth"],
})

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description,
    alternates: { canonical: "/" },
    openGraph: {
        title: site.title,
        description: site.description,
        url: "/",
        siteName: site.name,
        type: "website",
    },
    twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#011a6e" }

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={mona.variable}>
            <body className="font-sans text-lg antialiased">{children}</body>
        </html>
    )
}
