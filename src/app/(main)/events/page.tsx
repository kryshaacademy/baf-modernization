"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { EventCard } from "@/components/events/EventCard";
import { mockEvents, eventCategories } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All Events");

  const filtered =
    activeCategory === "All Events"
      ? mockEvents
      : mockEvents.filter((e) => e.category === activeCategory);

  return (
    <>
      <PageHeader
        title="Events"
        description="Discover upcoming AGMs, training workshops, cluster meetings, government dialogues, and cultural events."
        breadcrumbs={[{ label: "Events" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {eventCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  activeCategory === cat
                    ? "border-teal bg-teal text-white"
                    : "border-border bg-background text-muted-foreground hover:border-teal hover:text-teal"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Events list */}
          <div className="mt-8 space-y-4">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">
                No events found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
