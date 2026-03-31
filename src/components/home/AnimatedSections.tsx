"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Users,
  Building2,
  Calendar,
  Award,
  Droplets,
  Recycle,
  Zap,
  Scale,
  ShieldCheck,
  TreePine,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const stats = [
  { label: "Member Associations", value: "1,269+", icon: Building2 },
  { label: "Years of Service", value: "12+", icon: Award },
  { label: "Clusters", value: "30+", icon: Users },
  { label: "Annual Events", value: "100+", icon: Calendar },
];

const themes = [
  { title: "Water Management", icon: Droplets, color: "#3B82F6", href: "/resources/water-management" },
  { title: "Waste Management", icon: Recycle, color: "#10B981", href: "/resources/waste-management" },
  { title: "Energy Conservation", icon: Zap, color: "#F59E0B", href: "/resources/energy-conservation" },
  { title: "Legal Resources", icon: Scale, color: "#7C3AED", href: "/resources/legal-resources" },
  { title: "Safety & Security", icon: ShieldCheck, color: "#EF4444", href: "/resources/safety-security" },
  { title: "Green Initiatives", icon: TreePine, color: "#059669", href: "/resources/green-initiatives" },
];

export function AnimatedStats() {
  return (
    <section className="relative -mt-16 z-10 mb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 100}>
              <Card className="border-0 bg-white shadow-lg transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
                <CardContent className="flex items-center gap-4 p-5 sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/10">
                    <stat.icon className="h-6 w-6 text-teal" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{stat.value}</p>
                    <p className="text-xs font-medium text-muted-foreground sm:text-sm">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AnimatedThemes() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Resources & Themes
            </h2>
            <p className="mt-3 text-muted-foreground">
              Comprehensive resources for modern apartment community management
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {themes.map((theme, i) => (
            <ScrollReveal key={theme.title} delay={i * 80}>
              <Link href={theme.href}>
                <Card className="group h-full border transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                  <CardContent className="flex items-start gap-4 p-5 sm:p-6">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: `${theme.color}15` }}
                    >
                      <theme.icon className="h-7 w-7" style={{ color: theme.color }} />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-navy group-hover:text-teal transition-colors">
                        {theme.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Explore best practices and guidelines
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AnimatedCTA() {
  return (
    <section className="bg-navy py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Join the Community?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/80 leading-relaxed">
            Become part of Bangalore&apos;s largest network of apartment
            associations and access exclusive resources, training, and support.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              render={<Link href="/membership/new" />}
              className="bg-teal text-white hover:bg-teal-dark"
            >
              Join BAF Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              render={<Link href="/about" />}
              className="border border-white/30 text-white hover:bg-white/10"
            >
              About BAF
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
