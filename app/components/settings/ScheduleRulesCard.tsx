"use client";

import { useState } from "react";
import { CalendarCog } from "lucide-react";
import { ScheduleRules } from "../SettingsTypes";
import Toggle from "@/app/components/Toggle";

interface ScheduleRulesCardProps {
  rules: ScheduleRules;
}

interface RuleRowProps {
  title: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

function RuleRow({ title, description, checked, onChange }: RuleRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-3">
      <div className="pr-4">
        <p className="text-sm font-medium text-gray-800">{title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} label={title} />
    </div>
  );
}

export default function ScheduleRulesCard({ rules }: ScheduleRulesCardProps) {
  const [weeklyAutoRepeat, setWeeklyAutoRepeat] = useState(
    rules.weeklyAutoRepeat
  );
  const [holidayMode, setHolidayMode] = useState(rules.holidayMode);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <CalendarCog size={16} className="text-[#C0001D]" />
        <h2 className="text-base font-semibold text-gray-800">Schedule Rules</h2>
      </div>

      {/* Rules */}
      <div className="flex flex-col gap-3">
        <RuleRow
          title="Weekly Auto-Repeat"
          description="Automatically load next week's standard schedule."
          checked={weeklyAutoRepeat}
          onChange={setWeeklyAutoRepeat}
        />
        <RuleRow
          title="Holiday Mode"
          description="Suppress all automated bells during designated breaks."
          checked={holidayMode}
          onChange={setHolidayMode}
        />
      </div>
    </div>
  );
}