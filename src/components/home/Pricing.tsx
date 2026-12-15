import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { plans } from "@/data/site";
import { PillInner } from "@/components/common/PillButton";
import { Reveal, SectionLabel } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
      <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:items-end">
        <SectionLabel>Pricing</SectionLabel>
        <Reveal><h2 className="text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">Choose the Right Plan for Your <span className="text-primary">Document Needs</span></h2></Reveal>
      </div>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className={cn("flex flex-col rounded-[2rem] p-8", p.highlight ? "bg-ember text-primary-foreground shadow-ember lg:-translate-y-4" : i === 0 ? "border border-border bg-secondary" : "bg-card text-card-foreground")}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
              {p.highlight && <span className="rounded-full bg-background/30 px-3 py-1 text-[11px] uppercase tracking-wider">Most complete</span>}
            </div>
            <p className="mt-3 text-sm opacity-80">{p.tagline}</p>
            <p className="mt-8 font-display text-3xl font-light">{p.price}</p>
            <ul className="mt-8 flex-1 space-y-3 text-sm">{p.items.map((it) => (<li key={it} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0" />{it}</li>))}</ul>
            <div className="mt-10"><Link to="/" hash="contact"><PillInner variant={p.highlight ? "light" : "orange"}>Get a quote</PillInner></Link></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
