import Link from "next/link";
import { RefreshCw, CreditCard, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";

const feeStructure = [
  { label: "< 19 Units", annual: 1200 },
  { label: "20–49 Units", annual: 2500 },
  { label: "50–149 Units", annual: 4000 },
  { label: "150–499 Units", annual: 5500 },
  { label: "500–1500 Units", annual: 7000 },
  { label: "1501+ Units", annual: 8500 },
];

const steps = [
  {
    title: "Check Your Status",
    description: "Verify your current membership tier and renewal date in your dashboard or contact your cluster secretary.",
  },
  {
    title: "Pay Online",
    description: "Use the Razorpay link below. Mention your apartment name and BAF membership ID in the notes.",
  },
  {
    title: "Confirmation",
    description: "You'll receive a confirmation email within 48 hours and your receipt within 2 weeks.",
  },
];

export default function RenewalsPage() {
  return (
    <>
      <PageHeader
        title="Renew Membership"
        description="Annual memberships renew on the anniversary of your joining date. Life memberships do not require renewal."
        breadcrumbs={[
          { label: "Membership", href: "/membership/new" },
          { label: "Renewals" },
        ]}
      />

      {/* Renewal Steps */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">Renewal Process</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <Card key={step.title}>
                <CardContent className="p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal/10 text-teal font-bold">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-amber-200 bg-amber-50/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-amber-700">
                  <AlertCircle className="h-5 w-5" />
                  <h3 className="font-heading font-semibold">Grace Period</h3>
                </div>
                <p className="mt-2 text-sm text-amber-800/80">
                  There is a 30-day grace period after your renewal date. If not renewed
                  within this period, membership benefits will be suspended until payment
                  is received.
                </p>
              </CardContent>
            </Card>
            <Card className="border-teal/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-teal">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="font-heading font-semibold">Life Membership</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Life memberships do not require renewal. If you are a life member and
                  seeing a renewal notice, please contact BAF support.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fee Table */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Annual Renewal Fees
          </h2>
          <p className="mt-2 text-muted-foreground">
            No registration fee on renewals — only the annual membership fee applies.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[400px] text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-3 text-left font-semibold text-navy">Association Size</th>
                  <th className="py-3 text-right font-semibold text-navy">Annual Fee</th>
                </tr>
              </thead>
              <tbody>
                {feeStructure.map((tier) => (
                  <tr key={tier.label} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-3 text-muted-foreground">{tier.label}</td>
                    <td className="py-3 text-right font-medium text-navy">
                      ₹{tier.annual.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-gradient-to-br from-navy to-navy/90 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <RefreshCw className="mx-auto h-10 w-10 text-teal" />
          <h2 className="mt-4 font-heading text-2xl font-bold text-white">
            Renew Your Membership Today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Keep your benefits active and continue making a difference in your apartment
            community.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="https://pages.razorpay.com/BafPay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              <CreditCard className="h-4 w-4" />
              Pay Renewal Fee
              <ArrowRight className="h-4 w-4" />
            </a>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              render={<Link href="/membership/new" />}
            >
              New Membership
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
