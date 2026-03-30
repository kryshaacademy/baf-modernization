import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Home, Newspaper, HelpCircle, Phone, Building2 } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Homepage", icon: Home },
  { href: "/about", label: "About BAF", icon: Building2 },
  { href: "/news", label: "Latest News", icon: Newspaper },
  { href: "/faq", label: "FAQs", icon: HelpCircle },
  { href: "/contact", label: "Contact Us", icon: Phone },
];

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="mx-auto max-w-lg">
        <h1 className="text-8xl font-extrabold text-navy">404</h1>
        <h2 className="mt-4 font-heading text-2xl font-semibold text-foreground">
          Page Not Found
        </h2>
        <p className="mt-2 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        {/* Search */}
        <div className="mt-8">
          <form action="/sitemap" className="relative mx-auto max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              name="q"
              placeholder="Search BAF website..."
              className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
            />
          </form>
        </div>

        {/* Quick Links */}
        <div className="mt-8">
          <p className="text-sm font-medium text-muted-foreground mb-3">
            Try one of these pages
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {quickLinks.map((link) => (
              <Button
                key={link.href}
                render={<Link href={link.href} />}
                variant="outline"
                size="sm"
                className="text-xs"
              >
                <link.icon className="mr-1.5 h-3.5 w-3.5" />
                {link.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Button
            render={<Link href="/" />}
            className="bg-teal text-white hover:bg-teal-dark"
          >
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          If you believe this is an error, please{" "}
          <Link href="/contact" className="text-teal hover:underline">
            contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
