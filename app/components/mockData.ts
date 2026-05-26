import { NextBellInfo, ScheduleData } from "./types";

export const nextBell: NextBellInfo = {
  periodName: "Period 4 — Mid-Morning Bell",
  minutesUntilTrigger: 12,
};

export const scheduleData: ScheduleData = {
  totalBells: 8,
  bellsRemaining: 5,
  scheduleLabel: "Regular Day Schedule active",
  periods: [
    { id: "p1", name: "Period 1", time: "08:00 AM", sound: "Morning Chime",   status: "Played"  },
    { id: "p2", name: "Period 2", time: "09:00 AM", sound: "Single Bell",     status: "Played"  },
    { id: "p3", name: "Period 3", time: "10:00 AM", sound: "Double Bell",     status: "Played"  },
    { id: "p4", name: "Period 4", time: "11:15 AM", sound: "Long Tone",       status: "Next"    },
    { id: "p5", name: "Lunch",    time: "12:15 PM", sound: "Soft Melody",     status: "Pending" },
    { id: "p6", name: "Period 5", time: "01:15 PM", sound: "Single Bell",     status: "Pending" },
    { id: "p7", name: "Period 6", time: "02:15 PM", sound: "Double Bell",     status: "Pending" },
    { id: "p8", name: "Dismissal", time: "03:15 PM", sound: "End-of-Day Tune", status: "Pending" },
  ],
};