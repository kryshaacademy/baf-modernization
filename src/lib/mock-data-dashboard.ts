import type {
  UserProfile,
  DashboardActivity,
  EnrolledTraining,
  TrainingCertificate,
  SupportTicket,
  UserDocument,
  PaymentRecord,
  RegisteredEvent,
} from "@/types";

// ── MOCK USER ────────────────────────────────────────────────

export const mockUser: UserProfile = {
  id: "user_001",
  firstName: "Rajesh",
  lastName: "Kumar",
  email: "rajesh@greenvalley.com",
  phone: "+91-9900039500",
  avatar: undefined,
  bio: "Managing Committee President at Green Valley Apartments. Passionate about community governance and sustainable living.",
  preferredLanguage: "en",
  role: "mc_member",
  membershipNumber: "BAF-2024-001234",
  apartmentName: "Green Valley Apartments",
  apartmentRegistration: "VAR-12345",
  units: 250,
  ward: "Whitefield-47",
  wardName: "Whitefield BBMP Ward",
  cluster: "Whitefield Cluster",
  clusterZone: "East",
  address: "123 Main Road, Whitefield, Bangalore - 560066",
  joinDate: "2020-06-15",
  membershipExpiry: "2026-06-14",
  membershipStatus: "active",
  daysRemaining: 78,
};

// ── ACTIVITY FEED ────────────────────────────────────────────

export const mockActivities: DashboardActivity[] = [
  {
    id: "act_001",
    type: "news",
    title: "BAF Releases New Water Management Guidelines",
    description: "Essential guidelines for apartment water systems and conservation measures.",
    date: "2026-03-25T10:30:00Z",
    actionUrl: "/news/bwssb-water-conservation-drive",
    actionText: "Read More",
    read: false,
    icon: "newspaper",
  },
  {
    id: "act_002",
    type: "meeting",
    title: "Whitefield Cluster Monthly Meeting",
    description: "Monthly cluster meeting — agenda: water conservation, security upgrade proposals.",
    date: "2026-04-05T18:00:00Z",
    actionUrl: "/about/cluster-council",
    actionText: "View Details",
    read: false,
    icon: "calendar",
  },
  {
    id: "act_003",
    type: "document",
    title: "New Fire Safety Checklist Published",
    description: "Updated fire safety compliance checklist for apartment complexes.",
    date: "2026-03-22T09:00:00Z",
    actionUrl: "/resources/fire-safety",
    actionText: "Download",
    read: true,
    icon: "file-text",
  },
  {
    id: "act_004",
    type: "event",
    title: "Annual General Meeting 2026",
    description: "BAF's Annual General Meeting at ITC Gardenia. All members invited.",
    date: "2026-04-20T10:00:00Z",
    actionUrl: "/events",
    actionText: "Register",
    read: false,
    icon: "calendar-check",
  },
  {
    id: "act_005",
    type: "notification",
    title: "Membership Renewal Reminder",
    description: "Your membership expires in 78 days. Renew early to avoid disruption.",
    date: "2026-03-28T08:00:00Z",
    actionUrl: "/membership/renewals",
    actionText: "Renew Now",
    read: false,
    icon: "bell",
  },
  {
    id: "act_006",
    type: "news",
    title: "IIMB Governance Program — Batch 13 Open",
    description: "Registrations open for the next batch of the Apartment Governance Essentials program.",
    date: "2026-03-20T14:00:00Z",
    actionUrl: "/training",
    actionText: "View Details",
    read: true,
    icon: "graduation-cap",
  },
  {
    id: "act_007",
    type: "notification",
    title: "Support Ticket #TKT-2026-0042 Updated",
    description: "Your query regarding BESCOM billing has a new response from the support team.",
    date: "2026-03-18T16:30:00Z",
    actionUrl: "/dashboard/support",
    actionText: "View",
    read: true,
    icon: "message-circle",
  },
  {
    id: "act_008",
    type: "document",
    title: "KAOMA Act 2024 — Amendment Circular",
    description: "Latest circular from the Government regarding KAOMA implementation timeline.",
    date: "2026-03-15T11:00:00Z",
    actionUrl: "/kaoma/documents",
    actionText: "Read",
    read: true,
    icon: "file-text",
  },
];

// ── ENROLLED TRAINING ────────────────────────────────────────

export const mockEnrolledTraining: EnrolledTraining[] = [
  {
    id: "et_001",
    name: "IIMB Apartment Governance Essentials",
    status: "in_progress",
    progress: 60,
    currentModule: "Financial Management",
    nextSession: "2026-04-10T18:00:00Z",
    completionDate: "2026-05-15",
  },
  {
    id: "et_002",
    name: "Fire Safety & Emergency Response",
    status: "upcoming",
    progress: 0,
    nextSession: "2026-04-15T10:00:00Z",
  },
];

