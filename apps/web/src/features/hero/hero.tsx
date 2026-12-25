import { WaitlistForm } from "@/features/waitlist/waitlist-form"
import "./hero.css"
import { Scene } from "./scene"

export function Hero() {
    return (
        <section className="bg-night hero on-dark relative isolate z-10 flex flex-col overflow-x-clip px-4 text-center text-white sm:px-8">
            <Scene />

            <h1 className="headline mx-auto max-w-[52rem] text-(length:--headline)">
                A full marketing team in one agent.
            </h1>

            <p className="hero-text mx-auto mt-5 max-w-[36rem] text-(length:--text) leading-normal text-balance">
                <span>Deeno learns your brand, follows your market,</span>{" "}
                <span>and makes your reels, videos and slideshows.</span>{" "}
                <span>All you do is approve.</span>
            </p>

            <div
                id="waitlist"
                className="mx-auto mt-7 w-full max-w-(--column) scroll-mt-40"
            >
                <WaitlistForm note="Open source • Run it in the cloud or self-host for free" />
            </div>

            <div className="grow" />
        </section>
    )
}
