/**
 * Temple card used in grids across the homepage, search results, and
 * owner dashboards.
 */

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { env } from "@/config/env";
import { TEMPLE_STATUS_LABELS, TEMPLE_TYPE_LABELS } from "@/config/constants";
import { resolveImageUrl } from "@/utils/formatters";
import type { TempleListItem } from "@/types/temple";

interface TempleCardProps {
  temple: TempleListItem;
  index?: number;
}

const statusVariant: Record<string, "success" | "warning" | "danger"> = {
  verified: "success",
  pending: "warning",
  rejected: "danger",
};

export function TempleCard({ temple, index = 0 }: TempleCardProps) {
  const imageUrl = resolveImageUrl(temple.temple_image, env.UPLOADS_BASE_URL);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
    >
      <Link to={`/temples/${temple.id}`}>
        <Card hoverLift className="overflow-hidden">
          <div className="relative h-44 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={temple.temple_name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-gray-300 dark:text-gray-600 text-4xl font-display">
                {temple.temple_name.charAt(0)}
              </div>
            )}
            <Badge
              variant={statusVariant[temple.status]}
              className="absolute left-3 top-3 shadow"
            >
              {TEMPLE_STATUS_LABELS[temple.status]}
            </Badge>
          </div>
          <div className="p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-primary-600 dark:text-primary-400">
              {TEMPLE_TYPE_LABELS[temple.temple_type]}
            </p>
            <h3 className="mt-1 truncate text-base font-semibold text-gray-900 dark:text-gray-100">
              {temple.temple_name}
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <FiMapPin size={14} />
              {temple.city}, {temple.state}
            </p>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
