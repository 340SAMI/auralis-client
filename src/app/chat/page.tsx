"use client";

import React, { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/app/providers";
import { ChatWindow } from "@/components/chat/ChatWindow";

function ChatWindowWithParams() {
  const searchParams = useSearchParams();
  const tripId = searchParams.get("tripId");

  return <ChatWindow tripId={tripId} />;
}

export default function ChatPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  // Guard routing
  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?redirect=/chat`);
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-32 text-center animate-pulse-slow">
        <div className="h-10 w-48 bg-zinc-800 rounded-md mx-auto mb-4" />
        <div className="h-6 w-96 bg-zinc-800 rounded-md mx-auto" />
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12 animate-fade-in flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">AI Travel Advisor</h1>
        <p className="text-zinc-400">
          Chat with our travel model to auto-sequence stops, estimate dining fees, or ask questions about destinations.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-[70vh] rounded-xl bg-zinc-900/60 border border-white/5 animate-pulse-slow flex items-center justify-center text-zinc-500 font-medium">
            Loading Chat Window...
          </div>
        }
      >
        <ChatWindowWithParams />
      </Suspense>
    </main>
  );
}
