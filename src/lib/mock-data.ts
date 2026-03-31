import type { News, Event, GalleryImage, Sponsor, Partner, GoverningCouncilMember, Cluster } from "@/types";

// â”€â”€ NEWS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const newsCategories = [
  "All News",
  "Press Releases",
  "Government Notifications",
  "Policy Updates",
  "Success Stories",
  "Member Spotlights",
  "Industry News",
] as const;

export const mockNews: News[] = [
  {
    id: "1",
    slug: "kaoma-act-milestone-2026",
    title: "KAOMA Act 2024: Major Milestone for Apartment Governance",
    excerpt: "The Karnataka Apartment Ownership and Management Act marks a watershed moment for apartment governance in the state.",
    content: "The Karnataka Apartment Ownership and Management Act (KAOMA) 2024 has been a landmark achievement...",
    coverImage: "/placeholder-news.jpg",
    category: "Policy Updates",
    publishedAt: "2026-03-25",
    author: "BAF Editorial",
  },
  {
    id: "2",
    slug: "bwssb-water-conservation-drive",
    title: "BWSSB & BAF Launch Joint Water Conservation Drive",
    excerpt: "A new partnership to promote rainwater harvesting across 500+ apartment complexes in Bangalore.",
    content: "BAF and BWSSB have signed an MoU to jointly promote water conservation...",
    coverImage: "/placeholder-news.jpg",
    category: "Press Releases",
    publishedAt: "2026-03-20",
    author: "BAF Communications",
  },
  {
    id: "3",
    slug: "iimb-governance-training-batch-12",
    title: "IIMB Apartment Governance Program â€“ Batch 12 Concludes",
    excerpt: "45 RWA leaders complete the prestigious governance essentials program at IIM Bangalore.",
    content: "The 12th batch of the Apartment Governance Essentials program...",
    coverImage: "/placeholder-news.jpg",
    category: "Success Stories",
    publishedAt: "2026-03-15",
  },
  {
    id: "4",
    slug: "fire-safety-compliance-deadline",
    title: "Fire Safety Compliance: Key Deadlines for 2026",
    excerpt: "KSFES releases updated fire safety compliance requirements for high-rise apartments.",
    content: "The Karnataka State Fire and Emergency Services has updated compliance requirements...",
    coverImage: "/placeholder-news.jpg",
    category: "Government Notifications",
    publishedAt: "2026-03-10",
  },
  {
    id: "5",
    slug: "evm-2025-recap",
    title: "Electric Vehicle Movement 2025: A Year in Review",
    excerpt: "BAF's EV initiative facilitated 200+ EV charging stations across member apartments.",
    content: "The Electric Vehicle Movement initiative launched in 2023...",
    coverImage: "/placeholder-news.jpg",
    category: "Success Stories",
    publishedAt: "2026-03-05",
  },
  {
    id: "6",
    slug: "member-spotlight-prestige-lakeside",
    title: "Member Spotlight: Prestige Lakeside Habitat's Green Journey",
    excerpt: "How one of Bangalore's largest apartment complexes achieved zero waste status.",
    content: "Prestige Lakeside Habitat, a BAF member since 2016...",
    coverImage: "/placeholder-news.jpg",
    category: "Member Spotlights",
    publishedAt: "2026-02-28",
  },
];

// â”€â”€ EVENTS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const eventCategories = [
  "All Events",
  "AGMs",
  "Cluster Meetings",
  "Training Workshops",
  "BAMBOOS Conference",
  "Government Dialogue",
  "Cultural Events",
  "Safety Workshops",
] as const;

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "BAF Annual General Meeting 2026",
    description: "The flagship annual event bringing together all member associations for governance updates, elections, and strategic planning.",
    date: "2026-04-15",
    time: "9:00 AM - 5:00 PM",
    venue: "Taj West End, Bangalore",
    category: "AGMs",
    isFeatured: true,
    registrationUrl: "#",
  },
  {
    id: "2",
    title: "Fire Safety Workshop â€“ East Bangalore",
    description: "Hands-on training on fire safety equipment, evacuation drills, and compliance requirements for apartment complexes.",
    date: "2026-04-08",
    time: "10:00 AM - 1:00 PM",
    venue: "KSFES Training Center, Indiranagar",
    category: "Safety Workshops",
    registrationUrl: "#",
  },
  {
    id: "3",
    title: "Whitefield Cluster Monthly Meeting",
    description: "Regular cluster meeting to discuss local civic issues, upcoming events, and member concerns.",
    date: "2026-04-05",
    time: "4:00 PM - 6:00 PM",
    venue: "Prestige Shantiniketan Clubhouse",
    category: "Cluster Meetings",
  },
  {
    id: "4",
    title: "IIMB Governance Essentials â€“ Batch 13",
    description: "5-day intensive program on apartment governance, financial management, and legal compliance at IIM Bangalore.",
    date: "2026-04-20",
    endDate: "2026-04-24",
    time: "9:00 AM - 5:00 PM",
    venue: "IIM Bangalore Campus",
    category: "Training Workshops",
    registrationUrl: "#",
    isFeatured: true,
  },
  {
    id: "5",
    title: "Government Dialogue: BWSSB Water Tariff Revision",
    description: "Interactive session with BWSSB officials on proposed water tariff changes and their impact on apartments.",
    date: "2026-04-12",
    time: "11:00 AM - 1:00 PM",
    venue: "BAF Office, Koramangala",
    category: "Government Dialogue",
  },
  {
    id: "6",
    title: "Kannada Kaliyona â€“ Cultural Evening",
    description: "A cultural celebration promoting Kannada language learning among apartment residents.",
    date: "2026-04-18",
    time: "5:00 PM - 9:00 PM",
    venue: "Town Hall, Bangalore",
    category: "Cultural Events",
  },
];

