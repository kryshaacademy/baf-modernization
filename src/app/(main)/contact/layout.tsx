import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with BAF — office address, phone, email, and contact form for inquiries and support.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
