import React from "react";
import { ToolCall, ToolCallChip } from "./ToolCallChip";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  toolCalls?: ToolCall[];
  createdAt: string;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const { role, content, toolCalls } = message;
  const isUser = role === "user";

  return (
    <div className={`flex flex-col gap-2 max-w-[85%] ${isUser ? "self-end items-end" : "self-start items-start"}`}>
      {/* Sender name label */}
      <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider select-none px-1">
        {isUser ? "You" : "Auralis Advisor"}
      </span>

      {/* Bubble wrapper */}
      <div
        className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-violet-600 text-white rounded-tr-none shadow-md shadow-violet-600/10"
            : "glass-panel border border-white/5 text-zinc-200 rounded-tl-none"
        }`}
      >
        <p className="whitespace-pre-wrap">{content}</p>
      </div>

      {/* Render simulated tool call sequences */}
      {toolCalls && toolCalls.length > 0 && (
        <div className="flex flex-col gap-1.5 w-full mt-1.5">
          {toolCalls.map((tc) => (
            <ToolCallChip key={tc.id} toolCall={tc} />
          ))}
        </div>
      )}
    </div>
  );
}
