/**
 * Recommendations page: combines personalized recommendations,
 * nearby-temple discovery (via browser geolocation), and a smart
 * multi-stop route suggestion — all backed by the single
 * /ai/recommend endpoint with different parameter sets.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCompass, FiMapPin, FiNavigation } from "react-icons/fi";
import { useTempleRecommendations } from "@/hooks/queries/useAI";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/common/EmptyState";
import { INDIAN_STATES, TEMPLE_TYPE_LABELS } from "@/config/constants";
import { toast } from "@/utils/toast";
import type { RecommendedTemple } from "@/types/ai";

const TABS = ["For You", "Near Me", "Smart Route"] as const;
type Tab = (typeof TABS)[number];

function RecommendationList({ recommendations }: { recommendations: RecommendedTemple[] }) {
  if (recommendations.length === 0) {
    return <EmptyState title="No recommendations yet" description="Try adjusting your preferences." />;
  }
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {recommendations.map((rec, index) => (
        <Link
          key={rec.temple_id}
          to={`/temples/${rec.temple_id}`}
          className="flex items-center justify-between rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-primary-400 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-primary-500/15 dark:text-primary-400">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{rec.temple_name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{rec.city}, {rec.state}</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-primary-600">
            {(rec.relevance_score * 100).toFixed(0)}%
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function RecommendationsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("For You");
  const [state, setState] = useState("");
  const [deity, setDeity] = useState("");
  const forYouMutation = useTempleRecommendations();
  const nearMeMutation = useTempleRecommendations();
  const routeMutation = useTempleRecommendations();
  const [isLocating, setIsLocating] = useState(false);

  const handleForYou = () => {
    forYouMutation.mutate({ state: state || undefined, preferred_deity: deity || undefined, limit: 8 });
  };

  const handleNearMe = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        nearMeMutation.mutate({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          max_distance_km: 50,
          limit: 8,
        });
      },
      () => {
        setIsLocating(false);
        toast.error("Could not access your location. Please allow location access.");
      }
    );
  };

  const handleSmartRoute = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        routeMutation.mutate({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          max_distance_km: 30,
          limit: 5,
        });
      },
      () => {
        setIsLocating(false);
        toast.error("Could not access your location. Please allow location access.");
      }
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-6 flex items-center gap-2">
        <FiCompass className="text-primary-600" size={22} />
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
          Temple Recommendations
        </h1>
      </div>

      <div className="mb-6 flex gap-1 border-b border-gray-200 dark:border-gray-800">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "border-primary-600 text-primary-600"
                : "border-transparent text-gray-500 dark:text-gray-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "For You" && (
        <Card className="p-6">
          <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
            Get recommendations tailored to your preferred deity and region.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Select
              label="State"
              placeholder="Any state"
              options={INDIAN_STATES.map((s) => ({ value: s, label: s }))}
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
            <Select
              label="Deity"
              placeholder="Any deity"
              options={Object.entries(TEMPLE_TYPE_LABELS).map(([value, label]) => ({ value, label }))}
              value={deity}
              onChange={(e) => setDeity(e.target.value)}
            />
            <div className="flex items-end">
              <Button fullWidth onClick={handleForYou} isLoading={forYouMutation.isPending}>
                Get Recommendations
              </Button>
            </div>
          </div>
          <div className="mt-6">
            {forYouMutation.isPending ? (
              <div className="flex justify-center py-8"><Spinner /></div>
            ) : forYouMutation.data ? (
              <RecommendationList recommendations={forYouMutation.data.recommendations} />
            ) : null}
          </div>
        </Card>
      )}

      {activeTab === "Near Me" && (
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <FiMapPin size={16} />
            Find temples within 50km of your current location.
          </div>
          <Button onClick={handleNearMe} isLoading={isLocating || nearMeMutation.isPending}>
            Use My Location
          </Button>
          <div className="mt-6">
            {nearMeMutation.isPending ? (
              <div className="flex justify-center py-8"><Spinner /></div>
            ) : nearMeMutation.data ? (
              <RecommendationList recommendations={nearMeMutation.data.recommendations} />
            ) : null}
          </div>
        </Card>
      )}

      {activeTab === "Smart Route" && (
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <FiNavigation size={16} />
            Suggests a compact route of nearby temples worth combining into a single visit.
          </div>
          <Button onClick={handleSmartRoute} isLoading={isLocating || routeMutation.isPending}>
            Suggest a Route
          </Button>
          <div className="mt-6">
            {routeMutation.isPending ? (
              <div className="flex justify-center py-8"><Spinner /></div>
            ) : routeMutation.data ? (
              <RecommendationList recommendations={routeMutation.data.recommendations} />
            ) : null}
          </div>
        </Card>
      )}
    </div>
  );
}
