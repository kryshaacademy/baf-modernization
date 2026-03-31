import Link from "next/link";
import { ArrowLeft, Bell, Mail, Newspaper, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

const updates = [
  { date: "2026-03-15", title: "KAOMA Compliance Workshop — April 2026", type: "Event", desc: "Free workshop for BAF members on KAOMA compliance requirements. Register now." },
  { date: "2026-02-28", title: "KAOMA Advisory Committee Formed", type: "News", desc: "The government-appointed KAOMA Advisory Committee has been constituted with BAF representation." },
  { date: "2026-01-15", title: "Full Enforcement Begins", type: "Milestone", desc: "KAOMA Act is now fully enforceable across all apartment complexes in Karnataka." },
  { date: "2025-12-20", title: "Compliance Transition Extended", type: "News", desc: "Government extends compliance transition by 6 months following BAF's dialogue with Deputy CM." },
  { date: "2025-11-10", title: "KAOMA Helpline Launched", type: "Milestone", desc: "Dedicated helpline for KAOMA compliance queries — kaoma@baf.org.in / +91 99003 95000." },
  { date: "2025-09-05", title: "Implementation Rules Published", type: "Document", desc: "Detailed implementation rules and compliance guidelines officially gazetted." },
];

const typeColors: Record<string, string> = {
  Event: "bg-blue-100 text-blue-700",
  News: "bg-green-100 text-green-700",
  Milestone: "bg-purple-100 text-purple-700",
  Document: "bg-amber-100 text-amber-700",
};

export default function KaomaUpdatesPage() {
  return (
    <>
      <PageHeader
        title="KAOMA Updates"
        description="Latest news, notifications, and milestones related to KAOMA implementation."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "Updates" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Updates feed */}
            <div className="lg:col-span-2 space-y-4">
              {updates.map((update) => (
                <Card key={update.title}>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-teal">{update.date}</span>
                      <Badge className={`text-xs ${typeColors[update.type] ?? "bg-gray-100 text-gray-700"}`}>
                        {update.type}
                      </Badge>
                    </div>
                    <h3 className="mt-2 font-heading text-base font-semibold text-navy">
                      {update.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{update.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card className="border-teal/20 bg-teal/5">
                <CardContent className="p-5">
                  <Bell className="h-6 w-6 text-teal" />
                  <h3 className="mt-3 font-heading font-semibold text-navy">
                    Stay Updated
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Subscribe to KAOMA updates via email.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                    <Button size="sm" className="bg-teal hover:bg-teal-dark">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5">
                  <h3 className="font-heading font-semibold text-navy">Quick Links</h3>
                  <div className="mt-3 space-y-2">
                    {[
                      { label: "KAOMA Documents", href: "/kaoma/documents" },
                      { label: "KAOMA FAQ", href: "/kaoma/faq" },
                      { label: "Submit Feedback", href: "/kaoma/feedback" },
                      { label: "Impact Analysis", href: "/kaoma/impact-analysis" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center gap-1.5 text-sm text-teal hover:underline"
                      >
                        <ArrowRight className="h-3 w-3" />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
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
