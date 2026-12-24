import { workflow } from "@/data/site";
import { Reveal, SectionLabel } from "@/components/common/Reveal";

export function Workflow() {
  return (
    <section id="workflow" className="scroll-mt-28 bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel>How It Works</SectionLabel>
        <Reveal>
          <h2 className="mt-6 max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
            From upload to <span className="text-primary">archive</span>
          </h2>
        </Reveal>
        <p className="mt-6 max-w-xl text-muted-foreground">
          The initial platform works with manually entered or imported processing results - your
          team stays in control of every record.
        </p>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-linear-to-r from-primary via-primary/40 to-transparent lg:block"
          />
          {workflow.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <li className="relative">
                <span className="relative grid h-12 w-12 place-items-center rounded-full border border-primary bg-background font-display text-sm text-primary">
                  {s.n}
                </span>
                <h3 className="mt-5 font-display text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
