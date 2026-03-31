"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, Mail, Phone, Clock, Users, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockClusters } from "@/lib/mock-data";

const queryTypes = [
  "General Information",
  "Cluster Meeting Info",
  "Issue Reporting",
  "Suggestion / Feedback",
  "Request for Assistance",
];

const zoneColors: Record<string, string> = {
  East: "bg-blue-100 text-blue-700",
  West: "bg-orange-100 text-orange-700",
  North: "bg-green-100 text-green-700",
  South: "bg-purple-100 text-purple-700",
};

export default function KYCSPage() {
  const zones = [...new Set(mockClusters.map((c) => c.zone))];

  return (
    <>
      <PageHeader
        title="Know Your Cluster Secretary"
        description="Connect with your cluster representative — personal touch, accessible leadership, community building."
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "KYCS" },
        ]}
      />

      {/* Overview */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Your Local BAF Leadership
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                BAF organizes its member apartments into clusters by geographic area. Each
                cluster has a secretary responsible for coordinating activities, resolving
                issues, and serving as the direct link between your apartment and the BAF
                federation. KYCS makes it easy to find and connect with your representative.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Clusters", value: mockClusters.length },
                  { label: "Zones", value: zones.length },
                  { label: "Secretaries", value: mockClusters.length },
                  { label: "Member Apartments", value: mockClusters.reduce((s, c) => s + c.memberCount, 0) },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-teal">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Card className="border-indigo-200 bg-indigo-50/30">
                <CardContent className="p-5">
                  <Search className="h-8 w-8 text-indigo-600" />
                  <h3 className="mt-3 font-heading font-semibold text-navy">
                    Find Your Cluster
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Not sure which cluster you belong to? Enter your apartment name or
                    locality in the cluster council page to find your zone and cluster.
                  </p>
                  <Button
                    size="sm"
                    className="mt-4 w-full"
                    variant="outline"
                    render={<Link href="/about/cluster-council" />}
                  >
                    <MapPin className="mr-1.5 h-4 w-4" />
                    Go to Cluster Council
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Cluster Secretary Directory */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Cluster Secretary Directory
          </h2>
          <p className="mt-2 text-muted-foreground">
            Browse by zone to find your cluster secretary&apos;s contact information and meeting schedule.
          </p>

          {zones.map((zone) => {
            const zoneClusters = mockClusters.filter((c) => c.zone === zone);
            return (
              <div key={zone} className="mt-8">
                <div className="flex items-center gap-2">
                  <Badge className={zoneColors[zone] ?? "bg-gray-100 text-gray-700"}>
                    {zone} Zone
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {zoneClusters.length} cluster{zoneClusters.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {zoneClusters.map((cluster) => (
                    <Card key={cluster.id}>
                      <CardContent className="p-5">
                        <h3 className="font-heading font-semibold text-navy">
                          {cluster.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {cluster.areas.join(", ")}
                        </p>
                        <Separator className="my-3" />

                        {cluster.secretary && (
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm">
                              {cluster.secretary.name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-navy">
                                {cluster.secretary.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Cluster Secretary
                              </p>
                            </div>
                          </div>
                        )}

                        <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5" />
                            {cluster.memberCount} member apartments
                          </div>
                          {cluster.meetingSchedule && (
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5" />
                              {cluster.meetingSchedule}
                            </div>
                          )}
                          {cluster.contactEmail && (
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-3.5 w-3.5" />
                              <a
                                href={`mailto:${cluster.contactEmail}`}
                                className="text-teal hover:underline"
                              >
                                {cluster.contactEmail}
                              </a>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy text-center">
            Contact Your Secretary
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            Can&apos;t find your secretary or need direct assistance? Fill out this form.
          </p>

          <Card className="mt-8">
            <CardContent className="p-6">
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Form submitted! (Demo only — no backend connected)");
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-navy">Your Name</label>
                    <input
                      type="text"
                      required
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy">Apartment Name</label>
                    <input
                      type="text"
                      required
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-navy">Email</label>
                    <input
                      type="email"
                      required
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy">Phone</label>
                    <input
                      type="tel"
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Query Type</label>
                  <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal">
                    {queryTypes.map((q) => (
                      <option key={q}>{q}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Message</label>
                  <textarea
                    rows={4}
                    required
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                  />
                </div>
                <Button type="submit" className="w-full bg-teal hover:bg-teal-dark">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Back nav */}
      <section className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" render={<Link href="/programs" />}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            All Programs
          </Button>
        </div>
      </section>
    </>
  );
}
