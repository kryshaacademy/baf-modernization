import Link from "next/link";
import { ArrowLeft, Download, FileText, Calendar, HardDrive, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { kaomaDocuments } from "@/lib/mock-data-phase3";

const typeLabels: Record<string, { label: string; color: string }> = {
  act: { label: "Act", color: "bg-green-100 text-green-700" },
  amendment: { label: "Amendment", color: "bg-blue-100 text-blue-700" },
  circular: { label: "Circular", color: "bg-amber-100 text-amber-700" },
  gazette: { label: "Gazette", color: "bg-purple-100 text-purple-700" },
  report: { label: "Report", color: "bg-gray-100 text-gray-700" },
};

export default function KaomaDocumentsPage() {
  return (
    <>
      <PageHeader
        title="KAOMA Documents"
        description="Access the complete KAOMA Act, proposed amendments, explanatory notes, comparison documents, and legal opinions."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "Documents" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {kaomaDocuments.length} documents available — all in English &amp; Kannada
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {kaomaDocuments.map((doc) => {
              const meta = typeLabels[doc.type] ?? typeLabels.report;
              return (
                <Card key={doc.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <FileText className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-base font-semibold text-navy">
                            {doc.title}
                          </h3>
                          <Badge className={`text-xs ${meta.color}`}>
                            {meta.label}
                          </Badge>
                        </div>
                        {doc.summary && (
                          <p className="mt-2 text-sm text-muted-foreground">
                            {doc.summary}
                          </p>
                        )}
                        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {doc.publishedAt}
                          </span>
                          <span>PDF</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="shrink-0 gap-1.5">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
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
