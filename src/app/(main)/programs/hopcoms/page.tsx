import Link from "next/link";
import {
  ArrowLeft, ShoppingBasket, Truck, Users, Phone,
  Mail, CheckCircle2, ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";

const howItWorks = [
  {
    step: 1,
    title: "Form Apartment Group",
    description: "Gather a minimum of 10 families from your apartment to meet the minimum order threshold.",
  },
  {
    step: 2,
    title: "Designate Coordinator",
    description: "Appoint a coordinator who will collect orders, liaise with Hopcoms, and manage distribution.",
  },
  {
    step: 3,
    title: "Collect Orders",
    description: "Coordinator gathers orders from residents. Minimum order value is Rs. 5,000 per delivery.",
  },
  {
    step: 4,
    title: "Place Bulk Order",
    description: "Submit consolidated order online via Hopcoms site/app, or offline by phone. 2 days advance notice.",
  },
  {
    step: 5,
    title: "Receive Delivery",
    description: "Doorstep delivery in morning time slots. Pre-sorted packages for each family.",
  },
  {
    step: 6,
    title: "Distribute to Residents",
    description: "Coordinator distributes pre-sorted produce. Payment via UPI/NEFT/RTGS or cash on delivery.",
  },
];

const productCategories = [
  {
    title: "Vegetables",
    items: ["Leafy greens", "Root vegetables", "Gourds", "Beans", "Seasonal varieties"],
    emoji: "🥬",
  },
  {
    title: "Fruits",
    items: ["Mangoes", "Bananas", "Papayas", "Guavas", "Seasonal fruits"],
    emoji: "🍎",
  },
  {
    title: "Others",
    items: ["Coconuts", "Flowers", "Honey", "Organic products", "Value-added products"],
    emoji: "🥥",
  },
];

const caseStudies = [
  {
    size: "Large (500+ units)",
    apartment: "Galaxy Apartments, Whitefield",
    savings: "18% below market rate",
    families: "150 families",
    frequency: "Weekly delivery",
  },
  {
    size: "Medium (100–200 units)",
    apartment: "Sunrise Residency, HSR Layout",
    savings: "15% below market rate",
    families: "45 families",
    frequency: "Bi-weekly delivery",
  },
  {
    size: "Small (<100 units)",
    apartment: "Green Meadows, Koramangala",
    savings: "12% below market rate",
    families: "18 families",
    frequency: "Weekly delivery",
  },
];

export default function HopcomsPage() {
  return (
    <>
      <PageHeader
        title="Hopcoms"
        description="Fresh produce, farm-to-table — bulk ordering for apartment communities at 10-20% below market rates."
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Hopcoms" },
        ]}
      />

      {/* Overview */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                  <ShoppingBasket className="h-6 w-6 text-emerald-600" />
                </div>
                <Badge className="bg-emerald-100 text-emerald-700">Farm to Table</Badge>
              </div>
              <h2 className="mt-6 font-heading text-2xl font-bold text-navy">
                What is Hopcoms?
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Hopcoms (Horticultural Producers&apos; Co-operative Marketing and Processing
                Society) is a government farmer cooperative that sources fresh produce directly
                from farms. BAF&apos;s partnership with Hopcoms enables apartment communities to
                order quality fruits, vegetables, and organic products at wholesale rates —
                supporting local farmers with fair pricing while providing residents with
                fresh, affordable produce.
              </p>
              <div className="mt-6 space-y-2">
                {[
                  "Direct from farms — no middlemen",
                  "10-20% below market rates",
                  "Government quality assurance",
                  "Fair prices for farmers",
                  "Doorstep delivery to apartments",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="text-sm text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick facts */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="border-emerald-200">
                <CardContent className="p-5">
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Order Requirements
                  </h3>
                  <div className="mt-3 space-y-3 text-sm">
                    {[
                      { label: "Minimum Order", value: "₹5,000" },
                      { label: "Minimum Families", value: "10" },
                      { label: "Advance Notice", value: "2 days" },
                      { label: "Discount Range", value: "10-20% below MRP" },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-semibold text-navy">{item.value}</span>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Payment Options
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["UPI", "NEFT/RTGS", "Cash on Delivery"].map((opt) => (
                      <Badge key={opt} variant="outline">{opt}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5">
                  <h3 className="font-heading font-semibold text-navy">Contact Hopcoms</h3>
                  <div className="mt-3 space-y-2 text-sm">
                    <a
                      href="mailto:hopcoms@baf.org.in"
                      className="flex items-center gap-2 text-teal hover:underline"
                    >
                      <Mail className="h-4 w-4" />
                      hopcoms@baf.org.in
                    </a>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      +91 99003 95000
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Product Availability
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {productCategories.map((cat) => (
              <Card key={cat.title}>
                <CardContent className="p-5">
                  <span className="text-3xl">{cat.emoji}</span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-navy">
                    {cat.title}
                  </h3>
                  <div className="mt-2 space-y-1">
                    {cat.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="h-1 w-1 rounded-full bg-emerald-400" />
                        {item}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            How It Works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {howItWorks.map((step) => (
              <Card key={step.step}>
                <CardContent className="p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold">
                    {step.step}
                  </div>
                  <h3 className="mt-3 font-heading text-base font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Success Stories
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {caseStudies.map((cs) => (
              <Card key={cs.size}>
                <CardContent className="p-5">
                  <Badge variant="outline">{cs.size}</Badge>
                  <h3 className="mt-3 font-heading text-base font-semibold text-navy">
                    {cs.apartment}
                  </h3>
                  <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    <p>
                      <span className="font-medium text-emerald-600">{cs.savings}</span>
                    </p>
                    <p>{cs.families} participating</p>
                    <p>{cs.frequency}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Truck className="mx-auto h-10 w-10 text-emerald-500" />
          <h2 className="mt-4 font-heading text-2xl font-bold text-navy">
            Become a Hopcoms Apartment
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Express your interest and BAF will guide your apartment through the
            onboarding process — from partnership MoU to coordinator training and trial
            order.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hopcoms@baf.org.in"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
            >
              <Mail className="h-4 w-4" />
              Express Interest
              <ArrowRight className="h-4 w-4" />
            </a>
            <Button variant="outline" render={<Link href="/programs" />}>
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              All Programs
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
