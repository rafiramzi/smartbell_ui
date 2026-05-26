"use client";

import { useState } from "react";
import { Volume2, Play, Radio } from "lucide-react";
import { VoiceOption } from "../audioTypes";

interface TextToSpeechCardProps {
  voiceOptions: VoiceOption[];
}

const MAX_CHARS = 250;

export default function TextToSpeechCard({ voiceOptions }: TextToSpeechCardProps) {
  const [text, setText] = useState("");
  const [voice, setVoice] = useState<VoiceOption>(voiceOptions[0]);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <Volume2 size={16} className="text-[#C0001D]" />
        <h2 className="text-base font-semibold text-gray-800">
          Text-to-Speech Broadcast
        </h2>
      </div>

      {/* Announcement Text */}
      <label className="text-xs font-medium text-gray-500 mb-1.5 block">
        Announcement Text
      </label>
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
          placeholder="Type announcement here..."
          rows={3}
          className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
        />
        <span className="absolute bottom-2 right-3 text-[10px] text-gray-400">
          {text.length} / {MAX_CHARS} characters
        </span>
      </div>

      {/* Voice Selection */}
      <label className="text-xs font-medium text-gray-500 mb-1.5 mt-4 block">
        Voice Selection
      </label>
      <div className="flex gap-3">
        <select
          value={voice}
          onChange={(e) => setVoice(e.target.value as VoiceOption)}
          className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
        >
          {voiceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>

        <button className="flex items-center justify-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
          <Play size={14} />
          Play Preview
        </button>

        <button className="flex items-center justify-center gap-2 bg-[#C0001D] hover:bg-[#a0001a] text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
          <Radio size={14} />
          Broadcast
        </button>
      </div>
    </div>
  );
}