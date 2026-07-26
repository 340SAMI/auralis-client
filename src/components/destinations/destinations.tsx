import { Destination } from "@/types";
import DestinationCard from "./DestinationCard";
import { fetchDestinations } from "@/lib/api/Destination";

// Server component — fetches directly from the database
async function getFeaturedDestinations(): Promise<Destination[]> {
    try {
        const result = await fetchDestinations({ limit: 4, sortBy: "popular" });
        return result.data || [];
    } catch (err) {
        console.error("Failed to fetch featured destinations:", err);
        return [];
    }
}

export default async function FeaturedDestinations() {
    const destinations = await getFeaturedDestinations();

    if (destinations.length === 0) {
        return null;
    }

    return (
        <section className="px-8 py-10 w-[80%] mx-auto md:px-12">
            <p className="text-[11px] uppercase tracking-wider text-[#1F2320]/45">Explore</p>
            <h2 className="mb-5 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1F2320]">
                Popular destinations
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {destinations.map((dest) => (
                    <DestinationCard
                        key={dest._id || dest.slug || dest.title}
                        _id={dest._id}
                        title={dest.title}
                        city={dest.location?.city}
                        country={dest.location?.country}
                        image={dest.images?.[0]}
                        avgBudgetPerDay={dest.avgBudgetPerDay}
                        tags={dest.tags}
                        rating={dest.rating}
                    />
                ))}
            </div>
        </section>
    );
}