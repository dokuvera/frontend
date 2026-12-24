import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locationHash = useRouterState({ select: (s) => s.location.hash });
  const isHome = pathname === "/";
  const [activeHash, setActiveHash] = useState("top");

  useEffect(() => {
    if (!isHome) return;
    const hash = locationHash?.replace(/^#/, "");
    if (hash) setActiveHash(hash);
  }, [isHome, locationHash]);

  useEffect(() => {
    if (!isHome) return;
    const ids = navLinks.map((l) => l.hash);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHash(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    els.forEach((el) => observer.observe(el));

    const onScroll = () => {
      const last = navLinks[navLinks.length - 1]?.hash ?? "top";
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        setActiveHash(last);
      } else if (window.scrollY < 80) {
        setActiveHash("top");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-border bg-background/70 py-2 pl-5 pr-2 backdrop-blur-md"
      >
        <Link to="/" aria-label="Dokuvera home">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-1 rounded-full bg-secondary/80 p-1 md:flex">
          {navLinks.map((l) => {
            const active = isHome && activeHash === l.hash;
            return (
              <li key={l.hash}>
                <Link
                  to="/"
                  hash={l.hash}
                  onClick={() => setActiveHash(l.hash)}
                  className={cn(
                    "block rounded-full px-4 py-1.5 text-sm transition-colors",
                    active
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <Link
            to="/product"
            className="group inline-flex items-center gap-2 rounded-full bg-primary py-1.5 pl-4 pr-1.5 text-sm font-medium text-primary-foreground shadow-ember transition-transform hover:-translate-y-0.5"
            activeProps={{ className: "ring-2 ring-foreground/60" }}
          >
            Dokuveras
            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-foreground text-primary transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="mx-auto mt-2 max-w-6xl rounded-3xl border border-border bg-popover p-3 md:hidden">
          {navLinks.map((l) => {
            const active = isHome && activeHash === l.hash;
            return (
              <li key={l.hash}>
                <Link
                  to="/"
                  hash={l.hash}
                  onClick={() => {
                    setActiveHash(l.hash);
                    setOpen(false);
                  }}
                  className={cn(
                    "block rounded-2xl px-4 py-3 text-base",
                    active ? "bg-foreground text-background" : "text-foreground hover:bg-accent",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}
