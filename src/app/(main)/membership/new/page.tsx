"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight, CheckCircle2, Download, CreditCard, Calculator,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";

const benefits = [
  "Bulk procurement discounts",
  "Legal assistance & expert consultations",
  "Training programs (IIMB, Fire Safety, Electrical Safety)",
  "KAOMA advocacy and representation",
  "Government liaison (BWSSB, BESCOM, BBMP, KSPCB)",
  "Resource library access",
  "Networking & knowledge sharing",
  "WhatsApp group access",
  "Cluster-level support & meetings",
  "Parihara expert consultation sessions",
  "BAF Connect mobile app",
];

const feeStructure = [
  { label: "< 19 Units", min: 1, max: 19, annual: 1200 },
  { label: "20–49 Units", min: 20, max: 49, annual: 2500 },
  { label: "50–149 Units", min: 50, max: 149, annual: 4000 },
  { label: "150–499 Units", min: 150, max: 499, annual: 5500 },
  { label: "500–1500 Units", min: 500, max: 1500, annual: 7000 },
  { label: "1501+ Units", min: 1501, max: Infinity, annual: 8500 },
];

const REGISTRATION_FEE = 500;

export default function NewMembershipPage() {
  const [selectedSize, setSelectedSize] = useState(0);
  const [joiningMonth, setJoiningMonth] = useState(new Date().getMonth());

  const proRated = useMemo(() => {
    const tier = feeStructure[selectedSize];
    const remainingMonths = 12 - joiningMonth;
    const proRatedAnnual = Math.round((tier.annual / 12) * remainingMonths);
    return {
      annual: proRatedAnnual,
      registration: REGISTRATION_FEE,
      total: proRatedAnnual + REGISTRATION_FEE,
    };
  }, [selectedSize, joiningMonth]);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return (
    <>
      <PageHeader
        title="Become a BAF Member"
        description="Join Bangalore's largest federation of apartment associations and access exclusive resources, training, and support."
        breadcrumbs={[
          { label: "Membership", href: "/membership/new" },
          { label: "New Membership" },
        ]}
      />

      {/* Benefits */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                Membership Benefits
              </h2>
              <p className="mt-3 text-muted-foreground">
                As a BAF member, your apartment association gains access to a comprehensive
                suite of services and support.
              </p>
              <div className="mt-6 space-y-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <span className="text-sm text-muted-foreground">{b}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" size="sm" className="mt-6">
                <Download className="mr-1.5 h-4 w-4" />
                Download BAF E-Brochure (PDF)
              </Button>
            </div>

            {/* Fee Calculator */}
            <div>
              <Card className="border-2 border-teal/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-teal">
                    <Calculator className="h-5 w-5" />
                    <h3 className="font-heading text-lg font-semibold">
                      Fee Calculator
                    </h3>
                  </div>

                  {/* Association Size */}
                  <label className="mt-5 block text-sm font-medium text-navy">
                    Association Size
                  </label>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                  >
                    {feeStructure.map((tier, i) => (
                      <option key={tier.label} value={i}>
                        {tier.label}
                      </option>
                    ))}
                  </select>

                  {/* Joining Month */}
                  <label className="mt-4 block text-sm font-medium text-navy">
                    Joining Month
                  </label>
                  <select
                    value={joiningMonth}
                    onChange={(e) => setJoiningMonth(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                  >
                    {months.map((m, i) => (
                      <option key={m} value={i}>
                        {m}
                      </option>
                    ))}
                  </select>

                  <Separator className="my-5" />

                  {/* Breakdown */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Pro-rated annual fee ({12 - joiningMonth} months)
                      </span>
                      <span className="font-medium text-navy">
                        ₹{proRated.annual.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Registration fee (one-time)
                      </span>
                      <span className="font-medium text-navy">
                        ₹{REGISTRATION_FEE}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-base font-bold">
                      <span className="text-navy">Total Payable</span>
                      <span className="text-teal">
                        ₹{proRated.total.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <a
                    href="https://pages.razorpay.com/BafPay"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-teal px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
                  >
                    <CreditCard className="h-4 w-4" />
                    Pay via Razorpay
                  </a>
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    Receipt will be generated within 2 weeks of payment.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Table */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Fee Structure
          </h2>
          <p className="mt-2 text-muted-foreground">
            Annual membership fees are based on the number of residential units in your
            apartment complex.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-3 text-left font-semibold text-navy">
                    Association Size
                  </th>
                  <th className="py-3 text-right font-semibold text-navy">
                    Annual Fee
                  </th>
                  <th className="py-3 text-right font-semibold text-navy">
                    Registration Fee
                  </th>
                </tr>
              </thead>
              <tbody>
                {feeStructure.map((tier) => (
                  <tr
                    key={tier.label}
                    className="border-b last:border-0 hover:bg-muted/50"
                  >
                    <td className="py-3 text-muted-foreground">{tier.label}</td>
                    <td className="py-3 text-right font-medium text-navy">
                      ₹{tier.annual.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3 text-right text-muted-foreground">
                      ₹{REGISTRATION_FEE} (one-time)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Registration CTA */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Ready to Join?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            The registration process is simple. Pay via Razorpay and our team will
            contact you to complete the membership setup — including cluster assignment,
            WhatsApp group access, and login credentials.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="https://pages.razorpay.com/BafPay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              <CreditCard className="h-4 w-4" />
              Register &amp; Pay Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <Button
              variant="outline"
              render={<Link href="/membership/members-directory" />}
            >
              View Members Directory
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
