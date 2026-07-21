import React from "react";

export default function VisitorDashboard() {
  return (
    <div className="space-y-6">
      
      {/* --- New Smart Notification Section --- */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 dark:bg-blue-950/20 dark:border-blue-900">
        <h2 className="text-lg font-bold text-blue-900 dark:text-blue-200">
          🔔 Smart Notification
        </h2>
        <p className="mt-2 text-sm text-blue-800 dark:text-blue-300">
          AI recommends visiting before 10:00 AM to avoid heavy crowd today.
        </p>
      </div>

      {/* --- AI Alerts Section --- */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 dark:bg-red-950/20 dark:border-red-900">
        <h2 className="text-lg font-bold text-red-900 dark:text-blue-200">
          {/* AI Alerts Section */}
        </h2>
        <p className="mt-2 text-sm text-red-800 dark:text-red-300">
          🚨 AI Alerts - Heavy crowd expected - Parking almost full
        </p>
      </div>

      {/* Rest of your dashboard content... */}
    </div>
  );
}