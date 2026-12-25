"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"

const arrow =
    "flex size-12 items-center justify-center bg-white text-ink hover:bg-[#dcebff] disabled:bg-white/15 disabled:text-white/50"

/** A row that slides sideways with arrows, a finger or a trackpad. */
export function Slider({
    heading,
    name,
    children,
}: {
    heading: ReactNode
    /** What is in the row, such as "examples". */
    name: string
    children: ReactNode
}) {
    const track = useRef<HTMLUListElement>(null)
    // Both from 0 to 1: where the visible part starts, and how much it is.
    const [view, setView] = useState({ start: 0, size: 1 })

    const measure = useCallback(() => {
        const { scrollLeft, scrollWidth, clientWidth } = track.current!
        setView({
            start: Math.max(scrollLeft, 0) / scrollWidth,
            size: clientWidth / scrollWidth,
        })
    }, [])

    useEffect(() => {
        const observer = new ResizeObserver(measure)
        observer.observe(track.current!)
        return () => observer.disconnect()
    }, [measure])

    /** Moves by as many whole items as fit on the screen. */
    function slide(direction: 1 | -1) {
        const list = track.current!
        const [first, second] = list.children as HTMLCollectionOf<HTMLElement>
        const item = second ? second.offsetLeft - first.offsetLeft : 1
        const fit = Math.max(Math.floor((list.clientWidth * 0.85) / item), 1)
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
        list.scrollBy({
            left: direction * item * fit,
            behavior: calm ? "auto" : "smooth",
        })
    }

    const slides = view.size < 0.995
    const atStart = view.start < 0.005
    const atEnd = view.start + view.size > 0.995

    return (
        <div>
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-6 px-4 sm:px-8">
                {heading}

                {slides && (
                    <div className="flex gap-2">
                        <button
                            aria-label={`Previous ${name}`}
                            disabled={atStart}
                            onClick={() => slide(-1)}
                            className={arrow}
                        >
                            <ArrowLeft className="size-5" />
                        </button>

                        <button
                            aria-label={`Next ${name}`}
                            disabled={atEnd}
                            onClick={() => slide(1)}
                            className={arrow}
                        >
                            <ArrowRight className="size-5" />
                        </button>
                    </div>
                )}
            </div>

            <ul
                ref={track}
                onScroll={measure}
                className="slider mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto sm:mt-14"
            >
                {children}
            </ul>

            {slides && (
                <div
                    aria-hidden="true"
                    className="mx-auto mt-8 max-w-[1280px] px-4 sm:px-8"
                >
                    <div className="h-1 bg-white/20">
                        <div
                            className="h-full bg-white"
                            style={{
                                width: `${view.size * 100}%`,
                                marginLeft: `${view.start * 100}%`,
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}
