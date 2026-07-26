"use client";

import { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";

interface SearchInputProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  delay?: number;
}

export default function SearchInput({
  value = "",
  onChange,
  placeholder = "Search destinations...",
  className = "",
  delay = 300,
}: SearchInputProps) {
  const [term, setTerm] = useState(value);
  const debouncedTerm = useDebounce(term, delay);

  // Sync internal state when external value changes (e.g. filter clear/reset)
  useEffect(() => {
    setTerm(value);
  }, [value]);

  // Trigger parent update on debounced change
  useEffect(() => {
    if (debouncedTerm !== value) {
      onChange(debouncedTerm);
    }
  }, [debouncedTerm]);

  return (
    <div className={`relative flex-1 ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
        <svg
          className="h-4 w-4 text-[#1F2320]/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
      </div>
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#14532D]/15 bg-white py-2.5 pl-10 pr-9 text-sm text-[#1F2320] placeholder-[#1F2320]/40 shadow-xs transition-all focus:border-[#14532D] focus:outline-hidden focus:ring-2 focus:ring-[#14532D]/10"
      />
      {term && (
        <button
          type="button"
          onClick={() => {
            setTerm("");
            onChange("");
          }}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#1F2320]/40 hover:text-[#1F2320]/70"
          aria-label="Clear search"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
