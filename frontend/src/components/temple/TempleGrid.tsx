/**
 * Responsive grid of TempleCards with an empty state fallback.
 */

import { FiHome } from "react-icons/fi";
import { TempleCard } from "@/components/temple/TempleCard";
import { EmptyState } from "@/components/common/EmptyState";
import type { TempleListItem } from "@/types/temple";

interface TempleGridProps {
  temples: TempleListItem[];
  emptyMessage?: string;
}

export function TempleGrid({ temples, emptyMessage = "No temples found" }: TempleGridProps) {
  if (temples.length === 0) {
    return (
      <EmptyState
        icon={<FiHome size={28} />}
        title={emptyMessage}
        description="Try adjusting your search or filters to find what you're looking for."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {temples.map((temple, index) => (
        <TempleCard key={temple.id} temple={temple} index={index} />
      ))}
    </div>
  );
}
