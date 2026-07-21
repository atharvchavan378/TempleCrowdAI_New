import {
  FiUsers,
  FiTruck,
  FiClock,
  FiAlertTriangle,
  FiPackage,
} from "react-icons/fi";

import {
  useLiveStatus,
  useAlerts,
} from "@/hooks/queries/useAI";

export default function AdminDashboard() {
  const { data: live } = useLiveStatus();
  const { data: alerts } = useAlerts();

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold">
          🤖 AI Admin Dashboard
        </h1>

        <p className="text-gray-500">
          Live AI Monitoring
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5">

        <div className="rounded-xl border p-5">
          <FiUsers size={28} />
          <p className="mt-2 text-gray-500">Predicted Crowd</p>
          <h2 className="text-2xl font-bold">
            {live?.crowd ?? "--"}
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <FiTruck size={28} />
          <p className="mt-2 text-gray-500">Parking</p>
          <h2 className="text-2xl font-bold">
            {live?.parking ?? "--"}%
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <FiClock size={28} />
          <p className="mt-2 text-gray-500">Queue</p>
          <h2 className="text-2xl font-bold">
            {live?.queue_time ?? "--"} min
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <FiPackage size={28} />
          <p className="mt-2 text-gray-500">Status</p>
          <h2 className="text-2xl font-bold">
            {live?.status ?? "--"}
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <FiAlertTriangle size={28} />
          <p className="mt-2 text-gray-500">AI Alerts</p>
          <h2 className="text-2xl font-bold">
            {alerts?.alerts?.length ?? 0}
          </h2>
        </div>

      </div>

      <div className="rounded-xl border p-5">

        <h2 className="text-xl font-bold mb-4">
          🚨 AI Alerts
        </h2>

        {alerts?.alerts?.map((item: string, index: number) => (
          <div
            key={index}
            className="mb-3 rounded-lg bg-red-100 border border-red-300 p-3"
          >
            {item}
          </div>
        ))}

      </div>

    </div>
  );
}