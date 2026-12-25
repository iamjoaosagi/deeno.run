export const cast = {
    deeno: {
        name: "Deeno",
        role: "Team lead",
        job: "Takes your request, plans the work and keeps everyone on track.",
    },
    bram: {
        name: "Bram",
        role: "Trends",
        job: "Looks out for what’s taking off, and what your competitors are up to.",
    },
    stella: {
        name: "Stella",
        role: "Brand",
        job: "Knows your voice and your look, and checks that every post fits.",
    },
    trixie: {
        name: "Trixie",
        role: "Scripts",
        job: "Writes the hook, the script and the call to action.",
    },
    vico: {
        name: "Vico",
        role: "Video",
        job: "Turns the storyboard into a finished reel, video or slideshow.",
    },
    terry: {
        name: "Terry",
        role: "Results",
        job: "Follows every post once it’s out, and tells the team what worked.",
    },
}

export type Member = keyof typeof cast
