import { blankDays, daysInMonth, posts } from "@/features/studio/month"

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const today = 14

const states = {
    done: { name: "Done", bar: "bg-brand text-white" },
    making: { name: "Being made", bar: "bg-[#ffdcae]" },
    planned: { name: "Planned", bar: "bg-[#d3e0f2]" },
}

function stateOf(day: number): keyof typeof states {
    if (day < today) return "done"
    return day < today + 3 ? "making" : "planned"
}

/** An example month. */
export function Calendar() {
    return (
        <div className="bg-white p-3 sm:p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-lg font-semibold">January</p>

                <ul className="flex gap-4 text-[15px]">
                    {Object.values(states).map(({ name, bar }) => (
                        <li key={name} className="flex items-center gap-1.5">
                            <span className={`size-3 ${bar}`} />
                            {name}
                        </li>
                    ))}
                </ul>
            </div>

            <div
                aria-hidden="true"
                className="text-ink/70 mt-3 grid grid-cols-7 text-sm"
            >
                {weekdays.map((day) => (
                    <p key={day} className="px-1.5 pb-1">
                        {day}
                    </p>
                ))}
            </div>

            <ol className="border-ink/12 grid grid-cols-7 border-t border-l">
                {Array.from({ length: blankDays }, (_, i) => (
                    <li
                        key={`blank-${i}`}
                        aria-hidden="true"
                        className="border-ink/12 border-r border-b"
                    />
                ))}

                {Array.from({ length: daysInMonth }, (_, i) => {
                    const day = i + 1
                    const post = posts.find((post) => post.day === day)
                    const { name, bar } = states[stateOf(day)]

                    return (
                        <li
                            key={day}
                            className="border-ink/12 h-14 border-r border-b p-1 sm:h-[5.4rem]"
                        >
                            <span
                                className={`inline-flex h-6 min-w-6 items-center justify-center px-1 text-sm ${day === today ? "bg-ink font-semibold text-white" : ""}`}
                            >
                                {day}
                            </span>

                            {post && (
                                <p
                                    title={`${post.title}: ${name.toLowerCase()}`}
                                    className={`mt-0.5 h-4 px-1.5 text-[13px] leading-[1.2] font-medium max-sm:text-[0px] sm:line-clamp-2 sm:h-auto sm:py-0.5 ${bar}`}
                                >
                                    {post.title}
                                </p>
                            )}
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}
