/**
 * Debounced search bar used on the homepage and temple listing pages.
 */

import { useState, type ChangeEvent } from "react";
import { FiSearch } from "react-icons/fi";
import { cn } from "@/utils/cn";

interface SearchBarProps {
  placeholder?: string;
  onSearch: (value: string) => void;
  className?: string;
  size?: "md" | "lg";
}

export function SearchBar({ placeholder = "Search temples...", onSearch, className, size = "md" }: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    onSearch(event.target.value);
  };

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-card",
        size === "lg" ? "px-5 py-3.5" : "px-4 py-2.5",
        className
      )}
    >
      <FiSearch className="text-gray-400 shrink-0" size={size === "lg" ? 20 : 18} />
      <input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className={cn(
          "w-full bg-transparent text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none",
          size === "lg" ? "text-base" : "text-sm"
        )}
      />
    </div>
  );
}
