"use client";

import { useEffect, useState } from "react";
import { CalendarCog, Clock, Music } from "lucide-react";
import { BellEntry, DayCode } from "../scheduleTypes";
import Modal from "../Modal"
import Toggle from "../Toggle";
import DayPicker from "./DayPicker";

interface BellScheduleModalProps {
  open: boolean;
  onClose: () => void;
  /** Entry to edit. Pass null/undefined to create a new bell. */
  entry?: BellEntry | null;
  /** Audio track names for the dropdown. */
  audioOptions: string[];
  /** Called with the form values on save. */
  onSave: (entry: BellEntry) => void;
}

// Form state separate from BellEntry so time/meridiem can be edited as one field.
interface FormState {
  title: string;
  time12: string; // e.g. "08:25 AM"
  audioFile: string;
  days: DayCode[];
  active: boolean;
}

const EMPTY_FORM: FormState = {
  title: "",
  time12: "",
  audioFile: "",
  days: [],
  active: true,
};

function entryToForm(entry: BellEntry): FormState {
  return {
    title: entry.title,
    time12: `${entry.time} ${entry.meridiem}`,
    audioFile: entry.audioFile,
    days: entry.days,
    active: entry.status === "Active",
  };
}

export default function BellScheduleModal({
  open,
  onClose,
  entry,
  audioOptions,
  onSave,
}: BellScheduleModalProps) {
  const isEdit = Boolean(entry);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  // Reset the form whenever the modal opens or the target entry changes.
  useEffect(() => {
    if (!open) return;
    setForm(entry ? entryToForm(entry) : EMPTY_FORM);
  }, [open, entry]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSave = () => {
    // Split "08:25 AM" back into time + meridiem.
    const [time, meridiem] = form.time12.trim().split(/\s+/);
    onSave({
      id: entry?.id ?? `bell_${Date.now()}`,
      title: form.title.trim(),
      time: time ?? "",
      meridiem: meridiem === "PM" ? "PM" : "AM",
      audioFile: form.audioFile,
      days: form.days,
      status: form.active ? "Active" : "Inactive",
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit Bell Schedule" : "Add New Bell"}
      icon={CalendarCog}
      footer={
        <>
          <button
            onClick={onClose}
            className="text-sm font-medium text-gray-500 hover:text-gray-700 px-3 py-2 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-[#C0001D] hover:bg-[#a0001a] text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
          >
            <CalendarCog size={14} />
            Save Schedule
          </button>
        </>
      }
    >
      {/* Schedule Status banner */}
      <div className="flex items-center justify-between rounded-lg bg-red-50/70 border-l-4 border-[#C0001D] px-4 py-3 mb-5">
        <div>
          <p className="text-sm font-semibold text-gray-800">Schedule Status</p>
          <p className="text-xs text-gray-500 mt-0.5">
            {form.active
              ? "Currently active and participating in the master schedule."
              : "Currently inactive. This bell will not ring."}
          </p>
        </div>
        <Toggle
          checked={form.active}
          onChange={(v) => update("active", v)}
          label="Schedule status"
        />
      </div>

      {/* Bell Name */}
      <label className="text-xs font-medium text-gray-500 mb-1.5 block">
        Bell Name
      </label>
      <input
        type="text"
        value={form.title}
        onChange={(e) => update("title", e.target.value)}
        placeholder="e.g. Period 1 Warning"
        className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
      />

      {/* Time + Audio Track */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">
            Time
          </label>
          <div className="relative">
            <Clock
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={form.time12}
              onChange={(e) => update("time12", e.target.value)}
              placeholder="08:25 AM"
              className="w-full rounded-lg border border-gray-200 bg-gray-50/60 pl-9 pr-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">
            Audio Track
          </label>
          <div className="relative">
            <Music
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <select
              value={form.audioFile}
              onChange={(e) => update("audioFile", e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-gray-50/60 pl-9 pr-8 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
            >
              <option value="" disabled>
                Select a track
              </option>
              {audioOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Active Days */}
      <label className="text-xs font-medium text-gray-500 mb-2 mt-4 block">
        Active Days
      </label>
      <DayPicker
        selected={form.days}
        onChange={(days) => update("days", days)}
      />
    </Modal>
  );
}