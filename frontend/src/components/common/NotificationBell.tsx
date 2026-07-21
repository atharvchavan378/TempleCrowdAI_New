import { useState } from "react";
import { FiBell } from "react-icons/fi";
import { useAlerts } from "@/hooks/queries/useAI";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { data: alerts } = useAlerts();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative"
      >
        <FiBell className="text-2xl text-gray-700 dark:text-white cursor-pointer" />

        {alerts?.alerts?.length > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
            {alerts.alerts.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 rounded-xl border bg-white dark:bg-gray-900 shadow-xl z-50">

          <div className="border-b px-4 py-3 font-bold">
            🔔 AI Notifications
          </div>

          <div className="max-h-72 overflow-y-auto">

            {alerts?.alerts?.length ? (
              alerts.alerts.map((item: string, index: number) => (
                <div
                  key={index}
                  className="border-b px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  🚨 {item}
                </div>
              ))
            ) : (
              <div className="p-4 text-sm text-gray-500">
                No notifications.
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}