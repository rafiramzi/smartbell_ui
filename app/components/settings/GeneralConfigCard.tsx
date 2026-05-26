"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { GeneralConfig, Timezone } from "../SettingsTypes";

interface GeneralConfigCardProps {
  config: GeneralConfig;
  timezoneOptions: Timezone[];
}

export default function GeneralConfigCard({
  config,
  timezoneOptions,
}: GeneralConfigCardProps) {
  const [schoolName, setSchoolName] = useState(config.schoolName);
  const [timezone, setTimezone] = useState<Timezone>(config.timezone);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
        <SlidersHorizontal size={16} className="text-[#C0001D]" />
        <h2 className="text-base font-semibold text-gray-800">
          General Configuration
        </h2>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-2 gap-4 mt-5">
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">
            School Name
          </label>
          <input
            type="text"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">
            Timezone
          </label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value as Timezone)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-[#C0001D] transition-colors"
          >
            {timezoneOptions.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Speaker Status */}
      <div className="mt-5">
        <label className="text-xs font-medium text-gray-500 mb-1.5 block">
          Speaker Status
        </label>
        <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50/60 px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <span
              className={
                config.speakerConnected
                  ? "w-2 h-2 rounded-full bg-green-500"
                  : "w-2 h-2 rounded-full bg-gray-300"
              }
            />
            <span className="text-sm text-gray-700">{config.speakerName}</span>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-gray-500 border border-gray-200 bg-white">
            {config.speakerConnected ? "Connected" : "Offline"}
          </span>
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end mt-5">
        <button className="border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
}