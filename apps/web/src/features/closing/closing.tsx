import Image from "next/image"

import { WaitlistForm } from "@/features/waitlist/waitlist-form"
import screening from "./art/screening.webp"
import "./closing.css"

/** The end of the day: the crew watches its film, and you can still join. */
export function Closing() {
    return (
        <section className="closing on-dark relative isolate flex flex-col justify-center overflow-hidden px-4 text-center text-white sm:px-8">
            <Image src={screening} alt="" unoptimized className="closing-art" />

            <h2 className="headline mx-auto max-w-3xl text-4xl sm:text-[3.4rem]">
                Put the team to work on your brand
            </h2>

            <p className="mx-auto mt-5 max-w-[34rem] text-lg leading-normal text-balance text-white/85">
                Join the waitlist, and we’ll write to you as soon as Deeno
                opens.
            </p>

            <div className="mx-auto mt-7 w-full max-w-[27rem]">
                <WaitlistForm />
            </div>
        </section>
    )
}
