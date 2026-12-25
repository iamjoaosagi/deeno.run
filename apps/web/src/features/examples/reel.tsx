"use client"

import { Pause, Play } from "lucide-react"
import { useRef, useState } from "react"

/** A vertical video. Starting one pauses the others. */
export function Reel({ src, label }: { src: string; label: string }) {
    const video = useRef<HTMLVideoElement>(null)
    const [playing, setPlaying] = useState(false)

    function toggle() {
        const current = video.current!
        if (!current.paused) return current.pause()

        for (const other of document.querySelectorAll("video")) {
            if (other !== current) other.pause()
        }

        // A browser can refuse to play. The button then stays on play.
        current.play().catch(() => setPlaying(false))
    }

    return (
        <div className="group relative aspect-[9/16] bg-black">
            <video
                ref={video}
                // The time makes the browser show the first frame.
                src={`${src}#t=0.1`}
                preload="metadata"
                playsInline
                loop
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="size-full object-cover"
            />

            <button
                onClick={toggle}
                aria-label={`${playing ? "Pause" : "Play"}: ${label}`}
                className="absolute inset-0 flex items-end p-4"
            >
                <span
                    className={`text-ink flex size-12 items-center justify-center bg-white transition-opacity ${playing ? "opacity-0 group-focus-within:opacity-100 group-hover:opacity-100" : ""}`}
                >
                    {playing ? (
                        <Pause className="size-5 fill-current" />
                    ) : (
                        <Play className="size-5 fill-current" />
                    )}
                </span>
            </button>
        </div>
    )
}
