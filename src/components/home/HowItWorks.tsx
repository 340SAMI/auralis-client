import React from "react";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Discover Locations",
      desc: "Explore stunning global destinations, read reviews, and save your favorites to your planner.",
    },
    {
      num: "02",
      title: "Build Your Route",
      desc: "Set travel dates, add multi-destination stops, and set a target daily or total budget.",
    },
    {
      num: "03",
      title: "AI Optimised Schedule",
      desc: "Our AI Advisor builds a custom day-by-day itinerary of attractions, dining, and transit suggestions.",
    },
    {
      num: "04",
      title: "Collaborate & Go",
      desc: "Share your itinerary with friends, edit together in real-time, and download details for offline access.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-zinc-950/40 border-y border-white/5 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="text-center flex flex-col items-center gap-2 mb-16">
          <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
            Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How Auralis Works
          </h2>
          <div className="w-12 h-1 bg-violet-600 rounded mt-2" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-xl glass-panel border border-white/5 flex flex-col gap-4 overflow-hidden group"
            >
              <div className="absolute -top-6 -right-6 text-7xl font-extrabold text-white/5 select-none transition-transform duration-300 group-hover:scale-110">
                {step.num}
              </div>
              <div className="w-10 h-10 rounded-lg bg-violet-600/10 flex items-center justify-center border border-violet-500/20 text-violet-400 font-bold">
                {step.num}
              </div>
              <h3 className="text-lg font-semibold text-white mt-2">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
