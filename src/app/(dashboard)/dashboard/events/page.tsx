"use client";

import Link from "next/link";
import {
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockRegisteredEvents } from "@/lib/mock-data-dashboard";

const statusMap: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  upcoming: { icon: Clock, color: "bg-blue-100 text-blue-700", label: "Upcoming" },
  attended: { icon: CheckCircle, color: "bg-green-100 text-green-700", label: "Attended" },
  missed: { icon: XCircle, color: "bg-red-100 text-red-700", label: "Missed" },
  cancelled: { icon: AlertTriangle, color: "bg-gray-100 text-gray-600", label: "Cancelled" },
};

export default function EventsPage() {
  const upcomingEvents = mockRegisteredEvents.filter((e) => e.status === "upcoming");
  const pastEvents = mockRegisteredEvents.filter((e) => e.status !== "upcoming");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">
            My Events
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your event registrations and attendance
          </p>
        </div>
        <Button
          render={<Link href="/events" />}
          className="bg-teal text-white hover:bg-teal-dark"
        >
          <Calendar className="mr-2 h-4 w-4" />
          Browse Events
        </Button>
      </div>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="h-4.5 w-4.5 text-blue-500" />
            Upcoming Events ({upcomingEvents.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {upcomingEvents.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">
              No upcoming events. <Link href="/events" className="text-teal hover:underline">Browse events</Link>
            </p>
          ) : (
            upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-4 rounded-lg border p-4 hover:border-teal/30 transition-colors"
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-teal/10 text-teal">
                  <span className="text-lg font-bold leading-none">
                    {new Date(event.date).getDate()}
                  </span>
                  <span className="text-[10px] uppercase">
                    {new Date(event.date).toLocaleDateString("en-IN", {
                      month: "short",
                    })}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-navy">{event.title}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {event.venue}
                    </span>
                  </div>
                </div>
                <Badge className={statusMap[event.status].color + " text-xs"}>
                  {statusMap[event.status].label}
                </Badge>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Past Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CheckCircle className="h-4.5 w-4.5 text-green-500" />
            Past Events ({pastEvents.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {pastEvents.map((event) => {
              const config = statusMap[event.status];
              return (
                <div
                  key={event.id}
                  className="flex items-center gap-4 py-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                    <config.icon className="h-5 w-5 text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-navy truncate">
                      {event.title}
                    </p>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
                      <span>
                        {new Date(event.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span>{event.venue}</span>
                    </div>
                  </div>
                  <Badge className={config.color + " text-[10px]"}>
                    {config.label}
                  </Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
