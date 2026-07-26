"use client";

import { Dispatch, SetStateAction } from "react";
import {
  DestinationFilterParams,
  DestinationCategory,
  BudgetLevel,
  ActivityLevel,
  TravelerType,
  DestinationContinent,
} from "@/types";
import ContinentSelect from "@/components/ui/ContinentSelect";
import ChipMultiSelect from "@/components/ui/ChipMultiSelect";
import RangeSlider from "@/components/ui/RangeSlider";

interface DestinationFiltersProps {
  filters: DestinationFilterParams;
  setFilters: Dispatch<SetStateAction<DestinationFilterParams>>;
  className?: string;
}

const CATEGORY_OPTIONS: { label: string; value: DestinationCategory }[] = [
  { label: "Beach", value: "beach" },
  { label: "Mountain", value: "mountain" },
  { label: "Cultural", value: "cultural" },
  { label: "Historical", value: "historical" },
  { label: "Culinary", value: "culinary" },
  { label: "Adventure", value: "adventure" },
  { label: "Relaxation", value: "relaxation" },
  { label: "Urban", value: "urban" },
  { label: "Nature", value: "nature" },
  { label: "Nightlife", value: "nightlife" },
  { label: "Romantic", value: "romantic" },
  { label: "Family Friendly", value: "family-friendly" },
  { label: "Eco Tourism", value: "eco-tourism" },
];

const BUDGET_OPTIONS: { label: string; value: BudgetLevel }[] = [
  { label: "Budget", value: "budget" },
  { label: "Moderate", value: "moderate" },
  { label: "Luxury", value: "luxury" },
  { label: "Ultra Luxury", value: "ultra-luxury" },
];

const ACTIVITY_OPTIONS: { label: string; value: ActivityLevel }[] = [
  { label: "Relaxed", value: "relaxed" },
  { label: "Moderate", value: "moderate" },
  { label: "Active", value: "active" },
  { label: "Strenuous", value: "strenuous" },
];

const TRAVELER_OPTIONS: { label: string; value: TravelerType }[] = [
  { label: "Solo", value: "solo" },
  { label: "Couples", value: "couples" },
  { label: "Families", value: "families" },
  { label: "Friends Group", value: "friends-group" },
  { label: "Backpackers", value: "backpackers" },
  { label: "Luxury Travelers", value: "luxury-travelers" },
];

export default function DestinationFilters({
  filters,
  setFilters,
  className = "",
}: DestinationFiltersProps) {
  const hasActiveFilters = Boolean(
    filters.continent ||
    (filters.categories && filters.categories.length > 0) ||
    (filters.budgetLevel && filters.budgetLevel.length > 0) ||
    (filters.activityLevel && filters.activityLevel.length > 0) ||
    (filters.bestFor && filters.bestFor.length > 0) ||
    filters.minRating ||
    filters.minDuration ||
    filters.maxDuration
  );

  const resetAllFilters = () => {
    setFilters((prev) => ({
      search: prev.search,
      sortBy: prev.sortBy,
      page: 1,
      limit: prev.limit,
    }));
  };

  return (
    <aside className={`space-y-6 rounded-2xl border border-[#14532D]/10 bg-white p-5 shadow-xs ${className}`}>
      {/* Filters Header */}
      <div className="flex items-center justify-between border-b border-[#1F2320]/8 pb-4">
        <h2 className="flex items-center gap-2 font-semibold text-[#1F2320]">
          <svg className="h-4 w-4 text-[#14532D]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 20.3a1 1 0 001.35 1.35l2.69-.62C9.93 21.26 10.94 21 12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9z" />
          </svg>
          Filters
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs font-semibold text-[#14532D] hover:underline"
          >
            Reset All
          </button>
        )}
      </div>

      {/* Continent Select */}
      <ContinentSelect
        value={filters.continent}
        onChange={(continent?: DestinationContinent) =>
          setFilters((prev) => ({ ...prev, continent, page: 1 }))
        }
      />

      {/* Categories */}
      <ChipMultiSelect
        label="Categories"
        options={CATEGORY_OPTIONS}
        selected={filters.categories || []}
        onChange={(categories) =>
          setFilters((prev) => ({
            ...prev,
            categories: categories as DestinationCategory[],
            page: 1,
          }))
        }
      />

      {/* Budget Level */}
      <ChipMultiSelect
        label="Budget Level"
        options={BUDGET_OPTIONS}
        selected={filters.budgetLevel || []}
        onChange={(budgetLevel) =>
          setFilters((prev) => ({
            ...prev,
            budgetLevel: budgetLevel as BudgetLevel[],
            page: 1,
          }))
        }
      />

      {/* Activity Level */}
      <ChipMultiSelect
        label="Activity Level"
        options={ACTIVITY_OPTIONS}
        selected={filters.activityLevel || []}
        onChange={(activityLevel) =>
          setFilters((prev) => ({
            ...prev,
            activityLevel: activityLevel as ActivityLevel[],
            page: 1,
          }))
        }
      />

      {/* Traveler Type (Best For) */}
      <ChipMultiSelect
        label="Best For"
        options={TRAVELER_OPTIONS}
        selected={filters.bestFor || []}
        onChange={(bestFor) =>
          setFilters((prev) => ({
            ...prev,
            bestFor: bestFor as TravelerType[],
            page: 1,
          }))
        }
      />

      {/* Duration Range */}
      <RangeSlider
        label="Duration Range"
        min={1}
        max={30}
        unit="days"
        value={{ min: filters.minDuration, max: filters.maxDuration }}
        onChange={({ min, max }) =>
          setFilters((prev) => ({
            ...prev,
            minDuration: min,
            maxDuration: max,
            page: 1,
          }))
        }
      />
    </aside>
  );
}
