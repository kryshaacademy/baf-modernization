import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockSponsors } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Sponsors",
  description: "Meet the organizations that sponsor and support BAF's mission to empower apartment communities across Bangalore.",
};

const tierOrder = ["platinum", "gold", "silver", "supporting"] as const;
const tierLabels: Record<string, string> = {
  platinum: "Platinum Sponsors",
  gold: "Gold Sponsors",
  silver: "Silver Sponsors",
  supporting: "Supporting Sponsors",
};
const tierColors: Record<string, string> = {
  platinum: "bg-violet-100 text-violet-800",
  gold: "bg-amber-100 text-amber-800",
  silver: "bg-slate-100 text-slate-700",
  supporting: "bg-sky-100 text-sky-700",
};

export default function SponsorsPage() {
  return (
    <>
      <PageHeader
        title="Our Sponsors"
        description="BAF is grateful to the organizations that support our mission of empowering apartment communities."
        breadcrumbs={[{ label: "Sponsors" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {tierOrder.map((tier) => {
            const sponsors = mockSponsors.filter((s) => s.tier === tier);
            if (sponsors.length === 0) return null;

            return (
              <div key={tier} className="mb-12 last:mb-0">
                <h2 className="mb-6 font-heading text-2xl font-bold text-navy">
                  {tierLabels[tier]}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {sponsors.map((sponsor) => (
                    <Card
                      key={sponsor.id}
                      className="group border transition-all hover:-translate-y-1 hover:shadow-card-hover"
                    >
                      <CardContent className="p-6">
                        {/* Logo placeholder */}
                        <div className="flex h-24 items-center justify-center rounded-lg bg-muted/50">
                          <span className="text-3xl font-bold text-muted-foreground/30">
                            {sponsor.name.slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <div className="mt-4">
                          <div className="flex items-center gap-2">
                            <h3 className="font-heading font-semibold text-navy">
                              {sponsor.name}
                            </h3>
                            <Badge className={tierColors[tier]} variant="secondary">
                              {tier.charAt(0).toUpperCase() + tier.slice(1)}
                            </Badge>
                          </div>
                          {sponsor.description && (
                            <p className="mt-2 text-sm text-muted-foreground">
                              {sponsor.description}
                            </p>
                          )}
                          {sponsor.website && sponsor.website !== "#" && (
                            <a
                              href={sponsor.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-block text-sm font-medium text-teal hover:underline"
                            >
                              Visit Website →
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
        </div>
      </section>
    </>
  );
}
