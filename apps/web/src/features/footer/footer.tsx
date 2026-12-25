import { site } from "@/lib/site"

const links = [
    { href: "#features", label: "Features" },
    { href: "#team", label: "The team" },
    { href: "#faq", label: "Questions" },
    { href: site.github, label: "GitHub" },
]

/** The ground under the last painting, in the same colour. */
export function Footer() {
    return (
        <footer className="bg-soil on-dark text-white">
            <div className="mx-auto max-w-[1280px] px-4 pt-10 pb-10 sm:px-8 sm:pt-14">
                <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
                    <p className="headline text-[1.75rem]">{site.name}</p>

                    <nav aria-label="Footer">
                        <ul className="-mx-3 flex flex-wrap">
                            {links.map(({ href, label }) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        className="flex h-11 items-center px-3 font-medium hover:underline hover:underline-offset-4"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="mt-8 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-white/15 pt-6 text-[15px] text-white/75">
                    <p className="text-balance">
                        Open source • Run it in the cloud or self-host for free
                    </p>

                    <p>© 2026 {site.name}</p>
                </div>
            </div>
        </footer>
    )
}
