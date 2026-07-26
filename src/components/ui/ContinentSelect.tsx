"use client";

import { DestinationContinent } from "@/types";

interface ContinentSelectProps {
  value?: DestinationContinent;
  onChange: (value?: DestinationContinent) => void;
  className?: string;
}

const CONTINENTS: DestinationContinent[] = [
  "Africa",
  "Antarctica",
  "Asia",
  "Europe",
  "North America",
  "Oceania",
  "South America",
];

export default function ContinentSelect({
  value,
  onChange,
  className = "",
}: ContinentSelectProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="text-xs font-semibold uppercase tracking-wider text-[#1F2320]/60">
        Continent
      </label>
      <div className="relative">
        <select
          value={value || ""}
          onChange={(e) => onChange(e.target.value ? (e.target.value as DestinationContinent) : undefined)}
          className="w-full appearance-none rounded-xl border border-[#14532D]/15 bg-white py-2 pl-3 pr-8 text-sm text-[#1F2320] shadow-xs transition-all focus:border-[#14532D] focus:outline-hidden focus:ring-2 focus:ring-[#14532D]/10"
        >
          <option value="">All Continents</option>
          {CONTINENTS.map((cont) => (
            <option key={cont} value={cont}>
              {cont}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <svg
            className="h-4 w-4 text-[#1F2320]/50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
