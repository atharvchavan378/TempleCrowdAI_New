/**
 * Star rating display/input component. Read-only by default; pass
 * `onChange` to make it an interactive rating picker.
 */

import { FiStar } from "react-icons/fi";
import { cn } from "@/utils/cn";

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  size?: number;
  readOnly?: boolean;
}

export function StarRating({ value, onChange, size = 16, readOnly = true }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => onChange?.(star)}
          className={cn(!readOnly && "cursor-pointer", readOnly && "cursor-default")}
          aria-label={`${star} star`}
        >
          <FiStar
            size={size}
            className={star <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-gray-600"}
          />
        </button>
      ))}
    </div>
  );
}
