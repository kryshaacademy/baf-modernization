export interface ThemeConfig {
  id: string;
  title: string;
  icon: string;
  color: string;
  href: string;
  description: string;
  documents: { title: string; type: string; size: string; date: string }[];
  bestPractices: string[];
}

export const themes: ThemeConfig[] = [
  {
    id: "water-management",
    title: "Water Management",
    icon: "Droplets",
    color: "#3B82F6",
    href: "/resources/water-management",
    description: "Comprehensive resources for water conservation, rainwater harvesting, borewell management, BWSSB compliance, and STP operations in apartment communities.",
    documents: [
      { title: "Rainwater Harvesting Design Guide", type: "PDF", size: "2.4 MB", date: "2025-12" },
      { title: "BWSSB Compliance Checklist", type: "PDF", size: "850 KB", date: "2025-11" },
      { title: "Water Audit Template", type: "Excel", size: "320 KB", date: "2025-10" },
      { title: "Borewell Recharge Best Practices", type: "PDF", size: "1.8 MB", date: "2025-09" },
      { title: "Greywater Recycling Manual", type: "PDF", size: "3.1 MB", date: "2025-08" },
    ],
    bestPractices: [
      "Install rainwater harvesting systems in all buildings",
      "Conduct annual water audits",
      "Implement dual-plumbing for greywater reuse",
      "Monitor borewell water levels quarterly",
      "Train maintenance staff on STP operations",
    ],
  },
  {
    id: "waste-solid-sewage",
    title: "Waste — Solid & Sewage",
    icon: "Recycle",
    color: "#10B981",
    href: "/resources/waste-solid-sewage",
    description: "Guidelines for solid waste management, composting, sewage treatment, BBMP compliance, and zero-waste initiatives for apartment complexes.",
    documents: [
      { title: "BBMP Solid Waste Segregation Guide", type: "PDF", size: "1.5 MB", date: "2025-12" },
      { title: "Composting Setup Manual", type: "PDF", size: "2.0 MB", date: "2025-11" },
      { title: "STP Operations Handbook", type: "PDF", size: "4.2 MB", date: "2025-10" },
      { title: "Zero-Waste Apartment Toolkit", type: "PDF", size: "1.1 MB", date: "2025-09" },
    ],
    bestPractices: [
      "Implement source segregation at household level",
      "Set up on-site composting for organic waste",
      "Schedule regular STP maintenance and testing",
      "Partner with authorized e-waste recyclers",
      "Educate residents through awareness campaigns",
    ],
  },
  {
    id: "electricity-fire-renewables",
    title: "Electricity, Fire Safety & Renewables",
    icon: "Zap",
    color: "#F59E0B",
    href: "/resources/electricity-fire-renewables",
    description: "Resources covering BESCOM compliance, fire safety regulations, solar installations, energy audits, and renewable energy adoption for apartments.",
    documents: [
      { title: "BESCOM Billing & Compliance Guide", type: "PDF", size: "1.8 MB", date: "2025-12" },
      { title: "Fire Safety Audit Checklist", type: "PDF", size: "950 KB", date: "2025-11" },
      { title: "Solar Rooftop Installation Guide", type: "PDF", size: "3.5 MB", date: "2025-10" },
      { title: "Electrical Safety Standards for Apartments", type: "PDF", size: "2.2 MB", date: "2025-09" },
      { title: "Fire NOC Application Template", type: "Word", size: "450 KB", date: "2025-08" },
    ],
    bestPractices: [
      "Get annual fire safety audits from certified agencies",
      "Install fire detection and suppression systems",
      "Evaluate rooftop solar feasibility",
      "Conduct electrical safety inspections annually",
      "Maintain valid fire NOC at all times",
    ],
  },
  {
    id: "archives",
    title: "Archives",
    icon: "Archive",
    color: "#6B7280",
    href: "/resources/archives",
    description: "Historical documents, past newsletters, conference proceedings, and archival materials from BAF's journey since 2014.",
    documents: [
      { title: "BAMBOOS 2020 Conference Proceedings", type: "PDF", size: "8.5 MB", date: "2020-02" },
      { title: "BAMBOOS 2019 Conference Proceedings", type: "PDF", size: "7.2 MB", date: "2019-02" },
      { title: "BAF Annual Report 2024", type: "PDF", size: "5.1 MB", date: "2024-12" },
      { title: "BAF Newsletters Archive (2018-2024)", type: "PDF", size: "12.0 MB", date: "2024-12" },
    ],
    bestPractices: [],
  },
  {
    id: "legal-finance",
    title: "Legal & Finance",
    icon: "Scale",
    color: "#7C3AED",
    href: "/resources/legal-finance",
    description: "Legal frameworks, KAOMA Act guidelines, financial management templates, audit guides, and governance best practices for apartment associations.",
    documents: [
      { title: "KAOMA Act 2024 — Full Text", type: "PDF", size: "3.8 MB", date: "2024-06" },
      { title: "Association Bylaws Template", type: "Word", size: "680 KB", date: "2025-10" },
      { title: "Annual Audit Preparation Guide", type: "PDF", size: "1.4 MB", date: "2025-09" },
      { title: "Budget Planning Template", type: "Excel", size: "280 KB", date: "2025-08" },
      { title: "TDS Compliance for Apartments", type: "PDF", size: "1.1 MB", date: "2025-07" },
    ],
    bestPractices: [
      "Register under KAOMA Act 2024",
      "Maintain proper books of accounts",
      "File TDS returns quarterly",
      "Get annual statutory audit completed",
      "Keep bylaws updated and accessible to all members",
    ],
  },
  {
    id: "apartment-ownership",
    title: "Apartment Ownership & Management",
    icon: "Building2",
    color: "#06B6D4",
    href: "/resources/apartment-ownership",
    description: "Resources on apartment association governance, managing committee operations, AGM procedures, maintenance management, and resident engagement.",
    documents: [
      { title: "MC Operations Handbook", type: "PDF", size: "2.6 MB", date: "2025-12" },
      { title: "AGM Conduct Guide & Templates", type: "PDF", size: "1.9 MB", date: "2025-11" },
      { title: "Maintenance Management Best Practices", type: "PDF", size: "2.1 MB", date: "2025-10" },
      { title: "Vendor Management Framework", type: "PDF", size: "1.3 MB", date: "2025-09" },
    ],
    bestPractices: [
      "Hold AGMs as per schedule in bylaws",
      "Maintain transparent financial records",
      "Implement a vendor evaluation process",
      "Create SOPs for common maintenance tasks",
      "Use technology for resident communication",
    ],
  },
  {
    id: "elections-civic",
    title: "Elections & Civic Participation",
    icon: "Vote",
    color: "#EC4899",
    href: "/resources/elections-civic",
    description: "Voter awareness resources, election procedure guides for apartment associations, civic engagement toolkits, and ward-level advocacy materials.",
    documents: [
      { title: "Voter Registration Drive Toolkit", type: "PDF", size: "1.2 MB", date: "2025-08" },
      { title: "Association Election Procedure Guide", type: "PDF", size: "980 KB", date: "2025-07" },
      { title: "Ward Committee Engagement Guide", type: "PDF", size: "1.5 MB", date: "2025-06" },
    ],
    bestPractices: [
      "Conduct annual voter registration drives",
      "Follow transparent election procedures",
      "Engage with ward committees regularly",
      "Facilitate ward-level civic discussions",
    ],
  },
  {
    id: "baf-events",
    title: "Important BAF Events",
    icon: "CalendarDays",
    color: "#EF4444",
    href: "/resources/baf-events",
    description: "Documentation, recordings, and materials from major BAF events — BAMBOOS conferences, AGMs, workshops, training programs, and community gatherings.",
    documents: [
      { title: "BAMBOOS 2020 — Full Recordings", type: "Video", size: "2.3 GB", date: "2020-02" },
      { title: "AGM 2025 Minutes & Presentations", type: "PDF", size: "4.8 MB", date: "2025-03" },
      { title: "AGM 2024 Minutes & Presentations", type: "PDF", size: "3.9 MB", date: "2024-03" },
      { title: "AVEnUES Booklet", type: "PDF", size: "6.2 MB", date: "2024-01" },
    ],
    bestPractices: [],
  },
  {
    id: "government-engagements",
    title: "Government Engagements & Representations",
    icon: "Landmark",
    color: "#0891B2",
    href: "/resources/government-engagements",
    description: "Records of BAF's engagements with BWSSB, BESCOM, BBMP, KSPCB, and other government bodies — representations, meeting minutes, policy recommendations, and outcomes.",
    documents: [
      { title: "BWSSB Engagement Summary 2024-25", type: "PDF", size: "2.1 MB", date: "2025-11" },
      { title: "BESCOM Rate Representation 2025", type: "PDF", size: "1.6 MB", date: "2025-09" },
      { title: "BBMP SWM Policy Recommendations", type: "PDF", size: "1.8 MB", date: "2025-07" },
      { title: "KAOMA Implementation Feedback", type: "PDF", size: "2.4 MB", date: "2025-05" },
    ],
    bestPractices: [
      "Document all government interactions",
      "Follow up on representations within 30 days",
      "Share government engagement outcomes with members",
      "Coordinate cluster-level responses to government policies",
    ],
  },
];

export function getThemeById(id: string) {
  return themes.find((t) => t.id === id);
}
