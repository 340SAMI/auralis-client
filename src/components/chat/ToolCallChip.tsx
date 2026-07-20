import React from "react";

export interface ToolCall {
  id: string;
  name: string;
  args: Record<string, any>;
  result?: string;
}

interface ToolCallChipProps {
  toolCall: ToolCall;
}

export function ToolCallChip({ toolCall }: ToolCallChipProps) {
  const { name, args, result } = toolCall;
  const isCompleted = !!result;

  return (
    <div className="flex flex-col gap-2 p-3.5 rounded-lg border border-white/5 bg-zinc-950/40 text-xs text-zinc-400 font-mono w-full max-w-md my-1 select-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isCompleted ? "bg-emerald-400" : "bg-violet-400 animate-pulse"}`} />
          <span className="font-bold text-zinc-300">Tool: {name}</span>
        </div>
        <span className="text-[10px] text-zinc-500 font-bold uppercase">
          {isCompleted ? "resolved" : "executing"}
        </span>
      </div>

      <div className="text-[10px] bg-black/40 p-2 rounded text-zinc-400 overflow-x-auto whitespace-pre-wrap leading-relaxed border border-white/5">
        Arguments: {JSON.stringify(args, null, 2)}
      </div>

      {isCompleted && result && (
        <div className="text-[10px] bg-emerald-950/20 p-2 rounded text-emerald-300/80 border border-emerald-500/10 leading-relaxed overflow-x-auto">
          Result: {result}
        </div>
      )}
    </div>
  );
}
