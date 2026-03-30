import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Workshops, seminars, cluster meetings, and community events organized by BAF for apartment associations across Bangalore.",
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
