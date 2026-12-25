"use client"

import { Check, Play, Zap } from "lucide-react"
import Image from "next/image"
import { useState, type ReactNode } from "react"

import { pictures, type Picture } from "./pictures"

const storyboard: Picture[] = ["shelf", "dough", "oven", "counter"]

const script = `Why are we sold out by 10?

Each loaf takes 26 hours.

So we bake 40. That’s it.

Order tonight, pick up at 8.`

function Step({
    name,
    note,
    yours,
    skipped = false,
    children,
}: {
    name: string
    note: string
    /** Whether this step waits for the user. */
    yours: boolean
    skipped?: boolean
    children: ReactNode
}) {
    return (
        <li className="flex flex-col">
            <h4 className="text-lg font-semibold">{name}</h4>

            <div
                className={`mt-3 h-68 transition-opacity duration-300 ${skipped ? "opacity-40" : ""}`}
            >
                {children}
            </div>

            <p
                className={`mt-3 flex h-10 items-center gap-1.5 px-3 text-[15px] font-semibold ${yours ? "text-ink bg-[#ffdcae]" : "bg-white/12"}`}
            >
                {yours ? (
                    <Check className="size-4 shrink-0" />
                ) : (
                    skipped && <Zap className="size-4 shrink-0" />
                )}
                {note}
            </p>
        </li>
    )
}

/** From a go to a finished post, with or without the steps in between. */
export function Production() {
    const [turbo, setTurbo] = useState(false)

    return (
        <div className="on-dark grid gap-x-12 gap-y-10 bg-[#0a2a6b] p-6 text-white sm:p-10 lg:grid-cols-[19rem_1fr]">
            <div>
                <h3 className="headline text-3xl sm:text-[2.5rem]">
                    Check every step, or go turbo
                </h3>

                <p className="mt-4 text-lg leading-normal text-white/85">
                    {turbo
                        ? "You approve the idea, and later the finished post. Deeno takes care of everything in between."
                        : "Read the script and change what you like. Then approve the storyboard, before anything is made."}
                </p>

                <button
                    role="switch"
                    aria-checked={turbo}
                    onClick={() => setTurbo(!turbo)}
                    className="group mt-7 flex items-center gap-3 text-lg font-semibold"
                >
                    <span className="flex h-9 w-16 bg-white/20 p-1 transition-colors group-aria-checked:bg-[#ffdcae]">
                        <span className="text-ink flex size-7 items-center justify-center bg-white transition-transform group-aria-checked:translate-x-7">
                            <Zap className="size-4" />
                        </span>
                    </span>
                    Turbo mode
                </button>
            </div>

            <ol className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
                <Step name="Idea" note="You approve" yours>
                    <div className="text-ink flex h-full flex-col bg-white">
                        <Image
                            src={pictures.shelf}
                            alt=""
                            sizes="260px"
                            className="min-h-0 w-full flex-1 object-cover"
                        />

                        <p className="p-3 leading-tight font-semibold text-balance">
                            Why we sell out by 10
                        </p>
                    </div>
                </Step>

                <Step
                    name="Script"
                    note={turbo ? "Deeno decides" : "You edit"}
                    yours={!turbo}
                    skipped={turbo}
                >
                    <textarea
                        aria-label="Example script. Try changing it."
                        defaultValue={script}
                        disabled={turbo}
                        spellCheck={false}
                        className="text-ink block h-full w-full resize-none bg-white p-3 text-[15px] leading-snug"
                    />
                </Step>

                <Step
                    name="Storyboard"
                    note={turbo ? "Deeno decides" : "You approve"}
                    yours={!turbo}
                    skipped={turbo}
                >
                    <div className="grid h-full grid-cols-2 grid-rows-2 gap-1.5">
                        {storyboard.map((picture) => (
                            <Image
                                key={picture}
                                src={pictures[picture]}
                                alt=""
                                sizes="130px"
                                className="size-full min-h-0 object-cover"
                            />
                        ))}
                    </div>
                </Step>

                <Step name="Finished reel" note="You approve" yours>
                    <div className="relative h-full">
                        <Image
                            src={pictures.oven}
                            alt=""
                            fill
                            sizes="260px"
                            className="object-cover"
                        />

                        <p className="absolute inset-x-3 top-3 text-xl leading-tight font-bold text-shadow-[0_2px_6px_rgb(0_0_0/.7)]">
                            Why are we sold out by 10?
                        </p>

                        <span className="text-ink absolute bottom-3 left-3 flex size-11 items-center justify-center bg-white">
                            <Play className="size-5 fill-current" />
                        </span>
                    </div>
                </Step>
            </ol>
        </div>
    )
}