// â”€â”€ GALLERY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const galleryCategories = [
  "All",
  "Training Workshops",
  "Cultural Events",
  "Government Meetings",
  "BAMBOOS Conference",
] as const;

export const mockGallery: GalleryImage[] = [
  { id: "1", src: "/placeholder-gallery.jpg", alt: "IIMB Governance Training Batch 12", caption: "Participants at the IIMB Governance Essentials Program", category: "Training Workshops", date: "2026-03-15" },
  { id: "2", src: "/placeholder-gallery.jpg", alt: "BAMBOOS 2025 Inauguration", caption: "Inaugural session of BAMBOOS Conference 2025", category: "BAMBOOS Conference", date: "2025-12-10" },
  { id: "3", src: "/placeholder-gallery.jpg", alt: "Fire Safety Workshop", caption: "Hands-on fire extinguisher training session", category: "Training Workshops", date: "2026-02-20" },
  { id: "4", src: "/placeholder-gallery.jpg", alt: "Kannada Kaliyona 2026", caption: "Cultural performances at Kannada Kaliyona", category: "Cultural Events", date: "2026-01-26" },
  { id: "5", src: "/placeholder-gallery.jpg", alt: "BWSSB MoU Signing", caption: "BAF and BWSSB officials at the MoU signing ceremony", category: "Government Meetings", date: "2026-03-01" },
  { id: "6", src: "/placeholder-gallery.jpg", alt: "Cluster Meeting â€“ Whitefield", caption: "Whitefield Cluster quarterly review meeting", category: "Government Meetings", date: "2026-02-15" },
  { id: "7", src: "/placeholder-gallery.jpg", alt: "EVM 2025 Showcase", caption: "Electric Vehicle charging station inauguration", category: "BAMBOOS Conference", date: "2025-11-20" },
  { id: "8", src: "/placeholder-gallery.jpg", alt: "Tree Planting Drive", caption: "Hasiru green initiative â€“ 500 saplings planted", category: "Cultural Events", date: "2026-03-20" },
  { id: "9", src: "/placeholder-gallery.jpg", alt: "RWA Management Workshop", caption: "Workshop on effective RWA management practices", category: "Training Workshops", date: "2026-01-10" },
];

// â”€â”€ SPONSORS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const mockSponsors: Sponsor[] = [
  { id: "1", name: "Razorpay", logo: "/placeholder-logo.svg", tier: "platinum", website: "https://razorpay.com", description: "Digital payment solutions partner" },
  { id: "2", name: "Sparsh Hospitals", logo: "/placeholder-logo.svg", tier: "gold", website: "#", description: "Healthcare partner for apartment communities" },
  { id: "3", name: "RCH & BR", logo: "/placeholder-logo.svg", tier: "gold", website: "#", description: "Real estate and construction advisory" },
  { id: "4", name: "Cauvery Water Purifiers", logo: "/placeholder-logo.svg", tier: "silver", website: "#", description: "Water purification solutions" },
  { id: "5", name: "Urban Ladder", logo: "/placeholder-logo.svg", tier: "silver", website: "#", description: "Home furnishing partner" },
  { id: "6", name: "Greentech Solar", logo: "/placeholder-logo.svg", tier: "supporting", website: "#", description: "Solar energy solutions" },
];

