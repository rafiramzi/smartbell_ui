"use client";

import { useRef, useState } from "react";
import { FileAudio, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Mp3UploadCard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (files && files.length > 0) {
      setFileName(files[0].name);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <FileAudio size={16} className="text-[#C0001D]" />
        <h2 className="text-base font-semibold text-gray-800">MP3 Upload</h2>
      </div>

      {/* Drop Zone */}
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
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex-1 flex flex-col items-center justify-center text-center rounded-lg border-2 border-dashed px-4 py-8 cursor-pointer transition-colors",
          isDragging
            ? "border-[#C0001D] bg-red-50/50"
            : "border-gray-200 bg-gray-50/40 hover:border-gray-300"
        )}
      >
        <UploadCloud
          size={28}
          className={cn(
            "mb-2 transition-colors",
            isDragging ? "text-[#C0001D]" : "text-gray-300"
          )}
        />
        {fileName ? (
          <p className="text-sm font-medium text-gray-700">{fileName}</p>
        ) : (
          <>
            <p className="text-sm font-medium text-gray-500">
              Drag and drop audio file here
            </p>
            <p className="text-xs text-gray-400 mt-1">
              or click to browse (.mp3, .wav)
            </p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept=".mp3,.wav,audio/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
    </div>
  );
}