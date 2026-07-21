import { useEffect, useMemo, useState } from "react";
import { FiTruck } from "react-icons/fi";

import { useTemples } from "@/hooks/queries/useTemples";
import { useParkingPrediction } from "@/hooks/queries/useAI";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";

export default function ParkingPredictionPage() {
  const { data: temples } = useTemples(1, 50, "verified");

  const [templeId, setTempleId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [hour, setHour] = useState(new Date().getHours());

  const mutation = useParkingPrediction();

  const templeOptions = useMemo(() =>
    (temples?.items ?? []).map((t) => ({
      value: String(t.id),
      label: t.temple_name,
    })),
    [temples]
  );

  useEffect(() => {
    if (templeOptions.length > 0 && !templeId) {
      setTempleId(templeOptions[0].value);
    }
  }, [templeOptions, templeId]);

  const handlePredict = () => {
    console.log("Predict button clicked");

    console.log({
      templeId,
      date,
      hour,
    });

    if (!templeId) {
      alert("Please select a temple");
      return;
    }

    mutation.mutate(
      {
        temple_id: Number(templeId),
        target_date: date,
        target_hour: Number(hour),
      },
      {
        onSuccess: (data) => {
          console.log("SUCCESS:", data);
        },
        onError: (err) => {
          console.log("ERROR:", err);
        },
      }
    );
  };

  const availability =
    mutation.data?.predicted_availability_percent ?? 0;

  let badge: "success" | "warning" | "danger" = "success";

  if (availability < 20) badge = "danger";
  else if (availability < 60) badge = "warning";
console.log("Temple ID:", templeId);
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center gap-2">
        <FiTruck size={22} className="text-primary-600" />
        <h1 className="text-2xl font-bold">
          Parking Prediction
        </h1>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">

          <Select
  label="Temple"
  placeholder="Select Temple"
  options={templeOptions}
  value={templeId}
  onChange={(e) => {
    console.log("Selected Temple:", e.target.value);
    setTempleId(e.target.value);
  }}
/>

          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <Input
            label="Hour"
            type="number"
            min={0}
            max={23}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
          />

          <div className="flex items-end">
            <Button
              fullWidth
              onClick={handlePredict}
              isLoading={mutation.isPending}
            >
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
          <div className="mt-8 rounded-2xl bg-gray-50 dark:bg-gray-800 p-6 text-center">

            <Badge variant={badge}>
              {availability}% Available
            </Badge>

            <h2 className="mt-4 text-4xl font-bold">
              {availability}%
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {mutation.data.recommendation}
            </p>

          </div>
        )}
      </Card>
    </div>
  );
}