import { Plus } from "lucide-react"

const questions = [
    {
        question: "Will Deeno post for me?",
        answer: "Not at first. You get finished posts, and publish them wherever you like. If enough people ask for automatic posting, we’ll add it.",
    },
    {
        question: "What can Deeno make?",
        answer: "Reels, short videos and slideshows, for Instagram, TikTok and YouTube Shorts.",
    },
    {
        question: "Do I have to check everything?",
        answer: "Only as much as you want. You always approve the idea and the finished post. In between, you can go through the script and the storyboard, or turn on turbo mode and skip them.",
    },
    {
        question: "What will it cost?",
        answer: "Deeno Cloud will have a free tier and paid plans. We’ll share the prices before it opens. If you host Deeno yourself, it’s free, and you only pay for your own server and AI services.",
    },
    {
        question: "Can I really host it myself?",
        answer: "Yes, also for your business. Deeno is open source under the AGPL license.",
    },
    {
        question: "When does it open?",
        answer: "We’re building it right now, and don’t have a date yet. People on the waitlist hear it first.",
    },
    {
        question: "What do you do with my email?",
        answer: "We use it to write to you about Deeno, and for nothing else. We don’t sell or share it.",
    },
]

export function Faq() {
    return (
        <section
            id="faq"
            className="pb-section mx-auto grid max-w-[1280px] gap-x-16 gap-y-10 px-4 sm:px-8 lg:grid-cols-[1fr_1.6fr]"
        >
            <h2 className="headline text-4xl sm:text-[3.4rem]">
                Questions, answered
            </h2>

            <div className="border-ink border-t-2">
                {questions.map(({ question, answer }) => (
                    <details
                        key={question}
                        className="group border-ink/20 border-b"
                    >
                        <summary className="hover:text-brand flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
                            {question}
                            <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" />
                        </summary>

                        <p className="text-ink/80 max-w-[38rem] pb-6 text-lg leading-normal text-pretty">
                            {answer}
                        </p>
                    </details>
                ))}
            </div>
        </section>
    )
}
