// components/scheduleMockData.ts
// Demo data used before wiring up the real API.
// When the API is ready, replace imports of this file with your fetch logic.
import { BellEntry } from "./scheduleTypes";

export const dayFilterOptions = [
  "All Days",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const scheduleEntries: BellEntry[] = [
  {
    id: "bell1",
    time: "08:00",
    meridiem: "AM",
    title: "Morning Start",
    audioFile: "Standard Chime 1.mp3",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    status: "Active",
  },
  {
    id: "bell2",
    time: "09:45",
    meridiem: "AM",
    title: "Period 1 End",
    audioFile: "Short Ring.mp3",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    status: "Active",
  },
  {
    id: "bell3",
    time: "12:15",
    meridiem: "PM",
    title: "Lunch Start (Assembly Day)",
    audioFile: "Upbeat Tone.mp3",
    days: ["Wed"],
    status: "Inactive",
  },
];

// Audio tracks selectable in the bell schedule modal.
export const audioTrackOptions = [
  "Standard Chime 1.mp3",
  "Short Ring.mp3",
  "Upbeat Tone.mp3",
  "Warning Chime (Soft)",
  "Emergency Evac Standard.mp3",
];