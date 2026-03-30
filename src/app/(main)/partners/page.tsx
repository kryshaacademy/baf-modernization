import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Partners",
  description: "BAF's partnerships with IIM Bangalore, KSPCB, BWSSB, and other academic, government, and industry organizations.",
};
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockPartners } from "@/lib/mock-data";

const categoryLabels: Record<string, string> = {
  academic: "Academic Partners",
  government: "Government Partners",
  federation: "Federation Partners",
};
const categoryOrder = ["academic", "government", "federation"] as const;

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        title="Our Partners"
        description="BAF collaborates with academic institutions, government agencies, and sister federations for the benefit of apartment communities."
        breadcrumbs={[{ label: "Partners" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {categoryOrder.map((cat) => {
            const partners = mockPartners.filter((p) => p.category === cat);
            if (partners.length === 0) return null;

            return (
              <div key={cat} className="mb-14 last:mb-0">
                <h2 className="mb-6 font-heading text-2xl font-bold text-navy">
                  {categoryLabels[cat]}
                </h2>
                <div className="space-y-6">
                  {partners.map((partner) => (
                    <Card key={partner.id} className="border">
                      <CardContent className="flex flex-col gap-6 p-6 sm:flex-row">
                        {/* Logo placeholder */}
                        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-muted/50">
                          <span className="text-2xl font-bold text-muted-foreground/30">
                            {partner.name.slice(0, 3).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-heading text-lg font-semibold text-navy">
                              {partner.name}
                            </h3>
                            <Badge variant="secondary" className="text-xs capitalize">
                              {partner.category}
                            </Badge>
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {partner.description}
                          </p>
                          {partner.initiatives && partner.initiatives.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {partner.initiatives.map((init) => (
                                <Badge
                                  key={init}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {init}
                                </Badge>
                              ))}
                            </div>
                          )}
                          {partner.website && partner.website !== "#" && (
                            <a
                              href={partner.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
                            >
                              Visit Website
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}

          <Separator className="my-12" />

          {/* Partnership CTA */}
          <div className="rounded-xl bg-navy p-8 text-center text-white sm:p-12">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Become a Partner
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/70">
              Interested in partnering with BAF to serve Bangalore&apos;s apartment communities?
              We welcome collaborations across sectors.
            </p>
            <Button
              className="mt-6 bg-teal text-white hover:bg-teal-dark"
              render={<Link href="/about" />}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
