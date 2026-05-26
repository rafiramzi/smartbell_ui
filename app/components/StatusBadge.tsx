import { BellStatus } from "./types";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: BellStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold",
        status === "Played" && "bg-gray-100 text-gray-500",
        status === "Next" && "bg-[#C0001D] text-white",
        status === "Pending" && "bg-gray-50 text-gray-400 border border-gray-200"
      )}
    >
      {status === "Next" && (
        <span className="w-1.5 h-1.5 rounded-full bg-white mr-1.5 animate-pulse" />
      )}
      {status}
    </span>
  );
}