import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { MapPin, Phone, Globe } from "lucide-react";
import { offices } from "@/data/site";
import { Reveal, SectionLabel } from "@/components/common/Reveal";

const field =
  "w-full rounded-2xl border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden";

const TURNSTILE_SITE_KEY = "0x4AAAAAAGyIRPoF5Aa8mC-L";

type TurnstileApi = {
  ready?: (callback: () => void) => void;
  render: (selector: string, options: Record<string, unknown>) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

function waitForTurnstile() {
  if (window.turnstile) return Promise.resolve();

  return new Promise<void>((resolve, reject) => {
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      if (window.turnstile) {
        window.clearInterval(timer);
        resolve();
        return;
      }
      if (Date.now() - startedAt > 10000) {
        window.clearInterval(timer);
        reject(new Error("Turnstile failed to load"));
      }
    }, 100);
  });
}

function loadTurnstileScript() {
  if (window.turnstile) return;

  const existingScript = document.getElementById("turnstile-script");
  if (existingScript) return;

  const script = document.createElement("script");
  script.id = "turnstile-script";
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
}

export function Contact() {
  const [submissionStatus, setSubmissionStatus] = useState("");

  const handleSubmitted = useCallback(() => {
    setSubmissionStatus("Your email app should open with your message ready to send.");
  }, []);

  return (
    <section id="contact" className="scroll-mt-28 px-3 pb-24 sm:px-4">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-border bg-secondary px-6 py-16 sm:px-12">
        <div aria-hidden="true" className="absolute inset-0 bg-glow opacity-50" />
        <div className="relative grid gap-12 lg:grid-cols-2">
          <div>
            <SectionLabel>Contact</SectionLabel>
            <Reveal>
              <h2 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
                Let's Connect and <span className="text-primary">Move Forward</span>
              </h2>
            </Reveal>
            <div className="mt-6 max-w-lg">
              <p className="text-xs uppercase tracking-widest text-primary">Elevator Pitch</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Transforming everyday documents into valuable business insights through smarter
                information management.
              </p>
            </div>
            <div className="mt-10 space-y-6">
              {offices.map((o) => (
                <div
                  key={o.region}
                  className="rounded-3xl border border-border bg-background/40 p-5"
                >
                  <p className="text-xs uppercase tracking-widest text-primary">{o.region}</p>
                  <p className="mt-2 font-medium">{o.entity}</p>
                  <p className="mt-2 flex gap-2 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    {o.address}
                  </p>
                  <a
                    href={`tel:${o.phone.replace(/[^+\d]/g, "")}`}
                    className="mt-1 flex gap-2 text-sm hover:text-primary"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                    {o.phone}
                  </a>
                </div>
              ))}
              <a
                href="https://dokuvera.net"
                className="flex items-center gap-2 text-sm hover:text-primary"
              >
                <Globe className="h-4 w-4" />
                dokuvera.net
              </a>
            </div>
          </div>
          <div className="grid content-start gap-4 rounded-[2rem] bg-background/70 p-6 backdrop-blur-md sm:p-8">
            <ContactForm onSubmitted={handleSubmitted} />
            {submissionStatus && (
              <p role="status" aria-live="polite" className="text-sm text-primary">
                {submissionStatus}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm({ onSubmitted }: { onSubmitted: () => void }) {
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const resetSecurityCheck = useCallback(() => {
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
    setTurnstileToken("");
  }, []);

  const verifyAndContinue = useCallback(
    async (formData: FormData, token: string) => {
      setSubmitting(true);
      setSubmitError("");
      try {
        const response = await fetch("/api/verify-turnstile", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ token }),
        });

        if (!response.ok) {
          const result = (await response.json()) as { error?: string };
          setSubmitError(result.error ?? "Security verification failed. Please try again.");
          return;
        }

        const name = String(formData.get("name") ?? "");
        const email = String(formData.get("email") ?? "");
        const company = String(formData.get("company") ?? "");
        const subject = String(formData.get("subject") ?? "");
        const message = String(formData.get("message") ?? "");
        const body = [`Name: ${name}`, `Email: ${email}`, `Company: ${company}`, "", message].join(
          "\n",
        );
        window.location.href = `mailto:hello@dokuvera.net?${new URLSearchParams({ subject, body })}`;
        onSubmitted();
        formRef.current?.reset();
      } catch (error) {
        console.error("Contact form security verification failed.", error);
        setSubmitError("Unable to verify right now. Please try again.");
      } finally {
        resetSecurityCheck();
        setSubmitting(false);
      }
    },
    [onSubmitted, resetSecurityCheck],
  );

  useEffect(() => {
    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !window.turnstile || !document.getElementById("contact-turnstile")) return;

      try {
        widgetIdRef.current = window.turnstile.render("#contact-turnstile", {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          size: "flexible",
          action: "contact",
          "response-field": false,
          callback: (token: string) => {
            if (cancelled) return;
            setTurnstileToken(token);
            setSubmitError("");
          },
          "expired-callback": () => {
            if (cancelled) return;
            setTurnstileToken("");
            if (widgetIdRef.current && window.turnstile) {
              window.turnstile.reset(widgetIdRef.current);
            }
            setSubmitError("Verification expired. Please submit the form again.");
          },
          "error-callback": () => {
            if (cancelled) return;
            setTurnstileToken("");
            setSubmitError("We couldn't verify the form. Please try again.");
          },
        });
      } catch {
        if (!cancelled) {
          setSubmitError("We couldn't load form verification. Please reload and try again.");
        }
      }
    };

    loadTurnstileScript();
    void waitForTurnstile()
      .then(() => {
        if (window.turnstile?.ready) {
          window.turnstile.ready(renderWidget);
        } else {
          renderWidget();
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSubmitError("We couldn't load form verification. Please reload and try again.");
        }
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [verifyAndContinue]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    if (!turnstileToken) {
      setSubmitError("Please complete the security check before continuing.");
      return;
    }

    setSubmitError("");
    void verifyAndContinue(new FormData(event.currentTarget), turnstileToken);
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid content-start gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          Full name
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Enter your full name"
            className={field}
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          Work email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your work email"
            className={field}
          />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        Company name
        <input
          name="company"
          autoComplete="organization"
          placeholder="Enter your company name"
          className={field}
        />
      </label>
      <label className="grid gap-1.5 text-sm">
        Subject
        <input required name="subject" placeholder="Enter a subject" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm">
        Message
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Enter your message"
          className={field}
        />
      </label>

      <div className="grid gap-2">
        <p className="text-sm text-muted-foreground">Security check</p>
        <div
          className="flex min-h-[65px] items-center rounded-lg"
          id="contact-turnstile"
        />
      </div>

      <button
        type="submit"
        disabled={submitting || !turnstileToken}
        className="mt-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-ember transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Verifying..." : "Continue to email"}
      </button>
      {submitError && (
        <p role="alert" className="text-sm text-destructive">
          {submitError}
        </p>
      )}
    </form>
  );
}
