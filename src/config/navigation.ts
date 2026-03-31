export interface NavItem {
  title: string;
  href: string;
  children?: NavItem[];
  badge?: string;
  external?: boolean;
}

export const mainNavigation: NavItem[] = [
  {
    title: "About",
    href: "/about",
    children: [
      { title: "About BAF", href: "/about" },
      { title: "Members", href: "/about/members" },
      { title: "Governing Council", href: "/about/governing-council" },
      { title: "Cluster Council", href: "/about/cluster-council" },
      { title: "Organization Structure", href: "/about/organization-structure" },
      { title: "Careers", href: "/about/careers" },
      { title: "Tenders", href: "/about/tenders" },
    ],
  },
  {
    title: "Membership",
    href: "/membership/new",
    children: [
      { title: "New Membership", href: "/membership/new" },
      { title: "Renewals", href: "/membership/renewals" },
      { title: "Members Directory", href: "/membership/members-directory" },
    ],
  },
  {
    title: "Programs",
    href: "/programs",
    children: [
      { title: "E-Vaahana", href: "/programs/e-vaahana" },
      { title: "Hasiru", href: "/programs/hasiru" },
      { title: "KSPCB", href: "/programs/kspcb" },
      { title: "EVM 2023", href: "/programs/evm-2023" },
      { title: "AquaAware 2025", href: "/programs/aquaaware-2025" },
      { title: "BAF-BeST", href: "/programs/baf-best" },
      { title: "Parihara", href: "/programs/parihara", badge: "New" },
      { title: "KYCS", href: "/programs/kycs", badge: "New" },
      { title: "Kannada Kaliyona", href: "/programs/kannada-kaliyona", badge: "New" },
      { title: "Hopcoms", href: "/programs/hopcoms", badge: "New" },
    ],
  },
  {
    title: "KAOMA",
    href: "/kaoma",
    badge: "New",
    children: [
      { title: "Overview", href: "/kaoma" },
      { title: "Documents", href: "/kaoma/documents" },
      { title: "Timeline", href: "/kaoma/timeline" },
      { title: "Government Dialogues", href: "/kaoma/government-dialogues" },
      { title: "Impact Analysis", href: "/kaoma/impact-analysis" },
      { title: "Feedback", href: "/kaoma/feedback" },
      { title: "FAQ", href: "/kaoma/faq" },
      { title: "Updates", href: "/kaoma/updates" },
    ],
  },
  {
    title: "Training",
    href: "/training",
    badge: "New",
    children: [
      { title: "Overview", href: "/training" },
      { title: "IIMB Governance", href: "/training/iimb-governance" },
      { title: "Fire Safety", href: "/training/fire-safety" },
      { title: "Electrical Safety", href: "/training/electrical-safety" },
      { title: "RWA Management", href: "/training/rwa-management" },
      { title: "Calendar", href: "/training/calendar" },
      { title: "Register", href: "/training/register" },
    ],
  },
  {
    title: "Resources",
    href: "/resources",
    children: [
      { title: "Water Management", href: "/resources/water-management" },
      { title: "Waste Management", href: "/resources/waste-management" },
      { title: "Energy Conservation", href: "/resources/energy-conservation" },
      { title: "Legal Resources", href: "/resources/legal-resources" },
      { title: "Safety & Security", href: "/resources/safety-security" },
      { title: "Community Living", href: "/resources/community-living" },
      { title: "Green Initiatives", href: "/resources/green-initiatives" },
      { title: "Smart Building", href: "/resources/smart-building" },
      { title: "Financial Management", href: "/resources/financial-management" },
    ],
  },
  { title: "News", href: "/news" },
  { title: "Events", href: "/events" },
  { title: "Gallery", href: "/gallery" },
];

export const footerNavigation = {
  quickLinks: [
    { title: "About BAF", href: "/about" },
    { title: "New Membership", href: "/membership/new" },
    { title: "Members Directory", href: "/membership/members-directory" },
    { title: "News", href: "/news" },
    { title: "Events", href: "/events" },
    { title: "Gallery", href: "/gallery" },
    { title: "FAQ", href: "/faq" },
  ],
  programs: [
    { title: "E-Vaahana", href: "/programs/e-vaahana" },
    { title: "Hasiru", href: "/programs/hasiru" },
    { title: "KAOMA", href: "/kaoma" },
    { title: "Training", href: "/training" },
    { title: "AquaAware 2025", href: "/programs/aquaaware-2025" },
    { title: "Parihara", href: "/programs/parihara" },
  ],
  legal: [
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms & Conditions", href: "/terms-conditions" },
    { title: "Accessibility", href: "/accessibility" },
    { title: "Sitemap", href: "/sitemap" },
  ],
} as const;
