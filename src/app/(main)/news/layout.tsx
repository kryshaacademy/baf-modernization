import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Latest news, press releases, policy updates, and success stories from Bangalore Apartments' Federation.",
};

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
