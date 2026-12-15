import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/site";
import { Reveal, SectionLabel } from "@/components/common/Reveal";

export function FAQ() {
  return (
    <section id="faq" className="mx-auto grid max-w-6xl scroll-mt-28 gap-10 px-6 py-24 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <SectionLabel>FAQ</SectionLabel>
        <Reveal><h2 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-5xl">Everything Starts with <span className="text-primary">Understanding</span></h2></Reveal>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={f.q} value={`q${i}`} className="border-border">
            <AccordionTrigger className="py-5 text-left font-display text-lg hover:text-primary hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
