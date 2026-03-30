import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Video, BookOpen, Users, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { programs, getProgramBySlug } from "@/config/programs";

// ── Additional content for each program ──────────────────────

interface ProgramContent {
  sections: { title: string; content: string }[];
  highlights?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
}

const programContent: Record<string, ProgramContent> = {
  "e-vaahana": {
    sections: [
      {
        title: "About E-Vaahana",
        content:
          "E-Vaahana is BAF's Electric Vehicle adoption campaign promoting EV awareness, charging infrastructure guidance, and sustainable mobility for apartment communities. The program provides educational resources, vendor contacts, and best practices for setting up EV charging in apartment complexes.",
      },
      {
        title: "Campaign Resources",
        content:
          "Access campaign video recordings, a comprehensive knowledge base on EV adoption, vendor contacts for charging infrastructure, and press articles covering the campaign's impact across Bangalore.",
      },
      {
        title: "EV Charging for Apartments",
        content:
          "Our infrastructure guidance covers common area charging stations, individual parking spot solutions, load management, billing systems, and compliance with BESCOM and local regulations.",
      },
    ],
    highlights: [
      { label: "Apartments Reached", value: "200+" },
      { label: "Charging Points Installed", value: "500+" },
      { label: "Campaign Videos", value: "25+" },
      { label: "Vendor Partners", value: "15" },
    ],
    links: [
      { label: "Campaign Recordings", href: "/programs/e-vaahana" },
      { label: "Knowledge Base", href: "/programs/e-vaahana" },
      { label: "Vendor Directory", href: "/programs/e-vaahana" },
    ],
  },
  hasiru: {
    sections: [
      {
        title: "About Hasiru Communities",
        content:
          "BAF Hasiru Communities is a green and sustainability certification program encouraging apartment complexes to adopt eco-friendly practices. Apartments that meet Hasiru criteria earn BAF Green Certification, recognizing their commitment to environmental sustainability.",
      },
      {
        title: "Certification Process",
        content:
          "The certification evaluates apartments across multiple dimensions: waste management, water conservation, energy efficiency, green cover, community engagement, and compliance with environmental regulations.",
      },
      {
        title: "Hasiru Apartment Contest",
        content:
          "The annual Hasiru Apartment Contest celebrates the greenest apartment communities in Bangalore. Past editions have seen participation from over 100 apartment complexes across all zones.",
      },
    ],
    highlights: [
      { label: "Certified Apartments", value: "85+" },
      { label: "Contest Participants", value: "100+" },
      { label: "Program Partners", value: "12" },
      { label: "Years Running", value: "6+" },
    ],
    links: [
      { label: "Program Partners", href: "/programs/hasiru" },
      { label: "Gallery", href: "/programs/hasiru" },
      { label: "Knowledge & Media", href: "/programs/hasiru" },
    ],
  },
  kspcb: {
    sections: [
      {
        title: "KSPCB Compliance Program",
        content:
          "The Karnataka State Pollution Control Board requires apartments above a certain size to operate Sewage Treatment Plants (STPs) and maintain pollution control standards. BAF's KSPCB program helps member apartments understand requirements, achieve compliance, and showcase their efforts.",
      },
      {
        title: "Compliance Gallery",
        content:
          "Browse our gallery of KSPCB-compliant apartment complexes. These communities have met all STP requirements and pollution control standards, serving as models for others.",
      },
      {
        title: "Upload Your Compliance Data",
        content:
          "BAF members can upload their STP compliance data, test reports, and documentation through our secure portal. This helps BAF advocate for apartment communities with KSPCB and track compliance across member apartments.",
      },
    ],
    highlights: [
      { label: "Compliant Apartments", value: "150+" },
      { label: "Compliance Rate", value: "78%" },
      { label: "STPs Monitored", value: "200+" },
      { label: "Government Dialogues", value: "30+" },
    ],
  },
  "evm-2023": {
    sections: [
      {
        title: "Every Vote Matters",
        content:
          "EVM 2023 was BAF's voter awareness campaign encouraging apartment residents to exercise their democratic rights. The campaign focused on voter registration drives, awareness sessions, and mobilization for local body elections.",
      },
      {
        title: "Campaign Impact",
        content:
          "Through ward-level campaigns, social media outreach, and cluster secretary coordination, EVM 2023 significantly boosted voter turnout among apartment residents across Bangalore.",
      },
    ],
    highlights: [
      { label: "Awareness Sessions", value: "50+" },
      { label: "New Registrations", value: "5,000+" },
      { label: "Wards Covered", value: "80+" },
      { label: "Volunteers", value: "300+" },
    ],
  },
  "aquaaware-2025": {
    sections: [
      {
        title: "AquaAware 2025",
        content:
          "BAF's water awareness campaign focused on rainwater harvesting, water recycling, borewell management, and sustainable water practices in apartment complexes. The program provides technical guidance, vendor connections, and implementation support.",
      },
      {
        title: "Water Conservation Toolkit",
        content:
          "Access guides on rainwater harvesting system design, greywater recycling, borewell recharging, water audit templates, and BWSSB compliance frameworks — all tailored for apartment communities.",
      },
    ],
    highlights: [
      { label: "RWH Installations", value: "120+" },
      { label: "Water Saved (KL/day)", value: "500+" },
      { label: "Apartments Participating", value: "200+" },
      { label: "Water Audits Completed", value: "80+" },
    ],
  },
  "baf-best": {
    sections: [
      {
        title: "Bangalore's Best",
        content:
          "BAF-BeST is BAF's annual awards program recognizing apartment communities that demonstrate excellence in governance, sustainability, community engagement, and overall management. Winners serve as benchmarks for the entire apartment ecosystem.",
      },
      {
        title: "Award Categories",
        content:
          "Categories include Best Governed Apartment, Greenest Community, Best Water Management, Most Engaged Community, Best Use of Technology, and Lifetime Achievement for outstanding RWA leaders.",
      },
    ],
    highlights: [
      { label: "Awards Given", value: "60+" },
      { label: "Editions", value: "5" },
      { label: "Nominations Received", value: "250+" },
      { label: "Categories", value: "8" },
    ],
  },
};

