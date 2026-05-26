// components/scheduleTypes.ts

// Day-of-week codes, ordered Mon -> Sun.
export type DayCode = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export const DAY_ORDER: DayCode[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

// Single-letter labels for the day pills (M T W T F S S).
export const DAY_LABELS: Record<DayCode, string> = {
  Mon: "M",
  Tue: "T",
  Wed: "W",
  Thu: "T",
  Fri: "F",
  Sat: "S",
  Sun: "S",
};

export type BellEntryStatus = "Active" | "Inactive";

export interface BellEntry {
  id: string;
  time: string; // formatted, e.g. "08:00"
  meridiem: "AM" | "PM";
  title: string;
  audioFile: string;
  days: DayCode[]; // days this bell is enabled on
  status: BellEntryStatus;
}

export type ScheduleView = "list" | "calendar";

export interface ScheduleData {
  entries: BellEntry[];
}