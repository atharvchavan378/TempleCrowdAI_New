/**
 * Crowd Prediction page: pick a temple and date, get an AI-predicted
 * crowd level and estimated visitor count. Also surfaces a simple
 * "best time to visit" heuristic derived from the prediction.
 */

import { useMemo, useState } from "react";
import { FiUsers } from "react-icons/fi";
import { useTemples } from "@/hooks/queries/useTemples";
import { useCrowdPrediction } from "@/hooks/queries/useAI";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";

const levelVariant: Record<string, "success" | "warning" | "danger"> = {
  low: "success",
  moderate: "warning",
  high: "danger",
};

export default function CrowdPredictionPage() {
  const { data: temples } = useTemples(1, 50, "verified");
  const [templeId, setTempleId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const mutation = useCrowdPrediction();

  const options = useMemo(
    () => (temples?.items ?? []).map((t) => ({ value: String(t.id), label: t.temple_name })),
    [temples]
  );

  const handlePredict = () => {
    if (!templeId) return;
    mutation.mutate({ temple_id: Number(templeId), target_date: date });
  };

  const level = mutation.data?.predicted_crowd_level.toLowerCase() ?? "";
  const bestTimeAdvice =
    level === "high"
      ? "Consider visiting early morning (before 7 AM) or late evening to avoid peak crowds."
      : level === "moderate"
      ? "A comfortable time to visit, though mornings are usually calmer."
      : level === "low"
      ? "Great time to visit — minimal wait expected throughout the day."
      : "";

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center gap-2">
        <FiUsers className="text-primary-600" size={22} />
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Crowd Prediction</h1>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select
            label="Temple"
            placeholder="Choose a temple"
            options={options}
            value={templeId}
            onChange={(e) => setTempleId(e.target.value)}
          />
          <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <div className="flex items-end">
            <Button fullWidth onClick={handlePredict} isLoading={mutation.isPending}>
              Predict
            </Button>
          </div>
        </div>

        {mutation.isPending && (
          <div className="mt-8 flex justify-center">
            <Spinner size="lg" />
          </div>
        )}

        {mutation.data && (
          <div className="mt-8 rounded-2xl bg-gray-50 dark:bg-gray-800/50 p-6 text-center">
            <Badge variant={levelVariant[level] ?? "neutral"} className="text-sm px-3 py-1.5">
              {mutation.data.predicted_crowd_level} Crowd Expected
            </Badge>
            <p className="mt-4 text-3xl font-bold text-gray-900 dark:text-gray-100">
              {mutation.data.predicted_visitor_count.toLocaleString()}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Estimated visitors</p>
            <p className="mt-1 text-xs text-gray-400">
              Confidence: {(mutation.data.confidence * 100).toFixed(0)}%
            </p>
            {bestTimeAdvice && (
              <p className="mx-auto mt-4 max-w-md text-sm text-gray-600 dark:text-gray-300">
                💡 {bestTimeAdvice}
              </p>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
