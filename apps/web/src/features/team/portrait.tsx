import Image from "next/image"

import type { Member } from "./cast"

/** Decorative, so write the name next to it. */
export function Portrait({
    who,
    className = "size-9",
}: {
    who: Member
    className?: string
}) {
    return (
        <Image
            src={`/team/${who}.webp`}
            alt=""
            width={160}
            height={160}
            unoptimized
            className={`shrink-0 ${className}`}
        />
    )
}
