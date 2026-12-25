const pictures = {
    loaf: [
        "....bbbbbb....",
        "..bbaaaaaabb..",
        ".baacaacaacab.",
        "baacaacaacaaab",
        "baacaacaacaaab",
        "baaaaaaaaaaaab",
        ".bbbbbbbbbbbb.",
    ],
    clock: [
        "...kkkk...",
        ".kkwwwwkk.",
        ".kwwkwwwk.",
        "kwwwkwwwwk",
        "kwwwkwwwwk",
        "kwwwkkkwwk",
        ".kwwwwwwk.",
        ".kkwwwwkk.",
        "...kkkk...",
    ],
    cup: [
        "..s..s....",
        "...s..s...",
        "..........",
        "wwwwwwwww.",
        "wbbbbbbwww",
        "wwwwwwww.w",
        "wwwwwwwwww",
        ".wwwwwww..",
        "kkkkkkkkk.",
    ],
    flame: [
        "....r.....",
        "...rr.....",
        "..rrrr.r..",
        ".rroorrr..",
        ".rooyoorr.",
        "rroyyyoor.",
        "rroyyyyor.",
        ".rroyyorr.",
        "..rrrrrr..",
    ],
    heart: [
        ".rr...rr.",
        "rwrr.rrrr",
        "rwrrrrrrr",
        "rrrrrrrrr",
        ".rrrrrrr.",
        "..rrrrr..",
        "...rrr...",
        "....r....",
    ],
}

const colors: Record<string, string> = {
    a: "#c97a3a",
    b: "#7e431c",
    c: "#ffe2ad",
    k: "#1c1c29",
    w: "#fff8ea",
    s: "#ffffff",
    r: "#d9443a",
    o: "#ff9248",
    y: "#ffe45a",
}

export type Picture = keyof typeof pictures

export function PixelPicture({
    name,
    className,
}: {
    name: Picture
    className?: string
}) {
    const rows = pictures[name]
    return (
        <svg
            viewBox={`0 0 ${rows[0].length} ${rows.length}`}
            shapeRendering="crispEdges"
            className={className}
            aria-hidden="true"
        >
            {rows.flatMap((row, y) =>
                [...row].map((key, x) =>
                    colors[key] ? (
                        <path
                            key={`${x}-${y}`}
                            d={`M${x} ${y}h1v1h-1z`}
                            fill={colors[key]}
                        />
                    ) : null
                )
            )}
        </svg>
    )
}
