import TextToSpeechCard from "../components/audio/TextToSpeachCard";
import Mp3UploadCard from "../components/audio/Mp3UploadCard";
import AudioLibraryTable from "../components/audio/AudioLibraryTable";
import AddAudioButton from "../components/audio/AddAudioButton";
import FooterBar from "../components/FootBar";

// Demo data — swap these imports for an API fetch when the backend is ready.
import { audioTracks, voiceOptions } from "../components/audioMockData";

export default function AudioManagementPage() {
  return (
    <>
      <main className="ml-[120px] pb-14 bg-gray-50 min-h-screen">
        <div className="p-6">
          {/* Page Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Audio Management
              </h1>
              <p className="text-sm text-gray-400 mt-0.5">
                Manage your daily announcements and bell sounds.
              </p>
            </div>
            <AddAudioButton voiceOptions={voiceOptions} />
          </div>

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