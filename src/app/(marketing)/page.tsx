import React from "react";
import { Hero } from "@/components/home/Hero";
import { FeaturedDestinations } from "@/components/home/FeaturedDestinations";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturesGrid } from "@/components/home/FeaturesGrid";
import { StatsSection } from "@/components/home/StatsSection";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import Link from "next/link";

// Server Component homepage
export default async function HomePage() {
  // Pulling 4 featured destinations server-side could go here in the future
  // const featured = await getFeaturedDestinations();

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <FeaturedDestinations />
      <HowItWorks />
      <FeaturesGrid />
      <StatsSection />
      <Testimonials />
      <FaqAccordion />

      {/* CTA Section */}
      <section className="py-20 px-4 text-center max-w-4xl mx-auto w-full border-t border-white/5 flex flex-col items-center gap-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Ready to Start Your Next Adventure?
        </h2>
        <p className="text-zinc-400 text-base max-w-lg leading-relaxed">
          Create a free account to customize your first trip itinerary using our AI advisor tool.
        </p>
        <Link
          href="/register"
          className="flex h-12 items-center justify-center bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 rounded-lg shadow-lg hover:shadow-violet-600/20 active:scale-95 transition-all"
        >
          Sign Up Now
        </Link>
      </section>

      <Newsletter />
    </div>
  );
}
