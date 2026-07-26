"use client";

export type SortOptionValue = "popular" | "rating" | "name" | "cost_asc" | "cost_desc";

interface SortDropdownProps {
  value?: SortOptionValue;
  onChange: (value: SortOptionValue) => void;
  className?: string;
}

const SORT_OPTIONS: { label: string; value: SortOptionValue }[] = [
  { label: "Most Popular", value: "popular" },
  { label: "Highest Rated", value: "rating" },
  { label: "Name (A-Z)", value: "name" },
  { label: "Price: Low to High", value: "cost_asc" },
  { label: "Price: High to Low", value: "cost_desc" },
];

export default function SortDropdown({
  value = "popular",
  onChange,
  className = "",
}: SortDropdownProps) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOptionValue)}
        className="w-full appearance-none rounded-xl border border-[#14532D]/15 bg-white py-2.5 pl-3.5 pr-9 text-sm font-medium text-[#1F2320] shadow-xs transition-all focus:border-[#14532D] focus:outline-hidden focus:ring-2 focus:ring-[#14532D]/10"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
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
  );
}
