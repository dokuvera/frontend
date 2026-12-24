import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Check, CreditCard } from "lucide-react";
import { plans } from "@/data/site";
import { PillInner } from "@/components/common/PillButton";
import { Reveal, SectionLabel } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

type Plan = (typeof plans)[number];

const field =
  "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden";

function PaymentDialog({
  plan,
  open,
  onOpenChange,
}: {
  plan: Plan | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");
  const [reference, setReference] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      setStatus("idle");
      setReference("");
      formRef.current?.reset();
    }
  }, [open, plan]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("processing");
    timerRef.current = window.setTimeout(() => {
      setReference(`DV-${Date.now().toString().slice(-6)}`);
      setStatus("success");
      timerRef.current = null;
    }, 900);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-hidden p-0">
        <DialogHeader className="border-b border-border px-6 py-5 pr-14">
          <DialogTitle className="font-display text-2xl">
            {plan ? `Purchase ${plan.name}` : "Purchase plan"}
          </DialogTitle>
          <DialogDescription>
            {plan ? `${plan.price} · Secure checkout for Dokuvera` : "Select a plan to continue."}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-6.5rem)]">
          <div className="space-y-5 px-6 py-5">
            {plan && (
              <div className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-secondary/50 p-4">
                <div>
                  <p className="font-display text-lg font-medium text-foreground">{plan.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.items[0]}</p>
                </div>
                <p className="font-display text-2xl text-foreground">{plan.price}</p>
              </div>
            )}

            {status === "success" ? (
              <div className="rounded-2xl border border-primary/40 bg-primary/10 p-5" role="status">
                <p className="font-display text-xl font-medium text-foreground">Payment complete</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your {plan?.name ?? "plan"} purchase is confirmed.
                </p>
                <p className="mt-3 text-sm text-foreground">Reference: {reference}</p>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} ref={formRef} className="space-y-5">
                <div className="rounded-xl border border-border bg-secondary/30">
                  <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                    <CreditCard className="h-4 w-4 text-primary" />
                    <p className="text-sm font-medium text-foreground">Credit / debit card</p>
                  </div>
                  <div className="max-h-72 overflow-y-auto px-4 py-4 pr-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="grid gap-1.5 text-xs text-muted-foreground sm:col-span-2">
                        Name on card
                        <input
                          required
                          name="cardName"
                          autoComplete="cc-name"
                          placeholder="Jane Doe"
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground sm:col-span-2">
                        Card number
                        <input
                          required
                          name="cardNumber"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          placeholder="4242 4242 4242 4242"
                          pattern="[0-9 ]{16,23}"
                          maxLength={23}
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground">
                        Expiry date
                        <input
                          required
                          name="expiry"
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          placeholder="MM/YY"
                          pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                          maxLength={5}
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground">
                        Security code
                        <input
                          required
                          name="cvc"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          placeholder="123"
                          pattern="[0-9]{3,4}"
                          maxLength={4}
                          className={field}
                        />
                      </label>
                    </div>

                    <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground sm:col-span-2">
                        Billing details
                      </p>
                      <label className="grid gap-1.5 text-xs text-muted-foreground">
                        Billing email
                        <input
                          required
                          type="email"
                          name="billingEmail"
                          autoComplete="email"
                          placeholder="you@company.com"
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground">
                        Phone
                        <input
                          name="billingPhone"
                          autoComplete="tel"
                          placeholder="+94 11 765 2500"
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground sm:col-span-2">
                        Billing address
                        <input
                          required
                          name="billingAddress"
                          autoComplete="street-address"
                          placeholder="Street address"
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground">
                        City
                        <input
                          required
                          name="city"
                          autoComplete="address-level2"
                          placeholder="City"
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground">
                        ZIP / postal code
                        <input
                          required
                          name="postalCode"
                          autoComplete="postal-code"
                          placeholder="ZIP / postal code"
                          className={field}
                        />
                      </label>
                      <label className="grid gap-1.5 text-xs text-muted-foreground sm:col-span-2">
                        Country
                        <input
                          required
                          name="country"
                          autoComplete="country-name"
                          placeholder="Country"
                          className={field}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "processing"}
                  className="w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-ember transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "processing" ? "Processing..." : "Complete payment"}
                </button>
              </form>
            )}

            <p className="text-xs text-muted-foreground">
              By completing payment you agree to our{" "}
              <a href="/terms" className="underline underline-offset-4 hover:text-primary">
                Terms
              </a>{" "}
              and{" "}
              <a href="/privacy" className="underline underline-offset-4 hover:text-primary">
                Privacy Policy
              </a>
              . Need help?{" "}
              <a
                href="mailto:hello@dokuvera.net"
                className="underline underline-offset-4 hover:text-primary"
              >
                hello@dokuvera.net
              </a>
            </p>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

export function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
      <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:items-end">
        <SectionLabel>Pricing</SectionLabel>
        <Reveal>
          <h2 className="text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Choose the Right Plan for Your <span className="text-primary">Document Needs</span>
          </h2>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {plans.map((p, i) => {
          const canPay = i < 2;
          return (
            <Reveal
              key={p.name}
              delay={i * 0.08}
              className={cn(
                "flex flex-col rounded-[2rem] p-8",
                p.highlight
                  ? "bg-ember text-primary-foreground shadow-ember lg:-translate-y-4"
                  : i === 0
                    ? "border border-border bg-secondary"
                    : "bg-card text-card-foreground",
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                {p.highlight && (
                  <span className="rounded-full bg-background/30 px-3 py-1 text-[11px] uppercase tracking-wider">
                    Most complete
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm opacity-80">{p.tagline}</p>
              <p className="mt-8 font-display text-3xl font-light">{p.price}</p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                {canPay ? (
                  <button type="button" onClick={() => setSelectedPlan(p)} className="text-left">
                    <PillInner variant={p.highlight ? "light" : "orange"}>Buy now</PillInner>
                  </button>
                ) : (
                  <Link to="/" hash="contact">
                    <PillInner variant={p.highlight ? "light" : "orange"}>Get a quote</PillInner>
                  </Link>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>

      <PaymentDialog
        plan={selectedPlan}
        open={selectedPlan !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedPlan(null);
        }}
      />
    </section>
  );
}
