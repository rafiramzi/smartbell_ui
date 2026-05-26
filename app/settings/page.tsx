import GeneralConfigCard from "../components/settings/GeneralConfigCard";
import AdminProfileCard from "../components/settings/AdminProfileCard";
import ScheduleRulesCard from "../components/settings/ScheduleRulesCard";
import RecentActivityCard from "../components/settings/RecentActivityCard";
import FooterBar from "../components/FootBar";

// Demo data — swap these imports for an API fetch when the backend is ready.
import { settingsData, timezoneOptions } from "../components/Settingsmockdata";

export default function SettingsPage() {
  const { general, admin, rules, activity } = settingsData;

  return (
    <>
      <main className="ml-[120px] pb-14 bg-gray-50 min-h-screen">
        <div className="p-6">
          {/* Page Title */}
          <h1 className="text-3xl font-bold text-gray-800">System Settings</h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage global configuration, schedules, and administrative
            preferences.
          </p>

          {/* Top Row: General Config + Admin Profile */}
          <div className="grid grid-cols-[1.7fr_1fr] gap-5 mt-6">
            <GeneralConfigCard
              config={general}
              timezoneOptions={timezoneOptions}
            />
            <AdminProfileCard admin={admin} />
          </div>

          {/* Bottom Row: Schedule Rules + Recent Activity */}
          <div className="grid grid-cols-2 gap-5 mt-5">
            <ScheduleRulesCard rules={rules} />
            <RecentActivityCard activity={activity} />
          </div>
        </div>
      </main>

      <FooterBar nextBellLabel="Next Bell: Period 4 (11:15 AM)" />
    </>
  );
}