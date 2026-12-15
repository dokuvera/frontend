import { features } from "@/data/site";
import { Reveal, SectionLabel } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const styles = ["bg-card text-card-foreground", "bg-ember text-primary-foreground", "border border-border bg-secondary", "border border-border bg-secondary", "bg-card text-card-foreground", "bg-ember text-primary-foreground"];
const spans = ["lg:col-span-2", "", "", "lg:col-span-2", "", "lg:col-span-2"];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
      <div className="flex flex-col gap-6 md:items-end md:text-right">
        <SectionLabel>Platform Features</SectionLabel>
        <Reveal><h2 className="text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl"><span className="text-primary">Everything a document</span><br />needs to move forward</h2></Reveal>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05} className={cn("group rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1.5", styles[i], spans[i])}>
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-medium leading-tight">{f.title}</h3>
              <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-background transition-transform group-hover:rotate-6">
                <img src={f.image} alt="" loading="lazy" className="h-8 w-8 object-contain" />
              </span>
            </div>
            <ul className="mt-8 space-y-2 text-sm opacity-80">{f.points.map((p) => (<li key={p}>— {p}</li>))}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
