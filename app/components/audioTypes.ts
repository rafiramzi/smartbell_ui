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

// --- Add New Audio modal ---

export type AddAudioTab = "upload" | "tts";

// Upload constraints, kept here so UI copy and validation stay in sync.
export const AUDIO_ACCEPT = ".mp3,.wav";
export const AUDIO_MAX_MB = 10;

// What the modal returns when the user confirms.
export type NewAudioResult =
  | { kind: "upload"; file: File }
  | { kind: "tts"; text: string; voice: VoiceOption };