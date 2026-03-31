import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the BAF website and member services.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        description="Terms governing the use of the BAF website and services."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-sm prose-navy max-w-none">
          <p className="text-sm text-muted-foreground">
            Last updated: March 2026
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            1. Acceptance of Terms
          </h2>
          <p className="text-muted-foreground">
            By accessing and using the BAF website, you agree to be bound by these Terms
            and Conditions. If you do not agree to these terms, please do not use the
            website.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            2. Use of Website
          </h2>
          <p className="text-muted-foreground">
            This website is provided for informational purposes and to facilitate BAF
            membership services. You agree to use the website only for lawful purposes and
            in accordance with these terms.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            3. Membership Services
          </h2>
          <p className="text-muted-foreground">
            Membership fees are non-refundable once processed. BAF reserves the right to
            modify fee structures with advance notice to members. Membership benefits are
            subject to the terms outlined in the membership agreement.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            4. Intellectual Property
          </h2>
          <p className="text-muted-foreground">
            All content on this website — including text, graphics, logos, images, and
            software — is the property of BAF or its content suppliers and is protected by
            intellectual property laws. Unauthorized reproduction is prohibited.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            5. User Content
          </h2>
          <p className="text-muted-foreground">
            By submitting content (feedback, comments, documents) through the website, you
            grant BAF a non-exclusive, royalty-free right to use such content for its
            operational purposes.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            6. Disclaimers
          </h2>
          <p className="text-muted-foreground">
            The information on this website is provided &ldquo;as is&rdquo; without warranties of
            any kind. BAF does not guarantee the accuracy, completeness, or reliability of
            any information. Legal and financial guidance provided through Parihara or
            other programs is for informational purposes and does not constitute
            professional advice.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            7. Limitation of Liability
          </h2>
          <p className="text-muted-foreground">
            BAF shall not be liable for any direct, indirect, incidental, or consequential
            damages arising from the use of this website or reliance on information
            provided herein.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            8. Governing Law
          </h2>
          <p className="text-muted-foreground">
            These terms are governed by the laws of Karnataka, India. Any disputes shall
            be subject to the exclusive jurisdiction of the courts in Bangalore.
          </p>

          <h2 className="mt-8 font-heading text-xl font-bold text-navy">
            9. Contact
          </h2>
          <p className="text-muted-foreground">
            For questions about these terms, contact{" "}
            <a href="mailto:members@baf.org.in" className="text-teal hover:underline">
              members@baf.org.in
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}
