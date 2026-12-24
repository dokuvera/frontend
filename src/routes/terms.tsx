import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/data/site";
import { SectionLabel } from "@/components/common/Reveal";

export const Route = createFileRoute("/terms")({
  head: () =>
    seoHead({
      title: "Terms and Conditions Dokuvera",
      description: "Read the terms governing use of the Dokuvera website and services.",
      path: "/terms",
      keywords: "Dokuvera terms and conditions, website terms, service terms",
    }),
  component: TermsAndConditions,
});

function TermsAndConditions() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-24 pt-36 sm:pt-40">
      <SectionLabel>Legal</SectionLabel>
      <h1 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
        Terms and <span className="text-primary">Conditions</span>
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: September 07, 2026</p>

      <div className="mt-12 space-y-10 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-3">
          <p>Please read these terms and conditions carefully before using Our Service.</p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-medium text-foreground">
            Interpretation and Definitions
          </h2>
          <div className="space-y-3">
            <h3 className="font-display text-lg font-medium text-foreground">Interpretation</h3>
            <p>
              The words whose initial letters are capitalized have meanings defined under the
              following conditions. The following definitions shall have the same meaning regardless
              of whether they appear in singular or in plural.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-lg font-medium text-foreground">Definitions</h3>
            <p>For the purposes of these Terms and Conditions:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Affiliate</strong> means an entity that
                controls, is controlled by, or is under common control with a party.
              </li>
              <li>
                <strong className="text-foreground">Company</strong> (referred to as &quot;the
                Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot;) refers to Catenary
                (Pvt) Ltd, No. 116, Bauddhaloka Mawatha, Colombo 04, Sri Lanka, and its branch
                Catenary Inc., Suite 440, 4th Floor, 650 Townsend Street, San Francisco, CA 94103,
                United States.
              </li>
              <li>
                <strong className="text-foreground">Device</strong> means any device that can access
                the Service.
              </li>
              <li>
                <strong className="text-foreground">Service</strong> refers to the Website.
              </li>
              <li>
                <strong className="text-foreground">Terms and Conditions</strong> means these Terms
                and Conditions.
              </li>
              <li>
                <strong className="text-foreground">Website</strong> refers to Catenary Labs,
                accessible from{" "}
                <a
                  href="https://catenarylabs.net/"
                  className="text-primary underline underline-offset-4"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://catenarylabs.net/
                </a>
                .
              </li>
              <li>
                <strong className="text-foreground">You</strong> means the individual accessing or
                using the Service.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">Acknowledgment</h2>
          <p>
            These are the Terms and Conditions governing the use of this Service and the agreement
            between You and the Company. By accessing or using the Service You agree to be bound by
            these Terms and Conditions.
          </p>
          <p>
            You represent that you are over the age of 18. Your access to and use of the Service is
            also subject to Our Privacy Policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">
            Links to Other Websites
          </h2>
          <p>
            Our Service may contain links to third-party websites or services that are not owned or
            controlled by the Company. We assume no responsibility for their content or practices.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">Termination</h2>
          <p>
            We may terminate or suspend Your access immediately, without prior notice or liability,
            for any reason whatsoever if You breach these Terms and Conditions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">
            Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable law, the Company shall not be liable for
            any special, incidental, indirect, or consequential damages arising out of or related to
            Your use of the Service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">
            &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer
          </h2>
          <p>
            The Service is provided to You &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; without
            warranty of any kind.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">Governing Law</h2>
          <p>
            The laws of Sri Lanka and the United States, as applicable, shall govern these Terms and
            Your use of the Service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">
            Changes to These Terms and Conditions
          </h2>
          <p>
            We reserve the right to modify or replace these Terms at any time. Continued use of the
            Service constitutes acceptance of any changes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">Contact Us</h2>
          <p>If you have any questions about these Terms and Conditions, You can contact us:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              By email:{" "}
              <a
                className="text-primary underline underline-offset-4"
                href="mailto:hello@dokuvera.net"
              >
                hello@dokuvera.net
              </a>
            </li>
            <li>
              Website:{" "}
              <a
                href="https://dokuvera.net"
                className="text-primary underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                dokuvera.net
              </a>
            </li>
            <li>By mail (USA): 600 1st Avenue, Suite 330, Seattle, WA 98104, USA</li>
            <li>
              By phone (USA):{" "}
              <a className="text-primary underline underline-offset-4" href="tel:+18885859150">
                +1 888-585-9150
              </a>
            </li>
            <li>By mail (SL): No. 103, Chatham Street, Colombo 01, Sri Lanka</li>
            <li>
              By phone (SL):{" "}
              <a className="text-primary underline underline-offset-4" href="tel:+94117652500">
                +94 11 765 2500
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
