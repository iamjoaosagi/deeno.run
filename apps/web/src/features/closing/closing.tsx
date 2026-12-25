import Image from "next/image"

import { WaitlistForm } from "@/features/waitlist/waitlist-form"
import screeningWide from "./art/screening-wide.webp"
import screening from "./art/screening.webp"
import "./closing.css"

/** The end of the day: the crew watches its film, and you can still join. */
export function Closing() {
    return (
        <section className="closing on-dark relative isolate flex flex-col justify-center overflow-hidden px-4 text-center text-white sm:px-8">
            <picture>
                <source
                    media="(min-width: 2173px)"
                    srcSet={screeningWide.src}
                    width={screeningWide.width}
                    height={screeningWide.height}
                />
                <Image
                    src={screening}
                    alt=""
                    unoptimized
                    className="closing-art"
                />
            </picture>

            <h2 className="headline mx-auto max-w-3xl text-(length:--headline)">
                Put the team to work on your brand
            </h2>

            <p className="mx-auto mt-5 max-w-[34rem] text-[clamp(1rem,0.895rem+0.263vw,1.125rem)] leading-normal text-balance text-white/85">
                Join the waitlist, and we’ll write to you as soon as Deeno
                opens.
            </p>

            <div className="mx-auto mt-7 w-full max-w-[min(27rem,var(--line))]">
                <WaitlistForm />
            </div>
        </section>
    )
}
