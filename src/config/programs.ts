import type { LucideIcon } from "lucide-react";
import {
  Zap, Leaf, Droplets, Award, BookOpen, Users,
  Scale, Globe, ShoppingBasket, Languages,
} from "lucide-react";

export interface ProgramConfig {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  category: "legacy" | "v2";
}

export const programs: ProgramConfig[] = [
  {
    slug: "e-vaahana",
    name: "E-Vaahana",
    tagline: "Driving EV adoption in apartment communities",
    description: "BAF's Electric Vehicle adoption campaign — promoting EV awareness, charging infrastructure, and sustainable mobility for apartment communities across Bangalore.",
    icon: Zap,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    category: "legacy",
  },
  {
    slug: "hasiru",
    name: "Hasiru Communities",
    tagline: "Green certification for sustainable apartments",
    description: "BAF Hasiru Communities — a green and sustainability certification program encouraging apartment complexes to adopt eco-friendly practices and earn BAF Green Certification.",
    icon: Leaf,
    color: "text-green-600",
    bgColor: "bg-green-50",
    category: "legacy",
  },
  {
    slug: "kspcb",
    name: "KSPCB Compliance",
    tagline: "Sewage treatment & pollution control compliance",
    description: "Karnataka State Pollution Control Board compliance program — helping apartments meet STP requirements, upload compliance data, and showcase compliant communities.",
    icon: Droplets,
    color: "text-cyan-600",
    bgColor: "bg-cyan-50",
    category: "legacy",
  },
  {
    slug: "evm-2023",
    name: "EVM 2023",
    tagline: "Every Vote Matters — civic engagement campaign",
    description: "BAF's voter awareness campaign encouraging apartment residents to exercise their democratic rights and participate in local governance and elections.",
    icon: Award,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    category: "legacy",
  },
  {
    slug: "aquaaware-2025",
    name: "AquaAware 2025",
    tagline: "Water conservation for apartment communities",
    description: "BAF's water awareness campaign focused on rainwater harvesting, water recycling, borewell management, and sustainable water practices in apartment complexes.",
    icon: Droplets,
    color: "text-sky-600",
    bgColor: "bg-sky-50",
    category: "legacy",
  },
  {
    slug: "baf-best",
    name: "BAF-BeST",
    tagline: "Bangalore's Best — recognizing excellence",
    description: "Bangalore's Best (BeST) — BAF's annual awards recognizing apartment communities that demonstrate excellence in governance, sustainability, and community engagement.",
    icon: Award,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    category: "legacy",
  },
  {
    slug: "parihara",
    name: "Parihara",
    tagline: "Expert advisory & consultation — free for members",
    description: "One-on-one and group expert consultation sessions across income tax, legal matters, financial management, technical issues, and governance challenges — free for all BAF members.",
    icon: Scale,
    color: "text-teal",
    bgColor: "bg-teal/5",
    category: "v2",
  },
  {
    slug: "kycs",
    name: "Know Your Cluster Secretary",
    tagline: "Connect with your cluster representative",
    description: "Find your cluster secretary, attend cluster meetings, and stay connected with your local BAF leadership through the KYCS directory and interactive cluster map.",
    icon: Users,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    category: "v2",
  },
  {
    slug: "kannada-kaliyona",
    name: "Kannada Kaliyona",
    tagline: "Celebrating Kannada culture & language",
    description: "Kannada language and culture promotion program — community cultural events, language learning initiatives, heritage walks, traditional crafts, and inter-community bonding.",
    icon: Languages,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    category: "v2",
  },
  {
    slug: "hopcoms",
    name: "Hopcoms",
    tagline: "Fresh produce, farm-to-table for apartments",
    description: "Partnership with Hopcoms for bulk fresh produce delivery — vegetables, fruits, and organic products at 10-20% below market rates, supporting local farmers with fair pricing.",
    icon: ShoppingBasket,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    category: "v2",
  },
];

export function getProgramBySlug(slug: string) {
  return programs.find((p) => p.slug === slug);
}
