"use client";

import { useState } from "react";
import { List, CalendarDays, Plus } from "lucide-react";
import { BellEntry, ScheduleView } from "../scheduleTypes";
import { cn } from "@/lib/utils";
import ScheduleRow from "./ScheduleRow";
import BellScheduleModal from "./BellScheduleModal";
import ConfirmDialog from "../ConfirmDialog";

interface WeeklySchedulePanelProps {
  initialEntries: BellEntry[];
  dayFilterOptions: string[];
  audioOptions: string[];
}

export default function WeeklySchedulePanel({
  initialEntries,
  dayFilterOptions,
  audioOptions,
}: WeeklySchedulePanelProps) {
  const [entries, setEntries] = useState<BellEntry[]>(initialEntries);
  const [view, setView] = useState<ScheduleView>("list");
  const [dayFilter, setDayFilter] = useState(dayFilterOptions[0]);

  // Modal state. editing = null means "add new"; undefined means closed.
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BellEntry | null>(null);

  // Pending deletion — the entry awaiting confirmation, or null.
  const [pendingDelete, setPendingDelete] = useState<BellEntry | null>(null);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (entry: BellEntry) => {
    setEditing(entry);
    setModalOpen(true);
  };

  const handleSave = (saved: BellEntry) => {
    setEntries((prev) => {
      const exists = prev.some((e) => e.id === saved.id);
      return exists
        ? prev.map((e) => (e.id === saved.id ? saved : e))
        : [...prev, saved];
    });
  };

  // Row delete button only stages the entry; actual removal waits for confirm.
  const requestDelete = (entry: BellEntry) => {
    setPendingDelete(entry);
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    setEntries((prev) => prev.filter((e) => e.id !== pendingDelete.id));
    setPendingDelete(null);
  };

  return (
    <>
      {/* Header row with Add button */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Weekly Schedule</h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage bell timings, assigned audio, and active days.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors shrink-0"
        >
          <Plus size={16} />
          Add New Bell
        </button>
      </div>

      {/* Panel */}
      <div className="bg-white rounded-xl border border-gray-100 mt-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView("list")}
              className={cn(
                "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-colors",
                view === "list"
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <List size={14} />
              List View
            </button>
            <button
              onClick={() => setView("calendar")}
              className={cn(
                "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md transition-colors",
                view === "calendar"
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <CalendarDays size={14} />
              Calendar
            </button>
          </div>

          <select
            value={dayFilter}
            onChange={(e) => setDayFilter(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
          >
            {dayFilterOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Body */}
        {view === "list" ? (
          <div className="divide-y divide-gray-100">
            {entries.length > 0 ? (
              entries.map((entry) => (
                <ScheduleRow
                  key={entry.id}
                  entry={entry}
                  onEdit={openEdit}
                  onDelete={requestDelete}
                />
              ))
            ) : (
              <p className="px-6 py-12 text-center text-sm text-gray-400">
                No bells scheduled.
              </p>
            )}
          </div>
        ) : (
          <p className="px-6 py-16 text-center text-sm text-gray-400">
            Calendar view coming soon.
          </p>
        )}
      </div>

      {/* Add / Edit Modal */}
      <BellScheduleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        entry={editing}
        audioOptions={audioOptions}
        onSave={handleSave}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Bell"
        message={
          pendingDelete
            ? `Are you sure you want to delete "${pendingDelete.title}"? This action cannot be undone.`
            : ""
        }
      />
    </>
  );
}