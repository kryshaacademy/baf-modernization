"use client";

import Link from "next/link";
import { ArrowLeft, Send, Upload } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

const kaomaSection = [
  "General Feedback",
  "Ownership & Rights",
  "Management Committees",
  "Financial Management",
  "Dispute Resolution",
  "Compliance & Enforcement",
  "Builder Accountability",
  "Other",
];

export default function KaomaFeedbackPage() {
  return (
    <>
      <PageHeader
        title="KAOMA Feedback"
        description="Share your feedback on KAOMA provisions — your input helps shape implementation and future amendments."
        breadcrumbs={[
          { label: "KAOMA", href: "/kaoma" },
          { label: "Feedback" },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-6">
              <h2 className="font-heading text-xl font-bold text-navy">
                Submit Your Feedback
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                All fields marked with * are required. Feedback is reviewed by the BAF KAOMA Working Group.
              </p>

              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Feedback submitted! (Demo only — no backend connected)");
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-navy">Name *</label>
                    <input
                      type="text"
                      required
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy">Email *</label>
                    <input
                      type="email"
                      required
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-navy">
                      Apartment Association
                    </label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy">
                      BAF Membership #
                    </label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy">
                    KAOMA Section *
                  </label>
                  <select
                    required
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                  >
                    <option value="">Select a section...</option>
                    {kaomaSection.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy">
                    Detailed Feedback *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Please describe your feedback, suggestions, or concerns..."
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy">
                    Preferred Language
                  </label>
                  <div className="mt-1 flex gap-4">
                    <label className="flex items-center gap-2 text-sm text-muted-foreground">
                      <input type="radio" name="language" value="en" defaultChecked className="accent-teal" />
                      English
                    </label>
                    <label className="flex items-center gap-2 text-sm text-muted-foreground">
                      <input type="radio" name="language" value="kn" className="accent-teal" />
                      ಕನ್ನಡ
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy">
                    Supporting Documents
                  </label>
                  <div className="mt-1 flex items-center gap-3 rounded-lg border border-dashed border-border p-4">
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Drag &amp; drop or click to upload (PDF, DOC — max 10MB)
                    </span>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-teal hover:bg-teal-dark">
                  <Send className="mr-1.5 h-4 w-4" />
                  Submit Feedback
                </Button>
              </form>
            </CardContent>
          </Card>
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
