"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FaqItem {
    id: string;
    question: string;
    answer: string;
    category?: string;
}

const FAQS: FaqItem[] = [
    {
        id: "faq-1",
        question: "How does Auralis generate custom trip itineraries?",
        answer:
            "Auralis uses AI models trained on global travel logistics, route optimization, local transit schedules, and live destination data. Simply describe your ideal trip in natural language, and our system synthesizes a complete day-by-day plan with stays, activities, and budget estimates in seconds.",
        category: "General",
    },
    {
        id: "faq-2",
        question: "Can I edit or customize the itinerary after it's created?",
        answer:
            "Yes! Every activity, hotel recommendation, and daily route is fully interactive. You can swap activities, adjust duration, change budgets, or ask our AI assistant to re-balance a specific day with a single prompt.",
        category: "Customization",
    },
    {
        id: "faq-3",
        question: "How accurate are the budget and cost estimations?",
        answer:
            "Our pricing engine cross-references historical seasonal data, current market averages, and local cost indices across 120+ countries. We provide estimates for accommodation, food, transit, and entry fees with a ~5% average tolerance.",
        category: "Pricing & Budget",
    },
    {
        id: "faq-4",
        question: "Can I export my itinerary for offline access or mobile calendars?",
        answer:
            "Absolutely. You can download your complete itinerary as an offline PDF with embedded maps, export event schedules directly to Google Calendar or Apple Calendar, or share a live link with your travel partners.",
        category: "Export & Sharing",
    },
    {
        id: "faq-5",
        question: "Is Auralis free to use?",
        answer:
            "Auralis offers free trip planning for all users. You can generate, customize, and save itineraries at no cost. We also offer Auralis Pro for travelers who want real-time price change alerts, offline interactive map downloads, and priority AI generation.",
        category: "Pricing & Budget",
    },
];

export default function FaqAccordion() {
    const [openId, setOpenId] = useState<string | null>("faq-1");

    const toggleFaq = (id: string) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section className="relative overflow-hidden bg-[#FAFAF8] py-20 md:py-28">
            {/* Soft Ambient Background Orbs */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-1/2 top-0 h-[380px] w-[500px] -translate-x-1/2 rounded-full bg-[#14532D]/4 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-4xl px-6 md:px-12">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/6 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                        Got Questions?
                    </span>
                    <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl font-bold tracking-tight text-[#1F2320] sm:text-4xl">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#1F2320]/65">
                        Everything you need to know about planning trips with Auralis.
                    </p>
                </div>

                {/* FAQ Accordion List */}
                <div className="mt-12 space-y-4">
                    {FAQS.map((faq) => {
                        const isOpen = openId === faq.id;

                        return (
                            <div
                                key={faq.id}
                                className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                                    isOpen
                                        ? "border-[#14532D]/30 bg-white shadow-md ring-1 ring-[#14532D]/10"
                                        : "border-[#14532D]/10 bg-white/70 hover:border-[#14532D]/20 hover:bg-white"
                                }`}
                            >
                                <button
                                    onClick={() => toggleFaq(faq.id)}
                                    className="flex w-full items-center justify-between gap-4 p-6 text-left focus:outline-none"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-base font-semibold text-[#1F2320] group-hover:text-[#14532D] transition-colors">
                                        {faq.question}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                        transition={{ duration: 0.25, ease: "easeInOut" }}
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                                            isOpen
                                                ? "bg-[#14532D] text-white"
                                                : "bg-[#14532D]/8 text-[#14532D] group-hover:bg-[#14532D]/15"
                                        }`}
                                    >
                                        <svg
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2.2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </motion.div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="content"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <div className="border-t border-[#1F2320]/6 px-6 pb-6 pt-4 text-sm leading-relaxed text-[#1F2320]/70">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

                {/* Help Contact Banner */}
                <div className="mt-12 text-center">
                    <p className="text-xs text-[#1F2320]/60">
                        Have more questions?{" "}
                        <a
                            href="mailto:support@auralis.app"
                            className="font-medium text-[#14532D] underline decoration-[#14532D]/30 underline-offset-4 hover:decoration-[#14532D]"
                        >
                            Reach out to our travel support team
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}
