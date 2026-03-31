"use client";

import { useState } from "react";
import { MapPin, Calendar, Mail, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockClusters } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const zones = [
  { name: "All Zones", color: "" },
  { name: "North Bangalore", color: "#3B82F6" },
  { name: "South Bangalore", color: "#10B981" },
  { name: "East Bangalore", color: "#F59E0B" },
  { name: "West Bangalore", color: "#EF4444" },
  { name: "Central Bangalore", color: "#8B5CF6" },
  { name: "Peripheral Areas", color: "#EC4899" },
];

export default function ClusterCouncilPage() {
  const [activeZone, setActiveZone] = useState("All Zones");
  const [search, setSearch] = useState("");

  const filtered = mockClusters.filter((c) => {
    const matchesZone = activeZone === "All Zones" || c.zone === activeZone;
    const matchesSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.areas.some((a) => a.toLowerCase().includes(search.toLowerCase()));
    return matchesZone && matchesSearch;
  });

  return (
    <>
      <PageHeader
        title="Cluster Councils"
        description="BAF is organized into geographic clusters across Bangalore, each with its own leadership and regular activities."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Cluster Council" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Zone map legend */}
          <div className="rounded-xl border bg-muted/30 p-6">
            <h2 className="mb-4 font-heading text-lg font-semibold text-navy">
              Bangalore Zones
            </h2>
            <div className="flex flex-wrap gap-3">
              {zones.map((zone) => (
                <button
                  key={zone.name}
                  onClick={() => setActiveZone(zone.name)}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                    activeZone === zone.name
                      ? "border-navy bg-navy text-white"
                      : "border-border bg-background text-muted-foreground hover:border-navy/30"
                  )}
                >
                  {zone.color && (
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: zone.color }}
                    />
                  )}
                  {zone.name}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="mt-6">
            <Input
              placeholder="Search by cluster name or area..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-md"
            />
          </div>

          {/* Results count */}
          <p className="mt-4 text-sm text-muted-foreground">
            Showing {filtered.length} cluster{filtered.length !== 1 ? "s" : ""}
          </p>

          {/* Cluster grid */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cluster) => (
              <Card
                key={cluster.id}
                className="border transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <CardContent className="p-6">
                  {/* Zone badge */}
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: cluster.zoneColor }}
                    />
                    <Badge variant="secondary" className="text-xs">
                      {cluster.zone}
                    </Badge>
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-semibold text-navy">
                    {cluster.name}
                  </h3>

                  {/* Areas */}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {cluster.areas.map((area) => (
                      <span
                        key={area}
                        className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-teal" />
                    <span className="font-medium text-navy">
                      {cluster.memberCount}
                    </span>
                    <span className="text-muted-foreground">
                      member associations
                    </span>
                  </div>

                  {/* Leadership */}
                  <div className="mt-4 space-y-2 text-sm">
                    {cluster.president && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-navy">President:</span>
                        <span className="text-muted-foreground">
                          {cluster.president.name}
                        </span>
                      </div>
                    )}
                    {cluster.secretary && (
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-navy">Secretary:</span>
                        <span className="text-muted-foreground">
                          {cluster.secretary.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Meeting schedule */}
                  {cluster.meetingSchedule && (
                    <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      {cluster.meetingSchedule}
                    </div>
                  )}

                  {/* Contact */}
                  {cluster.contactEmail && (
                    <a
                      href={`mailto:${cluster.contactEmail}`}
                      className="mt-2 flex items-center gap-2 text-xs text-teal hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {cluster.contactEmail}
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">
                No clusters found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
