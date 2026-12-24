import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { navLinks, offices } from "@/data/site";
import { Logo } from "./Logo";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/DokuveraAI/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/DokuveraAI/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12.04 0C5.408 0 .008 5.373.008 11.969c0 4.99 3.07 9.26 7.427 11.061-.035-.844-.006-1.86.21-2.78.234-.962 1.566-6.594 1.566-6.594s-.389-.774-.389-1.918c0-1.796 1.047-3.138 2.351-3.138 1.108 0 1.644.828 1.644 1.82 0 1.108-.71 2.766-1.076 4.303-.306 1.286.648 2.335 1.923 2.335 2.307 0 3.856-2.949 3.856-6.444 0-2.658-1.796-4.65-5.063-4.65-3.69 0-5.99 2.741-5.99 5.803 0 1.056.313 1.8.802 2.376.225.265.256.372.175.676-.059.223-.192.76-.248.973-.08.307-.33.417-.608.303-1.696-.69-2.487-2.542-2.487-4.625 0-3.439 2.918-7.566 8.707-7.566 4.654 0 7.717 3.352 7.717 6.949 0 4.763-2.66 8.321-6.581 8.321-1.316 0-2.555-.709-2.979-1.514 0 0-.708 2.796-.858 3.336-.259.935-.765 1.87-1.228 2.598 1.097.323 2.256.499 3.458.499 6.631 0 12.008-5.373 12.008-11.969C24.048 5.373 18.671 0 12.04 0Z" />
      </svg>
    ),
  },
  {
    label: "Medium",
    href: "https://medium.com/@DokuveraAI",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75S22.15 6.25 22.81 6.25c.66 0 1.19 2.58 1.19 5.75Z" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr_0.8fr_1.6fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            An intelligent document management and processing platform that brings structure to
            every document.
          </p>
          <p className="text-xs text-muted-foreground">Founded 15 October 2023</p>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <li key={l.hash}>
                <Link to="/" hash={l.hash} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Legal</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/privacy" className="hover:text-primary">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-primary">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {offices.map((o) => {
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`;
            return (
              <div key={o.region} className="text-sm">
                <h3 className="mb-2 font-semibold">{o.region}</h3>
                <p className="text-muted-foreground">{o.entity}</p>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 flex items-start gap-2 text-muted-foreground hover:text-primary"
                  aria-label={`View ${o.region} office on Google Maps`}
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{o.address}</span>
                </a>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-xs text-primary hover:underline"
                >
                  View on Google Maps
                </a>
                <a
                  href={`tel:${o.phone.replace(/[^+\d]/g, "")}`}
                  className="mt-1 block text-primary"
                >
                  {o.phone}
                </a>
              </div>
            );
          })}
        </div>
      </div>
      <div className="border-t border-border px-6 py-6 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Dokuvera Technologies (Private) Limited &middot; Dokuvera
        Innovations, Inc. &middot;{" "}
        <a href="https://dokuvera.net" className="hover:text-primary">
          dokuvera.net
        </a>
      </div>
    </footer>
  );
}
