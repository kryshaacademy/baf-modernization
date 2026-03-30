import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Photos from BAF events, workshops, cluster meetings, and community initiatives across Bangalore.",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
