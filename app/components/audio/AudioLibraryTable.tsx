"use client";

import { useState } from "react";
import { Music2, SlidersHorizontal, Play, Trash2 } from "lucide-react";
import { AudioTrack } from "../audioTypes";
import ConfirmDialog from "../ConfirmDialog";

interface AudioLibraryTableProps {
  tracks: AudioTrack[];
}

export default function AudioLibraryTable({
  tracks: initialTracks,
}: AudioLibraryTableProps) {
  const [tracks, setTracks] = useState<AudioTrack[]>(initialTracks);

  // Track awaiting delete confirmation, or null.
  const [pendingDelete, setPendingDelete] = useState<AudioTrack | null>(null);

  const confirmDelete = () => {
    if (!pendingDelete) return;
    setTracks((prev) => prev.filter((t) => t.id !== pendingDelete.id));
    setPendingDelete(null);
    // Demo only — call the API DELETE endpoint here when the backend is ready.
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100">
      {/* Table Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Music2 size={16} className="text-[#C0001D]" />
          <h2 className="text-base font-semibold text-gray-800">Audio Library</h2>
        </div>
        <button className="text-gray-400 hover:text-[#C0001D] transition-colors">
          <SlidersHorizontal size={16} />
        </button>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[3fr_1fr_1.5fr_1fr] px-6 py-3 border-b border-gray-50">
        {["File Name", "Duration", "Date Added", "Actions"].map((col, i) => (
          <span
            key={col}
            className={`text-[11px] font-semibold text-gray-400 uppercase tracking-wide ${
              i === 3 ? "text-right" : ""
            }`}
          >
            {col}
          </span>
        ))}
      </div>

      {/* Rows */}
      <div className="divide-y divide-gray-50">
        {tracks.length > 0 ? (
          tracks.map((track) => (
            <div
              key={track.id}
              className="grid grid-cols-[3fr_1fr_1.5fr_1fr] items-center px-6 py-4 hover:bg-gray-50/60 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Music2 size={14} className="text-gray-300 shrink-0" />
                <span className="text-sm font-medium text-gray-700">
                  {track.fileName}
                </span>
              </div>
              <span className="text-sm text-gray-500 tabular-nums">
                {track.duration}
              </span>
              <span className="text-sm text-gray-500">{track.dateAdded}</span>
              <div className="flex items-center justify-end gap-3">
                <button
                  className="text-gray-400 hover:text-[#C0001D] transition-colors"
                  aria-label={`Play ${track.fileName}`}
                >
                  <Play size={15} />
                </button>
                <button
                  onClick={() => setPendingDelete(track)}
                  className="text-gray-400 hover:text-[#C0001D] transition-colors"
                  aria-label={`Delete ${track.fileName}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="px-6 py-10 text-center text-sm text-gray-400">
            No audio files in the library.
          </p>
        )}
      </div>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Audio"
        message={
          pendingDelete
            ? `Are you sure you want to delete "${pendingDelete.fileName}"? This action cannot be undone.`
            : ""
        }
      />
    </div>
  );
}