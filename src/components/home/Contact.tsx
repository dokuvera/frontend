import { useState, type FormEvent } from "react";
import { MapPin, Phone, Globe } from "lucide-react";
import { offices } from "@/data/site";
import { Reveal, SectionLabel } from "@/components/common/Reveal";

const field = "w-full rounded-2xl border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden";

export function Contact() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }
  return (
    <section id="contact" className="scroll-mt-28 px-3 pb-24 sm:px-4">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-border bg-secondary px-6 py-16 sm:px-12">
        <div aria-hidden="true" className="absolute inset-0 bg-glow opacity-50" />
        <div className="relative grid gap-12 lg:grid-cols-2">
          <div>
            <SectionLabel>Contact</SectionLabel>
            <Reveal><h2 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">Let's Connect and <span className="text-primary">Move Forward</span></h2></Reveal>
            <div className="mt-6 max-w-lg">
              <p className="text-xs uppercase tracking-widest text-primary">Elevator Pitch</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Transforming everyday documents into valuable business insights through smarter
                information management.
              </p>
            </div>
            <div className="mt-10 space-y-6">
              {offices.map((o) => (
                <div key={o.region} className="rounded-3xl border border-border bg-background/40 p-5">
                  <p className="text-xs uppercase tracking-widest text-primary">{o.region}</p>
                  <p className="mt-2 font-medium">{o.entity}</p>
                  <p className="mt-2 flex gap-2 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{o.address}</p>
                  <a href={`tel:${o.phone.replace(/[^+\d]/g, "")}`} className="mt-1 flex gap-2 text-sm hover:text-primary"><Phone className="mt-0.5 h-4 w-4 shrink-0" />{o.phone}</a>
                </div>
              ))}
              <a href="https://dokuvera.net" className="flex items-center gap-2 text-sm hover:text-primary"><Globe className="h-4 w-4" />dokuvera.net</a>
            </div>
          </div>
          <form onSubmit={onSubmit} className="grid content-start gap-4 rounded-[2rem] bg-background/70 p-6 backdrop-blur-md sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm">Full name<input required name="name" autoComplete="name" className={field} /></label>
              <label className="grid gap-1.5 text-sm">Work email<input required type="email" name="email" autoComplete="email" className={field} /></label>
            </div>
            <label className="grid gap-1.5 text-sm">Company name<input name="company" autoComplete="organization" className={field} /></label>
            <label className="grid gap-1.5 text-sm">Subject<input required name="subject" className={field} /></label>
            <label className="grid gap-1.5 text-sm">Message<textarea required name="message" rows={5} className={field} /></label>
            <button type="submit" className="mt-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-ember transition-transform hover:-translate-y-0.5">Send message</button>
            {sent && <p role="status" className="text-sm text-primary">Thank you — your message has been received.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
