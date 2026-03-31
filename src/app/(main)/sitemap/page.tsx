import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Complete sitemap of the BAF website — navigate to any page across all sections.",
};

const sections = [
  {
    title: "Main",
    links: [
      { label: "Home", href: "/" },
      { label: "News", href: "/news" },
      { label: "Events", href: "/events" },
      { label: "Gallery", href: "/gallery" },
      { label: "Sponsors", href: "/sponsors" },
      { label: "Partners", href: "/partners" },
    ],
  },
  {
    title: "About BAF",
    links: [
      { label: "About", href: "/about" },
      { label: "Governing Council", href: "/about/governing-council" },
      { label: "Cluster Council", href: "/about/cluster-council" },
      { label: "Members", href: "/about/members" },
      { label: "Organization Structure", href: "/about/organization-structure" },
      { label: "Careers", href: "/about/careers" },
      { label: "Tenders", href: "/about/tenders" },
    ],
  },
  {
    title: "Membership",
    links: [
      { label: "New Membership", href: "/membership/new" },
      { label: "Renewals", href: "/membership/renewals" },
      { label: "Members Directory", href: "/membership/members-directory" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "All Programs", href: "/programs" },
      { label: "E-Vaahana", href: "/programs/e-vaahana" },
      { label: "Hasiru Communities", href: "/programs/hasiru" },
      { label: "KSPCB Compliance", href: "/programs/kspcb" },
      { label: "EVM 2023", href: "/programs/evm-2023" },
      { label: "AquaAware 2025", href: "/programs/aquaaware-2025" },
      { label: "BAF-BeST", href: "/programs/baf-best" },
      { label: "Parihara", href: "/programs/parihara" },
      { label: "KYCS", href: "/programs/kycs" },
      { label: "Kannada Kaliyona", href: "/programs/kannada-kaliyona" },
      { label: "Hopcoms", href: "/programs/hopcoms" },
    ],
  },
  {
    title: "KAOMA",
    links: [
      { label: "KAOMA Home", href: "/kaoma" },
      { label: "Overview", href: "/kaoma/overview" },
      { label: "Documents", href: "/kaoma/documents" },
      { label: "Timeline", href: "/kaoma/timeline" },
      { label: "Government Dialogues", href: "/kaoma/government-dialogues" },
      { label: "Feedback", href: "/kaoma/feedback" },
      { label: "Impact Analysis", href: "/kaoma/impact-analysis" },
      { label: "KAOMA FAQ", href: "/kaoma/faq" },
      { label: "Updates", href: "/kaoma/updates" },
    ],
  },
  {
    title: "Training",
    links: [
      { label: "All Programs", href: "/training" },
      { label: "IIMB Governance Essentials", href: "/training/iimb-governance" },
      { label: "Fire Safety Workshop", href: "/training/fire-safety" },
      { label: "Electrical Safety", href: "/training/electrical-safety" },
      { label: "RWA Management", href: "/training/rwa-management" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "All Resources", href: "/resources" },
      { label: "Water Management", href: "/resources/water-management" },
      { label: "Waste — Solid & Sewage", href: "/resources/waste-solid-sewage" },
      { label: "Electricity & Fire Safety", href: "/resources/electricity-fire-renewables" },
      { label: "Archives", href: "/resources/archives" },
      { label: "Legal & Finance", href: "/resources/legal-finance" },
      { label: "Apartment Ownership", href: "/resources/apartment-ownership" },
      { label: "Elections & Civic", href: "/resources/elections-civic" },
      { label: "BAF Events", href: "/resources/baf-events" },
      { label: "Government Engagements", href: "/resources/government-engagements" },
    ],
  },
  {
    title: "Other",
    links: [
      { label: "BAF Connect App", href: "/app" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-conditions" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <PageHeader
        title="Sitemap"
        description="Complete directory of all pages on the BAF website."
        breadcrumbs={[{ label: "Sitemap" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy">
                  {section.title}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-teal"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs text-muted-foreground">
            Last updated: March 2026
          </p>
        </div>
      </section>
    </>
  );
}
