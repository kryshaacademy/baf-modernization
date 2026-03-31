"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const [locale, setLocale] = useState<"en" | "kn">("en");

  const toggle = () => {
    setLocale((prev) => (prev === "en" ? "kn" : "en"));
  };

  return (
    <button
      onClick={toggle}
      className="flex items-center rounded-full border border-white/20 text-xs font-medium transition-colors hover:border-white/40"
      aria-label={`Switch to ${locale === "en" ? "Kannada" : "English"}`}
    >
      <span
        className={cn(
          "rounded-l-full px-2 py-0.5 transition-colors",
          locale === "en" && "bg-teal text-white"
        )}
      >
        EN
      </span>
      <span
        className={cn(
          "rounded-r-full px-2 py-0.5 transition-colors",
          locale === "kn" && "bg-teal text-white"
        )}
      >
        ಕನ್ನಡ
      </span>
    </button>
  );
}
