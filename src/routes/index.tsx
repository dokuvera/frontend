import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { TrustSection } from "@/components/home/TrustSection";
import { About } from "@/components/home/About";
import { Features } from "@/components/home/Features";
import { Workflow } from "@/components/home/Workflow";
import { Capabilities } from "@/components/home/Capabilities";
import { Testimonials } from "@/components/home/Testimonials";
import { Pricing } from "@/components/home/Pricing";
import { FAQ } from "@/components/home/FAQ";
import { Contact } from "@/components/home/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dokuvera — Smarter Document Management Starts Here." },
      {
        name: "description",
        content:
          "Dokuvera centralizes documents, structured information, validation and approval workflows in one workspace.",
      },
      { property: "og:title", content: "Dokuvera — Intelligent Document Management" },
      {
        property: "og:description",
        content:
          "Centralize documents, validate information and coordinate approvals in one structured platform.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustSection />
      <About />
      <Features />
      <Workflow />
      <Capabilities />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
    </>
  );
}
