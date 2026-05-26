"use client";

import { Pencil } from "lucide-react";
import { BellPeriod } from "../types";
import StatusBadge from "../StatusBadge";
import { cn } from "@/lib/utils";

interface BellScheduleTableProps {
  periods: BellPeriod[];
}

export default function BellScheduleTable({ periods }: BellScheduleTableProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100">
      {/* Table Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="text-base font-semibold text-gray-800">Bell Schedule</h2>
        <button className="flex items-center gap-1.5 text-xs text-[#C0001D] hover:text-[#a0001a] font-medium transition-colors">
          <Pencil size={12} />
          Edit Schedule
        </button>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[2fr_1fr_2fr_1fr] px-6 py-3 border-b border-gray-50">
        {["Period", "Time", "Sound/Tone Name", "Status"].map((col) => (
          <span key={col} className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
            {col}
          </span>
        ))}
      </div>

      {/* Rows */}
      <div className="divide-y divide-gray-50">
        {periods.map((period) => {
          const isNext = period.status === "Next";
          return (
            <div
              key={period.id}
              className={cn(
                "grid grid-cols-[2fr_1fr_2fr_1fr] items-center px-6 py-4 transition-colors",
                isNext ? "bg-red-50/60" : "hover:bg-gray-50/60"
              )}
            >
              <span
                className={cn(
                  "text-sm font-medium",
                  isNext ? "text-[#C0001D]" : "text-gray-700"
                )}
              >
                {period.name}
              </span>
              <span
                className={cn(
                  "text-sm tabular-nums",
                  isNext ? "text-[#C0001D] font-semibold" : "text-gray-500"
                )}
              >
                {period.time}
              </span>
              <span className="text-sm text-gray-600">{period.sound}</span>
              <div>
                <StatusBadge status={period.status} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}