"use client"

import { Check, Plus, RotateCcw, X } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

import { pictures, type Picture } from "./pictures"

type Column = "ideas" | "approved" | "making" | "review" | "done"
type Card = { id: number; title: string; picture: Picture; column: Column }

const columns: { id: Column; name: string }[] = [
    { id: "ideas", name: "Ideas" },
    { id: "approved", name: "Approved" },
    { id: "making", name: "Being made" },
    { id: "review", name: "Your review" },
]

const start: Card[] = [
    {
        id: 1,
        title: "Why we sell out by 10",
        picture: "shelf",
        column: "ideas",
    },
    { id: 2, title: "The oven at 5 am", picture: "oven", column: "ideas" },
    { id: 3, title: "26 hours of dough", picture: "dough", column: "making" },
    { id: 4, title: "The 4 pm coffee", picture: "coffee", column: "review" },
]

const hint = "Try it: approve an idea, or ask for one of your own."

const action =
    "flex size-9 shrink-0 items-center justify-center bg-mist hover:bg-brand hover:text-white"

/** A small working board: approve an idea, and the team starts on it. */
export function Board() {
    const [cards, setCards] = useState(start)
    const [news, setNews] = useState(hint)
    const nextId = useRef(start.length + 1)
    const timers = useRef(new Set<ReturnType<typeof setTimeout>>())

    useEffect(() => {
        const running = timers.current
        return () => running.forEach(clearTimeout)
    }, [])

    function move(id: number, column: Column) {
        setCards((cards) =>
            cards.map((card) => (card.id === id ? { ...card, column } : card))
        )
    }

    function later(milliseconds: number, run: () => void) {
        const timer = setTimeout(() => {
            timers.current.delete(timer)
            run()
        }, milliseconds)
        timers.current.add(timer)
    }

    /** What happens by itself once a card is in Approved. */
    function produce({ id, title }: Pick<Card, "id" | "title">) {
        setNews(`“${title}” is approved. The team is on it.`)
        later(1100, () => move(id, "making"))
        later(3600, () => {
            move(id, "review")
            setNews(`“${title}” is ready for your review.`)
        })
    }

    function ask(form: FormData) {
        const title = String(form.get("title") ?? "").trim()
        if (!title) return

        const id = nextId.current++
        setCards((cards) => [
            ...cards,
            { id, title, picture: "counter", column: "approved" },
        ])

        produce({ id, title })
    }

    function restart() {
        timers.current.forEach(clearTimeout)
        timers.current.clear()
        setCards(start)
        setNews(hint)
    }

    return (
        <div>
            <div className="grid gap-2 min-[22rem]:grid-cols-2 lg:grid-cols-4">
                {columns.map(({ id: column, name }) => {
                    const inColumn = cards.filter(
                        (card) =>
                            card.column === column ||
                            (column === "review" && card.column === "done")
                    )

                    return (
                        <section
                            key={column}
                            className="min-h-32 bg-[#dde7f4] p-2 min-[22rem]:min-h-64 lg:min-h-[23rem]"
                        >
                            <h4 className="flex justify-between px-1 pb-2 text-[15px] font-semibold">
                                {name}
                                <span className="text-ink/70 font-normal">
                                    {inColumn.length}
                                </span>
                            </h4>

                            <ul className="space-y-2">
                                {inColumn.map((card) => (
                                    <li
                                        key={card.id}
                                        className="card-in bg-white"
                                    >
                                        <Image
                                            src={pictures[card.picture]}
                                            alt=""
                                            sizes="200px"
                                            className={`h-20 w-full object-cover ${column === "making" ? "being-made" : ""}`}
                                        />

                                        <div className="p-2">
                                            <p className="text-[15px] leading-tight font-medium text-balance break-words">
                                                {card.title}
                                            </p>

                                            {(column === "ideas" ||
                                                card.column === "review") && (
                                                <div className="mt-2 flex gap-1.5">
                                                    <button
                                                        aria-label={`Approve “${card.title}”`}
                                                        className={`${action} min-w-0 flex-1 shrink gap-1 text-sm font-semibold`}
                                                        onClick={() => {
                                                            if (
                                                                column ===
                                                                "ideas"
                                                            ) {
                                                                move(
                                                                    card.id,
                                                                    "approved"
                                                                )
                                                                produce(card)
                                                            } else {
                                                                move(
                                                                    card.id,
                                                                    "done"
                                                                )
                                                                setNews(
                                                                    `“${card.title}” is done.`
                                                                )
                                                            }
                                                        }}
                                                    >
                                                        <Check className="size-4 shrink-0 max-[24rem]:hidden" />
                                                        Approve
                                                    </button>

                                                    <button
                                                        aria-label={`Reject “${card.title}”`}
                                                        className={action}
                                                        onClick={() => {
                                                            setCards((cards) =>
                                                                cards.filter(
                                                                    ({ id }) =>
                                                                        id !==
                                                                        card.id
                                                                )
                                                            )
                                                            setNews(
                                                                `“${card.title}” is rejected.`
                                                            )
                                                        }}
                                                    >
                                                        <X className="size-4" />
                                                    </button>
                                                </div>
                                            )}

                                            {card.column === "done" && (
                                                <p className="text-brand mt-2 flex items-center gap-1 text-sm font-semibold">
                                                    <Check className="size-4" />
                                                    Done
                                                </p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )
                })}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
                <form
                    action={ask}
                    className="flex min-w-64 flex-1 bg-white p-1"
                >
                    <label htmlFor="ask" className="sr-only">
                        Ask for a post
                    </label>

                    <input
                        id="ask"
                        name="title"
                        maxLength={40}
                        autoComplete="off"
                        placeholder="Ask for a post"
                        className="placeholder:text-ink/65 h-10 min-w-0 flex-1 px-3"
                    />

                    <button className="bg-ink hover:bg-brand flex h-10 items-center gap-1 px-3 text-[15px] font-semibold text-white">
                        <Plus className="size-4" />
                        Add
                    </button>
                </form>

                <button
                    onClick={restart}
                    aria-label="Start the example over"
                    className="hover:bg-brand flex size-12 items-center justify-center bg-white hover:text-white"
                >
                    <RotateCcw className="size-4" />
                </button>
            </div>

            <p role="status" className="text-ink/75 mt-2 min-h-6 text-[15px]">
                {news}
            </p>
        </div>
    )
}
