import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, FileText, Clock, Users, MessageSquare,
  BarChart3, HelpCircle, Bell, Scale,
} from "lucide-react";

export const metadata: Metadata = {
  title: "KAOMA — Karnataka Apartment Ownership & Management Act",
  description: "Comprehensive resources on the KAOMA Act 2024 — timeline, documents, government dialogues, impact analysis, and feedback.",
};
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { kaomaTimeline, kaomaDocuments } from "@/lib/mock-data-phase3";

const subPages = [
  { title: "Overview", href: "/kaoma/overview", icon: Scale, desc: "What is KAOMA, key provisions, and BAF's role" },
  { title: "Documents", href: "/kaoma/documents", icon: FileText, desc: "Draft bills, amendments, explanatory notes" },
  { title: "Timeline", href: "/kaoma/timeline", icon: Clock, desc: "Interactive timeline from 2014 to present" },
  { title: "Government Dialogues", href: "/kaoma/government-dialogues", icon: Users, desc: "Meeting archives, outcomes, and minutes" },
  { title: "Feedback", href: "/kaoma/feedback", icon: MessageSquare, desc: "Submit your input on KAOMA provisions" },
  { title: "Impact Analysis", href: "/kaoma/impact-analysis", icon: BarChart3, desc: "How KAOMA affects different stakeholders" },
  { title: "KAOMA FAQ", href: "/kaoma/faq", icon: HelpCircle, desc: "Common questions answered" },
  { title: "Updates", href: "/kaoma/updates", icon: Bell, desc: "Latest news and notifications" },
];

const keyProvisions = [
  "Ownership rights & undivided share clarity",
  "Mandatory management committee elections",
  "Financial reporting & sinking fund requirements",
  "Builder accountability & defect liability (5 years)",
  "Tiered dispute resolution mechanism",
  "Online voting provisions",
  "Common area protection",
];

export default function KaomaPage() {
  return (
    <>
      <PageHeader
        title="KAOMA"
        description="Karnataka Apartment Ownership & Management Act — a landmark legislation for apartment governance in Karnataka."
        breadcrumbs={[{ label: "KAOMA" }]}
      />

      {/* Hero status */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3">
                <Scale className="h-10 w-10 text-teal" />
                <div>
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    KAOMA Act 2024
                  </h2>
                  <Badge className="mt-1 bg-green-100 text-green-700">
                    ✓ Passed — Fully Enforceable
                  </Badge>
                </div>
              </div>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                The Karnataka Apartment Ownership and Management Act (KAOMA) is a
                comprehensive state legislation governing the ownership, management, and
                maintenance of apartment complexes in Karnataka. It replaces the older KOFA
                and establishes modern standards for apartment governance. BAF played a
                pivotal role in shaping this legislation through years of advocacy, public
                consultations, and direct government dialogue.
              </p>

              <h3 className="mt-6 font-heading text-lg font-semibold text-navy">
                Key Provisions
              </h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {keyProvisions.map((p) => (
                  <div key={p} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span className="text-sm text-muted-foreground">{p}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    KAOMA at a Glance
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {[
                      { label: "Documents", value: kaomaDocuments.length },
                      { label: "Timeline Events", value: kaomaTimeline.length },
                      { label: "Years of Advocacy", value: "10+" },
                      { label: "Consultations", value: "50+" },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <div className="text-2xl font-bold text-teal">{stat.value}</div>
                        <div className="text-xs text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-teal/20 bg-teal/5">
                <CardContent className="p-5">
                  <h3 className="font-heading font-semibold text-navy">Need Help?</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Contact the KAOMA helpline for compliance guidance.
                  </p>
                  <div className="mt-3 space-y-1 text-sm">
                    <a href="mailto:kaoma@baf.org.in" className="block text-teal hover:underline">
                      kaoma@baf.org.in
                    </a>
                    <span className="block text-muted-foreground">+91 99003 95000</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-pages grid */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Explore KAOMA
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {subPages.map((page) => {
              const Icon = page.icon;
              return (
                <Link key={page.href} href={page.href} className="group">
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardContent className="p-5">
                      <Icon className="h-8 w-8 text-teal" />
                      <h3 className="mt-3 font-heading text-base font-semibold text-navy group-hover:text-teal transition-colors">
                        {page.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{page.desc}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
