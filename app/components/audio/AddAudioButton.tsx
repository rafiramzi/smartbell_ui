"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { NewAudioResult, VoiceOption } from "../audioTypes";
import AddAudioModal from "./AddAudioModal";

interface AddAudioButtonProps {
  voiceOptions: VoiceOption[];
}

export default function AddAudioButton({ voiceOptions }: AddAudioButtonProps) {
  const [open, setOpen] = useState(false);

  const handleAdd = (result: NewAudioResult) => {
    // Demo only — no backend yet.
    // When the API is ready, POST here:
    //   - result.kind === "upload": multipart upload of result.file
    //   - result.kind === "tts": send result.text + result.voice
    console.log("Add to library:", result);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-[#C0001D] hover:bg-[#a0001a] text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors shrink-0"
      >
        <Plus size={16} />
        Add New Audio
      </button>

      <AddAudioModal
        open={open}
        onClose={() => setOpen(false)}
        voiceOptions={voiceOptions}
        onAdd={handleAdd}
      />
    </>
  );
}