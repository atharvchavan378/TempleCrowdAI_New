/**
 * Temple gallery grid that opens a fullscreen Lightbox on click.
 */

import { useState } from "react";
import { Lightbox } from "@/components/common/Lightbox";
import { EmptyState } from "@/components/common/EmptyState";
import { FiImage } from "react-icons/fi";
import { env } from "@/config/env";
import { resolveImageUrl } from "@/utils/formatters";
import type { TempleImage } from "@/types/temple";

interface TempleGalleryProps {
  images: TempleImage[];
}

export function TempleGallery({ images }: TempleGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <EmptyState
        icon={<FiImage size={28} />}
        title="No gallery images yet"
        description="Images uploaded by the temple owner will appear here."
      />
    );
  }

  const resolvedUrls = images.map((image) => resolveImageUrl(image.image_url, env.UPLOADS_BASE_URL));

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {resolvedUrls.map((url, index) => (
          <button
            key={images[index].id}
            onClick={() => setActiveIndex(index)}
            className="aspect-square overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700"
          >
            <img
              src={url}
              alt={`Gallery ${index + 1}`}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </button>
        ))}
      </div>
      <Lightbox
        images={resolvedUrls}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
