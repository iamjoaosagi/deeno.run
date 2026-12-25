// Turns the paintings in assets into the images the site uses. Git ignores that
// folder, so paintings that are missing are downloaded first.
// Run `pnpm --filter @deeno/web art` after you change one.
import { existsSync } from "node:fs"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const from = (name) =>
    fileURLToPath(new URL(`../assets/${name}`, import.meta.url))
const to = (name) => fileURLToPath(new URL(`../${name}`, import.meta.url))

/** Makes the magenta background transparent, and cleans what spilled. */
async function cutOut(file) {
    const { data, info } = await sharp(file)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true })
    const magenta = (at) => Math.min(data[at], data[at + 2]) - data[at + 1]
    const clear = new Uint8Array(info.width * info.height)
    for (let i = 0; i < clear.length; i++) clear[i] = magenta(i * 4) > 105
    for (let i = 0; i < clear.length; i++) {
        const at = i * 4
        if (clear[i]) {
            data.fill(0, at, at + 4)
            continue
        }
        const edge = [
            -1,
            1,
            -2,
            2,
            -info.width,
            info.width,
            -2 * info.width,
            2 * info.width,
        ].some((step) => clear[i + step])
        if (edge && magenta(at) > 12) {
            const green = data[at + 1]
            data[at] = Math.min(data[at], green + 12)
            data[at + 2] = Math.min(data[at + 2], green + 24)
        }
    }
    // The hanging grass took on some magenta all the way through.
    for (let at = 512 * info.width * 4; at < data.length; at += 4) {
        if (!data[at + 3] || magenta(at) <= 4) continue
        const light = (data[at] + data[at + 1] + data[at + 2]) / 3
        data[at] = light * 0.6
        data[at + 1] = light * 1.05
        data[at + 2] = light * 1.2
    }
    return sharp(data, {
        raw: { width: info.width, height: info.height, channels: 4 },
    })
}

/** The head of each team member: left, top and size in team.png. */
const heads = {
    deeno: [88, 8, 410],
    stella: [634, 60, 390],
    bram: [1096, 0, 400],
    trixie: [14, 514, 480],
    vico: [596, 540, 400],
    terry: [1030, 520, 490],
}

/** Deeno from the top left of team.png, without the pale background. */
async function cutOutDeeno() {
    const size = 508
    const { data } = await sharp(from("team.png"))
        .extract({
            left: 2,
            top: 2,
            width: size,
            height: size,
        })
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true })
    const pale = (at) =>
        Math.abs(data[at] - 197) < 26 &&
        Math.abs(data[at + 1] - 221) < 22 &&
        data[at + 2] > 228
    // Spreads from the top, left and right, so pale spots inside stay.
    const open = []
    for (let i = 0; i < size; i++) open.push(i, i * size, i * size + size - 1)
    while (open.length) {
        const i = open.pop()
        if (!data[i * 4 + 3] || !pale(i * 4)) continue
        data[i * 4 + 3] = 0
        if (i % size) open.push(i - 1)
        if (i % size < size - 1) open.push(i + 1)
        if (i >= size) open.push(i - size)
        if (i < size * (size - 1)) open.push(i + size)
    }
    return sharp(data, { raw: { width: size, height: size, channels: 4 } })
}

/**
 * The part of each portrait to show: left, top and width. They make all heads
 * about the same size.
 */
const posters = {
    deeno: [31, 261, 962],
    bram: [62, 242, 962],
    stella: [0, 106, 1024],
    trixie: [43, 248, 906],
    vico: [25, 298, 956],
    terry: [40, 230, 906],
}

/** The example posts in posts.png, from left to right and top to bottom. */
const pictures = [
    "shelf",
    "dough",
    "oven",
    "counter",
    "coffee",
    "shoes",
    "barber",
    "plants",
]

const source = process.env.PAINTINGS_URL ?? "https://cdn.deeno.run/paintings"

async function download(name) {
    if (existsSync(from(name))) return
    const response = await fetch(`${source}/${name}`)
    if (!response.ok)
        throw new Error(
            `Could not download ${source}/${name}: ${response.status}`
        )
    await mkdir(path.dirname(from(name)), { recursive: true })
    await writeFile(from(name), Buffer.from(await response.arrayBuffer()))
}

await Promise.all(
    [
        "scene-back.png",
        "scene-front.png",
        "team.png",
        "posts.png",
        "morning.png",
        "library.png",
        "screening.png",
        "scene-back-wide.png",
        "scene-front-wide.png",
        "screening-wide.png",
        ...Object.keys(posters).map((name) => `portraits/${name}.png`),
    ].map(download)
)
await Promise.all(
    ["public/team"].map((name) => mkdir(to(name), { recursive: true }))
)
await Promise.all([
    sharp(from("scene-back.png"))
        .webp({ quality: 88 })
        .toFile(to("src/features/hero/art/back.webp")),
    ...[
        ["front", 2172],
        ["front-wide", 5476],
    ].map(async ([name, width]) =>
        (await cutOut(from(`scene-${name}.png`)))
            // Without the empty rows below the hanging grass.
            .extract({ left: 0, top: 0, width, height: 572 })
            .webp({ quality: 90, alphaQuality: 100 })
            .toFile(to(`src/features/hero/art/${name}.webp`))
    ),
    // For screens wider than the paintings, see hero.css.
    sharp(from("scene-back-wide.png"))
        .webp({ quality: 88 })
        .toFile(to("src/features/hero/art/back-wide.webp")),
    sharp(from("screening-wide.png"))
        .webp({ quality: 88 })
        .toFile(to("src/features/closing/art/screening-wide.webp")),
    ...Object.entries(heads).map(([name, [left, top, size]]) =>
        sharp(from("team.png"))
            .extract({ left, top, width: size, height: size })
            .resize(160)
            .webp({ quality: 90 })
            .toFile(to(`public/team/${name}.webp`))
    ),
    ...["morning", "library"].map((name) =>
        sharp(from(`${name}.png`))
            .webp({ quality: 88 })
            .toFile(to(`src/features/product/art/${name}.webp`))
    ),
    ...pictures.map((name, index) =>
        sharp(from("posts.png"))
            .extract({
                left: (index % 4) * 384 + 3,
                top: Math.floor(index / 4) * 512 + 3,
                width: 378,
                height: 506,
            })
            .webp({ quality: 88 })
            .toFile(to(`src/features/product/art/${name}.webp`))
    ),
    ...Object.entries(posters).map(([name, [left, top, width]]) =>
        sharp(from(`portraits/${name}.png`))
            .extract({ left, top, width, height: Math.round(width * 1.25) })
            .resize(800)
            .webp({ quality: 86 })
            .toFile(to(`src/features/team/art/${name}.webp`))
    ),
    sharp(from("screening.png"))
        .webp({ quality: 88 })
        .toFile(to("src/features/closing/art/screening.webp")),
    // Deeno's head, for the browser tab and for phones.
    ...[
        ["icon", 192],
        ["apple-icon", 180],
    ].map(async ([name, size]) => {
        const head = await (await cutOutDeeno()).png().toBuffer()
        const cropped = await sharp(head)
            .extract({ left: 74, top: 24, width: 420, height: 420 })
            .resize(Math.round(size * 0.94))
            .toBuffer()
        return sharp({
            create: {
                width: size,
                height: size,
                channels: 3,
                background: "#0364d2",
            },
        })
            .composite([{ input: cropped, gravity: "south" }])
            .png()
            .toFile(to(`src/app/${name}.png`))
    }),
])
