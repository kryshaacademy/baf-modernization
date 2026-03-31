"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Search, ChevronDown, ThumbsUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { kaomaFaqs } from "@/lib/mock-data-phase3";

const categories = ["All", ...new Set(kaomaFaqs.map((f) => f.category))];

export default function KaomaFaqPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let list = kaomaFaqs;
    if (category !== "All") list = list.filter((f) => f.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (f) =>
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q)
      );
    }
    return list;
  }, [search, category]);

  return (
    <>
      <PageHeader
        title="KAOMA FAQ"
        description="Frequently asked questions about the Karnataka Apartment Ownership and Management Act."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "FAQ" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search KAOMA FAQs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-background py-2.5 pl-9 pr-3 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
            />
          </div>

          {/* Category filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategory(cat); setOpenIndex(null); }}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? "bg-teal text-white"
                    : "bg-muted text-muted-foreground hover:bg-teal/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            {filtered.length} question{filtered.length !== 1 ? "s" : ""} found
          </p>

          {/* Accordion */}
          <div className="mt-6 space-y-3">
            {filtered.map((faq, i) => (
              <Card key={`${faq.category}-${faq.question}`}>
                <CardContent className="p-0">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="flex w-full items-start gap-3 p-4 text-left"
                  >
                    <ChevronDown
                      className={`mt-0.5 h-4 w-4 shrink-0 text-teal transition-transform ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                    />
                    <div className="flex-1">
                      <span className="font-medium text-navy">{faq.question}</span>
                      <Badge variant="outline" className="ml-2 text-[10px]">
                        {faq.category}
                      </Badge>
                    </div>
                  </button>
                  {openIndex === i && (
                    <div className="border-t px-4 pb-4 pt-3">
                      <p className="pl-7 text-sm text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                      <div className="mt-3 flex items-center gap-2 pl-7">
                        <span className="text-xs text-muted-foreground">Was this helpful?</span>
                        <button className="rounded p-1 hover:bg-muted">
                          <ThumbsUp className="h-3.5 w-3.5 text-muted-foreground" />
                        </button>
                      </div>
                    </div>
                  )}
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
