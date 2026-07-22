"use client";

import { motion } from "framer-motion";

const STATS = [
    {
        id: "itineraries",
        value: "14,500+",
        label: "Itineraries Created",
        description: "Generated across 120+ countries with AI precision",
        icon: (
            <svg className="h-5 w-5 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.5 3.75h-13a2 2 0 01-2-2V5.25a2 2 0 012-2h13a2 2 0 012 2v13.5a2 2 0 01-2 2z" />
            </svg>
        ),
        accentColor: "from-[#F97316]/20 to-[#F97316]/0",
    },
    {
        id: "accuracy",
        value: "99.2%",
        label: "Budget Accuracy",
        description: "Verified live against real stays, meals & transport",
        icon: (
            <svg className="h-5 w-5 text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-6h6m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        accentColor: "from-[#34D399]/20 to-[#34D399]/0",
    },
    {
        id: "rating",
        value: "4.9 / 5",
        label: "Traveler Rating",
        description: "Based on 3,400+ verified post-trip reviews",
        icon: (
            <svg className="h-5 w-5 text-[#FBBF24]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ),
        accentColor: "from-[#FBBF24]/20 to-[#FBBF24]/0",
    },
    {
        id: "speed",
        value: "< 10s",
        label: "Planning Speed",
        description: "From single prompt to day-by-day complete schedule",
        icon: (
            <svg className="h-5 w-5 text-[#60A5FA]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        accentColor: "from-[#60A5FA]/20 to-[#60A5FA]/0",
    },
];

const HIGHLIGHTS = [
    { label: "120+ Global Destinations", icon: "🌍" },
    { label: "Real-Time Route Optimization", icon: "⚡" },
    { label: "Zero Hidden Fees", icon: "💎" },
    { label: "Instant Map Sync", icon: "🗺️" },
];

const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function StatsSection() {
    return (
        <section className="relative overflow-hidden bg-[#14532D] py-20 text-white md:py-24">
            {/* Ambient Background Glows */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute -left-20 -top-20 h-[380px] w-[380px] rounded-full bg-[#F97316]/15 blur-3xl" />
                <div className="absolute -right-20 -bottom-20 h-[380px] w-[380px] rounded-full bg-white/10 blur-3xl" />
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.02] blur-2xl" />
            </div>

            <div className="relative mx-auto max-w-6xl px-6 md:px-12">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
                        Trusted Intelligence
                    </span>
                    <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Designed for Effortless Exploration
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-white/70">
                        Join thousands of travelers relying on Auralis for fast, accurate, and customized itineraries.
                    </p>
                </div>

                {/* Grid of Stat Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {STATS.map((stat) => (
                        <motion.div
                            key={stat.id}
                            variants={cardVariants}
                            whileHover={{ y: -4, transition: { duration: 0.2 } }}
                            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/25 hover:bg-white/10 shadow-lg"
                        >
                            {/* Subtle Top Gradient Accent */}
                            <div className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r ${stat.accentColor}`} />

                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="font-[family-name:var(--font-fraunces)] text-3xl font-bold text-white tracking-tight group-hover:scale-105 transition-transform origin-left">
                                        {stat.value}
                                    </span>
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
                                        {stat.icon}
                                    </div>
                                </div>
                                <h3 className="mt-4 text-base font-semibold text-white/90">
                                    {stat.label}
                                </h3>
                                <p className="mt-1 text-xs leading-relaxed text-white/60">
                                    {stat.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Highlights bar below stats */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.45 }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-4 backdrop-blur-sm sm:gap-8"
                >
                    {HIGHLIGHTS.map((item) => (
                        <div key={item.label} className="flex items-center gap-2 text-xs font-medium text-white/80">
                            <span className="text-sm">{item.icon}</span>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
