import { useHeatmap } from "@/hooks/queries/useAI";

export default function HeatmapPage() {
  const { data, isLoading } = useHeatmap();

  if (isLoading) {
    return (
      <div className="p-8 text-center text-xl">
        Loading Heatmap...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">
        Temple Crowd Heatmap
      </h1>

      <h2 className="text-xl font-semibold mb-6">
        {data.temple}
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {data.areas.map((area: any) => (
          <div
            key={area.location}
            className="rounded-xl shadow-lg p-5 border"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">
                {area.location}
              </h3>

              <span
                className={`px-3 py-1 rounded-full text-white
                ${
                  area.color === "Red"
                    ? "bg-red-600"
                    : area.color === "Orange"
                    ? "bg-orange-500"
                    : "bg-yellow-500"
                }`}
              >
                {area.status}
              </span>
            </div>

            <div className="mt-5">
              <div className="w-full bg-gray-200 rounded-full h-5">

                <div
                  className={`h-5 rounded-full
                  ${
                    area.color === "Red"
                      ? "bg-red-600"
                      : area.color === "Orange"
                      ? "bg-orange-500"
                      : "bg-yellow-500"
                  }`}
                  style={{
                    width: `${area.crowd}%`,
                  }}
                />

              </div>

              <p className="mt-2 font-semibold">
                Crowd : {area.crowd}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}