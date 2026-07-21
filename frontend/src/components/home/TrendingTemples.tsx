/**
 * "Trending Temples" section on the homepage.
 *
 * NOTE: The backend does not yet track per-temple view/visit counts,
 * so trending is approximated using the most recently registered
 * verified temples. Swapping in a true trending metric later only
 * requires changing the underlying query on the backend.
 */

import { FiTrendingUp } from "react-icons/fi";
import { useTemples } from "@/hooks/queries/useTemples";
import { TempleCard } from "@/components/temple/TempleCard";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/common/EmptyState";

export function TrendingTemples() {
  const { data, isLoading } = useTemples(1, 4, "verified");

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center gap-2">
        <FiTrendingUp className="text-primary-600" size={22} />
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Trending Now
        </h2>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      ) : !data || data.items.length === 0 ? (
        <EmptyState title="Nothing trending yet" description="Check back soon." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((temple, index) => (
            <TempleCard key={temple.id} temple={temple} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
