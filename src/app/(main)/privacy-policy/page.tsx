import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "BAF's privacy policy — how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="How BAF collects, uses, and protects your personal information."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-sm prose-navy max-w-none">
          <p className="text-sm text-muted-foreground">
            Last updated: March 2026
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            1. Information We Collect
          </h2>
          <p className="text-muted-foreground">
            We collect information you provide directly when registering for membership,
            attending events, using our website, or contacting us. This may include your
            name, email address, phone number, apartment association details, and
            membership information.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            2. How We Use Your Information
          </h2>
          <p className="text-muted-foreground">
            We use your information to: provide membership services, process payments,
            communicate about events and programs, improve our services, comply with legal
            obligations, and facilitate cluster-level coordination.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            3. Cookies &amp; Analytics
          </h2>
          <p className="text-muted-foreground">
            Our website uses essential cookies for functionality and analytics cookies to
            understand usage patterns. You can control cookie preferences through your
            browser settings. We use privacy-respecting analytics tools.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            4. Third-Party Sharing
          </h2>
          <p className="text-muted-foreground">
            We do not sell your personal information. We may share information with:
            payment processors (Razorpay) for transactions, email service providers for
            communications, and government agencies when legally required.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            5. Data Security
          </h2>
          <p className="text-muted-foreground">
            We implement appropriate technical and organizational measures to protect your
            personal information against unauthorized access, alteration, disclosure, or
            destruction. All data transmission is encrypted using TLS.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            6. Your Rights
          </h2>
          <p className="text-muted-foreground">
            You have the right to: access your personal data, correct inaccurate data,
            request deletion of your data, opt out of marketing communications, and
            withdraw consent for data processing.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            7. Contact for Privacy Concerns
          </h2>
          <p className="text-muted-foreground">
            For privacy-related questions or requests, contact us at{" "}
            <a href="mailto:members@baf.org.in" className="text-teal hover:underline">
              members@baf.org.in
            </a>{" "}
            or call +91 99003 95000.
          </p>
        </div>
      </section>
    </>
  );
}
