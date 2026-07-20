import React from "react";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata = {
  title: "Frequently Asked Questions | Auralis",
  description: "Find quick answers to common questions about Auralis travel planning features.",
};

export default function FaqPage() {
  return (
    <main className="py-12 flex flex-col gap-6 items-center">
      <div className="w-full max-w-3xl px-4 flex flex-col gap-2 text-center mt-8">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Help Center</h1>
        <p className="text-zinc-400">
          Everything you need to know about setting up trips, budget thresholds, and sharing itineraries.
        </p>
      </div>
      <FaqAccordion />
    </main>
  );
}
