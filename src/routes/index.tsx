import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/data/site";
import { Hero } from "@/components/home/Hero";
import { DemoDashboard } from "@/components/home/DemoDashboard";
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
  head: () =>
    seoHead({
      title: "Dokuvera Smarter Document Management",
      description:
        "Dokuvera centralizes documents, validation, and approval workflows in one secure workspace.",
      path: "/",
      keywords: "document management, document processing, workflow automation, approval workflows",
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
      <DemoDashboard />
      <Capabilities />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
    </>
  );
}
