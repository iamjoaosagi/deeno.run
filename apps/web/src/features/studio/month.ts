import type { Picture } from "./pixel-picture"

export type Format = "reel" | "slideshow" | "video"

type Post = {
    day: number
    title: string
    format: Format
    picture: Picture
    color: string
}

const peach = "#fbdcb4"
const ice = "#cfe2fb"
const mint = "#c4e6d6"
const sky = "#9fc8f7"
const lilac = "#d9d3f2"
const rose = "#f6cbd0"

/** January 2027 for a made-up bakery. It starts on a Friday. */
export const blankDays = 4
export const daysInMonth = 31
export const posts: Post[] = [
    {
        day: 1,
        title: "First loaf of 2027",
        format: "reel",
        picture: "loaf",
        color: peach,
    },
    {
        day: 2,
        title: "Why we sell out by 10",
        format: "reel",
        picture: "clock",
        color: sky,
    },
    {
        day: 4,
        title: "26 hours in 14 seconds",
        format: "reel",
        picture: "clock",
        color: mint,
    },
    {
        day: 5,
        title: "5 breads for soup",
        format: "slideshow",
        picture: "loaf",
        color: ice,
    },
    {
        day: 6,
        title: "Meet the night shift",
        format: "reel",
        picture: "flame",
        color: sky,
    },
    {
        day: 7,
        title: "Keep bread fresh longer",
        format: "slideshow",
        picture: "loaf",
        color: rose,
    },
    {
        day: 8,
        title: "Coffee or croissant?",
        format: "reel",
        picture: "cup",
        color: mint,
    },
    {
        day: 9,
        title: "The Saturday queue",
        format: "reel",
        picture: "heart",
        color: peach,
    },
    {
        day: 11,
        title: "Our starter turns 12",
        format: "slideshow",
        picture: "heart",
        color: ice,
    },
    {
        day: 12,
        title: "The oven at 5 am",
        format: "reel",
        picture: "flame",
        color: sky,
    },
    {
        day: 13,
        title: "Toast, ranked",
        format: "slideshow",
        picture: "loaf",
        color: mint,
    },
    {
        day: 14,
        title: "The first slice",
        format: "reel",
        picture: "loaf",
        color: lilac,
    },
    {
        day: 15,
        title: "What $6 pays for",
        format: "slideshow",
        picture: "heart",
        color: peach,
    },
    {
        day: 16,
        title: "Order tonight, eat at 8",
        format: "reel",
        picture: "clock",
        color: rose,
    },
    {
        day: 18,
        title: "Burnt on purpose",
        format: "reel",
        picture: "flame",
        color: ice,
    },
    {
        day: 19,
        title: "Rye for beginners",
        format: "slideshow",
        picture: "loaf",
        color: sky,
    },
    {
        day: 20,
        title: "A day in 20 loaves",
        format: "video",
        picture: "clock",
        color: peach,
    },
    {
        day: 21,
        title: "Regulars, by name",
        format: "video",
        picture: "heart",
        color: mint,
    },
    {
        day: 22,
        title: "The 4 pm coffee",
        format: "reel",
        picture: "cup",
        color: lilac,
    },
    {
        day: 25,
        title: "Save your stale bread",
        format: "slideshow",
        picture: "loaf",
        color: mint,
    },
    {
        day: 26,
        title: "Flour, explained",
        format: "slideshow",
        picture: "loaf",
        color: rose,
    },
    {
        day: 27,
        title: "Baker vs. timer",
        format: "reel",
        picture: "clock",
        color: ice,
    },
    {
        day: 29,
        title: "A croissant’s 81 layers",
        format: "reel",
        picture: "cup",
        color: sky,
    },
    {
        day: 30,
        title: "What’s new in February",
        format: "reel",
        picture: "flame",
        color: peach,
    },
]

export const count = (format: Format) =>
    posts.filter((post) => post.format === format).length
