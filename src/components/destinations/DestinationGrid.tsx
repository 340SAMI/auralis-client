import React from "react";
import { Destination } from "@/types/destination";
import { DestinationCard } from "./DestinationCard";
import { DestinationSkeleton } from "./DestinationSkeleton";

interface DestinationGridProps {
  destinations: Destination[];
  loading: boolean;
}

export function DestinationGrid({ destinations, loading }: DestinationGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse-slow">
        {Array.from({ length: 6 }).map((_, idx) => (
          <DestinationSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (destinations.length === 0) {
    return (
      <div className="text-center py-16 rounded-xl glass-panel border border-white/5 flex flex-col gap-3">
        <span className="text-4xl text-zinc-500">🔍</span>
        <h3 className="text-lg font-bold text-white">No Destinations Found</h3>
        <p className="text-zinc-400 text-sm max-w-xs mx-auto">
          Try expanding your search query or loosening your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {destinations.map((dest) => (
        <DestinationCard key={dest._id} destination={dest} />
      ))}
    </div>
  );
}
