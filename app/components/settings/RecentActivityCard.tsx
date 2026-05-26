"use client";

import { History, Bell, Megaphone } from "lucide-react";
import { ActivityItem } from "../SettingsTypes";

interface RecentActivityCardProps {
  activity: ActivityItem[];
}

export default function RecentActivityCard({
  activity,
}: RecentActivityCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History size={16} className="text-[#C0001D]" />
          <h2 className="text-base font-semibold text-gray-800">
            Recent Activity
          </h2>
        </div>
        <button className="text-xs font-medium text-[#C0001D] hover:text-[#a0001a] transition-colors">
          View All
        </button>
      </div>

      {/* Activity List */}
      <div className="flex flex-col gap-1">
        {activity.map((item) => {
          const isManual = item.kind === "manual";
          return (
            <div key={item.id} className="flex items-start gap-3 py-2">
              <div
                className={
                  isManual
                    ? "w-7 h-7 rounded-full bg-[#C0001D] flex items-center justify-center shrink-0"
                    : "w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0"
                }
              >
                {isManual ? (
                  <Megaphone size={13} className="text-white" />
                ) : (
                  <Bell size={13} className="text-gray-400" />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-700">{item.description}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.timestamp}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}