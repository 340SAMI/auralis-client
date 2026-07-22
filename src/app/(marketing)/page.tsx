import FeaturedDestinations from "@/components/destinations/destinations";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/Works/HowitWorks";
import StatsSection from "@/components/home/StatsSection";
import Testimonials from "@/components/home/Testimonials";
import FaqAccordion from "@/components/home/FaqAccordion";

export const metadata = {
  title: "Auralis — AI-Powered Travel Planning",
  description:
    "Describe a trip in plain language and Auralis builds a personalised itinerary — flights, hotels, hidden gems and day-by-day plans — in seconds.",
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedDestinations />
      <HowItWorks />
      <StatsSection />
      <Testimonials />
      <FaqAccordion />
    </main>
  );
}
