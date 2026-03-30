import type { Metadata } from "next";
import Link from "next/link";
import {
  Smartphone, Bell, UserCircle, Calendar, FileText,
  Users, GraduationCap, Newspaper, MessageCircle,
  Download, ArrowRight, QrCode,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "BAF Connect App",
  description: "Download the BAF Connect mobile app — notifications, events, member directory, training, and more for apartment communities.",
};

const features = [
  {
    title: "Instant Notifications",
    desc: "News, events, cluster meetings, policy changes, and emergency alerts — all in real-time.",
    icon: Bell,
    color: "text-red-500",
  },
  {
    title: "Member Portal",
    desc: "View membership status, certificates, renew membership, manage profile, and access payment history.",
    icon: UserCircle,
    color: "text-blue-600",
  },
  {
    title: "Events & Registration",
    desc: "Browse upcoming events, register with one tap, add to calendar, and digital check-in.",
    icon: Calendar,
    color: "text-purple-600",
  },
  {
    title: "Resources Access",
    desc: "Download documents, search the library, browse by category — with offline access support.",
    icon: FileText,
    color: "text-amber-600",
  },
  {
    title: "Cluster Information",
    desc: "Cluster details, contact leadership, join WhatsApp groups, view meeting schedules.",
    icon: Users,
    color: "text-teal",
  },
  {
    title: "Training Programs",
    desc: "Browse courses, register for sessions, access materials, and view your certifications.",
    icon: GraduationCap,
    color: "text-green-600",
  },
  {
    title: "Personalized News",
    desc: "News feed filtered by your cluster and interests. Save and share articles.",
    icon: Newspaper,
    color: "text-indigo-600",
  },
  {
    title: "Support & Help",
    desc: "In-app chat, FAQ, query submission, call support, and feedback forms.",
    icon: MessageCircle,
    color: "text-pink-600",
  },
];

const screenshots = [
  "Home Dashboard",
  "Member Profile",
  "Events Listing",
  "Resource Library",
  "Notification Center",
  "Cluster Info",
];

export default function AppPage() {
  return (
    <>
      <PageHeader
        title="BAF Connect"
        description="Your apartment community in your pocket — membership, events, resources, and more."
        breadcrumbs={[{ label: "BAF Connect App" }]}
      />

      {/* Hero */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-teal">
                  <Smartphone className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    BAF Connect App
                  </h2>
                  <p className="text-sm text-muted-foreground">Available on iOS &amp; Android</p>
                </div>
              </div>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                BAF Connect brings all federation services to your mobile device. Stay
                informed with real-time notifications, manage your membership, register for
                events, access resources offline, and connect with your cluster leadership —
                all from a single app with SSO integration to the BAF website.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  <div className="text-left">
                    <div className="text-[10px] opacity-70">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  <div className="text-left">
                    <div className="text-[10px] opacity-70">GET IT ON</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </a>
              </div>

              <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
                <span>Requires iOS 15+ or Android 10+</span>
                <span>•</span>
                <span>~25 MB</span>
              </div>
            </div>

            {/* Screenshot mockups */}
            <div className="flex items-center justify-center">
              <div className="grid grid-cols-3 gap-3">
                {screenshots.map((s, i) => (
                  <div
                    key={s}
                    className="flex h-36 w-20 items-end justify-center rounded-xl border-2 border-muted bg-gradient-to-b from-muted/50 to-muted p-2 text-center sm:h-48 sm:w-28"
                  >
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/30 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy text-center">
            8 Core Features
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            Everything you need as a BAF member, right on your phone.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardContent className="p-5">
                    <Icon className={`h-8 w-8 ${feature.color}`} />
                    <h3 className="mt-3 font-heading text-sm font-semibold text-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integration */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Seamless Web &amp; App Integration
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Single sign-on between BAF website and app. Deep linking opens web content
            directly in the app. Smart banners on mobile web prompt you to switch to the
            app for a better experience.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
            <QrCode className="h-4 w-4" />
            Scan QR code on any event page to open directly in the app
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="border-t bg-gradient-to-br from-navy to-navy/90 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Smartphone className="mx-auto h-10 w-10 text-teal" />
          <h2 className="mt-4 font-heading text-2xl font-bold text-white">
            Need Help with the App?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Visit our FAQ, check the troubleshooting guide, or submit a support request.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button
              className="bg-teal hover:bg-teal-dark"
              render={<Link href="/faq" />}
            >
              App FAQ
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
              render={<Link href="/about" />}
            >
              Contact Support
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