// ── Generate static params ──────────────────────────────────

export function generateStaticParams() {
  // Only for non-dedicated pages (parihara, kycs, kannada-kaliyona, hopcoms have their own pages)
  const dedicatedSlugs = ["parihara", "kycs", "kannada-kaliyona", "hopcoms"];
  return programs
    .filter((p) => !dedicatedSlugs.includes(p.slug))
    .map((p) => ({ slug: p.slug }));
}

// ── Page component ──────────────────────────────────────────

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const content = programContent[slug];
  const Icon = program.icon;

  return (
    <>
      <PageHeader
        title={program.name}
        description={program.tagline}
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: program.name },
        ]}
      />

      {/* Hero */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${program.bgColor}`}>
                  <Icon className={`h-6 w-6 ${program.color}`} />
                </div>
                <div>
                  <Badge variant="secondary">{program.category === "v2" ? "New Program" : "Established"}</Badge>
                </div>
              </div>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                {program.description}
              </p>

              {content?.sections.map((section) => (
                <div key={section.title} className="mt-8">
                  <h2 className="font-heading text-xl font-bold text-navy">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Highlights */}
              {content?.highlights && (
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Program Highlights
                    </h3>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      {content.highlights.map((h) => (
                        <div key={h.label}>
                          <div className={`text-2xl font-bold ${program.color}`}>
                            {h.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {h.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick links */}
              {content?.links && content.links.length > 0 && (
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Quick Links
                    </h3>
                    <div className="mt-3 space-y-2">
                      {content.links.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="flex items-center gap-2 text-sm text-teal hover:underline"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* CTA */}
              <Card className="border-teal/20 bg-teal/5">
                <CardContent className="p-5">
                  <h3 className="font-heading font-semibold text-navy">
                    Get Involved
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Contact BAF to learn more about this program or get your apartment involved.
                  </p>
                  <Button
                    size="sm"
                    className="mt-4 w-full bg-teal hover:bg-teal-dark"
                    render={<Link href="/about" />}
                  >
                    Contact BAF
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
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
