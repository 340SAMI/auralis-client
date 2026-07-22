import StatsSection from "@/components/home/StatsSection";
import Link from "next/link";

export const metadata = {
    title: "About — Auralis",
    description:
        "Learn how Auralis was built, what drives the team, and our mission to make intelligent travel planning accessible to everyone.",
};

const TEAM = [
    {
        name: "Alex Rivera",
        role: "Founder & CEO",
        bio: "Former travel-tech engineer who built route optimization software for logistics startups before channeling that passion into AI-powered itinerary planning.",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
        initials: "AR",
    },
    {
        name: "Priya Nair",
        role: "Head of AI",
        bio: "PhD in computational linguistics. Leads the natural language travel intent models and the budget-constraint reasoning engine at the core of Auralis.",
        avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80",
        initials: "PN",
    },
    {
        name: "James Whitfield",
        role: "Lead Designer",
        bio: "Crafts every pixel of the Auralis experience. Obsessed with the intersection of clarity and beauty in product interfaces.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
        initials: "JW",
    },
];

const VALUES = [
    {
        icon: "🧭",
        title: "Clarity First",
        description: "We remove friction. Planning a trip should feel effortless, not like filling in a spreadsheet.",
    },
    {
        icon: "⚡",
        title: "Speed Matters",
        description: "From a single sentence to a complete itinerary in under 10 seconds. Respecting your time is non-negotiable.",
    },
    {
        icon: "🎯",
        title: "Honest Budgets",
        description: "No guesses. Our cost estimates are verified against real-world data across 120+ countries.",
    },
    {
        icon: "🌍",
        title: "Built to Explore",
        description: "We believe the world is meant to be seen. Auralis exists to help more people experience it.",
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#FAFAF8]">
            {/* ── Hero ── */}
            <section className="relative overflow-hidden bg-[#FAFAF8] py-20 md:py-28">
                <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -left-24 -top-24 h-[400px] w-[400px] rounded-full bg-[#14532D]/6 blur-3xl" />
                    <div className="absolute -right-24 top-32 h-[300px] w-[300px] rounded-full bg-[#F97316]/8 blur-3xl" />
                </div>

                <div className="relative mx-auto max-w-4xl px-6 text-center md:px-12">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/6 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                        Our Story
                    </span>
                    <h1 className="mt-5 font-[family-name:var(--font-fraunces)] text-4xl font-bold tracking-tight text-[#1F2320] sm:text-5xl">
                        Built for travelers who{" "}
                        <span className="text-[#14532D]">think in destinations</span>
                    </h1>
                    <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#1F2320]/65">
                        Auralis started with a simple frustration: planning a meaningful trip still took days of cross-referencing
                        spreadsheets, review sites, and booking tabs. We built the AI we wished had always existed.
                    </p>
                </div>
            </section>

            {/* ── Mission ── */}
            <section className="border-y border-[#14532D]/8 bg-[#14532D]/[0.025] py-16">
                <div className="mx-auto max-w-5xl px-6 md:px-12">
                    <div className="grid items-center gap-12 md:grid-cols-2">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">Mission</p>
                            <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-bold tracking-tight text-[#1F2320]">
                                Make intelligent travel planning accessible to everyone
                            </h2>
                        </div>
                        <p className="text-sm leading-relaxed text-[#1F2320]/70">
                            We believe every traveler deserves a personalized, well-budgeted itinerary — not just those who can
                            afford a travel agent. Auralis democratizes that experience through AI that reasons about real logistics,
                            local nuances, and your unique preferences.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Values ── */}
            <section className="py-20 md:py-24">
                <div className="mx-auto max-w-6xl px-6 md:px-12">
                    <div className="mb-12 text-center">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]/60">What guides us</p>
                        <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-bold tracking-tight text-[#1F2320]">
                            Our Values
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {VALUES.map((v) => (
                            <div
                                key={v.title}
                                className="rounded-2xl border border-[#14532D]/10 bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#14532D]/25 hover:shadow-md"
                            >
                                <span className="text-3xl">{v.icon}</span>
                                <h3 className="mt-4 text-sm font-semibold text-[#1F2320]">{v.title}</h3>
                                <p className="mt-2 text-xs leading-relaxed text-[#1F2320]/65">{v.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Stats ── */}
            <StatsSection />

            {/* ── Team ── */}
            <section className="py-20 md:py-24">
                <div className="mx-auto max-w-5xl px-6 md:px-12">
                    <div className="mb-12 text-center">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]/60">The people</p>
                        <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-bold tracking-tight text-[#1F2320]">
                            Meet the Team
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                        {TEAM.map((member) => (
                            <div
                                key={member.name}
                                className="group flex flex-col items-center rounded-2xl border border-[#14532D]/10 bg-white p-8 text-center shadow-xs transition-all duration-300 hover:border-[#14532D]/25 hover:shadow-lg hover:shadow-[#14532D]/5"
                            >
                                <img
                                    src={member.avatar}
                                    alt={member.name}
                                    className="h-20 w-20 rounded-full object-cover ring-2 ring-[#14532D]/15 transition-all group-hover:ring-[#14532D]/35"
                                />
                                <h3 className="mt-4 text-base font-semibold text-[#1F2320]">{member.name}</h3>
                                <p className="text-xs font-medium text-[#F97316]">{member.role}</p>
                                <p className="mt-3 text-xs leading-relaxed text-[#1F2320]/65">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="py-16">
                <div className="mx-auto max-w-4xl px-6 md:px-12">
                    <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#14532D]/15 bg-[#14532D]/[0.04] px-8 py-10 text-center md:flex-row md:text-left">
                        <div>
                            <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-[#1F2320]">
                                Ready to plan your next trip?
                            </h3>
                            <p className="mt-1 text-sm text-[#1F2320]/60">
                                Join thousands of travelers who plan smarter with Auralis.
                            </p>
                        </div>
                        <div className="flex shrink-0 gap-3">
                            <Link
                                href="/contact"
                                className="rounded-xl border border-[#14532D]/25 px-5 py-2.5 text-sm font-semibold text-[#14532D] transition hover:bg-[#14532D]/6"
                            >
                                Contact us
                            </Link>
                            <Link
                                href="/"
                                className="rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#14532D]/90 hover:shadow-md"
                            >
                                Start planning →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
