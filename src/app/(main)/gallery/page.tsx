"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Lightbox } from "@/components/gallery/Lightbox";
import { mockGallery, galleryCategories } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered =
    activeCategory === "All"
      ? mockGallery
      : mockGallery.filter((img) => img.category === activeCategory);

  return (
    <>
      <PageHeader
        title="Photo Gallery"
        description="Browse photos from BAF events, training workshops, government meetings, and cultural programs."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {galleryCategories.map((cat) => (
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

          {/* Grid */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((image, i) => (
              <button
                key={image.id}
                onClick={() => setLightboxIndex(i)}
                className="group relative aspect-[3/2] overflow-hidden rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-2"
              >
                <div className="flex h-full items-center justify-center text-muted-foreground transition-transform group-hover:scale-105">
                  <span className="text-5xl">🖼️</span>
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 text-left opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-medium text-white">
                    {image.alt}
                  </p>
                  {image.caption && (
                    <p className="mt-1 text-xs text-white/70">
                      {image.caption}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">
                No photos found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={filtered}
        currentIndex={lightboxIndex}
        isOpen={lightboxIndex >= 0}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
