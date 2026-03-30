import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Governing Council",
  description: "Meet BAF's Governing Council — the elected leadership team guiding apartment governance advocacy across Karnataka.",
};

export default function GoverningCouncilLayout({ children }: { children: React.ReactNode }) {
  return children;
}
