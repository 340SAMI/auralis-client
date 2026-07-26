"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ActivityLevel, TravelerType } from "@/types";

export interface DestinationCardProps {
  id?: string;
  _id?: string;
  title?: string;
  name?: string;
  city?: string;
  country?: string;
  location?: {
    city: string;
    country: string;
    region?: string;
  };
  image?: string;
  coverImage?: string;
  images?: string[];
  avgBudgetPerDay?: number;
  averageDailyCostUSD?: number;
  tags?: string[];
  categories?: string[];
  rating?: number;
  emoji?: string;
  slug?: string;
  activityLevel?: ActivityLevel;
  bestFor?: TravelerType[];
  className?: string;
}

export default function DestinationCard({
  id,
  _id,
  title,
  name,
  city,
  country,
  location,
  image,
  coverImage,
  images,
  avgBudgetPerDay,
  averageDailyCostUSD,
  tags,
  categories,
  rating = 4.8,
  emoji,
  slug,
  activityLevel,
  bestFor,
  className = "",
}: DestinationCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const destinationId = _id || id || "";
  const displayCity = city || location?.city || name || "";
  const displayCountry = country || location?.country || "";
  const displayTitle = title || name || (displayCity ? `${displayCity}, ${displayCountry}` : "Destination");
  const displayImage =
    image ||
    coverImage ||
    (images && images.length > 0 ? images[0] : null) ||
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80";

  const budget = avgBudgetPerDay ?? averageDailyCostUSD;
  const displayTags = (tags && tags.length > 0 ? tags : categories) || [];
  const destinationHref = `/destinations/${slug || destinationId}`;

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#14532D]/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#14532D]/10 ${className}`}
    >
      {/* ── Image container ── */}
      <div className="relative h-48 w-full overflow-hidden bg-[#14532D]/5 sm:h-52">
        <Image
          src={displayImage}
          alt={displayTitle}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Top Badges: Emoji / Rating / ActivityLevel / Bookmark */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {emoji ? (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-base shadow-xs backdrop-blur-md">
                {emoji}
              </span>
            ) : rating ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#1F2320] shadow-xs backdrop-blur-md">
                <svg
                  className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {rating.toFixed(1)}
              </span>
            ) : null}

            {activityLevel && (
              <span className="inline-flex items-center rounded-full bg-emerald-950/70 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 shadow-xs backdrop-blur-md capitalize">
                {activityLevel}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsSaved(!isSaved);
            }}
            aria-label="Save destination"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#1F2320] shadow-xs backdrop-blur-md transition-colors hover:bg-white active:scale-95"
          >
            <svg
              className={`h-4 w-4 transition-colors ${
                isSaved ? "fill-rose-500 text-rose-500" : "text-[#1F2320]/70"
              }`}
              fill={isSaved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>

        {/* Bottom Left on Image: City & Country */}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <p className="text-xs font-medium uppercase tracking-wider text-white/80">
            {displayCountry}
          </p>
          <h3 className="line-clamp-1 text-lg font-bold drop-shadow-xs">
            {displayCity || displayTitle}
          </h3>
        </div>
      </div>

      {/* ── Details section ── */}
      <div className="flex flex-1 flex-col justify-between p-4">
        {/* Rating, Tags and BestFor Badge */}
        <div>
          {displayTags.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {displayTags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#14532D]/6 px-2.5 py-0.5 text-[11px] font-medium text-[#14532D]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {bestFor && bestFor.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1">
              {bestFor.slice(0, 2).map((bf) => (
                <span
                  key={bf}
                  className="rounded-full border border-amber-500/30 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 capitalize"
                >
                  {bf}
                </span>
              ))}
            </div>
          )}

          {displayTitle !== displayCity && (
            <p className="line-clamp-2 text-xs leading-relaxed text-[#1F2320]/65">
              {displayTitle}
            </p>
          )}
        </div>

        {/* Card Footer: Price & Explore Link */}
        <div className="mt-4 flex items-center justify-between border-t border-[#1F2320]/8 pt-3">
          <div>
            {budget !== undefined ? (
              <p className="text-xs text-[#1F2320]/50">
                <span className="text-sm font-bold text-[#14532D]">${budget}</span>
                <span className="text-[10px]"> / day avg</span>
              </p>
            ) : (
              <span className="text-xs text-[#1F2320]/50">Flexible budget</span>
            )}
          </div>

          <Link
            href={destinationHref}
            className="inline-flex items-center gap-1 rounded-full bg-[#14532D] px-3 py-1.5 text-xs font-semibold text-[#FAFAF8] transition-all hover:bg-[#14532D]/90 active:scale-95"
          >
            Explore →
          </Link>
        </div>
      </div>
    </div>
  );
}
