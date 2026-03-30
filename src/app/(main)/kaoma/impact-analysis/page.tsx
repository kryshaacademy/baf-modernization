import Link from "next/link";
import { ArrowLeft, Building2, Users, Hammer, Briefcase, Landmark, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

const stakeholders = [
  {
    title: "Apartment Owners",
    icon: Users,
    color: "text-blue-600",
    impact: [
      "Clear ownership rights and undivided share definition",
      "Protection of common areas from encroachment",
      "Transparent financial reporting access",
      "Democratic participation in governance",
      "Dispute resolution without lengthy litigation",
    ],
  },
  {
    title: "Management Committees",
    icon: Briefcase,
    color: "text-teal",
    impact: [
      "Mandatory democratic elections with term limits",
      "Standardized financial accounting format",
      "Legal backing for maintenance collection",
      "Clear powers and responsibilities defined",
      "Online voting provisions for AGMs",
    ],
  },
  {
    title: "Builders & Developers",
    icon: Hammer,
    color: "text-amber-600",
    impact: [
      "5-year structural defect liability period",
      "Mandatory common area transfer to association",
      "Completion certificate requirements",
      "Penalty provisions for non-compliance",
      "Clear developer obligations post-handover",
    ],
  },
  {
    title: "Existing Apartments",
    icon: Building2,
    color: "text-purple-600",
    impact: [
      "Transition period for compliance (extended to 12 months)",
      "Grandfather clauses for legacy structures",
      "Registration under KAOMA framework",
      "Committee re-formation if not compliant",
      "Financial reporting alignment required",
    ],
  },
  {
    title: "New Apartments",
    icon: TrendingUp,
    color: "text-green-600",
    impact: [
      "KAOMA-compliant from inception",
      "Builder must register association before handover",
      "Mandatory provisions in sale agreements",
      "Sinking fund setup from day one",
      "Digital governance infrastructure required",
    ],
  },
  {
    title: "Government & Legal",
    icon: Landmark,
    color: "text-red-600",
    impact: [
      "KAOMA Tribunal establishment",
      "Standardized registration procedures",
      "Revenue from registration and compliance fees",
      "Reduced court burden through mediation",
      "Better data on apartment sector governance",
    ],
  },
];

export default function KaomaImpactPage() {
  return (
    <>
      <PageHeader
        title="Impact Analysis"
        description="How KAOMA affects different stakeholders — apartment owners, committees, builders, and government agencies."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "Impact Analysis" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stakeholders.map((group) => {
              const Icon = group.icon;
              return (
                <Card key={group.title}>
                  <CardContent className="p-5">
                    <Icon className={`h-8 w-8 ${group.color}`} />
                    <h3 className="mt-3 font-heading text-lg font-semibold text-navy">
                      {group.title}
                    </h3>
                    <div className="mt-3 space-y-2">
                      {group.impact.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" render={<Link href="/kaoma" />}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            KAOMA Home
          </Button>
        </div>
      </section>
    </>
  );
}
