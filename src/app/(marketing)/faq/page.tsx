import FaqAccordion from "@/components/home/FaqAccordion";

export const metadata = {
    title: "FAQ — Auralis",
    description:
        "Everything you need to know about planning trips with Auralis — budget accuracy, itinerary editing, exports, and pricing.",
};

export default function FaqPage() {
    return (
        <main className="min-h-screen bg-[#FAFAF8]">
            <FaqAccordion />
        </main>
    );
}
