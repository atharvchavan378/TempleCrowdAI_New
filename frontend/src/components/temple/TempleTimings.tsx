/**
 * Temple opening hours and aarti timings display.
 */

import { FiClock, FiSunrise, FiSunset } from "react-icons/fi";
import { formatTime } from "@/utils/formatters";
import type { Temple } from "@/types/temple";

interface TempleTimingsProps {
  temple: Temple;
}

export function TempleTimings({ temple }: TempleTimingsProps) {
  const items = [
    { label: "Opening Time", value: temple.opening_time, icon: <FiClock size={18} /> },
    { label: "Closing Time", value: temple.closing_time, icon: <FiClock size={18} /> },
    { label: "Morning Aarti", value: temple.morning_aarti, icon: <FiSunrise size={18} /> },
    { label: "Evening Aarti", value: temple.evening_aarti, icon: <FiSunset size={18} /> },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-center"
        >
          <span className="text-primary-500">{item.icon}</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">{item.label}</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {formatTime(item.value)}
          </span>
        </div>
      ))}
    </div>
  );
}
