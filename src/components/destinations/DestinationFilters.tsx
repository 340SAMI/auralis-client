"use client";

import React from "react";
import { Input } from "@/components/ui/Input";

export interface FiltersState {
  search: string;
  tags: string[];
  maxBudget: number;
  sortBy: string;
}

interface DestinationFiltersProps {
  filters: FiltersState;
  onChange: (newFilters: FiltersState) => void;
}

const AVAILABLE_TAGS = [
  "Beach",
  "Adventure",
  "Cultural",
  "Historic",
  "Nature",
  "City",
  "Romantic",
  "Luxury",
];

export function DestinationFilters({ filters, onChange }: DestinationFiltersProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, search: e.target.value });
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, maxBudget: Number(e.target.value) });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, sortBy: e.target.value });
  };

  const handleTagToggle = (tag: string) => {
    const isSelected = filters.tags.includes(tag);
    const newTags = isSelected
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    onChange({ ...filters, tags: newTags });
  };

  return (
    <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col gap-6 w-full">
      {/* Search Input */}
      <div>
        <label className="text-sm font-semibold text-zinc-300 block mb-2">Search</label>
        <Input
          placeholder="Search by city, country, or title..."
          value={filters.search}
          onChange={handleSearchChange}
          className="bg-zinc-950/60"
        />
      </div>

      {/* Budget Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-zinc-300">Max Budget</label>
          <span className="text-sm font-bold text-violet-400">${filters.maxBudget}/day</span>
        </div>
        <input
          type="range"
          min="50"
          max="500"
          step="10"
          value={filters.maxBudget}
          onChange={handleBudgetChange}
          className="w-full accent-violet-500 h-1.5 bg-zinc-800 rounded-lg cursor-pointer appearance-none"
        />
        <div className="flex justify-between text-[10px] text-zinc-500 mt-1.5 font-medium">
          <span>$50/day</span>
          <span>$500/day</span>
        </div>
      </div>

      {/* Sort Select */}
      <div>
        <label className="text-sm font-semibold text-zinc-300 block mb-2">Sort By</label>
        <select
          value={filters.sortBy}
          onChange={handleSortChange}
          className="w-full px-4 py-3 bg-zinc-950/60 border border-border text-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all text-sm"
        >
          <option value="rating_desc">Highest Rated</option>
          <option value="budget_asc">Lowest Budget</option>
          <option value="budget_desc">Highest Budget</option>
          <option value="title_asc">Name (A-Z)</option>
        </select>
      </div>

      {/* Tag Multi-Select */}
      <div>
        <label className="text-sm font-semibold text-zinc-300 block mb-2.5">Category Tags</label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_TAGS.map((tag) => {
            const isSelected = filters.tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagToggle(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  isSelected
                    ? "bg-violet-600/20 border-violet-500/50 text-violet-300"
                    : "bg-transparent border-white/5 text-zinc-400 hover:border-white/10 hover:text-white"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
