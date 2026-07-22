"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const DESTINATIONS = [
    { city: "Kyoto", country: "Japan", emoji: "🌸", temp: "22°C" },
    { city: "Santorini", country: "Greece", emoji: "🏛️", temp: "27°C" },
    { city: "Patagonia", country: "Argentina", emoji: "🏔️", temp: "9°C" },
    { city: "Marrakech", country: "Morocco", emoji: "🕌", temp: "31°C" },
];

const STATS = [
    { value: "12k+", label: "Itineraries planned" },
    { value: "190+", label: "Countries covered" },
    { value: "4.9★", label: "Average rating" },
];

// Stagger helpers
const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
};

const item = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const cardVariant = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    show: (i: number) => ({
        opacity: 1, y: 0, scale: 1,
        transition: { delay: 0.55 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    }),
};

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-[#FAFAF8] px-5 pb-20 pt-20 md:pb-28 md:pt-28">

            {/* ── Ambient orbs ── */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                {/* green top-left */}
                <div className="animate-float-slow absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#14532D]/8 blur-3xl" />
                {/* orange right */}
                <div className="animate-float-slower absolute -right-20 top-24 h-[340px] w-[340px] rounded-full bg-[#F97316]/10 blur-3xl" />
                {/* green bottom */}
                <div className="animate-drift absolute bottom-0 left-1/2 h-[280px] w-[480px] -translate-x-1/2 rounded-full bg-[#14532D]/6 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-6xl">
                <div className="grid items-center gap-16 lg:grid-cols-2">

                    {/* ── LEFT: copy ── */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="flex flex-col items-start"
                    >
                        {/* eyebrow badge */}
                        <motion.div variants={item}>
                            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/6 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                                AI-powered travel planning
                            </span>
                        </motion.div>

                        {/* headline */}
                        <motion.h1
                            variants={item}
                            className="text-[2.75rem] font-bold leading-[1.1] tracking-tight text-[#1F2320] sm:text-5xl lg:text-6xl"
                        >
                            Your world,{" "}
                            <span className="relative inline-block">
                                <span className="relative z-10 text-[#14532D]">planned</span>
                                {/* underline squiggle */}
                                <svg
                                    aria-hidden
                                    viewBox="0 0 220 12"
                                    className="absolute -bottom-1.5 left-0 w-full"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M2 9 C 40 3, 80 11, 120 5 S 180 3, 218 8"
                                        fill="none"
                                        stroke="#F97316"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>{" "}
                            by AI.
                        </motion.h1>

                        {/* sub-copy */}
                        <motion.p
                            variants={item}
                            className="mt-6 max-w-md text-base leading-relaxed text-[#1F2320]/60"
                        >
                            Describe a trip in plain language and Auralis builds a
                            personalised itinerary — flights, hotels, hidden gems and
                            day-by-day plans — in seconds.
                        </motion.p>

                        {/* CTA row */}
                        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
                            <Link
                                href="/register"
                                className="rounded-full bg-[#14532D] px-6 py-3 text-sm font-semibold text-[#FAFAF8] shadow-md shadow-[#14532D]/20 transition-all hover:bg-[#14532D]/90 hover:shadow-lg hover:shadow-[#14532D]/25 active:scale-[.98]"
                            >
                                Start planning free →
                            </Link>
                            <Link
                                href="/destinations"
                                className="rounded-full border border-[#1F2320]/15 px-6 py-3 text-sm font-semibold text-[#1F2320]/70 transition-colors hover:border-[#1F2320]/30 hover:text-[#1F2320]"
                            >
                                Explore destinations
                            </Link>
                        </motion.div>

                        {/* stats row */}
                        <motion.div
                            variants={item}
                            className="mt-12 flex flex-wrap gap-8"
                        >
                            {STATS.map((s) => (
                                <div key={s.label}>
                                    <p className="text-xl font-bold text-[#14532D]">{s.value}</p>
                                    <p className="text-xs text-[#1F2320]/50">{s.label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* ── RIGHT: floating destination cards ── */}
                    <div className="relative hidden h-[480px] lg:block">
                        {/* Decorative ring */}
                        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#14532D]/15" />
                        <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#14532D]/8" />

                        {/* Central AI orb */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#14532D] shadow-xl shadow-[#14532D]/30">
                                <svg className="h-9 w-9 text-[#FAFAF8]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
                                </svg>
                            </div>
                            <p className="mt-2 text-center text-[10px] font-semibold tracking-widest text-[#14532D]/60 uppercase">Auralis AI</p>
                        </div>

                        {/* Destination cards placed around the ring */}
                        {DESTINATIONS.map((d, i) => {
                            const positions = [
                                "top-4 left-4",
                                "top-4 right-4",
                                "bottom-16 left-4",
                                "bottom-16 right-4",
                            ];
                            return (
                                <motion.div
                                    key={d.city}
                                    custom={i}
                                    variants={cardVariant}
                                    initial="hidden"
                                    animate="show"
                                    className={`absolute ${positions[i]} w-44`}
                                >
                                    <div className="rounded-2xl border border-[#14532D]/10 bg-white/80 p-4 shadow-md shadow-[#1F2320]/5 backdrop-blur-sm">
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl">{d.emoji}</span>
                                            <span className="rounded-full bg-[#14532D]/8 px-2 py-0.5 text-[10px] font-semibold text-[#14532D]">
                                                {d.temp}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm font-semibold text-[#1F2320]">{d.city}</p>
                                        <p className="text-xs text-[#1F2320]/50">{d.country}</p>
                                    </div>
                                </motion.div>
                            );
                        })}

                        {/* Connecting dotted lines from center card */}
                    </div>

                </div>

                {/* ── bottom ticker / social proof ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                    className="mt-20 flex flex-wrap items-center justify-center gap-3 text-xs text-[#1F2320]/40"
                >
                    <span>Trusted by travellers in</span>
                    {["🇯🇵 Japan", "🇫🇷 France", "🇧🇷 Brazil", "🇿🇦 South Africa", "🇦🇺 Australia"].map((c) => (
                        <span
                            key={c}
                            className="rounded-full border border-[#1F2320]/10 px-3 py-1 font-medium text-[#1F2320]/60"
                        >
                            {c}
                        </span>
                    ))}
                    <span>and 185 more countries.</span>
                </motion.div>
            </div>
        </section>
    );
}
