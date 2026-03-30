import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Resources",
  description: "Access BAF's comprehensive resource library — water management, waste management, fire safety, legal guides, and apartment governance best practices.",
};
import { themes } from "@/config/themes";

const iconMap: Record<string, string> = {
  Droplets: "💧",
  Recycle: "♻️",
  Zap: "⚡",
  Archive: "📁",
  Scale: "⚖️",
  Building2: "🏢",
  Vote: "🗳️",
  CalendarDays: "📅",
  Landmark: "🏛️",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        title="Resources"
        description="Access BAF's comprehensive library of guides, templates, legal documents, and best practices — organized by theme for easy discovery."
        breadcrumbs={[{ label: "Resources" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Stats */}
          <div className="mb-10 flex flex-wrap justify-center gap-8 text-center">
            {[
              { label: "Resource Themes", value: themes.length },
              { label: "Documents Available", value: themes.reduce((s, t) => s + t.documents.length, 0) + "+" },
              { label: "Best Practice Guides", value: themes.filter((t) => t.bestPractices.length > 0).length },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-3xl font-bold text-navy">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Theme Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map((theme) => (
              <Link key={theme.id} href={theme.href} className="group">
                <Card className="h-full transition-shadow hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <span className="text-3xl">{iconMap[theme.icon] ?? "📄"}</span>
                      <Badge variant="outline" className="text-xs">
                        <FileText className="mr-1 h-3 w-3" />
                        {theme.documents.length} docs
                      </Badge>
                    </div>
                    <h3
                      className="mt-4 font-heading text-lg font-semibold text-navy group-hover:text-teal transition-colors"
                    >
                      {theme.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      {theme.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-teal">
                      Browse resources
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Conferences & Newsletters */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Additional Resources
          </h2>
          <p className="mt-2 text-muted-foreground">
            Conference proceedings, newsletters, and other publications.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "BAMBOOS Conferences", desc: "Annual national conference proceedings (2018–2020)", emoji: "🎤" },
              { title: "BAF Newsletters", desc: "Monthly and quarterly newsletter archives", emoji: "📰" },
              { title: "AVEnUES Booklet", desc: "Comprehensive apartment living guide", emoji: "📘" },
              { title: "COVID-19 Resources", desc: "Pandemic management guides for apartments", emoji: "🏥" },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="p-5">
                  <span className="text-2xl">{item.emoji}</span>
                  <h3 className="mt-2 font-heading text-sm font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
