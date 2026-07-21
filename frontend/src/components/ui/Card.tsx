/**
 * Reusable Card container with an optional glassmorphism style and
 * hover-lift interaction.
 */

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  hoverLift?: boolean;
  children: ReactNode;
}

export function Card({ className, glass = false, hoverLift = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border transition-all duration-300",
        glass
          ? "border-white/20 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md shadow-glass"
          : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-card",
        hoverLift && "hover:-translate-y-1 hover:shadow-card-hover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
