/**
 * "Live Crowd Status" section: lets a visitor pick a verified temple
 * and see today's AI-predicted crowd level, backed by the real
 * /ai/crowd-prediction endpoint.
 */

import { useMemo, useState } from "react";
import { FiUsers } from "react-icons/fi";
import { useTemples } from "@/hooks/queries/useTemples";
import { useCrowdPrediction } from "@/hooks/queries/useAI";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { Badge } from "@/components/ui/Badge";

const levelVariant: Record<string, "success" | "warning" | "danger"> = {
  low: "success",
  moderate: "warning",
  high: "danger",
};

export function LiveCrowdStatus() {
  const { data: temples } = useTemples(1, 50, "verified");
  const [templeId, setTempleId] = useState<string>("");
  const crowdMutation = useCrowdPrediction();

  const options = useMemo(
    () => (temples?.items ?? []).map((t) => ({ value: String(t.id), label: t.temple_name })),
    [temples]
  );

  const handleSelect = (value: string) => {
    setTempleId(value);
    if (value) {
      crowdMutation.mutate({ temple_id: Number(value), target_date: new Date().toISOString().slice(0, 10) });
    }
  };

  const level = crowdMutation.data?.predicted_crowd_level.toLowerCase() ?? "";

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center gap-2">
        <FiUsers className="text-primary-600" size={22} />
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Live Crowd Status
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
              AI-predicted crowd level for today, based on historical patterns.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800/50 p-6">
            {crowdMutation.isPending ? (
              <Spinner />
            ) : crowdMutation.data ? (
              <>
                <Badge variant={levelVariant[level] ?? "neutral"} className="mb-2 text-sm px-3 py-1.5">
                  {crowdMutation.data.predicted_crowd_level}
                </Badge>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {crowdMutation.data.predicted_visitor_count.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Estimated visitors today</p>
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
