import React from "react";
import { Skeleton } from "@/components/ui/Skeleton";

export function DestinationSkeleton() {
  return (
    <div className="glass-panel rounded-xl overflow-hidden flex flex-col h-full border border-white/5">
      {/* Aspect Ratio block */}
      <Skeleton className="aspect-video w-full rounded-t-xl rounded-b-none" />
      
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-3 w-1/4" />
          <Skeleton className="h-5 w-3/4" />
        </div>
        <Skeleton className="h-10 w-full" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-5 w-12 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}
