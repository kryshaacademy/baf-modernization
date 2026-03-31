import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  AnimatedStats,
  AnimatedThemes,
  AnimatedCTA,
} from "@/components/home/AnimatedSections";

export const metadata: Metadata = {
  title: "Bangalore Apartments' Federation — Empowering Apartment Communities",
  description: "BAF is Karnataka's premier federation of apartment owners' associations, empowering 1,269+ communities across Bangalore with governance resources, training, and advocacy.",
};

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero-gradient relative overflow-hidden py-24 text-white sm:py-32 lg:py-40">
        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="animate-float-slow absolute -left-8 top-1/4 h-24 w-24 rounded-full bg-teal/20" />
          <div className="animate-float-mid absolute right-1/4 top-12 h-16 w-16 rounded-full bg-purple-400/15" />
          <div className="animate-float-fast absolute bottom-1/4 right-12 h-20 w-20 rounded-full bg-teal/15" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge
              variant="secondary"
              className="mb-6 border-white/20 bg-white/10 text-white backdrop-blur-sm"
            >
              Est. {siteConfig.founded} &middot; Bangalore&apos;s Premier
              Federation
            </Badge>

            <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Empowering{" "}
              <span className="text-teal">Apartment Communities</span>{" "}
              Across Bangalore
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {siteConfig.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                size="lg"
                render={<Link href="/membership/new" />}
                className="bg-teal text-white hover:bg-teal-dark"
              >
                Become a Member
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                render={<Link href="/about" />}
                className="border border-white/30 text-white hover:bg-white/10"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <AnimatedStats />

      {/* ===== THEMES GRID ===== */}
      <AnimatedThemes />

      {/* ===== CTA ===== */}
      <AnimatedCTA />
    </>
  );
}
