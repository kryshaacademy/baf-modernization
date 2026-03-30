"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface NewsFiltersProps {
  categories: readonly string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function NewsFilters({
  categories,
  activeCategory,
  onCategoryChange,
}: NewsFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
            activeCategory === cat
              ? "border-teal bg-teal text-white"
              : "border-border bg-background text-muted-foreground hover:border-teal hover:text-teal"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
