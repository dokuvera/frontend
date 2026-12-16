import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  BrainCircuit,
  ClipboardCheck,
  FileSearch,
  Files,
  FolderKanban,
  GitBranch,
  History,
  Layers3,
  LockKeyhole,
  Search,
  ShieldCheck,
  UsersRound,
  Workflow,
} from "lucide-react";
import hero from "@/assets/Abstract.png";
import { PillInner } from "@/components/common/PillButton";
import { Reveal, SectionLabel } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const appUrl = "https://app.dokuvera.net/";

export function ProductHero() {
  const reduce = useReducedMotion();
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-border">
        <img
          src={hero}
          alt="Layered pages representing organized business documents"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/25" />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-36 sm:px-10 sm:pt-40 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <SectionLabel>Meet Dokuveras</SectionLabel>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-6 max-w-4xl text-5xl font-light uppercase leading-[0.92] tracking-tight sm:text-7xl lg:text-[5.4rem]"
            >
              Documents in order.{" "}
              <span className="font-semibold italic text-primary">Work in motion.</span>
            </motion.h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Give every file a clear place, every important detail a reliable record, and every
              review a next step. Dokuveras brings document operations together in one shared
              workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={appUrl} target="_blank" rel="noreferrer">
                <PillInner variant="orange">Open Dokuveras</PillInner>
              </a>
              <a
                href="#product-workflow"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                See how it works <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Live workspace · Dokuvera Verify</p>
          </div>
          <Reveal className="rounded-[2rem] border border-border bg-background/75 p-6 backdrop-blur-md sm:p-7">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                One connected flow
              </span>
              <span className="h-2 w-2 rounded-full bg-primary" />
            </div>
            <div className="mt-7 space-y-3">
              {[
                [Files, "Documents", "A dependable home for every file"],
                [ClipboardCheck, "Information", "Details connected to the source"],
                [Workflow, "Reviews", "Clear ownership and next steps"],
              ].map(([Icon, title, text]) => {
                const RowIcon = Icon as typeof Files;
                return (
                  <div
                    key={title as string}
                    className="flex items-center gap-4 rounded-2xl bg-secondary/80 p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                      <RowIcon className="h-5 w-5" />
                    </span>
                    <span>
                      <strong className="block font-display text-sm">{title as string}</strong>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {text as string}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const capabilities = [
  {
    icon: Files,
    title: "A library that stays organized",
    text: "Bring digital documents into a central library. Group files with categories, departments, and useful metadata so teams can find what they need.",
  },
  {
    icon: ClipboardCheck,
    title: "Details tied to their source",
    text: "Keep reference numbers, dates, names, and classifications as structured records alongside the original document.",
  },
  {
    icon: BadgeCheck,
    title: "Validation with context",
    text: "Apply your requirements, record outcomes, and make missing details or inconsistencies visible for the right reviewer.",
  },
  {
    icon: GitBranch,
    title: "Reviews that move forward",
    text: "Set stages, assign reviewers, track approval status, and coordinate corrections without losing the document's history.",
  },
  {
    icon: Search,
    title: "A clearer view of the workload",
    text: "See processing volumes, pending approvals, timelines, and open validation issues in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability built into the work",
    text: "Use role-based access and activity histories to keep ownership and changes clear from intake to archive.",
  },
];

export function ProductCapabilities() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <SectionLabel>More than file storage</SectionLabel>
      <Reveal>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h2 className="max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
            The whole document journey, <span className="text-primary">in view.</span>
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Dokuveras connects the practical work around business documents—organizing them,
            managing the information they carry, and making review easier to follow.
          </p>
        </div>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 0.04}
            className={cn(
              "rounded-[2rem] p-6 sm:p-7",
              i === 1 ? "bg-ember text-primary-foreground" : "border border-border bg-secondary/60",
            )}
          >
            <item.icon
              className={cn("h-6 w-6", i === 1 ? "text-primary-foreground" : "text-primary")}
            />
            <h3 className="mt-10 font-display text-xl font-medium leading-tight">{item.title}</h3>
            <p
              className={cn(
                "mt-3 text-sm leading-relaxed",
                i === 1 ? "text-primary-foreground/80" : "text-muted-foreground",
              )}
            >
              {item.text}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const steps = [
  [
    "01",
    "Bring work together",
    "Upload documents into a central library and give them a clear category, owner, and context.",
  ],
  [
    "02",
    "Record what matters",
    "Enter or import processing results as structured details linked to the original file.",
  ],
  [
    "03",
    "Check and resolve",
    "Review information against your requirements, capture observations, and follow up on gaps.",
  ],
  [
    "04",
    "Review, approve, archive",
    "Move work through the right people and stages, then preserve a searchable activity history.",
  ],
];

export function ProductWorkflow() {
  return (
    <section id="product-workflow" className="bg-secondary/40 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel>A calmer way to process</SectionLabel>
        <Reveal>
          <h2 className="mt-6 max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
            From incoming file to <span className="text-primary">confident decision.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {steps.map(([n, title, text], i) => (
            <Reveal
              key={n}
              delay={i * 0.07}
              className="relative rounded-[2rem] border border-border bg-background p-6 sm:p-7"
            >
              <span className="font-display text-sm text-primary">{n}</span>
              <h3 className="mt-12 font-display text-xl font-medium">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute right-5 top-6 hidden h-4 w-4 text-primary md:block" />
              )}
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Today, processing results are entered or imported by your team. Dokuveras does not yet
          perform automated OCR extraction; reviewers stay in control of the information and
          approvals.
        </p>
      </div>
    </section>
  );
}

const trustPoints = [
  {
    icon: UsersRound,
    title: "Clear responsibility",
    text: "Assign reviewers and define who can access each part of the work.",
  },
  {
    icon: History,
    title: "A complete activity trail",
    text: "Follow changes, review outcomes, and approvals over time.",
  },
  {
    icon: LockKeyhole,
    title: "Governed from the start",
    text: "Keep permissions, archival, and oversight close to the documents.",
  },
  {
    icon: FileSearch,
    title: "Evidence stays connected",
    text: "Keep structured details and decisions linked to the source file.",
  },
];

export function ProductGovernance() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
      <div>
        <SectionLabel>Built for shared responsibility</SectionLabel>
        <Reveal>
          <h2 className="mt-6 text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-5xl">
            Good governance should feel like{" "}
            <span className="text-primary">part of the workflow.</span>
          </h2>
        </Reveal>
        <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
          When documents move between people, clarity matters. Dokuveras keeps access, decisions,
          and progress visible so teams can work with confidence.
        </p>
        <Link
          to="/"
          hash="contact"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          Discuss your workflow <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {trustPoints.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 0.05}
            className="rounded-3xl bg-card p-6 text-card-foreground"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground">
              <p.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-7 font-display font-medium">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-70">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const roadmap = [
  {
    step: "Now",
    title: "Reliable document operations",
    state: "Available",
    text: "Organize files, manage entered or imported information, validate records, coordinate approvals, and retain activity history.",
    icon: FolderKanban,
  },
  {
    step: "Next",
    title: "Assisted document understanding",
    state: "Roadmap",
    text: "Introduce automated OCR, document layout recognition, and intelligent validation to help teams capture and check information at scale.",
    icon: BrainCircuit,
  },
  {
    step: "Further ahead",
    title: "High-volume AI processing",
    state: "Planned direction",
    text: "Explore GPU-accelerated pipelines, model fine-tuning, and semantic search for larger document collections and demanding workloads.",
    icon: Layers3,
  },
];

const aiFoundation = [
  [
    "NVIDIA CV-CUDA",
    "Prepare scanned pages on the GPU: deskew, denoise, binarize, and resize documents for ingestion.",
  ],
  [
    "NVIDIA TAO Toolkit · Metropolis",
    "Fine-tune vision models for layout segmentation, table boundaries, and OCR across varied forms.",
  ],
  [
    "NVIDIA NeMo Framework",
    "Train specialized language models to structure fields such as dates and reference numbers, then check for gaps or inconsistencies.",
  ],
  [
    "NVIDIA NeMo Retriever",
    "Use semantic search and neural reranking to find related records and source passages by meaning.",
  ],
  [
    "NVIDIA NIM + Triton Inference Server",
    "Potential optimized model serving, private deployment, and concurrent pipeline orchestration at scale.",
  ],
];

export function ProductRoadmap() {
  return (
    <section className="bg-secondary/40 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel>Where Dokuveras is heading</SectionLabel>
        <Reveal>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <h2 className="max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-6xl">
              A practical start. <span className="text-primary">An intelligent future.</span>
            </h2>
            <p className="text-muted-foreground">
              We are building from dependable document operations toward assisted understanding and
              higher-volume AI processing. The capabilities below are roadmap direction, not
              features available today.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {roadmap.map((r, i) => (
            <Reveal
              key={r.step}
              delay={i * 0.07}
              className={cn(
                "rounded-[2rem] border p-6 sm:p-7",
                i === 0 ? "border-primary/50 bg-background" : "border-border bg-background/60",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-primary">{r.step}</span>
                <span className="rounded-full border border-border px-3 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                  {r.state}
                </span>
              </div>
              <r.icon className="mt-9 h-6 w-6 text-primary" />
              <h3 className="mt-5 font-display text-xl font-medium">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 rounded-[2rem] border border-border bg-background p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-primary">
                Exploration stack
              </span>
              <h3 className="mt-3 font-display text-2xl font-medium">
                NVIDIA building blocks under consideration
              </h3>
            </div>
            <Blocks className="h-6 w-6 text-primary" />
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            A compact view of the selected technologies for a future document AI pipeline. Each
            would be evaluated as the roadmap advances.
          </p>
          <div className="mt-7 grid gap-3 md:grid-cols-2">
            {aiFoundation.map(([name, text]) => (
              <div key={name} className="rounded-2xl bg-secondary/70 p-4">
                <strong className="font-display text-sm">{name}</strong>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            AI extraction and GPU model training are planned capabilities; they are not part of the
            current release.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ProductCTA() {
  return (
    <section className="px-3 pb-24 pt-8 sm:px-4">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-ember px-6 py-16 text-center sm:px-12 sm:py-20">
        <Reveal>
          <SectionLabel>Start with what you have</SectionLabel>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium uppercase leading-[0.95] tracking-tight text-primary-foreground sm:text-6xl">
            Make document work easier to follow.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
            Bring your files, information, reviews, and approvals into one clearer process.
          </p>
        </Reveal>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={appUrl} target="_blank" rel="noreferrer">
            <PillInner>Open the live workspace</PillInner>
          </a>
          <Link to="/" hash="contact">
            <PillInner variant="ghost">Talk to our team</PillInner>
          </Link>
        </div>
      </div>
    </section>
  );
}
