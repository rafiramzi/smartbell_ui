import WeeklySchedulePanel from "../components/schedule/WeeklySchedulePanel";
import FooterBar from "../components/FootBar";

// Demo data — swap these imports for an API fetch when the backend is ready.
import {
  scheduleEntries,
  dayFilterOptions,
  audioTrackOptions,
} from "../components/scheduleMockData";

export default function SchedulePage() {
  return (
    <>
      <main className="ml-[120px] pb-14 bg-gray-50 min-h-screen">
        <div className="p-6">
          <WeeklySchedulePanel
            initialEntries={scheduleEntries}
            dayFilterOptions={dayFilterOptions}
            audioOptions={audioTrackOptions}
          />
        </div>
      </main>

      <FooterBar nextBellLabel="Next Bell: Period 4 (11:15 AM)" />
    </>
  );
}