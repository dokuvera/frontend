import { Check } from "lucide-react";
import abstract from "@/assets/Abstract.png";
import { Reveal, SectionLabel } from "@/components/common/Reveal";

const values = [
  "Centralized document storage and information",
  "Improved document retrieval",
  "Consistent document administration",
  "Reduced manual workflow coordination",
  "Better processing traceability",
  "Organized review and approval activities",
];

export function Capabilities() {
  return (
    <section id="why" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ember p-8 sm:p-14">
        <img
          src={abstract}
          alt=""
          loading="lazy"
          className="absolute -right-20 top-0 hidden h-full w-1/2 object-cover opacity-40 mix-blend-screen lg:block"
        />
        <div className="relative">
          <SectionLabel>Why Dokuvera</SectionLabel>
          <Reveal>
            <h2 className="mt-6 max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight text-primary-foreground sm:text-6xl">
              Every document. One structured workspace.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:max-w-3xl">
            {values.map((v, i) => (
              <Reveal key={v} delay={i * 0.05}>
                <li className="flex items-center gap-3 rounded-2xl border border-primary-foreground/20 bg-background/30 p-4 text-sm text-primary-foreground backdrop-blur-sm">
                  <Check className="h-4 w-4 shrink-0" /> {v}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
