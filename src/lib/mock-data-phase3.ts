import type { KaomaDocument, KaomaTimelineEntry, Training } from "@/types";

// ── KAOMA ──────────────────────────────────────────────────

export const kaomaTimeline: KaomaTimelineEntry[] = [
  { id: "1", date: "2014", title: "BAF Formation", description: "Bangalore Apartments' Federation established to represent apartment communities across the city.", type: "milestone" },
  { id: "2", date: "2019", title: "Initial KAOMA Consultations", description: "BAF begins formal consultations with state government on apartment ownership legislation.", type: "dialogue" },
  { id: "3", date: "2020", title: "BAMBOOS Conference — KAOMA Panel", description: "National conference features dedicated session on apartment ownership legislation needs.", type: "event" },
  { id: "4", date: "2022-03", title: "Draft Bill Discussions Begin", description: "Working group formed with legal experts, government officials, and apartment association representatives.", type: "document" },
  { id: "5", date: "2022-09", title: "Public Consultation Round 1", description: "First round of public consultations across Bangalore covering key provisions of the proposed act.", type: "dialogue" },
  { id: "6", date: "2023-03", title: "BAF Submits Proposed Amendments", description: "Comprehensive document with 45+ proposed amendments submitted to the legislation committee.", type: "document" },
  { id: "7", date: "2023-08", title: "Public Consultation Round 2", description: "Second round incorporating feedback from 500+ apartment associations across Karnataka.", type: "dialogue" },
  { id: "8", date: "2024-01", title: "Government Dialogue — Deputy CM", description: "Meeting with Deputy CM D.K. Shivakumar to discuss KAOMA Bill provisions and apartment community concerns.", type: "dialogue" },
  { id: "9", date: "2024-06", title: "KAOMA Act 2024 Passed", description: "Karnataka Apartment Ownership and Management Act receives legislative approval — a landmark achievement.", type: "milestone" },
  { id: "10", date: "2025-01", title: "Implementation Rules Drafted", description: "Detailed implementation rules and compliance guidelines developed with BAF input.", type: "document" },
  { id: "11", date: "2025-06", title: "Compliance Transition Begins", description: "6-month transition period for existing apartments to align with KAOMA requirements.", type: "milestone" },
  { id: "12", date: "2026-01", title: "Full Enforcement", description: "KAOMA Act fully enforceable across all apartment complexes in Karnataka.", type: "milestone" },
];

export const kaomaDocuments: KaomaDocument[] = [
  { id: "1", title: "KAOMA Act 2024 — Full Text", type: "act", publishedAt: "2024-06-15", summary: "The complete Karnataka Apartment Ownership and Management Act as passed by the state legislature." },
  { id: "2", title: "BAF's Proposed Amendments (v3)", type: "amendment", publishedAt: "2023-03-10", summary: "45+ proposed amendments with rationale, impact analysis, and comparison with current KOFA provisions." },
  { id: "3", title: "KAOMA Implementation Rules", type: "gazette", publishedAt: "2025-01-20", summary: "Detailed rules for compliance, registration procedures, committee formation, and financial reporting." },
  { id: "4", title: "KOFA vs KAOMA — Comparison Document", type: "report", publishedAt: "2024-08-05", summary: "Section-by-section comparison of the old Karnataka Ownership Flats Act and the new KAOMA Act." },
  { id: "5", title: "Explanatory Notes — Section-by-Section", type: "report", publishedAt: "2024-09-15", summary: "Plain-language explanation of every section of KAOMA with practical case studies and examples." },
  { id: "6", title: "Legal Opinion — Constitutional Validity", type: "report", publishedAt: "2024-07-10", summary: "Independent legal opinion on the constitutional validity and enforceability of KAOMA provisions." },
  { id: "7", title: "Compliance Checklist for Existing Apartments", type: "circular", publishedAt: "2025-03-01", summary: "Step-by-step compliance checklist for apartments transitioning from KOFA to KAOMA framework." },
  { id: "8", title: "Government Notification — Transition Period", type: "gazette", publishedAt: "2025-06-01", summary: "Official notification extending compliance transition period and grandfather clause details." },
];

