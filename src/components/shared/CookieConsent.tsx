"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

const CONSENT_KEY = "baf-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  }

  function reject() {
    localStorage.setItem(CONSENT_KEY, "rejected");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white p-4 shadow-lg sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md sm:rounded-xl sm:border"
    >
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="text-sm font-medium text-navy">We value your privacy</p>
          <p className="mt-1 text-xs text-muted-foreground">
            We use cookies to enhance your browsing experience and analyze site
            traffic. By clicking &ldquo;Accept&rdquo;, you consent to our use of
            cookies.{" "}
            <a
              href="/privacy-policy"
              className="text-teal underline hover:text-teal-dark"
            >
              Privacy Policy
            </a>
          </p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={accept} className="bg-teal text-white hover:bg-teal-dark">
              Accept
            </Button>
            <Button size="sm" variant="outline" onClick={reject}>
              Reject
            </Button>
          </div>
        </div>
        <button
          onClick={reject}
          aria-label="Dismiss cookie banner"
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-navy"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
