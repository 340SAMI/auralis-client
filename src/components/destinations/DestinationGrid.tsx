"use client";

import { Destination } from "@/types";
import DestinationCard from "./DestinationCard";
import DestinationSkeleton from "./DestinationSkeleton";

interface DestinationGridProps {
  destinations?: Destination[];
  loading?: boolean;
  skeletonCount?: number;
}

export default function DestinationGrid({
  destinations = [],
  loading = false,
  skeletonCount = 6,
}: DestinationGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <DestinationSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!destinations || destinations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#14532D]/20 bg-white py-16 px-6 text-center shadow-xs">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#14532D]/10 text-2xl">
          🗺️
        </div>
        <h3 className="mt-4 text-lg font-semibold text-[#1F2320]">No destinations found</h3>
        <p className="mt-1 text-xs text-[#1F2320]/60 max-w-sm">
          We couldn't find any destinations matching your criteria. Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((dest, idx) => (
        <DestinationCard
          key={dest._id || dest.slug || idx}
          _id={dest._id}
          slug={dest.slug}
          title={dest.title}
          name={dest.name}
          city={dest.city}
          country={dest.country}
          location={dest.location}
          image={dest.image}
          coverImage={dest.coverImage}
          images={dest.images}
          avgBudgetPerDay={dest.avgBudgetPerDay}
          averageDailyCostUSD={dest.averageDailyCostUSD}
          tags={dest.tags}
          categories={dest.categories}
          rating={dest.rating}
          emoji={dest.emoji}
        />
      ))}
    </div>
  );
}