// ── CERTIFICATES ─────────────────────────────────────────────

export const mockCertificates: TrainingCertificate[] = [
  {
    id: "cert_001",
    name: "Fire Safety Workshop 2025",
    issueDate: "2025-12-20",
    certificateNumber: "FSW-2025-001234",
    downloadUrl: "#",
  },
  {
    id: "cert_002",
    name: "Electrical Safety Awareness Program",
    issueDate: "2025-08-10",
    certificateNumber: "ESAP-2025-000891",
    downloadUrl: "#",
  },
  {
    id: "cert_003",
    name: "RWA Management Fundamentals",
    issueDate: "2024-11-30",
    certificateNumber: "RWA-2024-000567",
    downloadUrl: "#",
  },
];

// ── SUPPORT TICKETS ──────────────────────────────────────────

export const mockTickets: SupportTicket[] = [
  {
    id: "tkt_001",
    ticketNumber: "TKT-2026-0042",
    subject: "BESCOM Billing Issue — Common Area Tariff Query",
    category: "general",
    status: "in_progress",
    priority: "medium",
    createdAt: "2026-03-10T09:30:00Z",
    updatedAt: "2026-03-18T16:30:00Z",
    messages: [
      {
        id: "msg_001",
        sender: "user",
        message: "We are being charged commercial tariff for common area electricity. As per BESCOM guidelines, apartment common areas should be charged domestic tariff. Can BAF help clarify this?",
        timestamp: "2026-03-10T09:30:00Z",
      },
      {
        id: "msg_002",
        sender: "support",
        message: "Thank you for reaching out. We have escalated this to our BESCOM liaison. The correct tariff is indeed domestic for common areas up to a certain load. We will provide the relevant circular shortly.",
        timestamp: "2026-03-12T11:00:00Z",
      },
      {
        id: "msg_003",
        sender: "support",
        message: "Please find attached the BESCOM circular reference: BESCOM/COMM/2023/1234. You can submit this to your local BESCOM office for tariff correction.",
        timestamp: "2026-03-18T16:30:00Z",
      },
    ],
  },
  {
    id: "tkt_002",
    ticketNumber: "TKT-2026-0038",
    subject: "Membership Certificate Not Downloading",
    category: "technical",
    status: "resolved",
    priority: "low",
    createdAt: "2026-03-05T14:00:00Z",
    updatedAt: "2026-03-06T10:00:00Z",
    messages: [
      {
        id: "msg_004",
        sender: "user",
        message: "I am unable to download my membership certificate from the dashboard. Getting a blank page.",
        timestamp: "2026-03-05T14:00:00Z",
      },
      {
        id: "msg_005",
        sender: "support",
        message: "This has been fixed. Please try clearing your browser cache and downloading again. Let us know if the issue persists.",
        timestamp: "2026-03-06T10:00:00Z",
      },
    ],
  },
  {
    id: "tkt_003",
    ticketNumber: "TKT-2026-0029",
    subject: "Request for Bulk Membership Registration",
    category: "membership",
    status: "closed",
    priority: "high",
    createdAt: "2026-02-20T10:00:00Z",
    updatedAt: "2026-02-25T15:00:00Z",
    messages: [
      {
        id: "msg_006",
        sender: "user",
        message: "Our apartment complex has 250 units. We want to register all units as BAF members. Is there a bulk registration process?",
        timestamp: "2026-02-20T10:00:00Z",
      },
      {
        id: "msg_007",
        sender: "support",
        message: "Yes! For associations with 100+ units, we offer a bulk registration package with discounted rates. Please contact our membership team at membership@baf.org.in with your association details.",
        timestamp: "2026-02-25T15:00:00Z",
      },
    ],
  },
];

// ── DOCUMENTS ────────────────────────────────────────────────

