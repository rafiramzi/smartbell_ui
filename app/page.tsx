import BellScheduleTable from "./components/audio/BellScheduleTable";
import FooterBar from "./components/FootBar";
import NextBellCard from "./components/dashboard/NextBellCard";
import TodayOverview from "./components/TodayOverview";

import { nextBell, scheduleData } from "./components/mockData";

export default function DashboardPage() {
  return (
    <>
      <main className="ml-[120px] pb-14 bg-gray-50 min-h-screen">
        {/* Top Cards */}
        <div className="p-6 grid grid-cols-[420px_1fr] gap-5">
          <NextBellCard data={nextBell} />
          <TodayOverview data={scheduleData} />
        </div>

        {/* Schedule Table */}
        <div className="px-6 pb-6">
          <BellScheduleTable periods={scheduleData.periods} />
        </div>
      </main>

      <FooterBar nextBellLabel={`Next Bell: ${nextBell.periodName} (11:15 AM)`} />
    </>
  );
}