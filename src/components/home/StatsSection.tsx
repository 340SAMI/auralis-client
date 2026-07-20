import React from "react";

export function StatsSection() {
  const stats = [
    { value: "45k+", label: "Happy Travelers" },
    { value: "120+", label: "Countries Covered" },
    { value: "2.4m+", label: "Activities Selections" },
    { value: "98%", label: "Satisfaction Rate" },
  ];

  return (
    <section className="py-16 px-4 bg-zinc-950/20 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center flex flex-col gap-2 p-6 rounded-xl glass-panel border border-white/5">
              <span className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-zinc-400 uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
