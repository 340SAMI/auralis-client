import { Destination } from "@/types";
import DestinationCard from "./DestinationCard";
import { SAMPLE_DESTINATIONS } from "./sampleDestinations";


// Server component — fetches directly, no client state needed for a static featured list
async function getFeaturedDestinations(): Promise<Destination[]> {
    return SAMPLE_DESTINATIONS;
}

export default async function FeaturedDestinations() {
    const destinations = await getFeaturedDestinations();

    return (
        <section className="px-8 py-10 w-[80%] mx-auto md:px-12">
            <p className="text-[11px] uppercase tracking-wider text-[#1F2320]/45">Explore</p>
            <h2 className="mb-5 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#1F2320]">
                Popular destinations
            </h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {SAMPLE_DESTINATIONS.map((dest) => (
                    <DestinationCard
                        key={dest._id}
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