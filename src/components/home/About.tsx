import { Link } from "@tanstack/react-router";
import about from "@/assets/About Us.png";
import abstract from "@/assets/Abstract.png";
import { PillInner } from "@/components/common/PillButton";
import { Reveal, SectionLabel } from "@/components/common/Reveal";

const points = [
  "Centralized document administration",
  "Structured document information",
  "Consistent validation processes",
  "Coordinated approval workflows",
  "Improved document traceability",
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
      <div className="grid gap-8 md:grid-cols-[1fr_3fr]">
        <SectionLabel>About Us</SectionLabel>
        <Reveal>
          <h2 className="text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Built for Better <span className="text-primary">Document Experiences</span>
          </h2>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_2fr]">
        <Reveal className="relative overflow-hidden rounded-[2rem] min-h-[420px]">
          <img
            src={about}
            alt="Organized document folders and a tablet on a desk"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute bottom-5 left-5 rounded-full border border-border bg-background/60 px-4 py-2 text-xs backdrop-blur-md">
            Est. 15 October 2023
          </span>
        </Reveal>
        <div className="flex flex-col gap-5">
          <Reveal delay={0.1}>
            <p className="text-xl leading-relaxed sm:text-2xl">
              Dokuvera simplifies document processing and information management by helping businesses
              organize, understand, and access important information. Founded by Tharunikan Mahendram
              on 15 October 2023, we aim to turn complex documents into clear, structured information
              that supports efficient workflows and better business decisions.
            </p>
            <div className="mt-6">
              <Link to="/product">
                <PillInner variant="ghost">Discover Our Platform</PillInner>
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal delay={0.15} className="rounded-[2rem] bg-card p-6 text-card-foreground">
              <p className="font-display text-5xl font-light">5</p>
              <p className="mt-1 text-sm opacity-70">core outcomes, one platform</p>
              <ul className="mt-5 space-y-1.5 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="relative min-h-[280px] overflow-hidden rounded-[2rem]">
              <img
                src={abstract}
                alt="Abstract glowing layered pages"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display text-4xl font-light">2 regions</p>
                <p className="text-sm text-muted-foreground">Offices in Colombo and Seattle</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
