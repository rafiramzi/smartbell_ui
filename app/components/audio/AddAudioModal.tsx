"use client";

import { useEffect, useRef, useState } from "react";
import { Music2, UploadCloud, Volume2 } from "lucide-react";
import {
  AddAudioTab,
  AUDIO_ACCEPT,
  AUDIO_MAX_MB,
  NewAudioResult,
  VoiceOption,
} from "../audioTypes";
import { cn } from "@/lib/utils";
import Modal from "../Modal";

interface AddAudioModalProps {
  open: boolean;
  onClose: () => void;
  voiceOptions: VoiceOption[];
  onAdd: (result: NewAudioResult) => void;
}

const TTS_MAX_CHARS = 250;
const MAX_BYTES = AUDIO_MAX_MB * 1024 * 1024;

export default function AddAudioModal({
  open,
  onClose,
  voiceOptions,
  onAdd,
}: AddAudioModalProps) {
  const [tab, setTab] = useState<AddAudioTab>("upload");

  // Upload tab state.
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  // TTS tab state.
  const [text, setText] = useState("");
  const [voice, setVoice] = useState<VoiceOption>(voiceOptions[0]);

  // Reset everything each time the modal opens.
  useEffect(() => {
    if (!open) return;
    setTab("upload");
    setFile(null);
    setError(null);
    setIsDragging(false);
    setText("");
    setVoice(voiceOptions[0]);
  }, [open, voiceOptions]);

  const validateAndSet = (incoming: File | undefined) => {
    if (!incoming) return;
    const name = incoming.name.toLowerCase();
    const okType = AUDIO_ACCEPT.split(",").some((ext) => name.endsWith(ext));
    if (!okType) {
      setError("Unsupported format. Use .mp3 or .wav.");
      setFile(null);
      return;
    }
    if (incoming.size > MAX_BYTES) {
      setError(`File is too large. Max ${AUDIO_MAX_MB}MB.`);
      setFile(null);
      return;
    }
    setError(null);
    setFile(incoming);
  };

  const canSubmit =
    tab === "upload" ? Boolean(file) : text.trim().length > 0;

  const handleSubmit = () => {
    if (tab === "upload" && file) {
      onAdd({ kind: "upload", file });
    } else if (tab === "tts" && text.trim()) {
      onAdd({ kind: "tts", text: text.trim(), voice });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add New Audio"
      footer={
        <>
          <button
            onClick={onClose}
            className="text-sm font-medium text-gray-500 hover:text-gray-700 px-3 py-2 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={cn(
              "flex items-center gap-2 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors",
              canSubmit
                ? "bg-[#C0001D] hover:bg-[#a0001a]"
                : "bg-gray-300 cursor-not-allowed"
            )}
          >
            <Music2 size={14} />
            Add to Library
          </button>
        </>
      }
    >
      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-100 -mt-1 mb-5">
        <button
          onClick={() => setTab("upload")}
          className={cn(
            "pb-2.5 text-sm font-semibold transition-colors -mb-px border-b-2",
            tab === "upload"
              ? "text-[#C0001D] border-[#C0001D]"
              : "text-gray-400 border-transparent hover:text-gray-600"
          )}
        >
          MP3 Upload
        </button>
        <button
          onClick={() => setTab("tts")}
          className={cn(
            "pb-2.5 text-sm font-semibold transition-colors -mb-px border-b-2",
            tab === "tts"
              ? "text-[#C0001D] border-[#C0001D]"
              : "text-gray-400 border-transparent hover:text-gray-600"
          )}
        >
          Text-to-Speech
        </button>
      </div>

      {/* MP3 Upload tab */}
      {tab === "upload" && (
        <div>
          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              validateAndSet(e.dataTransfer.files[0]);
            }}
            className={cn(
              "flex flex-col items-center justify-center text-center rounded-lg border-2 border-dashed px-6 py-10 cursor-pointer transition-colors",
              isDragging
                ? "border-[#C0001D] bg-red-50/50"
                : "border-gray-200 hover:border-gray-300"
            )}
          >
            <div
              className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center mb-3 transition-colors",
                isDragging ? "bg-red-100" : "bg-gray-100"
              )}
            >
              <UploadCloud
                size={26}
                className={isDragging ? "text-[#C0001D]" : "text-gray-400"}
              />
            </div>

            {file ? (
              <p className="text-base font-semibold text-gray-800">
                {file.name}
              </p>
            ) : (
              <>
                <p className="text-base font-semibold text-gray-800">
                  Drag and drop your audio file here
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Supported formats: .mp3, .wav (Max {AUDIO_MAX_MB}MB)
                </p>
              </>
            )}

            <p className="text-xs text-gray-400 my-3">OR</p>

            <span className="border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
              Browse Files
            </span>

            <input
              ref={inputRef}
              type="file"
              accept={`${AUDIO_ACCEPT},audio/*`}
              className="hidden"
              onChange={(e) => validateAndSet(e.target.files?.[0])}
            />
          </div>

          {error && (
            <p className="text-xs text-[#C0001D] mt-2 text-center">{error}</p>
          )}
        </div>
      )}

      {/* Text-to-Speech tab */}
      {tab === "tts" && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Volume2 size={15} className="text-[#C0001D]" />
            <span className="text-sm font-semibold text-gray-700">
              Generate from text
            </span>
          </div>

          <label className="text-xs font-medium text-gray-500 mb-1.5 block">
            Announcement Text
          </label>
          <div className="relative">
            <textarea
              value={text}
              onChange={(e) =>
                setText(e.target.value.slice(0, TTS_MAX_CHARS))
              }
              placeholder="Type the text to convert into audio..."
              rows={4}
              className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
            />
            <span className="absolute bottom-2 right-3 text-[10px] text-gray-400">
              {text.length} / {TTS_MAX_CHARS}
            </span>
          </div>

          <label className="text-xs font-medium text-gray-500 mb-1.5 mt-4 block">
            Voice
          </label>
          <select
            value={voice}
            onChange={(e) => setVoice(e.target.value as VoiceOption)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
          >
            {voiceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      )}
    </Modal>
  );
}