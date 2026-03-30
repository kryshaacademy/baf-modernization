import { FileText, Download, Calendar, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

const tenders = [
  {
    id: "1",
    title: "Website Redesign & Development – BAF Digital Platform",
    refNo: "BAF/RFP/2026/001",
    type: "RFP",
    publishedDate: "2026-03-15",
    closingDate: "2026-04-15",
    status: "active" as const,
    description: "Design and development of the new BAF website with bilingual support, member portal, and CMS integration.",
  },
  {
    id: "2",
    title: "Annual Audit Services 2026-27",
    refNo: "BAF/RFQ/2026/002",
    type: "RFQ",
    publishedDate: "2026-03-01",
    closingDate: "2026-03-31",
    status: "closed" as const,
    description: "Statutory audit services for BAF's financial operations for the fiscal year 2026-27.",
  },
  {
    id: "3",
    title: "Event Management – BAMBOOS 2026 Conference",
    refNo: "BAF/RFP/2026/003",
    type: "RFP",
    publishedDate: "2026-02-20",
    closingDate: "2026-03-20",
    status: "closed" as const,
    description: "Complete event management services for the annual BAMBOOS conference including venue, catering, AV, and logistics.",
  },
];

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  closed: "bg-red-100 text-red-800",
  awarded: "bg-blue-100 text-blue-800",
};

export default function TendersPage() {
  return (
    <>
      <PageHeader
        title="Tenders – RFP & RFQ"
        description="Active and past tender notices from BAF. All submissions must follow the guidelines specified in each document."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Tenders" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Active notice */}
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-teal/30 bg-teal/5 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 text-teal" />
            <div className="text-sm text-muted-foreground">
              <strong className="text-navy">Submission Guidelines:</strong>{" "}
              All proposals must be submitted via email with the tender reference
              number in the subject line. Late submissions will not be considered.
            </div>
          </div>

          {/* Tender list */}
          <div className="space-y-4">
            {tenders.map((tender) => (
              <Card key={tender.id} className="border">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start gap-4 sm:justify-between">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className={statusColors[tender.status]}>
                          {tender.status.charAt(0).toUpperCase() + tender.status.slice(1)}
                        </Badge>
                        <Badge variant="outline">{tender.type}</Badge>
                        <span className="text-xs text-muted-foreground">
                          Ref: {tender.refNo}
                        </span>
                      </div>
                      <h3 className="mt-2 font-heading text-lg font-semibold text-navy">
                        {tender.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {tender.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          Published:{" "}
                          {new Date(tender.publishedDate).toLocaleDateString(
                            "en-IN",
                            { day: "2-digit", month: "short", year: "numeric" }
                          )}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          Closing:{" "}
                          {new Date(tender.closingDate).toLocaleDateString(
                            "en-IN",
                            { day: "2-digit", month: "short", year: "numeric" }
                          )}
                        </span>
                      </div>
                    </div>

                    <Button variant="outline" size="sm" disabled={tender.status === "closed"}>
                      <Download className="mr-1.5 h-4 w-4" />
                      {tender.status === "active" ? "Download" : "Closed"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
