import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/site";
import { Reveal, SectionLabel } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

export function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
      <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:items-end">
        <SectionLabel>Testimonials</SectionLabel>
        <Reveal>
          <h2 className="text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Customer Stories That <span className="text-primary">Inspire Progress</span>
          </h2>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 0.08}
            className={cn(
              "flex flex-col rounded-[2rem] border border-border p-8",
              i === 1 ? "bg-card text-card-foreground" : "bg-secondary",
            )}
          >
            <div className="flex items-center justify-between">
              <Quote className="h-7 w-7 text-primary" />
              <div className="flex gap-0.5" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-current text-primary" />
                ))}
              </div>
            </div>
            <blockquote className="mt-6 flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
            <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
              <img
                src={t.image}
                alt={t.name}
                loading="lazy"
                className="h-11 w-11 shrink-0 rounded-full object-cover object-top"
              />
              <div>
                <p className="font-display font-medium">{t.name}</p>
                <p className="text-xs opacity-70">
                  {t.role} | {t.company}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
