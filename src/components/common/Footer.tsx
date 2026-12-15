import { Link } from "@tanstack/react-router";
import { navLinks, offices } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr_1.6fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">An intelligent document management and processing platform that brings structure to every document.</p>
          <p className="text-xs text-muted-foreground">Founded 15 October 2023</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {navLinks.map((l) => (<li key={l.hash}><Link to="/" hash={l.hash} className="hover:text-primary">{l.label}</Link></li>))}
            <li><Link to="/product" className="hover:text-primary">Product</Link></li>
          </ul>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {offices.map((o) => (
            <div key={o.region} className="text-sm">
              <h3 className="mb-2 font-semibold">{o.region}</h3>
              <p className="text-muted-foreground">{o.entity}</p>
              <p className="text-muted-foreground">{o.address}</p>
              <a href={`tel:${o.phone.replace(/[^+\d]/g, "")}`} className="mt-1 block text-primary">{o.phone}</a>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border px-6 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Dokuvera Technologies (Private) Limited · Dokuvera Innovations, Inc. · <a href="https://dokuvera.net" className="hover:text-primary">dokuvera.net</a>
      </div>
    </footer>
  );
}