export const kaomaDialogues = [
  {
    id: "1",
    date: "2025-12-15",
    title: "Dialogue with Deputy CM D.K. Shivakumar",
    venue: "Vidhana Soudha, Bangalore",
    attendees: ["Deputy CM D.K. Shivakumar", "BAF President", "BAF Secretary General", "Housing Dept Officials", "Legal Experts Panel"],
    agenda: ["KAOMA implementation progress review", "Compliance timeline adjustments", "Builder accountability provisions", "Dispute resolution mechanism finalization"],
    outcomes: ["6-month extension for compliance transition", "Formation of KAOMA Advisory Committee", "Builder liability provisions strengthened", "Online dispute resolution portal approved"],
    minutesUrl: "#",
  },
  {
    id: "2",
    date: "2025-08-20",
    title: "KAOMA Working Group Meeting — Round 4",
    venue: "BAF Office, Bangalore",
    attendees: ["BAF GC Members", "Legal Panel", "RERA Representatives", "Urban Development Authority"],
    agenda: ["Financial reporting standards", "Committee election procedures", "Maintenance fund regulations", "Structural defect liability"],
    outcomes: ["Standardized accounting format adopted", "Online voting provisions included", "Sinking fund guidelines finalized", "5-year builder liability period confirmed"],
    minutesUrl: "#",
  },
  {
    id: "3",
    date: "2025-03-10",
    title: "Public Consultation — South Bangalore",
    venue: "HSR Layout Community Hall",
    attendees: ["200+ apartment association representatives", "BAF Cluster Secretaries", "Legal Experts", "Revenue Department"],
    agenda: ["KAOMA awareness for apartment residents", "Common concerns and FAQ", "Registration process walkthrough", "Feedback collection"],
    outcomes: ["150+ feedback submissions collected", "FAQ document updated", "Registration helpline established", "Follow-up sessions planned for other zones"],
    minutesUrl: "#",
  },
];

export const kaomaFaqs = [
  { category: "General", question: "What is KAOMA?", answer: "The Karnataka Apartment Ownership and Management Act (KAOMA) is a comprehensive state legislation that governs the ownership, management, and maintenance of apartment complexes in Karnataka. It replaces the older Karnataka Ownership Flats Act (KOFA)." },
  { category: "General", question: "When did KAOMA come into effect?", answer: "KAOMA was passed in June 2024 with a transition period for existing apartments. Full enforcement began in January 2026." },
  { category: "General", question: "How is KAOMA different from KOFA?", answer: "KAOMA is significantly more comprehensive than KOFA, covering committee formation, financial management, dispute resolution, builder accountability, structural defects, and digital governance — areas largely unaddressed by KOFA." },
  { category: "Ownership & Rights", question: "What ownership rights does KAOMA protect?", answer: "KAOMA clearly defines undivided share, common areas, limited common areas, exclusive use areas, and voting rights based on ownership. It also protects against unauthorized encroachment of common areas." },
  { category: "Ownership & Rights", question: "Can the builder retain common areas?", answer: "No. Under KAOMA, common areas must be transferred to the apartment association upon completion. Builders cannot retain, sell, or encumber common area rights." },
  { category: "Management Committees", question: "How are management committees formed under KAOMA?", answer: "KAOMA mandates democratic election of management committees with term limits, transparent nomination processes, eligibility criteria, and provisions for online voting." },
  { category: "Management Committees", question: "What are the financial reporting requirements?", answer: "Committees must maintain audited accounts, present annual budgets, maintain a sinking fund, and provide transparent financial statements accessible to all members." },
  { category: "Financial Management", question: "Is a sinking fund mandatory?", answer: "Yes. KAOMA requires a mandatory sinking fund contribution for major repairs and capital expenditure, with guidelines on minimum contribution rates and permitted usage." },
  { category: "Dispute Resolution", question: "How does KAOMA handle disputes?", answer: "KAOMA establishes a tiered dispute resolution mechanism: internal mediation → appointed mediator → KAOMA Tribunal → High Court. Most disputes must attempt mediation before litigation." },
  { category: "Compliance", question: "What is the compliance timeline for existing apartments?", answer: "Existing apartments had a 6-month transition period (extended by 6 months after government dialogue) to register under KAOMA, form compliant committees, and adopt standardized bylaws." },
  { category: "Compliance", question: "What are the penalties for non-compliance?", answer: "Penalties range from fines for procedural non-compliance to more severe consequences for financial mismanagement. The KAOMA Tribunal has adjudication powers." },
];

