import Image, { type StaticImageData } from "next/image"

import bram from "./art/bram.webp"
import deeno from "./art/deeno.webp"
import stella from "./art/stella.webp"
import terry from "./art/terry.webp"
import trixie from "./art/trixie.webp"
import vico from "./art/vico.webp"
import { cast, type Member } from "./cast"

const portraits: Record<Member, StaticImageData> = {
    deeno,
    bram,
    stella,
    trixie,
    vico,
    terry,
}

/** The six of them, each at work in their own place. */
export function Team() {
    return (
        <section id="team" className="pb-section">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
                <h2 className="headline text-4xl sm:text-[3.4rem]">
                    One agent, six specialists
                </h2>

                <p className="text-ink/75 mt-5 max-w-2xl text-lg leading-normal text-pretty sm:text-xl">
                    You only talk to Deeno. Deeno gets the rest of the team
                    working on it.
                </p>

                <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-14">
                    {(Object.keys(portraits) as Member[]).map((who) => (
                        <li key={who}>
                            <Image
                                src={portraits[who]}
                                alt=""
                                unoptimized
                                className="w-full"
                            />

                            <h3 className="mt-4 flex flex-wrap items-baseline gap-x-2.5 text-xl font-semibold sm:text-2xl">
                                {cast[who].name}
                                <span className="text-brand text-base font-medium sm:text-lg">
                                    {cast[who].role}
                                </span>
                            </h3>

                            <p className="text-ink/75 mt-1.5 max-w-[22rem] leading-snug text-pretty sm:text-lg">
                                {cast[who].job}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
