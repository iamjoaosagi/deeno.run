import { existsSync, readdirSync } from "node:fs"
import path from "node:path"

import { Reel } from "./reel"
import { Slider } from "./slider"

/** The videos in public/examples, in the order of their names. */
function findVideos() {
    const folder = path.join(process.cwd(), "public/examples")
    if (!existsSync(folder)) {
        return []
    }

    return readdirSync(folder)
        .filter((file) => /\.(mp4|webm)$/i.test(file))
        .sort()
}

/**
 * Real posts made by Deeno. Put videos in public/examples and they show up
 * here. Without videos there is no section. Git ignores that folder for now,
 * so the section doesn't exist on the live site.
 */
export function Examples() {
    const videos = findVideos()
    if (videos.length === 0) return null

    return (
        <section
            id="examples"
            className="bg-night mb-section on-dark py-24 text-white sm:py-32"
        >
            <Slider
                name="examples"
                heading={
                    <div>
                        <h2 className="headline text-4xl sm:text-[3.4rem]">
                            Made by Deeno
                        </h2>

                        <p className="mt-5 max-w-2xl text-lg leading-normal text-pretty text-white/80 sm:text-xl">
                            Real posts, from the idea to the final cut. Press
                            play, and turn your sound on.
                        </p>
                    </div>
                }
            >
                {videos.map((file, index) => (
                    <li
                        key={file}
                        className="w-[15.5rem] shrink-0 snap-start sm:w-[18rem]"
                    >
                        <Reel
                            src={`/examples/${encodeURIComponent(file)}`}
                            label={`Example ${index + 1} of ${videos.length}`}
                        />
                    </li>
                ))}
            </Slider>
        </section>
    )
}
