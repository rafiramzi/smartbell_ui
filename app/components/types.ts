// components/types.ts

export interface NextBellInfo {
  periodName: string;
  minutesUntilTrigger: number;
}

export type BellStatus = "Played" | "Next" | "Pending";

export interface BellPeriod {
  id: string;
  name: string;
  time: string;
  sound: string;
  status: BellStatus;
}

export interface ScheduleData {
  periods: BellPeriod[];
  totalBells: number;
  bellsRemaining: number;
  scheduleLabel: string;
}

export interface FooterBarProps {
  nextBellLabel: string;
}