export const mockUserDocuments: UserDocument[] = [
  {
    id: "doc_001",
    name: "Membership Certificate 2025-26",
    type: "certificate",
    category: "Membership",
    uploadDate: "2025-06-15",
    fileSize: "245 KB",
    downloadUrl: "#",
  },
  {
    id: "doc_002",
    name: "Payment Receipt — Annual Fees 2025",
    type: "receipt",
    category: "Payments",
    uploadDate: "2025-06-14",
    fileSize: "120 KB",
    downloadUrl: "#",
  },
  {
    id: "doc_003",
    name: "Fire Safety Certificate",
    type: "certificate",
    category: "Compliance",
    uploadDate: "2025-12-20",
    fileSize: "380 KB",
    downloadUrl: "#",
  },
  {
    id: "doc_004",
    name: "RWA Management Fundamentals — Certificate",
    type: "certificate",
    category: "Training",
    uploadDate: "2024-11-30",
    fileSize: "290 KB",
    downloadUrl: "#",
  },
  {
    id: "doc_005",
    name: "KSPCB Compliance Report Template",
    type: "template",
    category: "Templates",
    uploadDate: "2026-01-10",
    fileSize: "55 KB",
    downloadUrl: "#",
  },
  {
    id: "doc_006",
    name: "Water Audit Report — Upload",
    type: "uploaded",
    category: "Reports",
    uploadDate: "2026-02-28",
    fileSize: "1.2 MB",
    downloadUrl: "#",
  },
  {
    id: "doc_007",
    name: "Annual Maintenance Budget Template",
    type: "template",
    category: "Templates",
    uploadDate: "2026-01-05",
    fileSize: "42 KB",
    downloadUrl: "#",
  },
  {
    id: "doc_008",
    name: "Electrical Safety Awareness — Certificate",
    type: "certificate",
    category: "Training",
    uploadDate: "2025-08-10",
    fileSize: "310 KB",
    downloadUrl: "#",
  },
];

// ── PAYMENT HISTORY ──────────────────────────────────────────

export const mockPayments: PaymentRecord[] = [
  {
    id: "pay_001",
    date: "2025-06-14",
    description: "Annual Membership Fee 2025-26",
    amount: 5500,
    status: "completed",
    receiptUrl: "#",
  },
  {
    id: "pay_002",
    date: "2024-06-10",
    description: "Annual Membership Fee 2024-25",
    amount: 5000,
    status: "completed",
    receiptUrl: "#",
  },
  {
    id: "pay_003",
    date: "2025-12-15",
    description: "Fire Safety Workshop Registration",
    amount: 1500,
    status: "completed",
    receiptUrl: "#",
  },
  {
    id: "pay_004",
    date: "2026-01-20",
    description: "IIMB Governance Program — Batch 12",
    amount: 3500,
    status: "completed",
    receiptUrl: "#",
  },
];

// ── REGISTERED EVENTS ────────────────────────────────────────

export const mockRegisteredEvents: RegisteredEvent[] = [
  {
    id: "re_001",
    title: "Annual General Meeting 2026",
    date: "2026-04-20",
    venue: "ITC Gardenia, Bangalore",
    status: "upcoming",
    registrationDate: "2026-03-15",
  },
  {
    id: "re_002",
    title: "Whitefield Cluster Quarterly Review",
    date: "2026-04-05",
    venue: "Whitefield Community Hall",
    status: "upcoming",
    registrationDate: "2026-03-20",
  },
  {
    id: "re_003",
    title: "Water Conservation Workshop",
    date: "2026-02-15",
    venue: "BWSSB Conference Hall",
    status: "attended",
    registrationDate: "2026-02-01",
  },
  {
    id: "re_004",
    title: "Fire Safety Drill & Training",
    date: "2025-12-18",
    venue: "Fire Station — Whitefield",
    status: "attended",
    registrationDate: "2025-12-10",
  },
  {
    id: "re_005",
    title: "Apartment Managers Conclave 2025",
    date: "2025-11-22",
    venue: "ITC Gardenia, Bangalore",
    status: "missed",
    registrationDate: "2025-11-10",
  },
];

// ── ANALYTICS (MC Members) ──────────────────────────────────

export const mockAnalytics = {
  totalMembers: 1247,
  activeThisMonth: 892,
  avgLoginFreq: 3.2,
  memberGrowth: 12.5,
  topDocuments: [
    { name: "Fire Safety Checklist", downloads: 456 },
    { name: "KAOMA Act Summary", downloads: 389 },
    { name: "Water Audit Template", downloads: 312 },
    { name: "KSPCB Compliance Guide", downloads: 245 },
  ],
  eventParticipation: [
    { event: "AGM 2026", registered: 890, attended: 0 },
    { event: "Fire Safety Workshop", registered: 234, attended: 198 },
    { event: "Water Workshop", registered: 178, attended: 156 },
    { event: "Governance Training", registered: 145, attended: 132 },
  ],
  monthlyLogins: [
    { month: "Oct", count: 2100 },
    { month: "Nov", count: 2350 },
    { month: "Dec", count: 1890 },
    { month: "Jan", count: 2560 },
    { month: "Feb", count: 2780 },
    { month: "Mar", count: 3100 },
  ],
};
