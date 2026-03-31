import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, Download, FileText, Calendar, HardDrive,
  CheckCircle2, Search, ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { themes, getThemeById } from "@/config/themes";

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

const fileTypeColors: Record<string, string> = {
  PDF: "bg-red-100 text-red-700",
  Word: "bg-blue-100 text-blue-700",
  Excel: "bg-green-100 text-green-700",
  Video: "bg-purple-100 text-purple-700",
};

export function generateStaticParams() {
  return themes.map((t) => ({ theme: t.id }));
}

export default async function ThemeResourcePage({
  params,
}: {
  params: Promise<{ theme: string }>;
}) {
  const { theme: themeId } = await params;
  const theme = getThemeById(themeId);
  if (!theme) notFound();

  return (
    <>
      <PageHeader
        title={theme.title}
        description={theme.description}
        breadcrumbs={[
          { label: "Resources", href: "/resources" },
          { label: theme.title },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Documents */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl font-bold text-navy">
                  Documents &amp; Downloads
                </h2>
                <Badge variant="outline">
                  {theme.documents.length} document{theme.documents.length !== 1 ? "s" : ""}
                </Badge>
              </div>

              <div className="mt-6 space-y-3">
                {theme.documents.map((doc) => (
                  <Card key={doc.title} className="hover:shadow-md transition-shadow">
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-navy truncate">
                          {doc.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <Badge
                            className={`text-[10px] px-1.5 py-0 ${fileTypeColors[doc.type] ?? "bg-gray-100 text-gray-700"}`}
                          >
                            {doc.type}
                          </Badge>
                          <span className="flex items-center gap-1">
                            <HardDrive className="h-3 w-3" />
                            {doc.size}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {doc.date}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="shrink-0">
                        <Download className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {theme.documents.length >= 4 && (
                <Button variant="outline" className="mt-6 w-full">
                  Load More Documents
                </Button>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Best Practices */}
              {theme.bestPractices.length > 0 && (
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Best Practices
                    </h3>
                    <div className="mt-3 space-y-2">
                      {theme.bestPractices.map((bp) => (
                        <div key={bp} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <span className="text-sm text-muted-foreground">{bp}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Related Themes */}
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Related Themes
                  </h3>
                  <div className="mt-3 space-y-2">
                    {themes
                      .filter((t) => t.id !== themeId)
                      .slice(0, 4)
                      .map((t) => (
                        <Link
                          key={t.id}
                          href={t.href}
                          className="flex items-center gap-2 text-sm text-teal hover:underline"
                        >
                          <span>{iconMap[t.icon] ?? "📄"}</span>
                          {t.title}
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Need help */}
              <Card className="border-teal/20 bg-teal/5">
                <CardContent className="p-5">
                  <h3 className="font-heading font-semibold text-navy">
                    Need More Resources?
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Contact BAF for specific documents or guidance related to {theme.title.toLowerCase()}.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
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
          <Button variant="ghost" render={<Link href="/resources" />}>
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            All Resources
          </Button>
        </div>
      </section>
    </>
  );
}
