"use client";

import React, { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion() {
  const faqs: FaqItem[] = [
    {
      question: "How does the AI itinerary planning work?",
      answer: "Our AI Advisor analyzes your selected destinations, trip length, interests, and budget to generate a logically sequenced day-by-day scheduler. It lists attractions, suggested times, estimated costs, and transportation recommendations.",
    },
    {
      question: "Can I collaborate on itineraries with friends?",
      answer: "Yes! Once you create a trip, you can invite others to view or co-edit the itinerary. All changes sync in real-time, allowing groups to vote on dining, activities, and hotel stays.",
    },
    {
      question: "How are the budget numbers calculated?",
      answer: "Budget estimates are computed based on average cost profiles for each destination (budget, moderate, and luxury ranges). Our system pulls typical costs for lodging, dining, and transit options to keep you on track.",
    },
    {
      question: "Can I use Auralis offline while traveling?",
      answer: "You can download your complete day-by-day itinerary details, hotel vouchers, and maps. Once offline, you can view your schedule from any mobile device without an active internet connection.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (idx: number) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 px-4 max-w-3xl mx-auto w-full">
      <div className="text-center flex flex-col items-center gap-2 mb-12">
        <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
          FAQ
        </span>
        <h2 className="text-3xl font-bold text-white tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-xl glass-panel border border-white/5 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleIndex(idx)}
                className="w-full flex items-center justify-between p-5 text-left font-medium text-white hover:bg-white/5 transition-colors focus:outline-none"
              >
                <span>{faq.question}</span>
                <span className={`text-xl text-zinc-400 transform transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? "max-h-40 border-t border-white/5 p-5 text-zinc-400" : "max-h-0"
                }`}
              >
                <p className="text-sm leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
