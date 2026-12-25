import Image from "next/image"
import type { ReactNode } from "react"

import library from "./art/library.webp"
import morning from "./art/morning.webp"
import { Board } from "./board"
import { Calendar } from "./calendar"
import { Production } from "./production"
import { Schedule } from "./schedule"

function Text({
    title,
    className = "",
    children,
}: {
    title: string
    className?: string
    children: ReactNode
}) {
    return (
        <div className={className}>
            <h3 className="headline text-[1.75rem] sm:text-[2rem]">{title}</h3>

            <p className="mt-3 max-w-[34rem] text-lg leading-normal text-pretty opacity-85">
                {children}
            </p>
        </div>
    )
}

/** What Deeno does, in the order of a normal day. */
export function Product() {
    return (
        <section
            id="features"
            className="py-section mx-auto max-w-[1280px] px-4 sm:px-8"
        >
            <h2 className="headline max-w-4xl text-4xl sm:text-[3.4rem]">
                Wake up to ideas. Approve the ones you like.
            </h2>

            <p className="text-ink/75 mt-5 max-w-2xl text-lg leading-normal text-pretty sm:text-xl">
                Deeno comes up with the posts and makes them. You decide what
                goes ahead, and how closely you want to follow along.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-12">
                <div className="on-dark relative isolate flex flex-col overflow-hidden bg-[#0b55d3] text-white lg:col-span-4">
                    <Text
                        title="New ideas every morning"
                        className="p-6 pb-0 sm:p-8 sm:pb-0"
                    >
                        They’re made for your brand and waiting when you wake
                        up. You choose when they arrive, and how often.
                    </Text>

                    <div className="relative -mt-8 min-h-72 flex-1 sm:min-h-[27rem] lg:min-h-72">
                        <Image
                            src={morning}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 700px, 100vw"
                            className="fade-top -z-10 object-cover object-[78%_100%]"
                        />
                    </div>

                    <div className="p-3">
                        <Schedule />
                    </div>
                </div>

                <div className="bg-mist p-4 pt-6 sm:p-8 lg:col-span-8">
                    <Text title="Nothing gets made without your go">
                        Ideas land on your board. Approve one, and the team
                        starts making it. Reject it, and it’s gone.
                    </Text>

                    <div className="mt-6">
                        <Board />
                    </div>
                </div>

                <div className="lg:col-span-12">
                    <Production />
                </div>

                <div className="bg-mist p-4 pt-6 sm:p-8 lg:col-span-7">
                    <Text title="Every post on one calendar">
                        See what’s planned, what’s being made and what’s done.
                        Plan the weeks ahead, or look back at any day.
                    </Text>

                    <div className="mt-6">
                        <Calendar />
                    </div>
                </div>

                <div className="bg-night on-dark relative isolate flex min-h-[34rem] flex-col overflow-hidden text-white lg:col-span-5">
                    <Text
                        title="A library of what’s going viral"
                        className="p-6 sm:p-8"
                    >
                        Slideshows, AI reels and YouTube Shorts that are taking
                        off right now. Find one you like, and ask for your own
                        version.
                    </Text>

                    <Image
                        src={library}
                        alt=""
                        sizes="(min-width: 1024px) 800px, 100vw"
                        className="fade-top absolute inset-x-0 bottom-0 -z-10 h-[58%] w-full object-cover object-bottom sm:h-[72%]"
                    />
                </div>
            </div>
        </section>
    )
}
