import TextToSpeechCard from "../components/TextToSpeachCard";
import Mp3UploadCard from "../components/audio/Mp3UploadCard";
import AudioLibraryTable from "../components/audio/AudioLibraryTable";
import FooterBar from "../components/FootBar";

import { audioTracks, voiceOptions } from "../components/audioMockData";

export default function AudioManagementPage() {
  return (
    <>
      <main className="ml-[120px] pb-14 bg-gray-50 min-h-screen">
        <div className="p-6">
          {/* Page Title */}
          <h1 className="text-xl font-bold text-gray-800">Audio Management</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Manage your daily announcements and bell sounds.
          </p>

          {/* Top Cards */}
          <div className="grid grid-cols-[1.6fr_1fr] gap-5 mt-6">
            <TextToSpeechCard voiceOptions={voiceOptions} />
            <Mp3UploadCard />
          </div>

          {/* Audio Library */}
          <div className="mt-5">
            <AudioLibraryTable tracks={audioTracks} />
          </div>
        </div>
      </main>

      <FooterBar nextBellLabel="Next Bell: Period 4 (11:15 AM)" />
    </>
  );
}