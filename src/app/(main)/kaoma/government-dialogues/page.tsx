import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Users, Download, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";
import { kaomaDialogues } from "@/lib/mock-data-phase3";

export default function KaomaDialoguesPage() {
  return (
    <>
      <PageHeader
        title="Government Dialogues"
        description="Archives of BAF's formal engagements with government officials and agencies on KAOMA legislation."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "Government Dialogues" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {kaomaDialogues.map((dialogue) => (
              <Card key={dialogue.id}>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy">
                        {dialogue.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {dialogue.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {dialogue.venue}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Download className="h-3.5 w-3.5" />
                      Minutes
                    </Button>
                  </div>

                  <Separator className="my-4" />

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Attendees */}
                    <div>
                      <h4 className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                        <Users className="h-4 w-4" />
                        Attendees
                      </h4>
                      <div className="mt-2 space-y-1">
                        {dialogue.attendees.map((a) => (
                          <p key={a} className="text-sm text-muted-foreground">• {a}</p>
                        ))}
                      </div>
                    </div>

                    {/* Agenda */}
                    <div>
                      <h4 className="text-sm font-semibold text-navy">Agenda</h4>
                      <div className="mt-2 space-y-1">
                        {dialogue.agenda.map((a) => (
                          <p key={a} className="text-sm text-muted-foreground">• {a}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Outcomes */}
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-navy">Key Outcomes</h4>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {dialogue.outcomes.map((o) => (
                        <div key={o} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <span className="text-sm text-muted-foreground">{o}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
