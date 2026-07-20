import React from "react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[85vh] px-4 overflow-hidden py-20">
      {/* Background gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-pink-600/5 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,rgba(10,10,10,0.8)_100%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6 animate-slide-up">
        {/* Animated Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-300 text-xs font-medium backdrop-blur-md mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          Introducing Auralis AI Travel Advisor
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Craft Your Perfect Journey with{" "}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-pink-500 bg-clip-text text-transparent">
            Auralis AI
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl text-lg sm:text-xl text-zinc-400 leading-relaxed">
          Create multi-destination itineraries, collaborate with friends, and let our intelligent travel assistant tailor routes to your budget and preferences.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
          <Link
            href="/destinations"
            className="flex h-12 w-full sm:w-auto items-center justify-center bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 rounded-lg shadow-lg shadow-violet-600/20 active:scale-95 transition-all"
          >
            Explore Destinations
          </Link>
          <Link
            href="/register"
            className="flex h-12 w-full sm:w-auto items-center justify-center border border-white/10 hover:border-white/20 hover:bg-white/5 text-zinc-300 hover:text-white font-semibold px-8 rounded-lg transition-all"
          >
            Start Planning
          </Link>
        </div>
      </div>
    </section>
  );
}
