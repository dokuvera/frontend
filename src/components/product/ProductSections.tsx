import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ScanLine,
  Database,
  Tags,
  Brain,
  Workflow,
  ShieldCheck,
  Lock,
  History,
  Users,
  Archive,
  FileSearch,
} from "lucide-react";
import hero from "@/assets/Abstract.png";
import { PillInner } from "@/components/common/PillButton";
import { Reveal, SectionLabel } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

export function ProductHero() {
  const reduce = useReducedMotion();
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-border">
        <img
          src={hero}
          alt="Glowing layered pages representing structured documents"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/70 to-background/20" />
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-36">
          <SectionLabel>Product</SectionLabel>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mt-6 max-w-4xl text-5xl font-light uppercase leading-[0.92] tracking-tight sm:text-7xl"
          >
            Dokuveras
          </motion.h1>
          <p className="mt-8 max-w-xl text-muted-foreground">
            Dokuvera organizes documents into a governed library, keeps their information as
            structured records, validates them against your requirements and coordinates every
            review and approval — with a full history of who did what.
          </p>
        </div>
      </div>
    </section>
  );
}

const foundation = [
  {
    icon: ScanLine,
    title: "Document Digitization",
    text: "A central home for digital documents and their metadata.",
  },
  {
    icon: Database,
    title: "Information Extraction Management",
    text: "Manage entered or imported extraction results as structured records.",
  },
  {
    icon: Tags,
    title: "Document Classification",
    text: "Categories, departments and classifications for every file.",
  },
  {
    icon: Brain,
    title: "Content Understanding",
    text: "A data model ready for richer understanding as the platform grows.",
  },
  {
    icon: Workflow,
    title: "Enterprise Workflow Automation",
    text: "Stages, reviewers and statuses that coordinate the work.",
  },
];

export function TechnologyFoundation() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionLabel>Technology Foundation</SectionLabel>
      <Reveal>
        <h2 className="mt-6 max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
          Positioned for the <span className="text-primary">full document lifecycle</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {foundation.map((f, i) => (
          <Reveal
            key={f.title}
            delay={i * 0.06}
            className={cn(
              "rounded-[2rem] p-6 transition-transform hover:-translate-y-1",
              i === 2
                ? "bg-ember text-primary-foreground"
                : i % 2
                  ? "bg-card text-card-foreground"
                  : "border border-border bg-secondary",
            )}
          >
            <f.icon className="h-6 w-6 text-primary [.bg-ember_&]:text-primary-foreground" />
            <h3 className="mt-10 font-display text-lg font-medium leading-tight">{f.title}</h3>
            <p className="mt-2 text-sm opacity-75">{f.text}</p>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        These areas describe Dokuvera's technical direction. Automated OCR and AI-based extraction
        are not part of the initial release.
      </p>
    </section>
  );
}

const layers = [
  {
    n: "01",
    title: "Presentation Layer",
    tag: "Implemented",
    items: [
      "Document Upload Interfaces",
      "Document Libraries",
      "Information Review",
      "Validation Interfaces",
      "Approval Workflows",
    ],
  },
  {
    n: "02",
    title: "Application & Data Layer",
    tag: "Implemented",
    items: [
      "PHP / Laravel Application Services",
      "SQL Database",
      "Document Metadata",
      "Extracted Information Records",
      "Validation Results",
      "Processing Histories",
    ],
  },
  {
    n: "03",
    title: "Product Capabilities Layer",
    tag: "Product positioning",
    items: [
      "Document Organization",
      "Information Management",
      "Workflow Coordination",
      "Document Governance",
      "Enterprise Automation Positioning",
    ],
  },
];

export function TechnicalArchitecture() {
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel>Technical Architecture</SectionLabel>
        <Reveal>
          <h2 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Three layers, <span className="text-primary">one platform</span>
          </h2>
        </Reveal>
        <div className="mt-14 space-y-4">
          {layers.map((l, i) => (
            <Reveal key={l.n} delay={i * 0.1}>
              <div
                className={cn(
                  "grid gap-6 rounded-[2rem] p-6 sm:p-8 md:grid-cols-[260px_1fr]",
                  i === 2
                    ? "border border-dashed border-primary/60 bg-background"
                    : "border border-border bg-background",
                )}
              >
                <div>
                  <span className="font-display text-sm text-primary">{l.n}</span>
                  <h3 className="mt-2 font-display text-2xl font-medium">{l.title}</h3>
                  <span
                    className={cn(
                      "mt-3 inline-block rounded-full px-3 py-1 text-[11px] uppercase tracking-wider",
                      i === 2
                        ? "border border-primary/60 text-primary"
                        : "bg-primary text-primary-foreground",
                    )}
                  >
                    {l.tag}
                  </span>
                </div>
                <ul className="flex flex-wrap content-center gap-2">
                  {l.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border border-border bg-secondary px-4 py-2 text-sm"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const governance = [
  { icon: FileSearch, title: "Document Governance" },
  { icon: ShieldCheck, title: "Access & Approval Controls" },
  { icon: Users, title: "Traceability & Accountability" },
  { icon: History, title: "Activity Histories" },
  { icon: Lock, title: "Role-Based Permissions" },
  { icon: Archive, title: "Archival Management" },
];

export function EnterpriseGovernance() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <SectionLabel>Enterprise Governance</SectionLabel>
        <Reveal>
          <h2 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-5xl">
            Control and <span className="text-primary">accountability</span> built in
          </h2>
        </Reveal>
        <p className="mt-6 text-muted-foreground">
          Every upload, change, review and approval is recorded, and access is governed by roles you
          define.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {governance.map((g, i) => (
          <Reveal
            key={g.title}
            delay={i * 0.05}
            className="flex items-center gap-4 rounded-3xl bg-card p-5 text-card-foreground"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <g.icon className="h-5 w-5" />
            </span>
            <span className="font-display font-medium">{g.title}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ProductCTA() {
  return (
    <section className="px-3 pb-24 sm:px-4">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-ember px-6 py-20 text-center sm:px-12">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight text-primary-foreground sm:text-6xl">
            Bring every document into one workspace.
          </h2>
        </Reveal>
        <div className="mt-10 flex justify-center">
          <Link to="/" hash="contact">
            <PillInner>Talk to our team</PillInner>
          </Link>
        </div>
      </div>
    </section>
  );
}
