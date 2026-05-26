"use client";

import { DayCode, DAY_ORDER, DAY_LABELS } from "../scheduleTypes";
import { cn } from "@/lib/utils";

interface DayPickerProps {
  selected: DayCode[];
  onChange: (days: DayCode[]) => void;
}

export default function DayPicker({ selected, onChange }: DayPickerProps) {
  const selectedSet = new Set(selected);

  const toggleDay = (day: DayCode) => {
    const next = new Set(selectedSet);
    if (next.has(day)) {
      next.delete(day);
    } else {
      next.add(day);
    }
    // Keep result in canonical Mon -> Sun order.
    onChange(DAY_ORDER.filter((d) => next.has(d)));
  };

  return (
    <div className="flex items-center gap-2">
      {DAY_ORDER.map((day) => {
        const isSelected = selectedSet.has(day);
        return (
          <button
            key={day}
            type="button"
            aria-pressed={isSelected}
            onClick={() => toggleDay(day)}
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold transition-colors",
              isSelected
                ? "bg-[#C0001D] text-white"
                : "bg-white text-gray-400 border border-gray-200 hover:border-gray-300"
            )}
          >
            {DAY_LABELS[day]}
          </button>
        );
      })}
    </div>
  );
}