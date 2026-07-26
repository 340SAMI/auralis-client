"use client";

export default function DestinationSkeleton() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-[#14532D]/10 bg-white shadow-xs">
      {/* Image Skeleton */}
      <div className="h-48 w-full bg-slate-200 sm:h-52" />

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
        <div className="space-y-2">
          {/* Tags Skeleton */}
          <div className="flex gap-2">
            <div className="h-4 w-16 rounded-full bg-slate-200" />
            <div className="h-4 w-20 rounded-full bg-slate-200" />
          </div>
          {/* Title Skeleton */}
          <div className="h-5 w-3/4 rounded-md bg-slate-200" />
          <div className="h-3 w-1/2 rounded-md bg-slate-200" />
        </div>

        {/* Footer Skeleton */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="h-4 w-20 rounded-md bg-slate-200" />
          <div className="h-7 w-20 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
