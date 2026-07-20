"use client";

import React from "react";
import Link from "next/link";
import { ItineraryDay } from "@/types/trip";
import { Badge } from "@/components/ui/Badge";

interface ItineraryViewProps {
  tripId: string;
  itinerary: ItineraryDay[];
}

export function ItineraryView({ tripId, itinerary }: ItineraryViewProps) {
  return (
    <div className="flex flex-col gap-8 w-full">
      {/* AI Advisor Entry CTA */}
      <div className="p-6 rounded-xl glass-panel border border-violet-500/20 bg-violet-600/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <h4 className="font-bold text-white text-base">Optimize with AI Travel Advisor</h4>
          <p className="text-zinc-400 text-xs max-w-md">
            Ask questions about hotel recommendations, transit, dining, or request a complete schedule rebuild.
          </p>
        </div>
        <Link
          href={`/chat?tripId=${tripId}`}
          className="whitespace-nowrap px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-semibold shadow-lg hover:shadow-violet-600/20 transition-all"
        >
          Ask AI About This Trip
        </Link>
      </div>

      {/* Timeline of Days */}
      {itinerary.length === 0 ? (
        <div className="text-center py-16 rounded-xl glass-panel border border-white/5 flex flex-col gap-2">
          <span className="text-3xl">📅</span>
          <h3 className="text-base font-bold text-zinc-300">No Itinerary Generated Yet</h3>
          <p className="text-zinc-500 text-xs max-w-xs mx-auto">
            Use the chat entry above to prompt our advisor to compile your custom daily travel routine.
          </p>
        </div>
      ) : (
        <div className="relative border-l border-white/10 pl-6 ml-3 flex flex-col gap-10">
          {itinerary.map((day) => (
            <div key={day.dayNumber} className="relative">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-violet-600 border-4 border-zinc-950 flex items-center justify-center" />

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">Day {day.dayNumber}</h3>
                  <Badge variant="secondary">
                    {new Date(day.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </Badge>
                </div>

                {/* Day's Activities list */}
                <div className="flex flex-col gap-3">
                  {day.activities.length === 0 ? (
                    <p className="text-zinc-500 text-xs italic">No activities planned for this day.</p>
                  ) : (
                    day.activities.map((act) => (
                      <div
                        key={act.id}
                        className="p-4 rounded-xl glass-panel border border-white/5 hover:border-white/10 transition-all flex flex-col gap-1"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-bold text-sm text-zinc-200">{act.title}</span>
                          {act.time && (
                            <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded font-semibold">
                              ⏰ {act.time}
                            </span>
                          )}
                        </div>
                        {act.description && (
                          <p className="text-xs text-zinc-400 leading-relaxed mt-1">
                            {act.description}
                          </p>
                        )}
                        <div className="flex gap-4 items-center mt-2 pt-2 border-t border-white/5 text-[10px] text-zinc-500">
                          {act.location && <span>📍 {act.location}</span>}
                          {act.cost !== undefined && (
                            <span className="text-violet-300 font-semibold">
                              💰 Est. Cost: ${act.cost}
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
