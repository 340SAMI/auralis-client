"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const STEPS = [
    {
        number: "01",
        title: "Share Your Vision",
        subtitle: "Budget, style, & preferences",
        description:
            "Tell Auralis your destination, travel dates, budget range, and preferred pace in natural language.",
        icon: (
            <svg
                className="h-6 w-6 text-[#14532D]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
                />
            </svg>
        ),
        badges: ["Natural Prompt", "Flexible Budget", "Custom Pace"],
    },
    {
        number: "02",
        title: "AI Route Reasoning",
        subtitle: "Real-time cost & logistics",
        description:
            "Our engine analyzes real travel options, optimizes transit times, and verifies daily budget constraints.",
        icon: (
            <svg
                className="h-6 w-6 text-[#F97316]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
            </svg>
        ),
        badges: ["Smart Logistics", "Budget Guard", "Live Weather"],
    },
    {
        number: "03",
        title: "Complete Itinerary",
        subtitle: "Day-by-day & 1-click save",
        description:
            "Receive a curated, interactive itinerary with map routes, hotel picks, and exportable travel plans.",
        icon: (
            <svg
                className="h-6 w-6 text-[#14532D]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
        ),
        badges: ["Interactive Maps", "Day-by-Day", "Instant Export"],
    },
];

const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function HowItWorks() {
    return (
        <section className="relative overflow-hidden bg-[#FAFAF8] py-20 md:py-28">
            {/* Soft ambient background subtle gradient */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
                <div className="h-[400px] w-[700px] rounded-full bg-gradient-to-r from-[#14532D]/5 via-[#F97316]/5 to-[#14532D]/5 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-6xl px-6 md:px-12">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/6 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                        Simple 3-Step Process
                    </span>
                    <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl font-bold tracking-tight text-[#1F2320] sm:text-4xl">
                        How Auralis Works
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#1F2320]/65">
                        Turn raw travel ideas into structured, cost-optimized itineraries powered by AI intelligence.
                    </p>
                </div>

                {/* Steps Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-80px" }}
                    className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3"
                >
                    {STEPS.map((step, index) => (
                        <motion.div
                            key={step.number}
                            variants={cardVariants}
                            whileHover={{ y: -6, transition: { duration: 0.25 } }}
                            className="group relative flex flex-col justify-between rounded-2xl border border-[#14532D]/10 bg-white/80 p-7 shadow-xs backdrop-blur-sm transition-all duration-300 hover:border-[#14532D]/25 hover:shadow-xl hover:shadow-[#14532D]/5"
                        >
                            <div>
                                {/* Card Header / Badge */}
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#14532D]/10 bg-[#FAFAF8] shadow-2xs group-hover:border-[#14532D]/20 transition-colors">
                                        {step.icon}
                                    </div>
                                    <span className="font-[family-name:var(--font-fraunces)] text-2xl font-bold tracking-wider text-[#14532D]/35 group-hover:text-[#14532D]/60 transition-colors">
                                        {step.number}
                                    </span>
                                </div>

                                {/* Content */}
                                <h3 className="mt-6 text-lg font-semibold text-[#1F2320]">
                                    {step.title}
                                </h3>
                                <p className="text-xs font-medium text-[#F97316]">
                                    {step.subtitle}
                                </p>
                                <p className="mt-2.5 text-sm leading-relaxed text-[#1F2320]/65">
                                    {step.description}
                                </p>
                            </div>

                            {/* Feature Badges */}
                            <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-[#1F2320]/6">
                                {step.badges.map((badge) => (
                                    <span
                                        key={badge}
                                        className="rounded-md bg-[#14532D]/5 px-2 py-1 text-[11px] font-medium text-[#14532D]"
                                    >
                                        {badge}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom Prompt Callout Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#14532D]/15 bg-[#14532D]/[0.03] p-6 text-center md:flex-row md:text-left"
                >
                    <div className="flex items-center gap-3">
                        <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#14532D] text-white md:flex">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-[#1F2320]">
                                Ready to test out your next journey?
                            </p>
                            <p className="text-xs text-[#1F2320]/60">
                                Try prompt: &ldquo;7 days in Tokyo & Kyoto on $2,000 budget with cherry blossoms&rdquo;
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/#hero"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#14532D]/90 hover:shadow-md"
                    >
                        Start Planning Now
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}