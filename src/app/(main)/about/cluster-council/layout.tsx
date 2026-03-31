import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cluster Council",
  description: "BAF's Cluster Council — 12 clusters across Bangalore coordinating apartment governance at the ward level.",
};

export default function ClusterCouncilLayout({ children }: { children: React.ReactNode }) {
  return children;
}
