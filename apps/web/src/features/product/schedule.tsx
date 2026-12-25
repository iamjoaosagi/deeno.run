"use client"

import { useState } from "react"

const schedules = [
    { label: "Every morning", times: ["8:00"] },
    { label: "3 times a day", times: ["8:00", "13:00", "18:00"] },
    { label: "Just once", times: ["Tomorrow, 8:00"] },
]

/** Try how often the ideas arrive. */
export function Schedule() {
    const [selected, setSelected] = useState(0)

    return (
        <div className="text-ink on-light bg-white p-4">
            <div
                role="group"
                aria-label="How often ideas arrive"
                className="flex flex-wrap gap-1.5"
            >
                {schedules.map(({ label }, index) => (
                    <button
                        key={label}
                        aria-pressed={index === selected}
                        onClick={() => setSelected(index)}
                        className="bg-mist aria-pressed:bg-brand h-10 px-3 text-[15px] font-medium hover:bg-[#dfe8f5] aria-pressed:text-white"
                    >
                        {label}
                    </button>
                ))}
            </div>

            <p className="mt-3 flex min-h-7 flex-wrap items-center gap-x-4 text-[15px]">
                <span className="text-ink/70">Arrives at</span>

                {schedules[selected].times.map((time) => (
                    <span key={time} className="font-semibold">
                        {time}
                    </span>
                ))}
            </p>
        </div>
    )
}
