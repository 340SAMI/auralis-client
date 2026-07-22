"use client";

import { motion } from "framer-motion";

interface Testimonial {
    id: string;
    author: string;
    handle: string;
    location: string;
    avatar: string;
    tripTag: string;
    savedAmount?: string;
    rating: number;
    quote: string;
    highlight: string;
    date: string;
}

const TESTIMONIALS: Testimonial[] = [
    {
        id: "1",
        author: "Elena Rostova",
        handle: "@elena_travels",
        location: "Zurich, Switzerland",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
        tripTag: "12 Days across Kyoto & Amalfi",
        savedAmount: "Saved $640 on routes",
        rating: 5,
        quote:
            "I gave Auralis a loose prompt: 12 days, mid-range budget, photography spots and historic food markets. Within seconds, it mapped out daily travel paths that felt like they were crafted by a high-end travel agent.",
        highlight: "Felt like a high-end bespoke concierge service.",
        date: "2 weeks ago",
    },
    {
        id: "2",
        author: "Marcus Chen",
        handle: "@marcus_c",
        location: "San Francisco, CA",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
        tripTag: "7 Days Family Trip in Iceland",
        savedAmount: "3h transit saved daily",
        rating: 5,
        quote:
            "Planning for a family of four with tight drive times usually takes me days. Auralis checked drive durations between glacier stops and recommended non-touristy hot springs we never would have discovered on our own.",
        highlight: "Saved hours of research and found hidden gems.",
        date: "1 month ago",
    },
    {
        id: "3",
        author: "Sophia Sterling",
        handle: "@sophia_explores",
        location: "London, UK",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
        tripTag: "Solo Budget Journey in Vietnam",
        savedAmount: "Saved $410 on stays",
        rating: 5,
        quote:
            "As a solo traveler on a strict budget, staying within my daily cost limit is crucial. The AI accurately estimated street food costs, bus transfers, and hostel rates down to the dollar.",
        highlight: "Spot-on budget estimates down to the dollar.",
        date: "3 weeks ago",
    },
    {
        id: "4",
        author: "David & Sarah Miller",
        handle: "@miller_nomads",
        location: "Toronto, Canada",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
        tripTag: "Honeymoon in Santorini & Crete",
        savedAmount: "1-click itinerary export",
        rating: 5,
        quote:
            "We wanted a balance of romantic sunset spots and adventurous coastal hikes. Auralis generated an itinerary that balanced rest and activity seamlessly without feeling rushed.",
        highlight: "Seamless balance of relaxation and adventure.",
        date: "Just now",
    },
];

const containerVariants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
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

export default function Testimonials() {
    return (
        <section className="relative overflow-hidden bg-[#FAFAF8] py-20 md:py-28">
            {/* Ambient Background Blur */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 top-1/3 h-[350px] w-[350px] rounded-full bg-[#14532D]/5 blur-3xl" />
                <div className="absolute -right-20 bottom-10 h-[350px] w-[350px] rounded-full bg-[#F97316]/6 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-6xl px-6 md:px-12">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/6 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                        Loved by Travelers
                    </span>
                    <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl font-bold tracking-tight text-[#1F2320] sm:text-4xl">
                        Real Stories from Auralis Travelers
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#1F2320]/65">
                        Discover how travelers use our AI itinerary planner to unlock personalized, hassle-free journeys.
                    </p>
                </div>

                {/* 2-Column Testimonial Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2"
                >
                    {TESTIMONIALS.map((t) => (
                        <motion.div
                            key={t.id}
                            variants={cardVariants}
                            whileHover={{ y: -5, transition: { duration: 0.25 } }}
                            className="group relative flex flex-col justify-between rounded-2xl border border-[#14532D]/10 bg-white/80 p-8 shadow-xs backdrop-blur-sm transition-all duration-300 hover:border-[#14532D]/25 hover:shadow-xl hover:shadow-[#14532D]/5"
                        >
                            {/* Decorative Quote Mark */}
                            <div className="pointer-events-none absolute right-6 top-6 text-6xl font-serif text-[#14532D]/8 transition-colors group-hover:text-[#14532D]/15">
                                &ldquo;
                            </div>

                            <div>
                                {/* Rating & Trip Tag Bar */}
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2320]/6 pb-4">
                                    {/* Star Rating */}
                                    <div className="flex items-center gap-1">
                                        {[...Array(t.rating)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className="h-4 w-4 fill-[#F97316]"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                        <span className="ml-1.5 text-xs font-semibold text-[#1F2320]">
                                            5.0
                                        </span>
                                    </div>

                                    {/* Trip Pill */}
                                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#14532D]/6 px-2.5 py-1 text-[11px] font-medium text-[#14532D]">
                                        <svg className="h-3 w-3 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                        </svg>
                                        {t.tripTag}
                                    </span>
                                </div>

                                {/* Key Highlight Headline */}
                                <h3 className="mt-5 text-base font-semibold text-[#1F2320]">
                                    &ldquo;{t.highlight}&rdquo;
                                </h3>

                                {/* Main Quote Content */}
                                <p className="mt-2.5 text-sm leading-relaxed text-[#1F2320]/70">
                                    {t.quote}
                                </p>
                            </div>

                            {/* Author Info & Avatar Footer */}
                            <div className="mt-8 flex items-center justify-between border-t border-[#1F2320]/6 pt-5">
                                <div className="flex items-center gap-3">
                                    {/* Avatar Image */}
                                    <img
                                        src={t.avatar}
                                        alt={t.author}
                                        className="h-11 w-11 rounded-full object-cover ring-2 ring-[#14532D]/15"
                                    />
                                    <div>
                                        <p className="text-sm font-semibold text-[#1F2320]">
                                            {t.author}
                                        </p>
                                        <p className="text-xs text-[#1F2320]/50">
                                            {t.location}
                                        </p>
                                    </div>
                                </div>

                                {t.savedAmount && (
                                    <span className="rounded-md border border-[#14532D]/15 bg-[#14532D]/5 px-2.5 py-1 text-[11px] font-semibold text-[#14532D]">
                                        {t.savedAmount}
                                    </span>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
