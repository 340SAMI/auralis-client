"use client";

import React, { useState, useEffect } from "react";
import { DestinationFilters, FiltersState } from "@/components/destinations/DestinationFilters";
import { DestinationGrid } from "@/components/destinations/DestinationGrid";
import { useDebounce } from "@/hooks/useDebounce";
import { publicFetch } from "@/lib/publicFetch";
import { Destination } from "@/types/destination";

export default function ExplorePage() {
  const [filters, setFilters] = useState<FiltersState>({
    search: "",
    tags: [],
    maxBudget: 500,
    sortBy: "rating_desc",
  });

  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(filters.search, 400);
  const debouncedBudget = useDebounce(filters.maxBudget, 400);

  useEffect(() => {
    const fetchDestinationsList = async () => {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();
      if (debouncedSearch) params.append("search", debouncedSearch);
      if (filters.tags.length > 0) params.append("tags", filters.tags.join(","));
      params.append("maxBudget", String(debouncedBudget));
      params.append("sortBy", filters.sortBy);

      try {
        const data = await publicFetch<Destination[]>(`/api/destinations?${params.toString()}`);
        setDestinations(data);
      } catch (err: any) {
        // Fallback for visual mock demo if backend is not running yet
        console.warn("Using mock destinations due to fetch error:", err.message);
        
        // Mock data to ensure page displays beautifully
        const MOCK_DB: Destination[] = [
          {
            _id: "1",
            title: "Amalfi Coast Hideaway",
            shortDescription: "Charming cliffside villages, turquoise waters, and terraced lemon groves along Italy's most scenic coastline.",
            images: ["https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80"],
            location: { city: "Positano", country: "Italy" },
            tags: ["Coastal", "Romantic", "Luxury", "Beach"],
            avgBudgetPerDay: 250,
            bestSeason: ["Summer"],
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
            location: { city: "Ky Kyoto", country: "Japan" },
            tags: ["Cultural", "Historical", "Nature"],
            avgBudgetPerDay: 180,
            bestSeason: ["Autumn", "Spring"],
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
            tags: ["Island", "Scenic", "Relaxing", "Romantic"],
            avgBudgetPerDay: 220,
            bestSeason: ["Summer"],
            rating: 4.7,
            reviews: [],
            createdAt: "",
            updatedAt: "",
          },
          {
            _id: "4",
            title: "Swiss Alps Adventure",
            shortDescription: "Snow-capped peaks, alpine trails, and mountain huts ideal for snow sports and active trekking.",
            images: ["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80"],
            location: { city: "Zermatt", country: "Switzerland" },
            tags: ["Adventure", "Nature"],
            avgBudgetPerDay: 290,
            bestSeason: ["Winter", "Summer"],
            rating: 4.9,
            reviews: [],
            createdAt: "",
            updatedAt: "",
          },
          {
            _id: "5",
            title: "Reykjavík Northern Lights",
            shortDescription: "Geothermal pools, active craters, and spectacular sights of the Aurora Borealis in Iceland.",
            images: ["https://images.unsplash.com/photo-1504893524553-ac55fce698be?auto=format&fit=crop&w=600&q=80"],
            location: { city: "Reykjavík", country: "Iceland" },
            tags: ["Nature", "Scenic", "Adventure"],
            avgBudgetPerDay: 320,
            bestSeason: ["Winter"],
            rating: 4.6,
            reviews: [],
            createdAt: "",
            updatedAt: "",
          },
          {
            _id: "6",
            title: "Tulum Ruins & Coast",
            shortDescription: "Ancient Mayan fortresses towering over white sands and bright green ocean waves.",
            images: ["https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=600&q=80"],
            location: { city: "Tulum", country: "Mexico" },
            tags: ["Beach", "Historic", "Cultural"],
            avgBudgetPerDay: 130,
            bestSeason: ["Winter", "Spring"],
            rating: 4.5,
            reviews: [],
            createdAt: "",
            updatedAt: "",
          },
        ];

        // Apply simple client filters to mock DB
        const filtered = MOCK_DB.filter((item) => {
          const matchSearch =
            !debouncedSearch ||
            item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            item.location.city.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            item.location.country.toLowerCase().includes(debouncedSearch.toLowerCase());

          const matchTags =
            filters.tags.length === 0 ||
            filters.tags.every((t) => item.tags.includes(t));

          const matchBudget = item.avgBudgetPerDay <= debouncedBudget;

          return matchSearch && matchTags && matchBudget;
        }).sort((a, b) => {
          if (filters.sortBy === "budget_asc") return a.avgBudgetPerDay - b.avgBudgetPerDay;
          if (filters.sortBy === "budget_desc") return b.avgBudgetPerDay - a.avgBudgetPerDay;
          if (filters.sortBy === "title_asc") return a.title.localeCompare(b.title);
          return b.rating - a.rating;
        });

        setDestinations(filtered);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinationsList();
  }, [debouncedSearch, filters.tags, debouncedBudget, filters.sortBy]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Explore Destinations</h1>
        <p className="text-zinc-400 max-w-xl">
          Browse vetted locations worldwide. Filter by category interests, daily budget range, or search for titles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Filters column */}
        <aside className="lg:col-span-1">
          <DestinationFilters filters={filters} onChange={setFilters} />
        </aside>

        {/* Results grid column */}
        <div className="lg:col-span-3">
          <DestinationGrid destinations={destinations} loading={loading} />
        </div>
      </div>
    </main>
  );
}
