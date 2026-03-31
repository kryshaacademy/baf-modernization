import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, GraduationCap, Calendar, Clock, MapPin,
  CreditCard, Users, CheckCircle2, ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockTrainings } from "@/lib/mock-data-phase3";

const categoryLabels: Record<string, { label: string; color: string }> = {
  governance: { label: "Governance", color: "bg-purple-100 text-purple-700" },
  safety: { label: "Safety", color: "bg-red-100 text-red-700" },
  management: { label: "Management", color: "bg-blue-100 text-blue-700" },
  technical: { label: "Technical", color: "bg-amber-100 text-amber-700" },
};

// Extra details for key programs
const programDetails: Record<string, { modules: string[]; includes: string[]; certification?: string }> = {
  "iimb-governance": {
    modules: [
      "Module 1: Governance Fundamentals",
      "Module 2: Financial Management",
      "Module 3: Operational Management",
      "Module 4: Legal & Compliance",
      "Module 5: Leadership & Communication",
      "Module 6: Technology & Innovation",
    ],
    includes: [
      "IIMB campus sessions + online modules",
      "Case studies from real apartment governance",
      "Group project with peer apartments",
      "Access to IIMB library resources",
      "Alumni network access",
    ],
    certification: "IIMB Certificate + Digital Badge + LinkedIn Credential",
  },
  "fire-safety": {
    modules: [
      "Module 1: Fire Safety Fundamentals",
      "Module 2: NBC & KSFES Regulations",
      "Module 3: Detection Systems",
      "Module 4: Suppression Systems",
      "Module 5: Evacuation Planning",
      "Module 6: First Responder Training",
    ],
    includes: [
      "Hands-on fire extinguisher demonstration",
      "Evacuation drill practice",
      "Fire safety audit checklist",
      "Emergency response plan template",
      "Batch size: 25-30 participants",
    ],
    certification: "Certificate valid 2 years — Fire Department recognized",
  },
  "electrical-safety": {
    modules: [
      "Electrical safety standards for apartments",
      "Wiring inspection procedures",
      "DG set maintenance",
      "BESCOM compliance requirements",
      "Emergency electrical procedures",
    ],
    includes: [
      "Online session via Zoom",
      "Inspection checklist templates",
      "BESCOM compliance guide",
      "Q&A with expert",
    ],
    certification: "Participation Certificate",
  },
  "rwa-management": {
    modules: [
      "Day-to-day apartment management",
      "Vendor relations & procurement",
      "Resident communication strategies",
      "Conflict resolution techniques",
      "Regulatory compliance overview",
      "Technology for apartment management",
    ],
    includes: [
      "On-site or online delivery options",
      "Real-world case studies",
      "Templates pack (bylaws, budgets, minutes)",
      "3-month post-training email support",
    ],
    certification: "Certificate + 3-month email support",
  },
};

export function generateStaticParams() {
  return mockTrainings.map((t) => ({ slug: t.slug }));
}

export default async function TrainingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const training = mockTrainings.find((t) => t.slug === slug);
  if (!training) notFound();

  const cat = categoryLabels[training.category];
  const details = programDetails[slug];

  return (
    <>
      <PageHeader
        title={training.title}
        description={training.description}
        breadcrumbs={[
          { label: "Training", href: "/training" },
          { label: training.title },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={cat.color}>{cat.label}</Badge>
                {training.registrationOpen ? (
                  <Badge className="bg-green-100 text-green-700">Registration Open</Badge>
                ) : (
                  <Badge variant="outline">Registration Closed</Badge>
                )}
              </div>

              <p className="mt-6 text-muted-foreground leading-relaxed">
                {training.description}
              </p>

              {/* Modules */}
              {details?.modules && (
                <div className="mt-8">
                  <h2 className="font-heading text-xl font-bold text-navy">
                    {slug === "iimb-governance" ? "Curriculum" : "Topics Covered"}
                  </h2>
                  <div className="mt-4 space-y-2">
                    {details.modules.map((mod, i) => (
                      <div key={mod} className="flex items-start gap-3 rounded-lg border p-3">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal/10 text-xs font-bold text-teal">
                          {i + 1}
                        </div>
                        <span className="text-sm text-navy">{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* What's Included */}
              {details?.includes && (
                <div className="mt-8">
                  <h2 className="font-heading text-xl font-bold text-navy">
                    What&apos;s Included
                  </h2>
                  <div className="mt-4 space-y-2">
                    {details.includes.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certification */}
              {details?.certification && (
                <div className="mt-8">
                  <h2 className="font-heading text-xl font-bold text-navy">Certification</h2>
                  <Card className="mt-4 border-teal/20 bg-teal/5">
                    <CardContent className="flex items-center gap-3 p-4">
                      <GraduationCap className="h-8 w-8 text-teal" />
                      <span className="text-sm font-medium text-navy">
                        {details.certification}
                      </span>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Program Details
                  </h3>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <GraduationCap className="h-4 w-4 text-teal" />
                      <div>
                        <span className="text-xs text-muted-foreground">Provider</span>
                        <p className="font-medium text-navy">{training.provider}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-teal" />
                      <div>
                        <span className="text-xs text-muted-foreground">Duration</span>
                        <p className="font-medium text-navy">{training.duration}</p>
                      </div>
                    </div>
                    {training.date && (
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-teal" />
                        <div>
                          <span className="text-xs text-muted-foreground">Next Session</span>
                          <p className="font-medium text-navy">{training.date}</p>
                        </div>
                      </div>
                    )}
                    {training.venue && (
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-teal" />
                        <div>
                          <span className="text-xs text-muted-foreground">Venue</span>
                          <p className="font-medium text-navy">{training.venue}</p>
                        </div>
                      </div>
                    )}
                    {training.fee != null && (
                      <div className="flex items-center gap-2 text-sm">
                        <CreditCard className="h-4 w-4 text-teal" />
                        <div>
                          <span className="text-xs text-muted-foreground">Fee</span>
                          <p className="font-medium text-navy">₹{training.fee} (members)</p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Button className="w-full bg-teal hover:bg-teal-dark">
                Register Now
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>

              <Card className="border-teal/20 bg-teal/5">
                <CardContent className="p-5">
                  <h3 className="font-heading font-semibold text-navy">
                    Group Discount
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    BAF members get 20% off. Group bookings of 5+ get additional discounts.
                    Contact training@baf.org.in for details.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" render={<Link href="/training" />}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            All Training Programs
          </Button>
        </div>
      </section>
    </>
  );
}
