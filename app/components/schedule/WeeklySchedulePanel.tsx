"use client";

import { useState } from "react";
import { List, CalendarDays } from "lucide-react";
import { BellEntry, ScheduleView } from "../scheduleTypes";
import { cn } from "@/lib/utils";
import ScheduleRow from "./SchedulaRow";

interface WeeklySchedulePanelProps {
  entries: BellEntry[];
  dayFilterOptions: string[];
}

export default function WeeklySchedulePanel({
  entries,
  dayFilterOptions,
}: WeeklySchedulePanelProps) {
  const [view, setView] = useState<ScheduleView>("list");
  const [dayFilter, setDayFilter] = useState(dayFilterOptions[0]);

  return (
    <div className="bg-white rounded-xl border border-gray-100">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        {/* View Toggle */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setView("list")}
            className={cn(
              "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-colors",
              view === "list"
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            <List size={14} />
            List View
          </button>
          <button
            onClick={() => setView("calendar")}
            className={cn(
              "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-colors",
              view === "calendar"
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            <CalendarDays size={14} />
            Calendar
          </button>
        </div>

        {/* Day Filter */}
        <select
          value={dayFilter}
          onChange={(e) => setDayFilter(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
        >
          {dayFilterOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Body */}
      {view === "list" ? (
        <div className="divide-y divide-gray-100">
          {entries.length > 0 ? (
            entries.map((entry) => (
              <ScheduleRow key={entry.id} entry={entry} />
            ))
          ) : (
            <p className="px-6 py-12 text-center text-sm text-gray-400">
              No bells scheduled.
            </p>
          )}
        </div>
      ) : (
        <p className="px-6 py-16 text-center text-sm text-gray-400">
          Calendar view coming soon.
        </p>
      )}
    </div>
  );
}