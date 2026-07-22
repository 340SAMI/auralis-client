import FeaturedDestinations from "@/components/destinations/destinations";
import DestinationCard from "@/components/destinations/DestinationCard";
import { SAMPLE_DESTINATIONS } from "@/components/destinations/sampleDestinations";

export default function DestinationsPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF8] pb-24 pt-8">
      {/* Hero / Header Section */}
      <section className="px-6 py-12 text-center md:px-12">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/6 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            Explore the World
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#1F2320] sm:text-5xl">
            Find Your Next Destination
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#1F2320]/60">
            Browse through curated travel locations or let our AI generate a custom itinerary based on your preferences.
          </p>
        </div>
      </section>
    </main>
  );
}
