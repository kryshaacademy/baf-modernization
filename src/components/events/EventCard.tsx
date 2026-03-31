import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Event } from "@/types";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const date = new Date(event.date);
  const isPast = date < new Date();

  return (
    <Card className="group overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-card-hover">
      <CardContent className="flex gap-5 p-5">
        {/* Date block */}
        <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-teal/10 text-teal">
          <span className="text-2xl font-bold leading-none">
            {date.getDate()}
          </span>
          <span className="mt-0.5 text-xs font-semibold uppercase">
            {date.toLocaleDateString("en-IN", { month: "short" })}
          </span>
          <span className="text-[10px] text-muted-foreground">
            {date.getFullYear()}
          </span>
        </div>

        {/* Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="text-xs"
            >
              {event.category}
            </Badge>
            {event.isFeatured && (
              <Badge className="bg-teal text-white text-xs">Featured</Badge>
            )}
            {isPast && (
              <Badge variant="outline" className="text-xs text-muted-foreground">
                Past
              </Badge>
            )}
          </div>

          <h3 className="mt-2 font-heading text-lg font-semibold text-navy transition-colors group-hover:text-teal line-clamp-2">
            <Link href={`/events/${event.id}`}>{event.title}</Link>
          </h3>

          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {event.time && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {event.time}
              </span>
            )}
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {event.venue}
            </span>
          </div>

          {event.registrationUrl && !isPast && (
            <Button
              size="sm"
              className="mt-3 bg-teal text-white hover:bg-teal-dark"
              render={<Link href={event.registrationUrl} />}
            >
              Register
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
