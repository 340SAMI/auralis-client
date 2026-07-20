import React from "react";

export function FeaturesGrid() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto w-full">
      <div className="flex flex-col items-center gap-2 mb-16 text-center">
        <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
          Features
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Everything You Need for Seamless Trips
        </h2>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Large Feature 1 */}
        <div className="md:col-span-2 p-8 rounded-xl glass-panel border border-white/5 flex flex-col justify-between gap-6 min-h-[300px]">
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-2">
              ✨
            </div>
            <h3 className="text-xl font-bold text-white">Interactive AI Travel Advisor</h3>
            <p className="text-zinc-400 max-w-xl text-sm leading-relaxed">
              Have a conversation with an assistant that knows every destination. Explain your interests—be it historical sites, quiet beaches, or active hikes—and watch it build custom, optimized daily itineraries.
            </p>
          </div>
          <div className="w-full h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded" />
        </div>

        {/* Small Feature 1 */}
        <div className="p-8 rounded-xl glass-panel border border-white/5 flex flex-col justify-between gap-6 min-h-[300px]">
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-2">
              💵
            </div>
            <h3 className="Smart Budget Control className text-xl font-bold text-white">Smart Budget Limits</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Track flight, hotel, and daily activity estimates. Receive real-time alerts if your choices exceed your preferred daily spending guidelines.
            </p>
          </div>
          <div className="text-xs font-bold text-violet-400 uppercase tracking-wider">
            Optimized Budgeting &rarr;
          </div>
        </div>

        {/* Small Feature 2 */}
        <div className="p-8 rounded-xl glass-panel border border-white/5 flex flex-col justify-between gap-6 min-h-[300px]">
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-2">
              🗺️
            </div>
            <h3 className="text-xl font-bold text-white">Multi-Destination Map Routing</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Connect the dots. Sequence flights, train routes, or driving legs between cities in the logical order to minimize backtrack routing.
            </p>
          </div>
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
            Logical Sequencing &rarr;
          </div>
        </div>

        {/* Large Feature 2 */}
        <div className="md:col-span-2 p-8 rounded-xl glass-panel border border-white/5 flex flex-col justify-between gap-6 min-h-[300px]">
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2">
              👥
            </div>
            <h3 className="text-xl font-bold text-white">Real-Time Team Collaboration</h3>
            <p className="text-zinc-400 max-w-xl text-sm leading-relaxed">
              Share a private trip link with family or travel mates. Plan together, add notes, propose alternative hotel dates, and check off checklist details collaboratively.
            </p>
          </div>
          <div className="w-full h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 rounded" />
        </div>
      </div>
    </section>
  );
}
