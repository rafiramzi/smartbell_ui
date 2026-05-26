import { Music, Pencil, Trash2 } from "lucide-react";
import { BellEntry } from "../scheduleTypes";
import { cn } from "@/lib/utils";
import DayPills from "./DayPills";

interface ScheduleRowProps {
  entry: BellEntry;
  onEdit: (entry: BellEntry) => void;
  onDelete: (entry: BellEntry) => void;
}

export default function ScheduleRow({
  entry,
  onEdit,
  onDelete,
}: ScheduleRowProps) {
  const isInactive = entry.status === "Inactive";

  return (
    <div
      className={cn(
        "flex items-center gap-5 px-6 py-5 transition-colors",
        isInactive ? "bg-gray-50/60" : "hover:bg-gray-50/40"
      )}
    >
      {/* Time */}
      <div className="w-20 shrink-0">
        <p
          className={cn(
            "text-2xl font-bold tabular-nums leading-none",
            isInactive ? "text-gray-400" : "text-gray-800"
          )}
        >
          {entry.time}
        </p>
        <p className="text-xs font-medium text-gray-400 mt-1">
          {entry.meridiem}
        </p>
      </div>

      {/* Divider */}
      <div className="w-px self-stretch bg-gray-200" />

      {/* Title + Audio */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm font-semibold",
            isInactive ? "text-gray-400" : "text-gray-800"
          )}
        >
          {entry.title}
        </p>
        <div className="flex items-center gap-1.5 mt-1">
          <Music size={12} className="text-gray-300 shrink-0" />
          <span className="text-xs text-gray-400 truncate">
            {entry.audioFile}
          </span>
        </div>
      </div>

      {/* Day Pills */}
      <DayPills activeDays={entry.days} dimmed={isInactive} />

      {/* Status Badge */}
      <span
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold shrink-0",
          isInactive
            ? "bg-gray-100 text-gray-400"
            : "bg-green-50 text-green-600"
        )}
      >
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            isInactive ? "bg-gray-300" : "bg-green-500"
          )}
        />
        {entry.status}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={() => onEdit(entry)}
          className="text-gray-400 hover:text-[#C0001D] transition-colors"
          aria-label={`Edit ${entry.title}`}
        >
          <Pencil size={15} />
        </button>
        <button
          onClick={() => onDelete(entry)}
          className="text-gray-400 hover:text-[#C0001D] transition-colors"
          aria-label={`Delete ${entry.title}`}
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}