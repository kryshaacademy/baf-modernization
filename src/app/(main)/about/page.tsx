import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2, Users, Award, Calendar, Target, Eye, Heart,
  ArrowRight, CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About BAF",
  description: "Learn about Bangalore Apartments' Federation — our mission, vision, history, and 12+ years of empowering apartment communities across Karnataka.",
};
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { siteConfig } from "@/config/site";

const stats = [
  { label: "Apartment Associations", value: "1,269+", icon: Building2 },
  { label: "Residents Served", value: "500,000+", icon: Users },
  { label: "Years of Service", value: "12+", icon: Award },
  { label: "Events Annually", value: "100+", icon: Calendar },
];

const milestones = [
  { year: "2014", title: "BAF Founded", description: "Bangalore Apartments' Federation registered as SOR/GNR/02/2014-15" },
  { year: "2016", title: "100 Members", description: "Crossed 100 member apartment associations" },
  { year: "2018", title: "BAMBOOS Conference #1", description: "Launched the flagship BAMBOOS annual conference" },
  { year: "2020", title: "Digital Transformation", description: "Moved to online meetings and digital member services during the pandemic" },
  { year: "2022", title: "1,000 Members", description: "Crossed 1,000 member apartment associations, becoming the largest federation in Karnataka" },
  { year: "2024", title: "KAOMA Act", description: "Key advocacy role in the Karnataka Apartment Ownership and Management Act" },
  { year: "2025", title: "BAF Connect App", description: "Launched the BAF Connect mobile app for members" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About BAF"
        description="The Bangalore Apartments' Federation – representing and protecting the interests of apartment communities across Bangalore."
        breadcrumbs={[{ label: "About" }]}
      />

      {/* Mission, Vision, Values */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <Card className="border-t-4 border-t-teal">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10">
                  <Target className="h-6 w-6 text-teal" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  To represent and protect the interests of Apartments &amp; Resident
                  Welfare Associations across Bangalore, ensuring better governance,
                  transparency, and quality of life for apartment residents.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-gc-president">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gc-president/10">
                  <Eye className="h-6 w-6 text-gc-president" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  To be the definitive voice for apartment communities in Karnataka,
                  driving policy change, fostering self-governance, and building
                  sustainable urban living ecosystems.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-gc-secretary">
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gc-secretary/10">
                  <Heart className="h-6 w-6 text-gc-secretary" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                  Our Values
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Transparency, community empowerment, sustainable living,
                  inclusivity, and collaborative advocacy for the common good of
                  apartment residents.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="mx-auto h-8 w-8 text-teal" />
                <p className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{stat.value}</p>
                <p className="mt-1.5 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration details */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                About the Federation
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The Bangalore Apartments&apos; Federation (BAF) was established in 2014 with
                a mandate to represent and protect the interests of Apartments &amp;
                Resident Welfare Associations across Bangalore. Registered under{" "}
                <strong>SOR/GNR/02/2014-15</strong>, BAF has grown to become the largest
                federation of apartment associations in Karnataka.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                With over 1,269 member apartment associations representing more than
                500,000 residents, BAF plays a pivotal role in advocacy, capacity
                building, and community governance. Our flagship programs include IIMB
                governance training, the BAMBOOS annual conference, and active
                participation in the KAOMA legislative process.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-lg font-semibold text-navy">
                What We Do
              </h3>
              {[
                "Advocacy with government agencies (BWSSB, BESCOM, BBMP, KSPCB)",
                "Training programs for RWA leaders (IIMB, Fire Safety, Electrical Safety)",
                "Annual BAMBOOS conference bringing together all member associations",
                "Resource sharing on water, waste, energy, and legal matters",
                "Cluster-based community networking across Bangalore zones",
                "Support for KAOMA Act implementation",
                "Digital services through the BAF Connect mobile app",
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  <p className="text-sm text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold text-navy sm:text-3xl">
            Our Journey
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Key milestones in BAF&apos;s growth from founding to the present day.
          </p>

          <div className="relative mt-10 ml-4 border-l-2 border-teal/30 pl-8 sm:ml-0 sm:pl-0">
            <div className="space-y-8 sm:space-y-0">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className="relative pb-8 sm:flex sm:items-start sm:gap-8 sm:pb-10"
                >
                  {/* Dot */}
                  <div className="absolute -left-[2.55rem] top-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-teal bg-background sm:static sm:mt-1" />
                  <div className="shrink-0 font-heading text-lg font-bold text-teal sm:w-20 sm:text-right">
                    {m.year}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-navy">
                      {m.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {m.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Meet Our Leadership
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Learn about the Governing Council and Cluster Councils driving BAF&apos;s
            mission forward.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button
              className="bg-teal text-white hover:bg-teal-dark"
              render={<Link href="/about/governing-council" />}
            >
              Governing Council
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              render={<Link href="/about/cluster-council" />}
            >
              Cluster Councils
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
