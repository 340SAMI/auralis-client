import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-white/5 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-xl font-bold tracking-tight bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
              AURALIS
            </Link>
            <p className="text-sm text-zinc-400 max-w-xs">
              AI-driven multi-destination travel planning and collaborative itineraries.
            </p>
          </div>

          {/* Explore Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">Explore</h4>
            <Link href="/destinations" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Destinations
            </Link>
            <Link href="/trips/add" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Create a Trip
            </Link>
          </div>

          {/* Support Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">Company</h4>
            <Link href="/about" className="text-sm text-zinc-400 hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/faq" className="text-sm text-zinc-400 hover:text-white transition-colors">
              FAQ
            </Link>
          </div>

          {/* Legal / Socials */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">Social</h4>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-sm text-zinc-400 hover:text-white transition-colors">
              GitHub
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Twitter
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Auralis. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-zinc-500 hover:text-zinc-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-zinc-500 hover:text-zinc-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
