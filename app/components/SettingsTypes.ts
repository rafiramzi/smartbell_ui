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

// --- Edit Profile modal ---

// Avatar upload constraints — keeps UI copy and validation in sync.
export const AVATAR_ACCEPT = ".jpg,.jpeg,.png";
export const AVATAR_MAX_MB = 2;

// Editable profile fields (subset of AdminProfile the form can change).
export interface ProfileFormValues {
  name: string;
  role: string;
  email: string;
  avatarUrl: string; // "" means no avatar
}

// Optional password change — only present if the user filled it in.
export interface PasswordChange {
  currentPassword: string;
  newPassword: string;
}

// What the modal hands back on save.
export interface EditProfileResult {
  profile: ProfileFormValues;
  passwordChange: PasswordChange | null;
}