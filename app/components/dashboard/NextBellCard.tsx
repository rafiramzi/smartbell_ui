"use client";

import { Play, SkipForward } from "lucide-react";
import { NextBellInfo } from "../types";

interface NextBellCardProps {
  data: NextBellInfo;
}

export default function NextBellCard({ data }: NextBellCardProps) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="bg-[#C0001D] rounded-xl p-6 flex flex-col h-full text-white">
      <p className="text-xs font-medium text-red-200 mb-1">Next Bell</p>
      <p className="text-sm font-semibold text-white/90 mb-6">{data.periodName}</p>

      <div className="flex-1 flex items-center justify-center flex-col">
        <span className="text-6xl font-bold tabular-nums tracking-tight">
          {pad(data.minutesUntilTrigger)}:59
        </span>
        <span className="text-xs text-red-200 mt-2">Minutes until trigger</span>
      </div>

      <div className="flex gap-3 mt-6">
        <button className="flex-1 flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors">
          <Play size={14} />
          Play Now
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors">
          <SkipForward size={14} />
          Skip
        </button>
      </div>
    </div>
  );
}