import { Closing } from "@/features/closing/closing"
import { Examples } from "@/features/examples/examples"
import { Faq } from "@/features/faq/faq"
import { Footer } from "@/features/footer/footer"
import { Hero } from "@/features/hero/hero"
import { Product } from "@/features/product/product"
import { Team } from "@/features/team/team"
import { site } from "@/lib/site"

export default function HomePage() {
    return (
        <>
            <header className="on-dark absolute inset-x-0 top-0 z-20 text-white">
                <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-4 sm:px-8">
                    <p className="headline text-[1.75rem]">{site.name}</p>

                    <a
                        href="#waitlist"
                        className="text-ink flex h-11 items-center bg-white px-5 font-semibold hover:bg-[#dcebff]"
                    >
                        Join the waitlist
                    </a>
                </div>
            </header>

            <main>
                <Hero />
                <Product />
                <Examples />
                <Team />
                <Faq />
                <Closing />
            </main>

            <Footer />
        </>
    )
}
