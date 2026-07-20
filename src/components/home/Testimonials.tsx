import React from "react";

export function Testimonials() {
  const testimonials = [
    {
      quote: "Auralis completely changed how my family plans trips. The AI optimized our route through Southern Europe, saving us hours of logistics.",
      author: "Sarah Jenkins",
      role: "Digital Nomad",
      avatar: "SJ",
    },
    {
      quote: "The shared coordination interface allowed five of us to coordinate hotels and budgets in Kyoto without messy group texts. Incredible design.",
      author: "Alex Rivera",
      role: "Product Designer",
      avatar: "AR",
    },
    {
      quote: "I put in a budget of $120/day for Switzerland, and the advisor planned exact train passes and cheap local eats that made it doable.",
      author: "David Kim",
      role: "Solo Backpacker",
      avatar: "DK",
    },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto w-full">
      <div className="text-center flex flex-col items-center gap-2 mb-16">
        <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
          Testimonials
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Loved by Explorers Worldwide
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <div key={idx} className="p-6 rounded-xl glass-panel border border-white/5 flex flex-col justify-between gap-6">
            <p className="text-sm text-zinc-300 italic leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/20 flex items-center justify-center font-bold text-xs text-violet-300">
                {t.avatar}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white">{t.author}</span>
                <span className="text-xs text-zinc-500">{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
