"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface DesktopNavProps {
  items: NavItem[];
}

export function DesktopNav({ items }: DesktopNavProps) {
  return (
    <nav className="hidden lg:flex lg:items-center lg:gap-0.5" role="navigation">
      {items.map((item) => (
        <NavItemComponent key={item.href} item={item} />
      ))}
    </nav>
  );
}

function NavItemComponent({ item }: { item: NavItem }) {
  if (!item.children) {
    return (
      <Link
        href={item.href}
        className="relative flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-teal"
      >
        {item.title}
        {item.badge && (
          <Badge
            variant="secondary"
            className="ml-1 bg-teal/10 text-teal text-[10px] px-1.5 py-0"
          >
            {item.badge}
          </Badge>
        )}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <button
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-teal"
        aria-expanded="false"
        aria-haspopup="true"
      >
        {item.title}
        {item.badge && (
          <Badge
            variant="secondary"
            className="ml-1 bg-teal/10 text-teal text-[10px] px-1.5 py-0"
          >
            {item.badge}
          </Badge>
        )}
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:rotate-180" />
      </button>

      {/* Dropdown */}
      <div
        className={cn(
          "invisible absolute left-0 top-full z-50 min-w-[220px] rounded-md border bg-popover p-1.5 opacity-0 shadow-lg transition-all duration-200",
          "group-hover:visible group-hover:opacity-100"
        )}
      >
        {item.children.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            className="flex items-center gap-2 rounded-sm px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent/10 hover:text-teal"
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
  );
}
