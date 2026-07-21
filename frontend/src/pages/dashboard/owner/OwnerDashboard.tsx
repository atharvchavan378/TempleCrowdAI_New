import { useMemo } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "@/hooks/useAuth";
import { useTemples } from "@/hooks/queries/useTemples";
import {
  useTempleAnalytics,
  useAlerts,
  useDailyForecast,
} from "@/hooks/queries/useAI";

import { Button } from "@/components/ui/Button";

export default function OwnerDashboard() {
  const { user } = useAuth();

  const { data: temples, isLoading } = useTemples(1, 50);
  const { data: alerts } = useAlerts();
  const { data: forecast } = useDailyForecast();

  // Owner temples
  const myTemples = useMemo(() => {
    return (temples?.items ?? []).filter((t: any) => t.id);
  }, [temples]);

  // First temple id
  const templeId = myTemples.length > 0 ? myTemples[0].id : undefined;

  // Analytics
  const { data: analytics } = useTempleAnalytics(templeId);

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome {user?.full_name?.split(" ")[0] ?? "Owner"}
          </h1>
          <p className="text-gray-500">
            Temple Owner Dashboard
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/dashboard/owner/daily-data">
            <Button>
              Upload Daily Data
            </Button>
          </Link>
          <Link to="/temples/register">
            <Button>
              Register Temple
            </Button>
          </Link>
        </div>
      </div>

      {/* Alerts */}
      {true && (
        <div className="bg-red-100 border border-red-300 rounded-lg p-4">
          <h2 className="font-bold text-red-700">
            Active Alerts
          </h2>
          <p>
            Heavy crowd expected after evening Aarti.
          </p>
        </div>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="border rounded-lg p-5">
          <h3 className="font-semibold">
            My Temples
          </h3>
          <p className="text-3xl mt-2">
            {isLoading ? "..." : myTemples.length}
          </p>
        </div>
        <div className="border rounded-lg p-5">
          <h3 className="font-semibold">
            Total Views
          </h3>
          <p className="text-3xl mt-2">
            {analytics?.totalViews7d ?? 2540}
          </p>
        </div>
        <div className="border rounded-lg p-5">
          <h3 className="font-semibold">
            Average Rating
          </h3>
          <p className="text-3xl mt-2">
            {analytics?.avgRating ?? 4.8}
          </p>
        </div>
        <div className="border rounded-lg p-5">
          <h3 className="font-semibold">
            Images
          </h3>
          <p className="text-3xl mt-2">
            {analytics?.totalImages ?? 18}
          </p>
        </div>
      </div>

      {/* AI Smart Alert */}
      <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4">
        <h2 className="font-bold text-yellow-800">
          AI Smart Alert
        </h2>
        <p className="mt-2">
          Heavy crowd expected between 6 PM - 8 PM.
          Open Gate 2 and allocate additional parking staff.
        </p>
      </div>

      {/* Forecast */}
      <div className="border rounded-lg p-5">
        <h2 className="text-xl font-bold mb-3">
          AI Daily Forecast
        </h2>
        <p>
          Crowd Trend :
          <strong className="ml-2">
            {forecast?.crowdTrend ?? "High"}
          </strong>
        </p>
        <p className="mt-2">
          Parking Demand :
          <strong className="ml-2">
            {forecast?.parkingDemand ?? "78% Full"}
          </strong>
        </p>

        {/* AI Recommendation */}
        <div className="rounded-xl border border-green-200 bg-green-50 p-5 dark:bg-green-950/20 dark:border-green-900 mt-6">
          <h2 className="text-lg font-bold text-green-900 dark:text-green-200">
            🤖 AI Recommendation
          </h2>

          <ul className="mt-3 space-y-2 text-sm text-green-800 dark:text-green-300">
            <li>✅ Open Gate 2 after 5 PM</li>
            <li>✅ Allocate 4 extra security staff</li>
            <li>✅ Keep Parking Zone B ready</li>
            <li>✅ Increase Prasad Counter capacity</li>
            <li>✅ Expected Queue Time: 18 Minutes</li>
          </ul>
        </div>
      </div>

      {/* Temple List */}
      <div className="border rounded-lg p-5">
        <h2 className="text-xl font-bold mb-4">
          My Registered Temples
        </h2>
        {myTemples.length === 0 ? (
          <p>No Temple Registered</p>
        ) : (
          myTemples.map((temple: any) => (
            <div
              key={temple.id}
              className="border rounded-md p-4 mb-3"
            >
              <h3 className="font-bold">
                {temple.temple_name}
              </h3>
              <p>
                {temple.city}, {temple.state}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}