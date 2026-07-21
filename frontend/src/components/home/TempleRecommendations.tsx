/**
 * "Temple Recommendations" section: quick-start recommendation widget
 * on the homepage, backed by the real /ai/recommend endpoint.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCompass } from "react-icons/fi";
import { useTempleRecommendations } from "@/hooks/queries/useAI";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { INDIAN_STATES, TEMPLE_TYPE_LABELS } from "@/config/constants";

export function TempleRecommendations() {
  const [state, setState] = useState("");
  const [deity, setDeity] = useState("");
  const recommendMutation = useTempleRecommendations();

  const handleRecommend = () => {
    recommendMutation.mutate({
      state: state || undefined,
      preferred_deity: deity || undefined,
      limit: 4,
    });
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center gap-2">
        <FiCompass className="text-primary-600" size={22} />
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Personalized Temple Recommendations
        </h2>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select
            label="Preferred State"
            placeholder="Any state"
            options={INDIAN_STATES.map((s) => ({ value: s, label: s }))}
            value={state}
            onChange={(e) => setState(e.target.value)}
          />
          <Select
            label="Preferred Deity"
            placeholder="Any deity"
            options={Object.entries(TEMPLE_TYPE_LABELS).map(([value, label]) => ({ value, label }))}
            value={deity}
            onChange={(e) => setDeity(e.target.value)}
          />
          <div className="flex items-end">
            <Button fullWidth onClick={handleRecommend} isLoading={recommendMutation.isPending}>
              Get Recommendations
            </Button>
          </div>
        </div>

        {recommendMutation.isPending && (
          <div className="mt-6 flex justify-center">
            <Spinner />
          </div>
        )}

        {recommendMutation.data && recommendMutation.data.recommendations.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recommendMutation.data.recommendations.map((rec) => (
              <Link
                key={rec.temple_id}
                to={`/temples/${rec.temple_id}`}
                className="flex items-center justify-between rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-primary-400 transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{rec.temple_name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {rec.city}, {rec.state}
                  </p>
                </div>
                <span className="text-xs font-semibold text-primary-600">
                  {(rec.relevance_score * 100).toFixed(0)}% match
                </span>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </section>
  );
}
