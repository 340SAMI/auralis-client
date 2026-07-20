import React from "react";
import Link from "next/link";
import { Trip } from "@/types/trip";
import { Badge } from "@/components/ui/Badge";

interface TripCardProps {
  trip: Trip;
  onDelete?: (id: string) => void;
}

export function TripCard({ trip, onDelete }: TripCardProps) {
  const { _id, title, startDate, endDate, budget, status, destinationIds } = trip;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const statusVariants: Record<string, "primary" | "success" | "warning"> = {
    planning: "primary",
    confirmed: "success",
    completed: "warning",
  };

  return (
    <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col justify-between gap-4 h-full relative overflow-hidden group">
      {/* Glow highlight */}
      <div className="absolute top-0 left-0 w-1.5 h-full bg-violet-600" />

      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-start">
          <Badge variant={statusVariants[status] || "secondary"} className="capitalize">
            {status}
          </Badge>
          <span className="text-[10px] font-bold text-zinc-500 tracking-wider">
            {destinationIds.length} DESTINATION{destinationIds.length !== 1 ? "S" : ""}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors mt-1">
          {title}
        </h3>

        <p className="text-xs text-zinc-400 font-medium">
          📅 {formatDate(startDate)} &mdash; {formatDate(endDate)}
        </p>

        <p className="text-xs text-zinc-400 font-medium mt-1">
          💰 Budget Allocation: <span className="text-violet-300 font-bold">${budget}</span>
        </p>
      </div>

      <div className="flex gap-3 border-t border-white/5 pt-4 mt-2">
        <Link
          href={`/trips/${_id}`}
          className="flex-1 text-center py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-semibold border border-white/5 transition-all"
        >
          View Itinerary
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(_id)}
            className="px-3 py-2 border border-red-500/10 text-red-400 hover:bg-red-500/10 hover:border-red-500/20 rounded-lg text-xs font-semibold transition-all"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
