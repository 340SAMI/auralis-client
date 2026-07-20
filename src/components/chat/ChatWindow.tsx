"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, Message } from "./ChatMessage";
import { Button } from "@/components/ui/Button";

interface ChatWindowProps {
  tripId?: string | null;
}

export function ChatWindow({ tripId }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome messages
  useEffect(() => {
    setMessages([
      {
        id: "w1",
        role: "assistant",
        content: `Hello! I am your Auralis AI Travel Advisor. ${
          tripId
            ? `I've loaded your active trip details (Trip ID: ${tripId}). Ask me to optimize travel times, recommend lodging, or list attractions!`
            : "Ask me questions about any global destination, average budgets, optimal travel seasons, or build a custom multi-destination itinerary."
        }`,
        createdAt: new Date().toISOString(),
      },
    ]);
  }, [tripId]);

  // Autoscroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Math.random().toString(),
      role: "user",
      content: inputText,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setLoading(true);

    // Mock AI reply delay with a simulated tool execution
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Math.random().toString(),
        role: "assistant",
        content: "I've processed your travel preferences! I recommend visiting Kyoto during the Autumn foliage (late October to November) when average temperatures hover around 15°C, making it perfect for temple walks. I have updated your daily budget allocation accordingly.",
        toolCalls: [
          {
            id: "t1",
            name: "query_destination_metadata",
            args: { location: "Kyoto, Japan", fields: ["best_season", "cost_estimates"] },
            result: JSON.stringify({ best_season: "Autumn", avg_daily_cost: "$180 USD" }),
          },
        ],
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="flex flex-col h-[70vh] rounded-xl glass-panel border border-white/5 overflow-hidden">
      {/* Messages Pane */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {loading && (
          <div className="self-start flex flex-col gap-1">
            <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider px-1">
              Auralis Advisor
            </span>
            <div className="px-4 py-3 rounded-2xl text-sm leading-relaxed glass-panel border border-white/5 text-zinc-400 rounded-tl-none animate-pulse-slow">
              Thinking and accessing travel databases...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input panel */}
      <form onSubmit={handleSendMessage} className="border-t border-white/5 p-4 bg-zinc-950/60 flex gap-3">
        <input
          type="text"
          placeholder="Ask about travel times, restaurants, budget guidelines..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="flex-1 px-4 py-3 bg-zinc-900 border border-border focus:ring-violet-500/30 rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 transition-all"
        />
        <Button type="submit" disabled={loading} size="sm" className="px-5">
          Send
        </Button>
      </form>
    </div>
  );
}
