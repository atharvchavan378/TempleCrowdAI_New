/**
 * "Live Parking Status" section: predicts parking availability for a
 * chosen temple and hour, backed by the real /ai/parking-prediction
 * endpoint.
 */

import { useMemo, useState } from "react";
import { FiTruck } from "react-icons/fi";
import { useTemples } from "@/hooks/queries/useTemples";
import { useParkingPrediction } from "@/hooks/queries/useAI";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";

export function LiveParkingStatus() {
  const { data: temples } = useTemples(1, 50, "verified");
  const [templeId, setTempleId] = useState<string>("");
  const parkingMutation = useParkingPrediction();

  const options = useMemo(
    () => (temples?.items ?? []).map((t) => ({ value: String(t.id), label: t.temple_name })),
    [temples]
  );

  const handleSelect = (value: string) => {
    setTempleId(value);
    if (value) {
      parkingMutation.mutate({
        temple_id: Number(value),
        target_date: new Date().toISOString().slice(0, 10),
        target_hour: new Date().getHours(),
      });
    }
  };

  const availability = parkingMutation.data?.predicted_availability_percent ?? 0;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center gap-2">
        <FiTruck className="text-primary-600" size={22} />
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Live Parking Status
        </h2>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <Select
              label="Select a Temple"
              placeholder="Choose a temple"
              options={options}
              value={templeId}
              onChange={(e) => handleSelect(e.target.value)}
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              AI-predicted parking availability for the current hour.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800/50 p-6">
            {parkingMutation.isPending ? (
              <Spinner />
            ) : parkingMutation.data ? (
              <>
                <div className="relative h-24 w-24">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="10" className="text-gray-200 dark:text-gray-700" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeDasharray={`${(availability / 100) * 264} 264`}
                      strokeLinecap="round"
                      className="text-primary-600"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-gray-900 dark:text-gray-100">
                    {availability.toFixed(0)}%
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
                  {parkingMutation.data.recommendation}
                </p>
              </>
            ) : (
              <p className="text-sm text-gray-400">Select a temple to see live status</p>
            )}
          </div>
        </div>
      </Card>
    </section>
  );
}
