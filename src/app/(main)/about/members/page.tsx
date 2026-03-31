import type { Metadata } from "next";
import Link from "next/link";
import { Users, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Members",
  description: "BAF membership overview — 1,269+ apartment associations and 500,000+ families across Bangalore.",
};

export default function MembersPage() {
  return (
    <>
      <PageHeader
        title="BAF Members"
        description="BAF represents 1,269+ apartment associations across Bangalore. Explore our member community."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Members" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy">
                Our Growing Community
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                BAF&apos;s strength lies in its members. Over 1,269 apartment associations
                from across Bangalore&apos;s wards and clusters form the backbone of our
                federation. From high-rise complexes to villa communities, our members
                represent the diversity of Bangalore&apos;s urban landscape.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Members enjoy access to governance training, expert resources, government
                liaison support, legal guidance, and a vibrant network of community
                leaders.
              </p>
              <div className="mt-6 flex gap-4">
                <Button
                  className="bg-teal text-white hover:bg-teal-dark"
                  render={<Link href="/membership/members-directory" />}
                >
                  Members Directory
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  render={<Link href="/membership/new" />}
                >
                  Join BAF
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Member Associations", value: "1,269+" },
                { label: "Residents Served", value: "500,000+" },
                { label: "Active Clusters", value: "30+" },
                { label: "Geographic Zones", value: "6" },
              ].map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="p-6 text-center">
                    <p className="text-3xl font-bold text-navy">{stat.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
