"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Scale, ArrowLeft, Calendar, Clock, Users, Mail, Phone,
  CheckCircle2, BookOpen, Shield,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";

const consultationAreas = [
  {
    title: "Income Tax Issues",
    expert: "Hemant Pai (CA & Lawyer)",
    icon: "💰",
    topics: ["Tax liability", "TDS compliance", "Form 10", "Appeals", "Exemptions"],
    stat: "100+ appeals assisted",
  },
  {
    title: "Legal Matters",
    expert: "Panel of Advocates",
    icon: "⚖️",
    topics: ["Bylaws interpretation", "Dispute resolution", "Contract reviews", "Litigation guidance"],
  },
  {
    title: "Financial Management",
    expert: "Finance Panel",
    icon: "📊",
    topics: ["Budget planning", "Accounting systems", "Audit preparation", "Reserve fund planning"],
  },
  {
    title: "Technical Issues",
    expert: "Engineering Panel",
    icon: "🔧",
    topics: ["Water management", "STP operations", "Electrical systems", "Fire safety", "Solar"],
  },
  {
    title: "Governance Challenges",
    expert: "Governance Panel",
    icon: "🏛️",
    topics: ["MC disputes", "Election procedures", "AGM conduct", "Bylaw amendments"],
  },
];

const sessionFormats = [
  {
    title: "Monthly Parihara Sessions",
    description: "Scheduled Saturdays with cluster-wise rotation. 30-minute slots, both online and in-person. Book in advance.",
    icon: Calendar,
    badge: "Regular",
  },
  {
    title: "Urgent Consultations",
    description: "Submit your query via email for a 48-hour response from the relevant expert.",
    icon: Mail,
    badge: "Priority",
  },
  {
    title: "Group Sessions",
    description: "Workshop format for common issues affecting multiple apartments. Expert-led with Q&A.",
    icon: Users,
    badge: "Workshop",
  },
];

export default function PariharaPage() {
  const [selectedArea, setSelectedArea] = useState(0);

  return (
    <>
      <PageHeader
        title="Parihara"
        description="Expert advisory & consultation — free for all BAF members"
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Parihara" },
        ]}
      />

      {/* About */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10">
                  <Scale className="h-6 w-6 text-teal" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    Expert Advisory Service
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    &ldquo;Parihara&rdquo; = Solution in Sanskrit
                  </p>
                </div>
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Parihara provides one-on-one and group expert consultation sessions across
                income tax, legal matters, financial management, technical issues, and
                governance challenges. All sessions are <strong>free for BAF members</strong> and
                led by qualified professionals including lawyers, chartered accountants,
                civil &amp; electrical engineers, management consultants, and government liaisons.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <Shield className="h-5 w-5 text-teal" />
                <span className="text-sm font-medium text-navy">
                  All consultations are confidential with non-disclosure commitments
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Parihara Impact
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-6">
                    {[
                      { label: "Tax Appeals Assisted", value: "100+" },
                      { label: "Consultation Areas", value: "5" },
                      { label: "Expert Panelists", value: "20+" },
                      { label: "Sessions/Month", value: "8+" },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <div className="text-2xl font-bold text-teal">{stat.value}</div>
                        <div className="text-xs text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Areas */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Consultation Areas
          </h2>
          <p className="mt-2 text-muted-foreground">
            Select a domain to see the topics covered and the expert panel.
          </p>

          {/* Area tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {consultationAreas.map((area, i) => (
              <button
                key={area.title}
                onClick={() => setSelectedArea(i)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selectedArea === i
                    ? "bg-teal text-white"
                    : "bg-white text-navy hover:bg-teal/10 border"
                }`}
              >
                <span className="mr-1.5">{area.icon}</span>
                {area.title}
              </button>
            ))}
          </div>

          {/* Selected area detail */}
          <Card className="mt-6">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-navy">
                    {consultationAreas[selectedArea].icon} {consultationAreas[selectedArea].title}
                  </h3>
                  <p className="mt-1 text-sm text-teal font-medium">
                    Expert: {consultationAreas[selectedArea].expert}
                  </p>
                </div>
                {consultationAreas[selectedArea].stat && (
                  <Badge className="bg-teal/10 text-teal">
                    {consultationAreas[selectedArea].stat}
                  </Badge>
                )}
              </div>
              <Separator className="my-4" />
              <h4 className="text-sm font-semibold text-navy">Topics Covered:</h4>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {consultationAreas[selectedArea].topics.map((topic) => (
                  <div key={topic} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-teal" />
                    <span className="text-sm text-muted-foreground">{topic}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Session Formats */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Session Formats
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {sessionFormats.map((format) => {
              const Icon = format.icon;
              return (
                <Card key={format.title}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <Icon className="h-8 w-8 text-teal" />
                      <Badge variant="outline">{format.badge}</Badge>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                      {format.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {format.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="border-t bg-gradient-to-br from-navy to-navy/90 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <BookOpen className="mx-auto h-10 w-10 text-teal" />
          <h2 className="mt-4 font-heading text-2xl font-bold text-white">
            Book a Consultation
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Members can book a session by contacting their cluster secretary or
            emailing the BAF office. Include your apartment name, membership ID 
            and a brief description of the issue.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:members@baf.org.in"
              className="inline-flex items-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              <Mail className="h-4 w-4" />
              Email to Book
            </a>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              render={<Link href="/programs" />}
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              All Programs
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
