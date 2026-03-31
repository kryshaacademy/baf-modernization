import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { SkipLinks } from "@/components/layout/SkipLinks";
import { ChatbotWidget } from "@/components/shared/ChatbotWidget";
import { CookieConsent } from "@/components/shared/CookieConsent";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLinks />
      <Header />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
      <ChatbotWidget />
      <CookieConsent />
    </div>
  );
}
