import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { kaomaTimeline } from "@/lib/mock-data-phase3";

const typeStyles: Record<string, { color: string; label: string }> = {
  milestone: { color: "bg-green-100 text-green-700", label: "Milestone" },
  dialogue: { color: "bg-blue-100 text-blue-700", label: "Dialogue" },
  document: { color: "bg-amber-100 text-amber-700", label: "Document" },
  event: { color: "bg-purple-100 text-purple-700", label: "Event" },
};

export default function KaomaTimelinePage() {
  return (
    <>
      <PageHeader
        title="KAOMA Timeline"
        description="A decade of advocacy — tracking KAOMA's journey from BAF's formation to full enforcement."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "Timeline" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="mb-8 flex flex-wrap gap-2">
            {Object.entries(typeStyles).map(([key, style]) => (
              <Badge key={key} className={`${style.color} cursor-default`}>
                {style.label}
              </Badge>
            ))}
          </div>

          {/* Timeline */}
          <div className="relative border-l-2 border-teal/30 pl-8">
            {kaomaTimeline.map((entry, i) => {
              const style = typeStyles[entry.type] ?? typeStyles.milestone;
              return (
                <div key={entry.id} className="relative mb-10 last:mb-0">
                  {/* Dot */}
                  <div className="absolute -left-[2.55rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-teal bg-white">
                    <div className="h-2 w-2 rounded-full bg-teal" />
                  </div>

                  {/* Content */}
                  <div className="rounded-lg border bg-card p-4 shadow-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-teal">{entry.date}</span>
                      <Badge className={`text-xs ${style.color}`}>{style.label}</Badge>
                    </div>
                    <h3 className="mt-2 font-heading text-base font-semibold text-navy">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {entry.description}
                    </p>
                  </div>
                </div>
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
