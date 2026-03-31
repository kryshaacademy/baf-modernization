import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Find answers to common questions about BAF membership, programs, KAOMA, training, and apartment governance.",
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
