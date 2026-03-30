import Link from "next/link";
import { ArrowLeft, CheckCircle2, Scale, Shield, Users, Landmark, Gavel } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";

const provisions = [
  {
    title: "Ownership Rights",
    icon: Shield,
    items: ["Clear undivided share definition", "Common area protection", "Limited & exclusive use areas", "Voting rights based on ownership"],
  },
  {
    title: "Committee Powers",
    icon: Users,
    items: ["Democratic election mandate", "Term limits & eligibility criteria", "Online voting provisions", "Transparent nomination process"],
  },
  {
    title: "Financial Requirements",
    icon: Scale,
    items: ["Mandatory sinking fund", "Audited annual accounts", "Budget presentation required", "Transparent financial access"],
  },
  {
    title: "Dispute Resolution",
    icon: Gavel,
    items: ["Internal mediation first", "Appointed mediator option", "KAOMA Tribunal", "High Court as final resort"],
  },
  {
    title: "Builder Accountability",
    icon: Landmark,
    items: ["5-year structural defect liability", "Common area transfer mandate", "Completion certificate requirements", "Penalty provisions"],
  },
];

export default function KaomaOverviewPage() {
  return (
    <>
      <PageHeader
        title="KAOMA Overview"
        description="Understanding the Karnataka Apartment Ownership and Management Act — its provisions, impact, and BAF's pivotal role."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "Overview" },
        ]}
      />

      {/* What is KAOMA */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-navy">What is KAOMA?</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                The Karnataka Apartment Ownership and Management Act (KAOMA) is a comprehensive
                state legislation that modernizes apartment governance in Karnataka. Replacing
                the outdated Karnataka Ownership Flats Act (KOFA), KAOMA provides a robust
                legal framework covering ownership rights, management committee formation,
                financial management, dispute resolution, and builder accountability.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                BAF played a central role in shaping KAOMA through 10+ years of advocacy,
                50+ public consultations, proposed amendments, expert panel reviews, and
                direct government dialogues — including meetings with the Deputy Chief Minister.
              </p>

              <h3 className="mt-8 font-heading text-xl font-bold text-navy">BAF&apos;s Role</h3>
              <div className="mt-4 space-y-3">
                {[
                  "Initiated legislative reform dialogue in 2019",
                  "Formed expert working groups with lawyers, CAs, and engineers",
                  "Submitted 45+ proposed amendments",
                  "Organized public consultations across all zones",
                  "Led government dialogues and committee presentations",
                  "Created plain-language explanatory documents for residents",
                  "Established compliance helpline and support framework",
                ].map((role) => (
                  <div key={role} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span className="text-sm text-muted-foreground">{role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Status card */}
            <div>
              <Card className="border-green-200 bg-green-50/30">
                <CardContent className="p-6 text-center">
                  <Badge className="bg-green-100 text-green-700 text-base px-4 py-1">
                    ✓ Passed
                  </Badge>
                  <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                    KAOMA Act 2024
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Fully enforceable since January 2026
                  </p>
                  <Separator className="my-4" />
                  <div className="space-y-2 text-sm text-left">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Passed</span>
                      <span className="font-medium text-navy">June 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rules notified</span>
                      <span className="font-medium text-navy">January 2025</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Transition started</span>
                      <span className="font-medium text-navy">June 2025</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Full enforcement</span>
                      <span className="font-medium text-navy">January 2026</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Provisions */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">Key Provisions</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {provisions.map((prov) => {
              const Icon = prov.icon;
              return (
                <Card key={prov.title}>
                  <CardContent className="p-5">
                    <Icon className="h-8 w-8 text-teal" />
                    <h3 className="mt-3 font-heading text-base font-semibold text-navy">
                      {prov.title}
                    </h3>
                    <div className="mt-3 space-y-1.5">
                      {prov.items.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="h-1 w-1 rounded-full bg-teal" />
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

      {/* Navigation */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap gap-4">
          <Button variant="ghost" render={<Link href="/kaoma" />}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            KAOMA Home
          </Button>
          <Button variant="outline" render={<Link href="/kaoma/documents" />}>
            View Documents →
          </Button>
          <Button variant="outline" render={<Link href="/kaoma/timeline" />}>
            View Timeline →
          </Button>
        </div>
      </section>
    </>
  );
}
