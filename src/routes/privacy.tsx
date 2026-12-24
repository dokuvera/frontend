import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/data/site";
import { SectionLabel } from "@/components/common/Reveal";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seoHead({
      title: "Privacy Policy Dokuvera",
      description: "Read how Dokuvera collects, uses, and protects personal information.",
      path: "/privacy",
      keywords: "Dokuvera privacy policy, data protection, personal information",
    }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-24 pt-36 sm:pt-40">
      <SectionLabel>Legal</SectionLabel>
      <h1 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
        Privacy <span className="text-primary">Policy</span>
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: September 07, 2026</p>

      <div className="mt-12 space-y-10 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-3">
          <p>
            This Privacy Policy describes Our policies and procedures on the collection, use and
            disclosure of Your information when You use the Service and tells You about Your privacy
            rights and how the law protects You.
          </p>
          <p>
            We use Your Personal Data to provide and improve the Service. We collect, use, and
            disclose Your information as described in this Privacy Policy and, where required by
            applicable law, only where We have a valid legal basis to do so, including Your consent
            (where consent is required).
          </p>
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
            <p>For the purposes of this Privacy Policy:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Account</strong> means a unique account created
                for You to access Our Service or parts of Our Service.
              </li>
              <li>
                <strong className="text-foreground">Affiliate</strong> means an entity that
                controls, is controlled by, or is under common control with a party, where
                &quot;control&quot; means ownership of 50% or more of the shares, equity interest or
                other securities entitled to vote for election of directors or other managing
                authority.
              </li>
              <li>
                <strong className="text-foreground">Company</strong> (referred to as either
                &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this
                Privacy Policy) refers to Catenary (Pvt) Ltd, No. 116, Bauddhaloka Mawatha, Colombo
                04, Sri Lanka, and its branch Catenary Inc., Suite 440, 4th Floor, 650 Townsend
                Street, San Francisco, CA 94103, United States.
              </li>
              <li>
                <strong className="text-foreground">Cookies</strong> are small files that are placed
                on Your computer, mobile device or any other device by a website, containing the
                details of Your browsing history on that website, among its many uses.
              </li>
              <li>
                <strong className="text-foreground">Country/State</strong> refers to: Sri Lanka and
                United States as applicable.
              </li>
              <li>
                <strong className="text-foreground">Device</strong> means any device that can access
                the Service, such as a computer, a cell phone or a digital tablet.
              </li>
              <li>
                <strong className="text-foreground">Personal Data</strong> (or &quot;Personal
                Information&quot;) is any information that relates to an identified or identifiable
                individual.
              </li>
              <li>
                <strong className="text-foreground">Service</strong> refers to the Website.
              </li>
              <li>
                <strong className="text-foreground">Service Provider</strong> means any natural or
                legal person who processes the data on behalf of the Company.
              </li>
              <li>
                <strong className="text-foreground">Usage Data</strong> refers to data collected
                automatically, either generated by the use of the Service or from the Service
                infrastructure itself.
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
                using the Service, or the company, or other legal entity on behalf of which such
                individual is accessing or using the Service, as applicable.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-medium text-foreground">
            Collecting and Using Your Personal Information
          </h2>
          <div className="space-y-3">
            <h3 className="font-display text-lg font-medium text-foreground">
              Types of Data Collected
            </h3>
            <p>
              While using Our Service, We may ask You to provide Us with certain personally
              identifiable information that can be used to contact or identify You, including but
              not limited to:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Email address</li>
              <li>First name and last name</li>
              <li>Phone number</li>
              <li>Address, State, Province, ZIP/Postal code, City</li>
            </ul>
            <p>Usage Data is collected automatically when using the Service.</p>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-lg font-medium text-foreground">
              Use of Your Personal Data
            </h3>
            <p>The Company may use Personal Data for the following purposes:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                To provide and maintain Our Service, including to monitor the usage of Our Service.
              </li>
              <li>To manage Your Account and requests.</li>
              <li>To contact You regarding updates or inquiries.</li>
              <li>To manage Your requests to Us.</li>
              <li>For business transfers where applicable.</li>
              <li>For other purposes such as data analysis and service improvement.</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-lg font-medium text-foreground">
              Retention of Your Personal Data
            </h3>
            <p>
              The Company will retain Your Personal Data only for as long as is necessary for the
              purposes set out in this Privacy Policy, to comply with legal obligations, resolve
              disputes, and enforce our agreements.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-display text-lg font-medium text-foreground">
              Security of Your Personal Data
            </h3>
            <p>
              The security of Your Personal Data is important to Us, but remember that no method of
              transmission over the Internet, or method of electronic storage, is 100% secure. While
              We strive to use commercially reasonable means to protect Your Personal Data, We
              cannot guarantee its absolute security.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">
            Changes to This Privacy Policy
          </h2>
          <p>
            We may update Our Privacy Policy from time to time. We will notify You of any changes by
            posting the new Privacy Policy on this page and updating the &quot;Last updated&quot;
            date.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-foreground">Contact Us</h2>
          <p>If You have any questions about this Privacy Policy, You can contact Us:</p>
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
