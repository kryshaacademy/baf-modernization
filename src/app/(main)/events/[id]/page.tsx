import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowLeft, Share2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/PageHeader";
import { mockEvents } from "@/lib/mock-data";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return mockEvents.map((e) => ({ id: e.id }));
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = mockEvents.find((e) => e.id === id);

  if (!event) notFound();

  const date = new Date(event.date);
  const isPast = date < new Date();

  return (
    <>
      <PageHeader
        title={event.title}
        breadcrumbs={[
          { label: "Events", href: "/events" },
          { label: event.title },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Banner placeholder */}
              <div className="aspect-video rounded-xl bg-muted flex items-center justify-center">
                <span className="text-6xl">📅</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Badge className="bg-teal text-white">{event.category}</Badge>
                {event.isFeatured && (
                  <Badge variant="secondary">Featured Event</Badge>
                )}
                {isPast && (
                  <Badge variant="outline" className="text-muted-foreground">
                    Past Event
                  </Badge>
                )}
              </div>

              <div className="prose prose-slate mt-6 max-w-none">
                <p className="text-lg leading-relaxed">{event.description}</p>
                <p className="text-muted-foreground">
                  Full event details including agenda, speakers, and related documents
                  will be managed through the Sanity CMS in production.
                </p>
              </div>

              <div className="mt-6 flex gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="mr-1.5 h-4 w-4" />
                  Share
                </Button>
              </div>

              <Separator className="my-8" />

              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Events
              </Link>
            </div>

            {/* Sidebar */}
            <div>
              <Card>
                <CardContent className="space-y-4 p-6">
                  <h3 className="font-heading text-lg font-semibold text-navy">
                    Event Details
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-4 w-4 text-teal" />
                      <div>
                        <p className="font-medium">
                          {date.toLocaleDateString("en-IN", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                        {event.endDate && (
                          <p className="text-muted-foreground">
                            to{" "}
                            {new Date(event.endDate).toLocaleDateString(
                              "en-IN",
                              { day: "numeric", month: "long", year: "numeric" }
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                    {event.time && (
                      <div className="flex items-center gap-3">
                        <Clock className="h-4 w-4 text-teal" />
                        <p>{event.time}</p>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 text-teal" />
                      <p>{event.venue}</p>
                    </div>
                  </div>

                  {event.registrationUrl && !isPast && (
                    <Button
                      className="mt-4 w-full bg-teal text-white hover:bg-teal-dark"
                      render={<Link href={event.registrationUrl} />}
                    >
                      <Users className="mr-1.5 h-4 w-4" />
                      Register Now
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
