import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Membership",
  description: "Join BAF — apply for membership, calculate fees, and register your apartment association online.",
};

export default function NewMembershipLayout({ children }: { children: React.ReactNode }) {
  return children;
}
