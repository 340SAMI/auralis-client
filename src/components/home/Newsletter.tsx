"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail("");
    }, 1000);
  };

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto w-full">
      <div className="p-8 sm:p-12 rounded-2xl glass-panel border border-white/10 flex flex-col items-center text-center gap-6 relative overflow-hidden">
        {/* Background glow decoration */}
        <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-violet-600/10 blur-[80px]" />
        
        <div className="flex flex-col gap-2 relative z-10">
          <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">
            Updates
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Get Travel Insights & Recommendations
          </h2>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            Subscribe to our weekly digest of trending locations, itinerary templates, and advisor prompt guides.
          </p>
        </div>

        {subscribed ? (
          <div className="text-emerald-400 font-semibold text-sm animate-fade-in relative z-10">
            ✓ Thank you! You've been subscribed to the newsletter.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md relative z-10">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-zinc-950/80 border-white/10"
              aria-label="Email Address"
            />
            <Button type="submit" loading={loading} className="whitespace-nowrap sm:w-auto w-full">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
