import React from "react";
import { Destination } from "@/types/destination";
import { DestinationCard } from "@/components/destinations/DestinationCard";

interface FeaturedDestinationsProps {
  destinations?: Destination[];
}

const MOCK_DESTINATIONS: Destination[] = [
  {
    _id: "1",
    title: "Amalfi Coast Hideaway",
    shortDescription: "Charming cliffside villages, turquoise waters, and terraced lemon groves along Italy's most scenic coastline.",
    images: ["https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80"],
    location: { city: "Positano", country: "Italy" },
    tags: ["Coastal", "Romantic", "Luxury"],
    avgBudgetPerDay: 250,
    bestSeason: ["Summer", "Spring"],
    rating: 4.9,
    reviews: [],
    createdAt: "",
    updatedAt: "",
  },
  {
    _id: "2",
    title: "Kyoto Temple Walkway",
    shortDescription: "Tranquil bamboo forests, golden temples, and traditional tea ceremonies in Japan's cultural heart.",
    images: ["https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"],
    location: { city: "Kyoto", country: "Japan" },
    tags: ["Cultural", "Historical", "Nature"],
    avgBudgetPerDay: 180,
    bestSeason: ["Spring", "Autumn"],
    rating: 4.8,
    reviews: [],
    createdAt: "",
    updatedAt: "",
  },
  {
    _id: "3",
    title: "Santorini Sunset Vista",
    shortDescription: "Iconic white-washed buildings, blue domes, and breathtaking volcanic caldera views in the Aegean Sea.",
    images: ["https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80"],
    location: { city: "Oia", country: "Greece" },
    tags: ["Island", "Scenic", "Relaxing"],
    avgBudgetPerDay: 220,
    bestSeason: ["Summer", "Autumn"],
    rating: 4.7,
    reviews: [],
    createdAt: "",
    updatedAt: "",
  },
];

export function FeaturedDestinations({ destinations = MOCK_DESTINATIONS }: FeaturedDestinationsProps) {
  const displayList = destinations.length > 0 ? destinations.slice(0, 3) : MOCK_DESTINATIONS;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
            Handpicked
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Popular Destinations
          </h2>
        </div>
        <p className="text-zinc-400 max-w-md">
          Explore our community's favorite spots, vetted for scenery, accessibility, and unique cultural highlights.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayList.map((dest) => (
          <div key={dest._id} className="h-full">
            <DestinationCard destination={dest} />
          </div>
        ))}
      </div>
    </section>
  );
}
