"use client";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasMore?: boolean;
  className?: string;
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  hasMore = false,
  className = "",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Generate page numbers array with potential ellipses
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("...");

      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (page < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <nav
      className={`flex items-center justify-center gap-1.5 py-6 ${className}`}
      aria-label="Pagination"
    >
      {/* Previous Button */}
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="inline-flex h-9 items-center justify-center rounded-xl border border-[#14532D]/15 bg-white px-3 text-xs font-semibold text-[#1F2320] shadow-xs transition-all hover:bg-[#14532D]/5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        ← Prev
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {getPageNumbers().map((p, idx) =>
          typeof p === "number" ? (
            <button
              key={idx}
              type="button"
              onClick={() => onPageChange(p)}
              className={`flex h-9 w-9 items-center justify-center rounded-xl text-xs font-semibold transition-all ${
                page === p
                  ? "bg-[#14532D] text-[#FAFAF8] shadow-xs"
                  : "border border-transparent bg-white text-[#1F2320]/70 hover:border-[#14532D]/15 hover:bg-[#14532D]/5"
              }`}
            >
              {p}
            </button>
          ) : (
            <span key={idx} className="px-1 text-xs text-[#1F2320]/40">
              {p}
            </span>
          )
        )}
      </div>

      {/* Next Button */}
      <button
        type="button"
        disabled={page >= totalPages && !hasMore}
        onClick={() => onPageChange(page + 1)}
        className="inline-flex h-9 items-center justify-center rounded-xl border border-[#14532D]/15 bg-white px-3 text-xs font-semibold text-[#1F2320] shadow-xs transition-all hover:bg-[#14532D]/5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next →
      </button>
    </nav>
  );
}
