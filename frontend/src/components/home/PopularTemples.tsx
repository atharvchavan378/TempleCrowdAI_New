/**
 * "Popular Temples" section on the homepage, backed by the real
 * verified-temples listing endpoint.
 */

import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useTemples } from "@/hooks/queries/useTemples";
import { TempleCard } from "@/components/temple/TempleCard";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/common/EmptyState";

export function PopularTemples() {
  const { data, isLoading } = useTemples(1, 8, "verified");

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Popular Temples
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Widely visited temples verified on our platform
          </p>
        </div>
        <Link
          to="/temples"
          className="flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          View all <FiArrowRight size={14} />
        </Link>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      ) : !data || data.items.length === 0 ? (
        <EmptyState title="No temples yet" description="Verified temples will be featured here." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.slice(0, 8).map((temple, index) => (
            <TempleCard key={temple.id} temple={temple} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
