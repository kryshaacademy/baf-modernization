"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Search, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { LanguageToggle } from "./LanguageToggle";
import { SearchBar } from "./SearchBar";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        id="site-nav"
        className={cn(
          "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm transition-shadow duration-200",
          isScrolled && "shadow-header"
        )}
      >
        {/* Top bar */}
        <div className="border-b border-border/50 bg-navy text-white">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
            <p className="hidden sm:block">
              Empowering apartment communities since {siteConfig.founded}
            </p>
            <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
              <a
                href={`mailto:${siteConfig.email}`}
                className="truncate hover:text-teal transition-colors"
              >
                {siteConfig.email}
              </a>
              <LanguageToggle />
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-xl font-bold text-navy"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal text-sm font-extrabold text-white">
              BAF
            </span>
            <span className="hidden sm:inline">{siteConfig.shortName}</span>
          </Link>

          {/* Desktop Navigation */}
          <DesktopNav items={mainNavigation} />

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              render={<Link href="/login" />}
              className="hidden sm:inline-flex"
            >
              <LogIn className="mr-1.5 h-4 w-4" />
              Login
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Search bar (expandable) */}
        {isSearchOpen && (
          <div className="border-t">
            <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
              <SearchBar onClose={() => setIsSearchOpen(false)} />
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      <MobileMenu
        items={mainNavigation}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
