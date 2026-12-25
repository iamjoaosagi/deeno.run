import { WaitlistForm } from "@/features/waitlist/waitlist-form"
import "./hero.css"
import { Scene } from "./scene"

export function Hero() {
    return (
        <section className="bg-night hero on-dark relative isolate z-10 flex flex-col overflow-x-clip px-4 text-center text-white sm:px-8">
            <Scene />

            <h1 className="headline mx-auto max-w-[52rem] text-[clamp(2.3rem,5.4vw,4.75rem)]">
                A full marketing team in one agent.
            </h1>

            <p className="mx-auto mt-5 max-w-[36rem] text-lg leading-normal text-balance">
                Deeno learns your brand, follows your market, and makes your
                reels, videos and slideshows. All you do is approve.
            </p>

            <div
                id="waitlist"
                className="mx-auto mt-7 w-full max-w-[27rem] scroll-mt-40"
            >
                <WaitlistForm note="Open source • Run it in the cloud or self-host for free" />
            </div>

            <div className="grow" />
        </section>
    )
}
