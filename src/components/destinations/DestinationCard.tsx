import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Destination } from "@/types/destination";
import { Badge } from "@/components/ui/Badge";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const { _id, title, shortDescription, images, location, avgBudgetPerDay, rating, tags } = destination;
  
  // High quality Unsplash placeholder if none specified to satisfy visual excellence rules
  const mainImage = images?.[0] || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80";

  return (
    <Link href={`/destinations/${_id}`} className="group block h-full">
      <div className="glass-panel glass-panel-hover rounded-xl overflow-hidden flex flex-col h-full">
        {/* Image wrapper */}
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
          <Image
            src={mainImage}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />
          
          <div className="absolute top-3 right-3 flex flex-wrap gap-1">
            <Badge variant="accent">${avgBudgetPerDay}/day</Badge>
          </div>
          
          {rating > 0 && (
            <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-xs font-semibold text-amber-400 flex items-center gap-1 border border-white/5">
              ★ {rating.toFixed(1)}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5 flex flex-col flex-1 gap-2">
          <div className="flex flex-col">
            <span className="text-xs text-zinc-400 font-medium tracking-wide uppercase">
              {location.city}, {location.country}
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-violet-400 transition-colors mt-0.5">
              {title}
            </h3>
          </div>

          <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed flex-1">
            {shortDescription}
          </p>

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-[10px] uppercase font-bold tracking-wider">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
