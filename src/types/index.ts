export interface News {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: string;
  publishedAt: string;
  author?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  time?: string;
  venue: string;
  coverImage?: string;
  registrationUrl?: string;
  category: string;
  isFeatured?: boolean;
}

export interface Member {
  id: string;
  name: string;
  apartmentName: string;
  ward: string;
  cluster: string;
  zone: string;
  membershipType: "Life" | "Annual";
  memberSince?: string;
}

export interface GoverningCouncilMember {
  id: string;
  name: string;
  position: "President" | "Vice President" | "Secretary General" | "Treasurer" | "Joint Secretary" | "GC Member";
  photo?: string;
  bio?: string;
  apartment: string;
  vision?: string;
  focus?: string[];
  email?: string;
  phone?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  category: string;
  date?: string;
}

export interface Program {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  coverImage?: string;
}

export interface Training {
  id: string;
  slug: string;
  title: string;
  description: string;
  provider: string;
  duration: string;
  date?: string;
  venue?: string;
  coverImage?: string;
  registrationOpen: boolean;
  fee?: number;
  category: "governance" | "safety" | "management" | "technical";
}

export interface KaomaDocument {
  id: string;
  title: string;
  type: "act" | "amendment" | "circular" | "gazette" | "report";
  publishedAt: string;
  fileUrl?: string;
  summary?: string;
}

export interface KaomaTimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  type: "milestone" | "dialogue" | "document" | "event";
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  tier: "platinum" | "gold" | "silver" | "supporting";
  website?: string;
  description?: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  category: "academic" | "government" | "federation";
  description: string;
  initiatives?: string[];
  website?: string;
}

export interface Cluster {
  id: string;
  name: string;
  zone: string;
  zoneColor: string;
  areas: string[];
  memberCount: number;
  president?: { name: string; photo?: string };
  secretary?: { name: string; photo?: string };
  meetingSchedule?: string;
  contactEmail?: string;
}

// ── AUTH & DASHBOARD ────────────────────────────────────────

export type UserRole = "member" | "mc_member" | "cluster_president" | "admin";

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  bio?: string;
  preferredLanguage: "en" | "kn";
  role: UserRole;
  membershipNumber: string;
  apartmentName: string;
  apartmentRegistration: string;
  units: number;
  ward: string;
  wardName: string;
  cluster: string;
  clusterZone: string;
  address: string;
  joinDate: string;
  membershipExpiry: string;
  membershipStatus: "active" | "expiring" | "expired";
  daysRemaining: number;
}

export interface DashboardActivity {
  id: string;
  type: "news" | "meeting" | "document" | "event" | "notification";
  title: string;
  description: string;
  date: string;
  actionUrl?: string;
  actionText?: string;
  read: boolean;
  icon: string;
}

export interface EnrolledTraining {
  id: string;
  name: string;
  status: "in_progress" | "completed" | "upcoming";
  progress: number;
  currentModule?: string;
  nextSession?: string;
  completionDate?: string;
}

export interface TrainingCertificate {
  id: string;
  name: string;
  issueDate: string;
  certificateNumber: string;
  downloadUrl: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  category: "membership" | "technical" | "general" | "complaint";
  status: "open" | "in_progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  sender: "user" | "support";
  message: string;
  timestamp: string;
}

export interface UserDocument {
  id: string;
  name: string;
  type: "certificate" | "receipt" | "template" | "uploaded";
  category: string;
  uploadDate: string;
  fileSize: string;
  downloadUrl: string;
}

export interface PaymentRecord {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  receiptUrl?: string;
}

export interface RegisteredEvent {
  id: string;
  title: string;
  date: string;
  venue: string;
  status: "upcoming" | "attended" | "missed" | "cancelled";
  registrationDate: string;
}
