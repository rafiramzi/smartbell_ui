// components/settingsTypes.ts

export type Timezone =
  | "Eastern Time (ET)"
  | "Central Time (CT)"
  | "Mountain Time (MT)"
  | "Pacific Time (PT)";

export interface GeneralConfig {
  schoolName: string;
  timezone: Timezone;
  speakerName: string;
  speakerConnected: boolean;
}

export interface AdminProfile {
  name: string;
  role: string;
  email: string;
  phone: string;
  avatarUrl: string;
}

export interface ScheduleRules {
  weeklyAutoRepeat: boolean;
  holidayMode: boolean;
}

export type ActivityKind = "auto" | "manual";

export interface ActivityItem {
  id: string;
  kind: ActivityKind;
  description: string;
  timestamp: string; // formatted, e.g. "Today, 10:15 AM"
}

export interface SettingsData {
  general: GeneralConfig;
  admin: AdminProfile;
  rules: ScheduleRules;
  activity: ActivityItem[];
}