// â”€â”€ PARTNERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const mockPartners: Partner[] = [
  { id: "1", name: "IIM Bangalore", logo: "/placeholder-logo.svg", category: "academic", description: "RERI (Real Estate Research Initiative) partner for the Apartment Governance Essentials Program.", initiatives: ["Governance Essentials Program", "Research Initiatives", "Faculty-led Workshops"] },
  { id: "2", name: "BWSSB", logo: "/placeholder-logo.svg", category: "government", description: "Bangalore Water Supply and Sewerage Board â€“ MoU partner for water conservation and Grey2Green program.", initiatives: ["Grey2Green Program", "Rainwater Harvesting", "Water Audit Support"], website: "#" },
  { id: "3", name: "BESCOM", logo: "/placeholder-logo.svg", category: "government", description: "Bangalore Electricity Supply Company â€“ Solar energy initiatives and power management advisory.", initiatives: ["Solar Rooftop Program", "Energy Audit", "EV Charging Infrastructure"], website: "#" },
  { id: "4", name: "BBMP", logo: "/placeholder-logo.svg", category: "government", description: "Bruhat Bengaluru Mahanagara Palike â€“ Civic engagement and ward committee participation.", initiatives: ["Ward Committee Participation", "SWM Compliance", "Property Tax Advisory"], website: "#" },
  { id: "5", name: "KSPCB", logo: "/placeholder-logo.svg", category: "government", description: "Karnataka State Pollution Control Board â€“ Environmental compliance and upload portal integration.", initiatives: ["STP Compliance", "Air Quality Monitoring", "Noise Management"], website: "#" },
  { id: "6", name: "KSFES", logo: "/placeholder-logo.svg", category: "government", description: "Karnataka State Fire and Emergency Services â€“ Fire safety programs and compliance assistance.", initiatives: ["Fire Safety Audits", "Evacuation Training", "NOC Compliance"], website: "#" },
  { id: "7", name: "Bengaluru Eshanya Mahavedike", logo: "/placeholder-logo.svg", category: "federation", description: "RWA federation in Central-East Bangalore â€“ Collaborative civic advocacy across the region.", initiatives: ["Joint Advocacy", "Shared Resources", "Cross-Cluster Events"] },
];

// â”€â”€ GOVERNING COUNCIL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const mockGoverningCouncil: GoverningCouncilMember[] = [
  { id: "1", name: "Satish Mallya", position: "President", apartment: "Sobha Forest View", bio: "A visionary leader with over 15 years of experience in apartment governance. Satish has been instrumental in BAF's growth and the KAOMA advocacy.", vision: "To make BAF the definitive voice for apartment communities in Karnataka.", focus: ["KAOMA Implementation", "Government Liaison", "Digital Transformation"] },
  { id: "2", name: "Pradeep Pai", position: "Vice President", apartment: "Brigade Millennium", bio: "A respected community leader focused on sustainable living practices and environmental initiatives across apartment complexes.", focus: ["Green Initiatives", "Sustainability", "Community Engagement"] },
  { id: "3", name: "Arun Kumar", position: "Secretary General", apartment: "Prestige Shantiniketan", bio: "Experienced administrator ensuring operational excellence and transparent governance across BAF's network.", focus: ["Operational Excellence", "Member Services", "Compliance Support"] },
  { id: "4", name: "Kiran Hebbar", position: "Treasurer", apartment: "Purva Venezia", bio: "Finance professional bringing fiscal discipline and transparency to BAF's financial operations.", focus: ["Financial Transparency", "Audit Compliance", "Fund Management"] },
  { id: "5", name: "Valli Srinivasan", position: "Joint Secretary", apartment: "Mantri Espana", bio: "Dynamic leader focused on training programs and capacity building for RWA leaders.", focus: ["Training Programs", "Capacity Building", "Women's Participation"] },
  { id: "6", name: "Ajay Mehrotra", position: "GC Member", apartment: "Embassy Lake Terraces", bio: "Legal expert advising BAF on regulatory compliance and member dispute resolution." },
  { id: "7", name: "Prof S Laxman", position: "GC Member", apartment: "Salarpuria Sattva", bio: "Academic professional contributing research-backed insights to apartment governance frameworks." },
  { id: "8", name: "Pavan Bharadwaj", position: "GC Member", apartment: "Adarsh Palm Retreat", bio: "Technology leader driving BAF's digital transformation and BAF Connect App initiatives." },
  { id: "9", name: "Ramesh Padmanabhan", position: "GC Member", apartment: "Sobha City", bio: "Experienced RWA leader focused on water conservation and waste management initiatives." },
  { id: "10", name: "Hemant Pai", position: "GC Member", apartment: "Prestige Lakeside Habitat", bio: "Infrastructure expert advising on building maintenance and safety compliance." },
  { id: "11", name: "Satish G", position: "GC Member", apartment: "RMZ Galleria", bio: "Community organizer with deep roots in South Bangalore cluster activities." },
  { id: "12", name: "Prasad L V A", position: "GC Member", apartment: "Brigade Gateway", bio: "Environmental advocate promoting green building practices across member apartments." },
];

