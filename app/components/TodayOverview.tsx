"use client";

import { Bell, CheckCircle2 } from "lucide-react";
import { ScheduleData } from "./types";

interface TodayOverviewProps {
  data: ScheduleData;
}

export default function TodayOverview({ data }: TodayOverviewProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full">
      <div className="flex items-start justify-between mb-6">
        <h2 className="text-base font-semibold text-gray-800">Today&apos;s Overview</h2>
        <Bell size={20} className="text-gray-300" />
      </div>

      <div className="flex gap-10 mb-6">
        <div>
          <p className="text-4xl font-bold text-[#C0001D]">{data.totalBells}</p>
          <p className="text-xs text-gray-400 mt-1">Total Bells Scheduled</p>
        </div>
        <div>
          <p className="text-4xl font-bold text-gray-700">{data.bellsRemaining}</p>
          <p className="text-xs text-gray-400 mt-1">Bells Remaining</p>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={14} className="text-[#C0001D]" />
          <span className="text-xs text-gray-500">{data.scheduleLabel}</span>
        </div>
      </div>
    </div>
  );
}