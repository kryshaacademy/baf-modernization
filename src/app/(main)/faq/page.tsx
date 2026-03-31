"use client";

import { useState, useMemo } from "react";
import { Search, ChevronDown, ThumbsUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/PageHeader";

const faqs = [
  // Membership
  { category: "Membership", q: "How do I become a BAF member?", a: "Visit the Membership page, choose your association size tier, and pay via Razorpay. BAF will contact you to complete setup — cluster assignment, WhatsApp group access, and login credentials." },
  { category: "Membership", q: "What are the membership fees?", a: "Fees range from ₹1,200/year (< 19 units) to ₹8,500/year (1501+ units). A one-time registration fee of ₹500 applies for new members. Pro-rated fees are available based on joining month." },
  { category: "Membership", q: "How do I renew my membership?", a: "Annual memberships renew on your anniversary date. Pay online via Razorpay (link on the Renewals page). There's a 30-day grace period after your renewal date." },
  { category: "Membership", q: "What benefits do members get?", a: "Bulk procurement discounts, legal assistance, training programs, KAOMA advocacy, government liaison, resource library access, networking, WhatsApp groups, cluster support, and more." },
  { category: "Membership", q: "Can I check my membership status?", a: "Yes — log in to the BAF portal or BAF Connect app to view your membership status, renewal date, and certificates." },

  // KAOMA
  { category: "KAOMA", q: "What is KAOMA?", a: "The Karnataka Apartment Ownership and Management Act is a comprehensive state legislation governing apartment ownership, management, and maintenance. It replaced the older KOFA act." },
  { category: "KAOMA", q: "Is my apartment affected by KAOMA?", a: "Yes — all apartment complexes in Karnataka must comply with KAOMA provisions including committee formation, financial reporting, and registration requirements." },
  { category: "KAOMA", q: "What is the compliance timeline?", a: "Full enforcement began in January 2026. Existing apartments had a 12-month transition period (extended after BAF's dialogue with the Deputy CM)." },
  { category: "KAOMA", q: "How can I participate in KAOMA discussions?", a: "Submit feedback through the KAOMA Feedback page, attend public consultations, join working groups, or contact kaoma@baf.org.in." },

  // Programs
  { category: "Programs", q: "What training programs does BAF offer?", a: "BAF offers governance training (with IIMB), fire safety workshops, electrical safety awareness, RWA management, financial management, and KAOMA compliance workshops." },
  { category: "Programs", q: "How do I register for a training program?", a: "Visit the Training page, select a program, and click 'Register Now.' Payment is via Razorpay. You'll receive a confirmation email and calendar invite." },
  { category: "Programs", q: "What is Parihara?", a: "Parihara is BAF's free expert advisory service offering consultations in income tax, legal matters, financial management, technical issues, and governance challenges." },
  { category: "Programs", q: "How does the Hopcoms program work?", a: "Form a group of minimum 10 families, designate a coordinator, collect orders (min ₹5,000), and place bulk orders for fresh produce at 10-20% below market rates." },

  // Technical
  { category: "Technical", q: "How do I navigate the BAF website?", a: "Use the top navigation bar for main sections. The search bar (top right) searches across all content. The Resources section is organized by theme." },
  { category: "Technical", q: "Where can I download documents?", a: "Visit the Resources section and browse by theme. Each themed page has downloadable documents with previews, file sizes, and format indicators." },
  { category: "Technical", q: "Is the BAF Connect app free?", a: "Yes — the BAF Connect app is free to download on iOS and Android. Some features require BAF membership login." },
  { category: "Technical", q: "I forgot my login password. How do I reset it?", a: "Click 'Forgot Password' on the login page. Enter your registered email and you'll receive a password reset link." },

  // General
  { category: "General", q: "When was BAF founded?", a: "BAF was established in 2014 as Bangalore's largest federation of residential welfare associations, representing 1,269+ apartment communities." },
  { category: "General", q: "How do I contact BAF?", a: "Email: members@baf.org.in, Phone: +91 99003 95000. For KAOMA: kaoma@baf.org.in. For Hopcoms: hopcoms@baf.org.in." },
  { category: "General", q: "What are cluster meetings?", a: "BAF organizes its members into geographic clusters. Each cluster holds regular meetings coordinated by a cluster secretary. Check the KYCS page for your cluster details." },
  { category: "General", q: "How is BAF governed?", a: "BAF is governed by an elected Governing Council headed by a President, with Vice President, Secretary General, Treasurer, Joint Secretaries, and GC Members." },
];

const categories = ["All", ...new Set(faqs.map((f) => f.category))];

export default function FaqPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let list = faqs;
    if (category !== "All") list = list.filter((f) => f.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
      );
    }
    return list;
  }, [search, category]);

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Find answers to common questions about BAF membership, KAOMA, programs, and more."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-background py-2.5 pl-9 pr-3 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
            />
          </div>

          {/* Categories */}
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
              <Card key={`${faq.category}-${i}`}>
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
                      <span className="font-medium text-navy">{faq.q}</span>
                      <Badge variant="outline" className="ml-2 text-[10px]">
                        {faq.category}
                      </Badge>
                    </div>
                  </button>
                  {openIndex === i && (
                    <div className="border-t px-4 pb-4 pt-3">
                      <p className="pl-7 text-sm text-muted-foreground leading-relaxed">
                        {faq.a}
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
            {filtered.length === 0 && (
              <div className="rounded-lg border border-dashed p-8 text-center">
                <p className="text-muted-foreground">
                  No matching questions found. Try a different search term or category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