// â”€â”€ CLUSTERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const mockClusters: Cluster[] = [
  { id: "1", name: "Whitefield Cluster", zone: "East Bangalore", zoneColor: "#F59E0B", areas: ["Whitefield", "ITPL", "Hoodi", "Kadugodi"], memberCount: 145, president: { name: "Rajesh R." }, secretary: { name: "Sunita B." }, meetingSchedule: "First Saturday, 4 PM", contactEmail: "whitefield@baf.org.in" },
  { id: "2", name: "Banashankari Cluster", zone: "South Bangalore", zoneColor: "#10B981", areas: ["Banashankari", "JP Nagar", "Jayanagar"], memberCount: 98, president: { name: "Mohan K." }, secretary: { name: "Lakshmi P." }, meetingSchedule: "Second Saturday, 4 PM", contactEmail: "banashankari@baf.org.in" },
  { id: "3", name: "Bangalore South Cluster", zone: "South Bangalore", zoneColor: "#10B981", areas: ["BTM Layout", "HSR Layout", "Koramangala"], memberCount: 120, president: { name: "Venkat S." }, secretary: { name: "Priya M." }, meetingSchedule: "Third Saturday, 4 PM", contactEmail: "blrsouth@baf.org.in" },
  { id: "4", name: "CV Raman Nagar Cluster", zone: "East Bangalore", zoneColor: "#F59E0B", areas: ["CV Raman Nagar", "New Thippasandra", "Indiranagar"], memberCount: 85, president: { name: "Suresh H." }, secretary: { name: "Deepa K." }, meetingSchedule: "First Sunday, 10 AM", contactEmail: "cvrnagar@baf.org.in" },
  { id: "5", name: "Malleswaram Cluster", zone: "Central Bangalore", zoneColor: "#8B5CF6", areas: ["Malleswaram", "Rajajinagar", "Sadashivanagar"], memberCount: 72, president: { name: "Ravi N." }, secretary: { name: "Asha G." }, meetingSchedule: "Second Sunday, 10 AM", contactEmail: "malleswaram@baf.org.in" },
  { id: "6", name: "Byatarayanapura Cluster", zone: "North Bangalore", zoneColor: "#3B82F6", areas: ["Byatarayanapura", "Sahakara Nagar", "Hebbal"], memberCount: 90, president: { name: "Kumar T." }, secretary: { name: "Meera R." }, meetingSchedule: "Last Saturday, 4 PM", contactEmail: "byatarayanapura@baf.org.in" },
  { id: "7", name: "Yelahanka Cluster", zone: "North Bangalore", zoneColor: "#3B82F6", areas: ["Yelahanka", "Jakkur", "Thanisandra"], memberCount: 110, president: { name: "Arvind M." }, secretary: { name: "Shobha V." }, meetingSchedule: "First Saturday, 10 AM", contactEmail: "yelahanka@baf.org.in" },
  { id: "8", name: "Begur & Naganathpura Cluster", zone: "South Bangalore", zoneColor: "#10B981", areas: ["Begur", "Naganathpura", "Bommanahalli"], memberCount: 78, president: { name: "Prasanna D." }, secretary: { name: "Kavitha L." }, meetingSchedule: "Third Sunday, 10 AM", contactEmail: "begur@baf.org.in" },
  { id: "9", name: "Kengeri Peenya Cluster", zone: "West Bangalore", zoneColor: "#EF4444", areas: ["Kengeri", "Peenya", "Nagarbhavi"], memberCount: 65, president: { name: "Nagaraj B." }, secretary: { name: "Suma H." }, meetingSchedule: "Second Saturday, 10 AM", contactEmail: "kengeri@baf.org.in" },
  { id: "10", name: "Varthur & Munekollala Cluster", zone: "East Bangalore", zoneColor: "#F59E0B", areas: ["Varthur", "Munekollala", "Marathahalli"], memberCount: 135, president: { name: "Mahesh P." }, secretary: { name: "Anitha S." }, meetingSchedule: "Last Sunday, 10 AM", contactEmail: "varthur@baf.org.in" },
  { id: "11", name: "Vijnana Nagar Cluster", zone: "East Bangalore", zoneColor: "#F59E0B", areas: ["Vijnana Nagar", "KR Puram", "Mahadevapura"], memberCount: 95, president: { name: "Girish K." }, secretary: { name: "Radha M." }, meetingSchedule: "First Sunday, 4 PM", contactEmail: "vijnananagar@baf.org.in" },
  { id: "12", name: "Peripheral Areas Cluster", zone: "Peripheral Areas", zoneColor: "#EC4899", areas: ["Electronic City", "Sarjapur Road", "Anekal"], memberCount: 156, president: { name: "Srinivas R." }, secretary: { name: "Vanitha N." }, meetingSchedule: "Third Saturday, 10 AM", contactEmail: "peripheral@baf.org.in" },
];
