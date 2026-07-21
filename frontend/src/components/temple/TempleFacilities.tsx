/**
 * Grid of facility availability badges shown on the temple details page.
 */

import {
  FiTruck,
  FiDroplet,
  FiHeart,
  FiCreditCard,
  FiWind,
  FiArchive,
  FiCoffee,
  FiCheck,
  FiX,
} from "react-icons/fi";
import { cn } from "@/utils/cn";
import type { Temple } from "@/types/temple";

interface TempleFacilitiesProps {
  temple: Temple;
}

export function TempleFacilities({ temple }: TempleFacilitiesProps) {
  const facilities = [
    { key: "parking", label: "Parking", icon: <FiTruck size={18} /> },
    { key: "washroom", label: "Washroom", icon: <FiDroplet size={18} /> },
    { key: "wheelchair", label: "Wheelchair Access", icon: <FiWind size={18} /> },
    { key: "medical_room", label: "Medical Room", icon: <FiHeart size={18} /> },
    { key: "atm", label: "ATM", icon: <FiCreditCard size={18} /> },
    { key: "drinking_water", label: "Drinking Water", icon: <FiDroplet size={18} /> },
    { key: "cloak_room", label: "Cloak Room", icon: <FiArchive size={18} /> },
    { key: "prasad_counter", label: "Prasad Counter", icon: <FiCoffee size={18} /> },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {facilities.map((facility) => {
        const available = Boolean(temple[facility.key]);
        return (
          <div
            key={facility.key}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl border p-4 text-center",
              available
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-500/20 dark:bg-emerald-500/10"
                : "border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50 opacity-60"
            )}
          >
            <span className={available ? "text-emerald-600 dark:text-emerald-400" : "text-gray-400"}>
              {facility.icon}
            </span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{facility.label}</span>
            {available ? (
              <FiCheck className="text-emerald-500" size={14} />
            ) : (
              <FiX className="text-gray-400" size={14} />
            )}
          </div>
        );
      })}
    </div>
  );
}
