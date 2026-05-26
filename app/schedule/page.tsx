import { Plus } from "lucide-react";
import WeeklySchedulePanel from "../components/schedule/WeeklySchedulePanel";
import FooterBar from "../components/FootBar";

// Demo data — swap these imports for an API fetch when the backend is ready.
import { scheduleEntries, dayFilterOptions } from "../components/scheduleMockData";

export default function SchedulePage() {
  return (
    <>
      <main className="ml-[120px] pb-14 bg-gray-50 min-h-screen">
        <div className="p-6">
          {/* Page Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Weekly Schedule
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Manage bell timings, assigned audio, and active days.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors shrink-0">
              <Plus size={16} />
              Add New Bell
            </button>
          </div>

          {/* Schedule Panel */}
          <div className="mt-6">
            <WeeklySchedulePanel
              entries={scheduleEntries}
              dayFilterOptions={dayFilterOptions}
            />
          </div>
        </div>
      </main>

      <FooterBar nextBellLabel="Next Bell: Period 4 (11:15 AM)" />
    </>
  );
}