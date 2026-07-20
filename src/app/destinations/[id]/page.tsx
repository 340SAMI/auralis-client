import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { AddReviewForm } from "@/components/destinations/AddReviewForm";
import { Destination } from "@/types/destination";

// Next.js extends fetch on the server, so we can fetch directly in Server Components
async function getDestinationDetail(id: string): Promise<Destination | null> {
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${BASE_URL}/api/destinations/${id}`, {
      next: { revalidate: 60 }, // cache for 60 seconds
    });
    if (!res.ok) return null;
    return res.json();
  } catch (e) {
    return null;
  }
}

// Mock details data for preview display if backend isn't loaded
const MOCK_DETAIL_FALLBACK: Record<string, Destination> = {
  "1": {
    _id: "1",
    title: "Amalfi Coast Hideaway",
    shortDescription: "Charming cliffside villages, turquoise waters, and terraced lemon groves along Italy's most scenic coastline.",
    longDescription: "Spanning the southern coast of the Sorrentine Peninsula, the Amalfi Coast is celebrated worldwide for its vertical landscape, pastel-colored fishing villages, and Mediterranean scenery. Spend your days climbing narrow stairways, touring terraced lemon orchards, dining on fresh seafood, and looking out over endless turquoise horizons.",
    images: ["https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80"],
    location: { city: "Positano", country: "Italy" },
    tags: ["Coastal", "Romantic", "Luxury", "Beach"],
    avgBudgetPerDay: 250,
    bestSeason: ["Summer", "Spring"],
    rating: 4.9,
    reviews: [
      { _id: "r1", userId: "u1", userName: "Marcus Aurelius", comment: "Breathtaking landscapes. Loved the lemon groves!", rating: 5, createdAt: "2026-07-15T12:00:00Z" },
      { _id: "r2", userId: "u2", userName: "Lucius Verus", comment: "Charming but crowded in mid-summer. Go in Spring.", rating: 4, createdAt: "2026-07-10T12:00:00Z" },
    ],
    createdAt: "",
    updatedAt: "",
  },
};

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let destination = await getDestinationDetail(id);

  // Fallback to mock object for UI preview if API doesn't exist
  if (!destination) {
    destination = MOCK_DETAIL_FALLBACK[id] || {
      _id: id,
      title: "Vibrant Tropical Paradise",
      shortDescription: "A beautiful coastal region with lush forests and sandy beaches.",
      longDescription: "This destination offers a perfect mix of relaxation and outdoor adventure. Guests can walk pristine shorelines, enjoy fresh local cuisine, explore ancient archaeological sites, and hike under dense tropical canopies. Ideal for couples, solo explorers, and family vacations alike.",
      images: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"],
      location: { city: "Generic City", country: "Paradise Island" },
      tags: ["Nature", "Beach", "Scenic"],
      avgBudgetPerDay: 150,
      bestSeason: ["Winter", "Spring"],
      rating: 4.5,
      reviews: [
        { _id: "r1", userId: "u1", userName: "Traveler Jane", comment: "Beautiful scenery and super friendly locals!", rating: 5, createdAt: "2026-07-12T10:00:00Z" }
      ],
      createdAt: "",
      updatedAt: "",
    };
  }

  const { title, longDescription, images, location, avgBudgetPerDay, rating, tags, reviews } = destination;
  const mainImage = images?.[0] || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in flex flex-col gap-10">
      {/* Back navigation */}
      <div>
        <Link href="/destinations" className="text-sm font-semibold text-zinc-400 hover:text-white transition-colors">
          &larr; Back to Destinations
        </Link>
      </div>

      {/* Hero Image / Title Banner */}
      <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-zinc-950 border border-white/5">
        <Image
          src={mainImage}
          alt={title}
          fill
          priority
          className="object-cover opacity-80"
          unoptimized
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.95)_10%,transparent_100%)]" />
        <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
              {location.city}, {location.country}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {title}
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="accent">${avgBudgetPerDay}/day</Badge>
            {rating > 0 && <Badge variant="primary">★ {rating.toFixed(1)} Rating</Badge>}
          </div>
        </div>
      </div>

      {/* Main Grid: Description + Sidebar Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Description & Reviews */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-white tracking-tight">Overview</h2>
            <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
              {longDescription || destination.shortDescription}
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </section>

          {/* Reviews List */}
          <section className="flex flex-col gap-6 border-t border-white/5 pt-8">
            <h2 className="text-xl font-bold text-white tracking-tight">Reviews ({reviews.length})</h2>
            <div className="flex flex-col gap-4">
              {reviews.length === 0 ? (
                <p className="text-zinc-500 text-sm italic">No reviews yet. Be the first to add one!</p>
              ) : (
                reviews.map((rev) => (
                  <div key={rev._id} className="p-5 rounded-xl glass-panel border border-white/5 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white text-sm">{rev.userName}</span>
                      <span className="text-amber-400 font-bold text-xs">{"★".repeat(rev.rating)}</span>
                    </div>
                    <p className="text-zinc-300 text-sm leading-relaxed">{rev.comment}</p>
                    <span className="text-[10px] text-zinc-500 font-medium">
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Review Submission Form */}
        <aside className="lg:col-span-1">
          {/* Note: This is an async action component inside server layout */}
          <div className="sticky top-24">
            <AddReviewForm destinationId={id} onSuccess={() => {}} />
          </div>
        </aside>
      </div>
    </main>
  );
}
