"use client";

import { useState, useEffect } from "react";
import { DestinationFilterParams, PaginatedDestinations } from "@/types";
import { fetchDestinations } from "@/lib/api/Destination";
import SearchInput from "@/components/ui/SearchInput";
import SortDropdown, { SortOptionValue } from "@/components/ui/SortDropdown";
import Pagination from "@/components/ui/Pagination";
import DestinationFilters from "@/components/destinations/DestinationFilters";
import DestinationGrid from "@/components/destinations/DestinationGrid";

export default function DestinationsExplorePage() {
  const [filters, setFilters] = useState<DestinationFilterParams>({
    page: 1,
    limit: 9,
    sortBy: "popular",
  });

  const [result, setResult] = useState<PaginatedDestinations | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    async function loadDestinations() {
      setLoading(true);
      try {
        const data = await fetchDestinations(filters);
        if (isMounted) {
          setResult(data);
        }
      } catch (err) {
        console.error("Failed to fetch destinations:", err);
        if (isMounted) {
          setResult(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDestinations();

    return () => {
      isMounted = false;
    };
  }, [filters]);

  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#FAFAF8] pb-24 pt-8">
      {/* Hero Header Section */}
      <section className="px-6 pb-8 pt-4 text-center md:px-12">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            Explore Destinations
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#1F2320] sm:text-5xl">
            Find Your Next Destination
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#1F2320]/60 sm:text-base">
            Browse through curated travel locations or filter by continent, budget, and travel preferences.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Control Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#14532D]/10 bg-white p-4 shadow-xs">
          <SearchInput
            value={filters.search || ""}
            onChange={(search) => setFilters((prev) => ({ ...prev, search, page: 1 }))}
            placeholder="Search by destination name, city, or title..."
          />

          <div className="flex items-center gap-3">
            {/* Mobile Filter Toggle */}
            <button
              type="button"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#14532D]/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1F2320] shadow-xs hover:bg-[#14532D]/5 lg:hidden"
            >
              <svg className="h-4 w-4 text-[#14532D]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0m-9.75 0h9.75" />
              </svg>
              Filters
            </button>

            {/* Sort Dropdown */}
            <SortDropdown
              value={(filters.sortBy as SortOptionValue) || "popular"}
              onChange={(sortBy) => setFilters((prev) => ({ ...prev, sortBy, page: 1 }))}
              className="w-48"
            />
          </div>
        </div>

        {/* Content Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <DestinationFilters filters={filters} setFilters={setFilters} />
          </div>

          {/* Mobile Filters Panel */}
          {showMobileFilters && (
            <div className="col-span-1 lg:hidden mb-4">
              <DestinationFilters filters={filters} setFilters={setFilters} />
            </div>
          )}

          {/* Main Grid Area */}
          <div className="lg:col-span-3 space-y-8">
            <DestinationGrid
              destinations={result?.data}
              loading={loading}
              skeletonCount={filters.limit || 9}
            />

            {/* Pagination Controls */}
            {result && result.totalPages > 1 && (
              <Pagination
                page={result.page || filters.page || 1}
                totalPages={result.totalPages}
                hasMore={result.hasMore}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
