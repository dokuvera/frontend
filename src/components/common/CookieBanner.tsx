import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

const COOKIE_CONSENT_KEY = "dokuvera-cookie-consent";

type ConsentValue = "accepted" | "declined";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function setConsent(value: ConsentValue) {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } catch {
      // Ignore storage errors; still hide the banner for this session.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-3xl border border-border bg-background/95 p-4 shadow-ember backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <p className="text-sm text-muted-foreground sm:pr-2">
          We use cookies to improve your experience and understand how Dokuvera is used. You can
          accept or decline non-essential cookies.{" "}
          <Link
            to="/"
            hash="contact"
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            Contact us
          </Link>{" "}
          for privacy questions.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setConsent("declined")}>
            Decline
          </Button>
          <Button size="sm" onClick={() => setConsent("accepted")}>
            Accept
          </Button>
          <button
            type="button"
            aria-label="Close cookie banner"
            onClick={() => setConsent("declined")}
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
