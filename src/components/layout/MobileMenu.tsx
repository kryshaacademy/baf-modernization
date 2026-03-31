"use client";

import { useState } from "react";
import Link from "next/link";
import { X, ChevronDown, LogIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { NavItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  items: NavItem[];
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ items, isOpen, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/55 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-background shadow-xl transition-transform duration-350 ease-[cubic-bezier(.4,0,.2,1)]",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-4 py-4">
          <span className="font-heading text-lg font-bold text-navy">
            {siteConfig.shortName}
          </span>
          <button
            onClick={onClose}
            className="rounded-md p-2 text-muted-foreground hover:bg-muted"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="overflow-y-auto px-4 py-4" style={{ maxHeight: "calc(100vh - 140px)" }}>
          <div className="space-y-1">
            {items.map((item) => (
              <MobileNavItem key={item.href} item={item} onClose={onClose} />
            ))}
          </div>
        </nav>

        {/* Footer actions */}
        <div className="absolute bottom-0 left-0 right-0 border-t bg-background p-4">
          <Link
            href="/login"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-teal px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
          >
            <LogIn className="h-4 w-4" />
            Member Login
          </Link>
        </div>
      </div>
    </>
  );
}

function MobileNavItem({
  item,
  onClose,
}: {
  item: NavItem;
  onClose: () => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        onClick={onClose}
        className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        {item.title}
        {item.badge && (
          <Badge variant="secondary" className="bg-teal/10 text-teal text-[10px] px-1.5 py-0">
            {item.badge}
          </Badge>
        )}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <span className="flex items-center gap-2">
          {item.title}
          {item.badge && (
            <Badge variant="secondary" className="bg-teal/10 text-teal text-[10px] px-1.5 py-0">
              {item.badge}
            </Badge>
          )}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-200",
            isExpanded && "rotate-180"
          )}
        />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-200",
          isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="ml-3 border-l border-border/50 pl-3 py-1">
          {item.children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onClose}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-teal"
            >
              {child.title}
              {child.badge && (
                <Badge
                  variant="secondary"
                  className="bg-teal/10 text-teal text-[10px] px-1.5 py-0"
                >
                  {child.badge}
                </Badge>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
