// components/settingsMockData.ts
// Demo data used before wiring up the real API.
// When the API is ready, replace imports of this file with your fetch logic.
import { SettingsData, Timezone } from "./SettingsTypes";

export const timezoneOptions: Timezone[] = [
  "Eastern Time (ET)",
  "Central Time (CT)",
  "Mountain Time (MT)",
  "Pacific Time (PT)",
];

export const settingsData: SettingsData = {
  general: {
    schoolName: "Furap halimun",
    timezone: "Eastern Time (ET)",
    speakerName: "Campus Wide Audio System",
    speakerConnected: true,
  },
  admin: {
    name: "Principal Skinner",
    role: "System Administrator",
    email: "admin@furap.com",
    phone: "(555) 123-4567",
    avatarUrl: "",
  },
  rules: {
    weeklyAutoRepeat: true,
    holidayMode: false,
  },
  activity: [
    {
      id: "act1",
      kind: "auto",
      description: "Period 3 Bell triggered automatically.",
      timestamp: "Today, 10:15 AM",
    },
    {
      id: "act2",
      kind: "manual",
      description: "Manual Announcement by Administrator.",
      timestamp: "Today, 09:42 AM",
    },
    {
      id: "act3",
      kind: "auto",
      description: "Period 2 Bell triggered automatically.",
      timestamp: "Today, 09:00 AM",
    },
  ],
};