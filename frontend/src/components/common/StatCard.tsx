/**
 * Dashboard summary metric card with icon, value, and optional trend.
 */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { cn } from "@/utils/cn";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  accentColor?: "primary" | "emerald" | "blue" | "amber" | "red" | "purple";
  trend?: { value: string; isPositive: boolean };
}

const accentClasses: Record<string, string> = {
  primary: "bg-primary-100 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400",
  emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
  amber: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  red: "bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400",
  purple: "bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400",
};

export function StatCard({ label, value, icon, accentColor = "primary", trend }: StatCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card className="p-5" hoverLift>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            {trend && (
              <p
                className={cn(
                  "mt-1.5 text-xs font-semibold",
                  trend.isPositive ? "text-emerald-500" : "text-red-500"
                )}
              >
                {trend.isPositive ? "▲" : "▼"} {trend.value}
              </p>
            )}
          </div>
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
              accentClasses[accentColor]
            )}
          >
            {icon}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
