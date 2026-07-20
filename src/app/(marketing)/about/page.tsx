import React from "react";

export const metadata = {
  title: "About Us | Auralis",
  description: "Learn about the mission and technology stack powering the Auralis travel planner.",
};

export default function AboutPage() {
  const techStack = [
    { name: "Next.js 16 (App Router)", desc: "React server component framework for optimal load times and code-splitting." },
    { name: "TypeScript", desc: "Type-safety guarantees across API schemas, client models, and page routing." },
    { name: "Tailwind CSS v4", desc: "Curated custom design system based on modern CSS utility classes." },
    { name: "Express & Node.js", desc: "Scalable backend handling travel metadata, user logs, and DB indexing." },
    { name: "Mongoose & MongoDB", desc: "Flexible document stores for destination files, user reviews, and active trips." },
    { name: "Better Auth", desc: "Secure multi-provider and cookie session credential authentication." },
  ];

  return (
    <main className="max-w-4xl mx-auto px-4 py-20 animate-fade-in flex flex-col gap-12">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">About Auralis</h1>
        <p className="text-zinc-400 text-lg leading-relaxed">
          Our mission is to eliminate the friction of planning multi-destination travel. By combining direct community insights with conversational artificial intelligence, we enable travelers to craft structured itineraries that respect their pacing and budget.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white tracking-tight">Our Technology Stack</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {techStack.map((tech, idx) => (
            <div key={idx} className="p-6 rounded-xl glass-panel border border-white/5 flex flex-col gap-2">
              <h3 className="text-base font-semibold text-violet-400">{tech.name}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
