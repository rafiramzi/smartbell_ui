import { DayCode, DAY_ORDER, DAY_LABELS } from "../scheduleTypes";
import { cn } from "@/lib/utils";

interface DayPillsProps {
  activeDays: DayCode[];
  dimmed?: boolean; // true when the parent bell is inactive
}

export default function DayPills({ activeDays, dimmed = false }: DayPillsProps) {
  const activeSet = new Set(activeDays);

  return (
    <div className="flex items-center gap-1.5">
      {DAY_ORDER.map((day) => {
        const isActive = activeSet.has(day);
        return (
          <span
            key={day}
            className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold",
              isActive && !dimmed && "bg-red-100 text-[#C0001D]",
              isActive && dimmed && "bg-red-50 text-[#C0001D]/60",
              !isActive && "bg-gray-100 text-gray-300"
            )}
          >
            {DAY_LABELS[day]}
          </span>
        );
      })}
    </div>
  );
}