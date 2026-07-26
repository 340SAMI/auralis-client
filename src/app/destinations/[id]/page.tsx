import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { fetchDestinationById } from "@/lib/api/Destination";
import AccordionSection from "@/components/ui/AccordionSection";
import AddReviewForm from "@/components/destinations/AddReviewForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { id } = await params;
  let destination;

  try {
    destination = await fetchDestinationById(id);
  } catch (error) {
    console.error(`Error loading destination ${id}:`, error);
    return notFound();
  }

  if (!destination) {
    return notFound();
  }

  const {
    _id,
    title,
    name,
    location,
    rating = 0,
    reviewCount = 0,
    categories = [],
    continent,
    description,
    shortDescription,
    bestFor = [],
    activityLevel,
    durationDays,
    avgBudgetPerDay,
    budgetLevel,
    bestTimeToVisit,
    coordinates,
    images = [],
  } = destination;

  const displayTitle = title || name || "Destination Detail";
  const displayCity = location?.city || "";
  const displayCountry = location?.country || "";
  const displayRegion = location?.region || "";
  const locationText = [displayCity, displayCountry, displayRegion]
    .filter(Boolean)
    .join(", ");

  const galleryImages = images.length > 0 ? images : [
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
  ];
  const primaryImage = galleryImages[0];

  // Placeholder budget breakdown calculations based on avgBudgetPerDay if available
  const hasBudgetBreakdown = false; // Flag that actual breakdown data is missing
  const estDaily = avgBudgetPerDay || 0;
  const mockBreakdown = estDaily > 0 ? [
    { category: "Lodging", percentage: "40%", estCost: `$${Math.round(estDaily * 0.4)}` },
    { category: "Food & Drinks", percentage: "25%", estCost: `$${Math.round(estDaily * 0.25)}` },
    { category: "Activities", percentage: "20%", estCost: `$${Math.round(estDaily * 0.25)}` },
    { category: "Local Transport", percentage: "15%", estCost: `$${Math.round(estDaily * 0.15)}` },
  ] : [];

  return (
    <main className="min-h-screen bg-[#FAFAF8] pb-24">
      {/* ── HERO SECTION ── */}
      <section className="relative h-[50vh] min-h-[350px] w-full overflow-hidden bg-[#14532D]/5">
        <Image
          src={primaryImage}
          alt={displayTitle}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-10 pt-20 sm:px-12 md:px-24">
          <div className="mx-auto max-w-5xl">
            {/* Continent Badge */}
            {continent && (
              <span className="inline-flex items-center rounded-full bg-[#F97316] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-xs">
                {continent}
              </span>
            )}

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#FAFAF8] sm:text-5xl md:text-6xl">
              {displayTitle}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#FAFAF8]/90">
              {locationText && (
                <span className="flex items-center gap-1.5 font-medium">
                  <svg className="h-4 w-4 text-[#F97316]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  {locationText}
                </span>
              )}

              {rating > 0 && (
                <span className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold">{rating.toFixed(1)}</span>
                  <span className="text-[#FAFAF8]/70">({reviewCount} reviews)</span>
                </span>
              )}
            </div>

            {/* Categories */}
            {categories.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-medium text-[#FAFAF8] backdrop-blur-md"
                  >
                    #{category}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── GALLERY THUMBNAILS ── */}
      {galleryImages.length > 1 && (
        <section className="mx-auto max-w-5xl px-6 pt-4 sm:px-8">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
            {galleryImages.map((imgUrl, idx) => (
              <div key={idx} className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl border border-[#14532D]/10 bg-white">
                <Image
                  src={imgUrl}
                  alt={`${displayTitle} - gallery item ${idx + 1}`}
                  fill
                  className="object-cover transition-opacity hover:opacity-90"
                  sizes="128px"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── MAIN CONTENT GRID ── */}
      <section className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 px-6 sm:px-8 md:grid-cols-3">
        {/* Left Column (Overview, Budget, Timeline, Practical, Reviews) */}
        <div className="md:col-span-2 space-y-10">
          {/* Overview */}
          <div className="rounded-2xl border border-[#14532D]/10 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-xl font-bold text-[#1F2320]">Overview</h2>
            <div className="mt-4 leading-relaxed text-[#1F2320]/75">
              {description ? (
                <p>{description}</p>
              ) : (
                <div className="space-y-2">
                  <p>{shortDescription || "No detailed description available."}</p>
                  <p className="text-xs text-[#1F2320]/50 italic border-l-2 border-[#14532D]/20 pl-3">
                    Flag: Full description is missing in the database. Showing summary field instead.
                  </p>
                </div>
              )}
            </div>

            {/* Badges / Meta Info */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#14532D]/10 pt-6 sm:grid-cols-3">
              {durationDays && (
                <div className="flex flex-col">
                  <span className="text-xs text-[#1F2320]/50">Recommended</span>
                  <span className="text-sm font-semibold text-[#14532D]">{durationDays} Days</span>
                </div>
              )}

              {activityLevel && (
                <div className="flex flex-col">
                  <span className="text-xs text-[#1F2320]/50">Activity Level</span>
                  <span className="text-sm font-semibold text-[#14532D] capitalize">{activityLevel}</span>
                </div>
              )}

              {bestFor.length > 0 && (
                <div className="col-span-2 flex flex-col sm:col-span-1">
                  <span className="text-xs text-[#1F2320]/50">Best For</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {bestFor.map((bf) => (
                      <span
                        key={bf}
                        className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 border border-amber-200 capitalize"
                      >
                        {bf}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Budget section */}
          <div className="rounded-2xl border border-[#14532D]/10 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#1F2320]">Estimated Costs</h2>
              {budgetLevel && (
                <span className="rounded-full bg-[#14532D]/6 px-3 py-1 text-xs font-semibold text-[#14532D] uppercase tracking-wide">
                  {budgetLevel}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-[#14532D]">
                ${avgBudgetPerDay || "—"}
              </span>
              <span className="text-sm text-[#1F2320]/60">USD / day average cost</span>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1F2320]/50 mb-3">
                Daily Budget Breakdown
              </h3>
              {estDaily > 0 ? (
                <div className="overflow-hidden rounded-xl border border-[#1F2320]/8">
                  <table className="w-full text-left text-xs text-[#1F2320]/80">
                    <thead className="bg-[#14532D]/5 text-xs font-bold text-[#1F2320]">
                      <tr>
                        <th className="px-4 py-2">Category</th>
                        <th className="px-4 py-2">Share</th>
                        <th className="px-4 py-2 text-right">Est. Daily Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1F2320]/8">
                      {mockBreakdown.map((row) => (
                        <tr key={row.category}>
                          <td className="px-4 py-2.5 font-medium">{row.category}</td>
                          <td className="px-4 py-2.5">{"25%"}</td>
                          <td className="px-4 py-2.5 text-right font-semibold text-[#14532D]">{row.estCost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#1F2320]/15 p-4 text-center text-xs text-[#1F2320]/45">
                  Budget breakdown is not available for this destination.
                </div>
              )}
              {!hasBudgetBreakdown && estDaily > 0 && (
                <p className="mt-2.5 text-[10px] text-[#1F2320]/40 italic">
                  Flag: BudgetBreakdown model missing in API/DB schema. Displaying normalized calculations based on average daily costs.
                </p>
              )}
            </div>
          </div>

          {/* When to visit */}
          <div className="rounded-2xl border border-[#14532D]/10 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-xl font-bold text-[#1F2320]">Best Time to Visit</h2>
            <div className="mt-4 leading-relaxed text-[#1F2320]/75">
              {bestTimeToVisit ? (
                <p>{bestTimeToVisit}</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-[#1F2320]/45 italic">
                    Flag: bestTimeToVisit details are not configured for this destination yet.
                  </p>
                  <p className="text-sm">
                    Usually, the local dry season or transitional shoulder months offer the best balance of pleasant weather and lower crowd densities. We recommend checking seasonal weather forecasts prior to booking.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Practical Info (Collapsible Accordion) */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#1F2320] mb-2 px-1">Practical Information</h2>
            
            <AccordionSection title="Getting There">
              <div className="text-xs leading-relaxed text-[#1F2320]/75 space-y-2">
                <p className="text-[11px] text-[#1F2320]/40 italic">
                  Flag: gettingThere field is missing in current data models.
                </p>
                <p>
                  Typically accessible via regional airports, hubs or overland shuttle lines. Consider researching flight paths or train routes connecting to the nearest capital city.
                </p>
              </div>
            </AccordionSection>

            <AccordionSection title="Visa Requirements">
              <div className="text-xs leading-relaxed text-[#1F2320]/75 space-y-2">
                <p className="text-[11px] text-[#1F2320]/40 italic">
                  Flag: visaNotes field is missing in current data models.
                </p>
                <p>
                  Visa rules vary significantly based on your passport nationality. Check with the embassy or official consulate services of the destination country at least 30 days before departure.
                </p>
              </div>
            </AccordionSection>

            <AccordionSection title="Safety & Local Health">
              <div className="text-xs leading-relaxed text-[#1F2320]/75 space-y-2">
                <p className="text-[11px] text-[#1F2320]/40 italic">
                  Flag: safetyNotes field is missing in current data models.
                </p>
                <p>
                  Standard travel safety guidelines apply: keep valuables secured, stay aware of your surroundings, and verify if any region-specific immunizations are recommended by international health guidelines.
                </p>
              </div>
            </AccordionSection>
          </div>

          {/* Location Placeholder */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#1F2320] px-1">Location Map</h2>
            <div className="relative flex h-80 w-full flex-col items-center justify-center rounded-2xl bg-neutral-100 border border-[#14532D]/10 p-6 text-center text-sm text-[#1F2320]/60">
              <svg className="h-10 w-10 text-[#1F2320]/20 mb-3" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-10.5V18m-9-3h12" />
              </svg>
              <span className="font-semibold block text-[#1F2320]">Interactive Map Deferred</span>
              <p className="mt-1 max-w-sm text-xs text-[#1F2320]/45">
                Map rendering module is scheduled for a future release. Coordinates resolved below:
              </p>
              {coordinates?.latitude && coordinates?.longitude ? (
                <div className="mt-4 rounded bg-white px-3 py-1.5 text-xs font-mono text-[#14532D] shadow-xs">
                  Latitude: {coordinates.latitude} | Longitude: {coordinates.longitude}
                </div>
              ) : (
                <div className="mt-4 rounded bg-white px-3 py-1.5 text-xs text-[#1F2320]/40 italic shadow-xs">
                  No location coordinates available.
                </div>
              )}
            </div>
          </div>

          {/* Reviews section */}
          <div className="rounded-2xl border border-[#14532D]/10 bg-white p-6 shadow-xs sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#1F2320]/8 pb-4">
              <h2 className="text-xl font-bold text-[#1F2320]">Visitor Reviews</h2>
              <span className="rounded bg-[#14532D]/10 px-2.5 py-1 text-xs font-bold text-[#14532D]">
                {reviewCount} reviews
              </span>
            </div>

            {/* Simulated/Missing reviews flag */}
            <div className="text-center py-6 text-xs text-[#1F2320]/45 border-b border-dashed border-[#1F2320]/8">
              <p className="font-medium text-[#1F2320]/60 mb-1">No reviews posted yet</p>
              <p className="max-w-xs mx-auto">
                Flag: reviews database collection is empty or not yet supported. Be the first to share your travels here!
              </p>
            </div>

            {/* Stub Review Form */}
            <AddReviewForm destinationId={_id || id} />
          </div>
        </div>

        {/* Right Column (CTA Sidebar) */}
        <div className="md:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-[#14532D]/15 bg-white p-6 shadow-md shadow-[#14532D]/5 text-center">
            <span className="inline-block text-2xl mb-2">✈️</span>
            <h3 className="text-lg font-bold text-[#1F2320]">Ready to Go?</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#1F2320]/60">
              Build your customized AI-powered trip itinerary for {displayTitle} today.
            </p>

            <div className="mt-6 space-y-3">
              <Link
                href={`/trips/add?destinationId=${_id || id}`}
                className="block w-full rounded-full bg-[#14532D] py-3 text-xs font-semibold text-[#FAFAF8] shadow-xs hover:bg-[#14532D]/95 transition-all active:scale-98"
              >
                Plan a trip here
              </Link>
              
              <Link
                href="/destinations"
                className="block w-full rounded-full border border-[#14532D]/15 bg-white py-3 text-xs font-semibold text-[#1F2320]/85 hover:bg-[#14532D]/3 transition-all"
              >
                Back to explore
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
