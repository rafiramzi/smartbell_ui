// components/audioTypes.ts

export interface AudioTrack {
  id: string;
  fileName: string;
  duration: string; // formatted, e.g. "0:15"
  dateAdded: string; // formatted, e.g. "Oct 12, 2023"
}

export type VoiceOption =
  | "English (US) - Female"
  | "English (US) - Male"
  | "English (UK) - Female"
  | "English (UK) - Male";

export interface AudioLibraryData {
  tracks: AudioTrack[];
}