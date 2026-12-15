import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/data/site";
import { Logo } from "./Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-border bg-background/70 py-2 pl-5 pr-2 backdrop-blur-md">
        <Link to="/" aria-label="Dokuvera home"><Logo /></Link>
        <ul className="hidden items-center gap-1 rounded-full bg-secondary/80 p-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.hash}>
              <Link to="/" hash={l.hash} className="block rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground" activeOptions={{ exact: true, includeHash: true }} activeProps={{ className: "bg-foreground !text-background" }}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link to="/product" className="group inline-flex items-center gap-2 rounded-full bg-primary py-1.5 pl-4 pr-1.5 text-sm font-medium text-primary-foreground shadow-ember transition-transform hover:-translate-y-0.5" activeProps={{ className: "ring-2 ring-foreground/60" }}>
            Dokuveras
            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-foreground text-primary transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="mx-auto mt-2 max-w-6xl rounded-3xl border border-border bg-popover p-3 md:hidden">
          {navLinks.map((l) => (
            <li key={l.hash}>
              <Link to="/" hash={l.hash} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base text-foreground hover:bg-accent">{l.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