// ── TRAINING ──────────────────────────────────────────────────

export const mockTrainings: Training[] = [
  {
    id: "1", slug: "iimb-governance", title: "IIMB Apartment Governance Essentials",
    description: "Comprehensive 6-module program covering governance fundamentals, financial management, operations, legal compliance, leadership, and technology. Developed with IIM Bangalore professors.",
    provider: "IIM Bangalore + BAF", duration: "6-8 weeks (blended)", date: "2026-05-01",
    venue: "IIMB Campus + Online", coverImage: "/placeholder-training.jpg",
    registrationOpen: true, category: "governance",
  },
  {
    id: "2", slug: "fire-safety", title: "Fire Safety Workshop",
    description: "Full-day intensive covering fire fundamentals, NBC/KSFES regulations, detection systems, suppression systems, evacuation planning, and first responder training. Includes hands-on extinguisher demo and evacuation drill.",
    provider: "Prof S Laxman + Certified Professionals", duration: "1 day (8 hours)", date: "2026-04-15",
    venue: "BAF Training Center", coverImage: "/placeholder-training.jpg",
    registrationOpen: true, fee: 500, category: "safety",
  },
  {
    id: "3", slug: "electrical-safety", title: "Electrical Safety Awareness",
    description: "Quarterly program on electrical safety standards for apartments — wiring inspections, DG set maintenance, BESCOM compliance, and emergency procedures.",
    provider: "Mahadeva Murthy H M (Haginavaalu Trust)", duration: "4 hours", date: "2026-06-10",
    venue: "Online (Zoom)", coverImage: "/placeholder-training.jpg",
    registrationOpen: true, category: "technical",
  },
  {
    id: "4", slug: "rwa-management", title: "RWA Management for Committee Members",
    description: "Practical program for new and existing committee members covering day-to-day apartment management, vendor relations, resident communication, and conflict resolution.",
    provider: "BAF GC Members & SMEs", duration: "6 hours", date: "2026-04-25",
    venue: "On-site / Online", coverImage: "/placeholder-training.jpg",
    registrationOpen: true, fee: 300, category: "management",
  },
  {
    id: "5", slug: "financial-management", title: "Financial Management for Apartments",
    description: "Budgeting, accounting systems, TDS compliance, audit preparation, sinking fund management, and KAOMA financial reporting requirements.",
    provider: "BAF Finance Panel", duration: "4 hours", date: "2026-05-20",
    venue: "Online (Zoom)", coverImage: "/placeholder-training.jpg",
    registrationOpen: true, category: "management",
  },
  {
    id: "6", slug: "kaoma-compliance", title: "KAOMA Compliance Workshop",
    description: "Understanding KAOMA Act requirements — registration, committee formation, bylaws alignment, financial reporting, and dispute resolution procedures.",
    provider: "BAF Legal Panel", duration: "3 hours", date: "2026-04-05",
    venue: "BAF Office + Online", coverImage: "/placeholder-training.jpg",
    registrationOpen: true, category: "governance",
  },
];

export const trainingStats = {
  totalParticipants: 2500,
  programsConducted: 85,
  apartmentsBenefited: 450,
  certificationsIssued: 1800,
  satisfactionRating: 4.7,
};
