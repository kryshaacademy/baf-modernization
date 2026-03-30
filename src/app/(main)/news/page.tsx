"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { NewsCard } from "@/components/news/NewsCard";
import { NewsFilters } from "@/components/news/NewsFilters";
import { mockNews, newsCategories } from "@/lib/mock-data";

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All News");

  const filtered =
    activeCategory === "All News"
      ? mockNews
      : mockNews.filter((n) => n.category === activeCategory);

  return (
    <>
      <PageHeader
        title="News & Updates"
        description="Stay informed with the latest news, government notifications, and success stories from BAF."
        breadcrumbs={[{ label: "News" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NewsFilters
            categories={newsCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {filtered.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">
                No news articles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
