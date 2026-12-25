import { ArrowUp, Check, Copy, Play } from "lucide-react"

import { cast, type Member } from "@/features/team/cast"
import { Portrait } from "@/features/team/portrait"
import { blankDays, count, daysInMonth, posts } from "./month"
import { PixelPicture } from "./pixel-picture"

const work: { who: Member; did: string }[] = [
    { who: "bram", did: "Picked 24 topics from what’s trending nearby" },
    { who: "trixie", did: "Wrote the hooks and the scripts" },
    { who: "stella", did: "Checked every post against your brand" },
    { who: "vico", did: "Cut 14 reels and 2 videos" },
    { who: "terry", did: "Will track saves and orders" },
]

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function Calendar() {
    return (
        <div>
            <div className="text-ink/65 mb-2 hidden grid-cols-7 gap-1.5 text-sm md:grid">
                {weekdays.map((day) => (
                    <p key={day} className="px-1">
                        {day}
                    </p>
                ))}
            </div>

            <ol className="grid grid-cols-3 gap-1.5 md:grid-cols-7">
                {Array.from({ length: blankDays }, (_, i) => (
                    <li key={`blank-${i}`} className="hidden md:block" />
                ))}

                {Array.from({ length: daysInMonth }, (_, i) => {
                    const index = posts.findIndex(({ day }) => day === i + 1)
                    const post = posts[index]

                    if (!post) {
                        return (
                            <li
                                key={i}
                                className="bg-mist text-ink/55 hidden h-27 p-2 text-sm md:block"
                            >
                                {i + 1}
                            </li>
                        )
                    }

                    const Icon = post.format === "slideshow" ? Copy : Play

                    return (
                        <li
                            key={i}
                            className={`flex h-27 flex-col justify-between p-2 ${index > 8 ? "max-md:hidden" : ""}`}
                            style={{ backgroundColor: post.color }}
                        >
                            <div className="flex items-start justify-between">
                                <span className="flex items-center gap-1 text-sm font-semibold">
                                    {i + 1}
                                    <Icon
                                        className="size-3"
                                        strokeWidth={2.5}
                                    />
                                </span>

                                <PixelPicture
                                    name={post.picture}
                                    className="h-6"
                                />
                            </div>

                            <p className="line-clamp-2 text-[13px] leading-[1.15] font-medium">
                                {post.title}
                            </p>
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}

/**
 * The product with a finished month, for a made-up bakery.
 *
 * Hidden for now, until the real interface is designed. To show it again, put
 * <StudioSection /> back in app/page.tsx.
 */
export function Studio() {
    return (
        <div
            role="img"
            aria-label="An example of Deeno at work: a bakery asks for a month of posts, the team splits the work, and 24 finished posts wait for approval in a calendar."
            className="border-ink/15 overflow-hidden border bg-white shadow-[0_30px_80px_-30px_rgb(7_20_58/.45)]"
        >
            <div className="border-ink/12 flex h-15 items-center gap-6 border-b px-4 text-[15px] sm:px-5">
                <p className="flex items-center gap-2.5 font-semibold">
                    <PixelPicture name="loaf" className="w-7" />
                    Juniper Bakery
                </p>

                <ul className="text-ink/70 flex h-full max-lg:hidden">
                    {["Calendar", "Ideas", "Brand", "Results"].map((tab) => (
                        <li
                            key={tab}
                            className={`flex items-center border-b-2 px-3 ${tab === "Calendar" ? "border-brand text-ink font-medium" : "border-transparent"}`}
                        >
                            {tab}
                        </li>
                    ))}
                </ul>

                <span className="bg-brand ml-auto flex h-9 items-center gap-1.5 px-3.5 font-semibold text-white">
                    <Check className="size-4" />
                    Approve all
                </span>
            </div>

            <div className="grid lg:grid-cols-[330px_1fr]">
                <div className="bg-mist border-ink/12 flex flex-col gap-5 p-4 text-[15px] leading-snug max-lg:border-b sm:p-5 lg:border-r">
                    <p className="bg-ink ml-8 p-3.5 text-white">
                        I need all of January planned and made. We’re launching
                        the new sourdough on the 14th.
                    </p>

                    <div className="flex gap-3">
                        <Portrait who="deeno" className="size-11" />

                        <p className="pt-1">
                            On it. I’ve split the work across the team.
                        </p>
                    </div>

                    <ul className="border-ink/15 space-y-3.5 border-l-2 pl-4">
                        {work.map(({ who, did }) => (
                            <li key={who} className="flex gap-3">
                                <Portrait who={who} />

                                <p>
                                    <span className="font-semibold">
                                        {cast[who].name}
                                    </span>

                                    <span className="text-ink/75 block">
                                        {did}
                                    </span>
                                </p>
                            </li>
                        ))}
                    </ul>

                    <div className="flex gap-3">
                        <Portrait who="deeno" className="size-11" />

                        <p className="pt-1">
                            Your month is ready: {count("reel")} reels,{" "}
                            {count("slideshow")} slideshows and {count("video")}{" "}
                            videos. Have a look.
                        </p>
                    </div>

                    <div className="border-ink/20 text-ink/65 mt-auto flex h-12 items-center border bg-white pr-2 pl-4">
                        Ask for a change
                        <span className="bg-ink ml-auto flex size-8 items-center justify-center text-white">
                            <ArrowUp className="size-4" />
                        </span>
                    </div>
                </div>

                <div className="p-4 sm:p-5">
                    <div className="mb-4 flex items-baseline justify-between">
                        <p className="headline text-2xl">January</p>

                        <p className="text-ink/70 text-[15px]">
                            {posts.length} posts ready
                        </p>
                    </div>

                    <Calendar />
                </div>
            </div>
        </div>
    )
}

export function StudioSection() {
    return (
        <section className="mx-auto max-w-[1280px] px-4 py-20 sm:px-8 sm:py-28">
            <h2 className="headline max-w-3xl text-4xl sm:text-[3.4rem]">
                Ask once. Get the whole month.
            </h2>

            <p className="text-ink/75 mt-5 max-w-xl text-lg leading-normal text-pretty">
                Tell Deeno what you want to happen. The team splits the work,
                and you get finished posts to approve, not a list of ideas.
            </p>

            <div className="mt-10 sm:mt-14">
                <Studio />
            </div>

            <p className="text-ink/70 mt-4 text-[15px]">
                An example month for a made-up bakery.
            </p>
        </section>
    )
}
