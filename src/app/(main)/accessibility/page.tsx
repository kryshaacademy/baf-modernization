import type { Metadata } from "next";
import { CheckCircle2, Keyboard, Eye, Monitor, Volume2, Type, Palette } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "BAF's commitment to WCAG 2.1 AA accessibility — keyboard navigation, screen reader support, and inclusive design.",
};

const features = [
  { icon: Keyboard, title: "Keyboard Navigation", desc: "All interactive elements are accessible via keyboard. Use Tab to navigate, Enter/Space to activate, and Escape to close dialogs." },
  { icon: Eye, title: "Screen Reader Support", desc: "Semantic HTML, ARIA labels, and landmarks ensure full compatibility with screen readers like NVDA, JAWS, and VoiceOver." },
  { icon: Type, title: "Resizable Text", desc: "All text can be resized up to 200% without loss of functionality. Use your browser's zoom controls (Ctrl/Cmd + plus/minus)." },
  { icon: Palette, title: "Color Contrast", desc: "All text meets WCAG 2.1 AA contrast ratios (4.5:1 for normal text, 3:1 for large text). No information is conveyed by color alone." },
  { icon: Monitor, title: "Alt Text & Media", desc: "All images include descriptive alt text. Videos include captions. Decorative images are marked appropriately." },
  { icon: Volume2, title: "No Auto-Play", desc: "No audio or video content auto-plays. All media playback is user-initiated." },
];

const shortcuts = [
  { keys: "Tab", action: "Move to next interactive element" },
  { keys: "Shift + Tab", action: "Move to previous interactive element" },
  { keys: "Enter / Space", action: "Activate buttons and links" },
  { keys: "Escape", action: "Close modals and dialogs" },
  { keys: "Arrow Keys", action: "Navigate within menus and galleries" },
  { keys: "Ctrl + +/−", action: "Zoom in/out" },
];

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        title="Accessibility Statement"
        description="BAF is committed to ensuring digital accessibility for people of all abilities."
        breadcrumbs={[{ label: "Accessibility" }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-navy">Our Commitment</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            BAF strives to ensure that its website and digital services are accessible to
            all users, including people with disabilities. We aim to conform to the
            <strong> Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</strong> standards
            published by the World Wide Web Consortium (W3C).
          </p>

          {/* Features */}
          <h2 className="mt-10 font-heading text-2xl font-bold text-navy">
            Accessibility Features
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardContent className="p-5">
                    <Icon className="h-6 w-6 text-teal" />
                    <h3 className="mt-2 font-heading text-sm font-semibold text-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Keyboard shortcuts */}
          <h2 className="mt-10 font-heading text-2xl font-bold text-navy">
            Keyboard Shortcuts
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2 text-left font-semibold text-navy">Keys</th>
                  <th className="py-2 text-left font-semibold text-navy">Action</th>
                </tr>
              </thead>
              <tbody>
                {shortcuts.map((s) => (
                  <tr key={s.keys} className="border-b last:border-0">
                    <td className="py-2">
                      <kbd className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-navy">
                        {s.keys}
                      </kbd>
                    </td>
                    <td className="py-2 text-muted-foreground">{s.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Known limitations */}
          <h2 className="mt-10 font-heading text-2xl font-bold text-navy">
            Known Limitations
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            While we strive for full accessibility, some areas may have limitations:
          </p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc pl-5">
            <li>Some older PDF documents may not be fully accessible. We are working to remediate these.</li>
            <li>Third-party embedded content (e.g., Razorpay payment forms) may have independent accessibility levels.</li>
            <li>Interactive map features may have limited screen reader support.</li>
          </ul>

          {/* Feedback */}
          <h2 className="mt-10 font-heading text-2xl font-bold text-navy">
            Feedback &amp; Contact
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            If you encounter accessibility barriers on this website, please contact us:
          </p>
          <div className="mt-3 space-y-1 text-sm text-muted-foreground">
            <p>Email: <a href="mailto:members@baf.org.in" className="text-teal hover:underline">members@baf.org.in</a></p>
            <p>Phone: +91 99003 95000</p>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Last updated: March 2026. We review and update this statement periodically.
          </p>
        </div>
      </section>
    </>
  );
}
