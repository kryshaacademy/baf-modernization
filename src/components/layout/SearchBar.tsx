"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  onClose: () => void;
}

export function SearchBar({ onClose }: SearchBarProps) {
  const [query, setQuery] = useState("");

  return (
    <div className="relative flex items-center gap-2">
      <Search className="h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search news, events, programs, resources..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0"
        autoFocus
      />
      <button
        onClick={onClose}
        className="rounded-md p-1 text-muted-foreground hover:bg-muted"
        aria-label="Close search"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
