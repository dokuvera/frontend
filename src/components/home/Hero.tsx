import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { FileCheck2, Layers } from "lucide-react";
import hero from "@/assets/Hero.png";
import { PillInner } from "@/components/common/PillButton";
import { SectionLabel } from "@/components/common/Reveal";

export function Hero() {
  const reduce = useReducedMotion();
  const float = reduce ? {} : { y: [0, -10, 0] };
  return (
    <section id="top" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-border">
        <img
          src={hero}
          alt="Professional reviewing documents in warm light"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/80 to-background/10" />
        <div className="absolute inset-0 -z-10 bg-glow opacity-60" />
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 pt-32 sm:pt-36 lg:grid-cols-[1.5fr_1fr] lg:pb-16">
          <div>
            <SectionLabel>Intelligent Document Processing</SectionLabel>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-5xl font-light uppercase leading-[0.92] tracking-tight sm:text-7xl lg:text-[5.5rem]"
            >
              Smarter Document Management
              <br />
              <span className="font-semibold italic text-primary">Starts Here.</span>
            </motion.h1>
            <p className="mt-8 max-w-md text-base text-muted-foreground">
              Transform the way your organization manages digital documents. Centralize document
              information, coordinate validation workflows, and streamline reviews through one
              structured platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/product">
                <PillInner>Explore Platform</PillInner>
              </Link>
              <Link to="/" hash="features">
                <PillInner variant="ghost">Discover Features</PillInner>
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-end gap-4 sm:flex-row lg:flex-col lg:items-end">
            <motion.div
              animate={float}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="w-full max-w-xs rounded-3xl bg-card p-5 text-card-foreground"
            >
              <FileCheck2 className="h-6 w-6 text-primary" />
              <p className="mt-6 font-display text-2xl font-semibold leading-tight">
                Validate before you approve
              </p>
              <p className="mt-2 text-sm opacity-70">
                Configurable checks flag missing or inconsistent details.
              </p>
            </motion.div>
            <motion.div
              animate={float}
              transition={{ duration: 7, delay: 1, repeat: Infinity, ease: "easeInOut" }}
              className="w-full max-w-xs rounded-3xl border border-border bg-background/50 p-5 backdrop-blur-md"
            >
              <Layers className="h-6 w-6 text-primary" />
              <p className="mt-6 font-display text-2xl font-semibold leading-tight">
                One structured workspace
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Documents, records and reviews, side by side.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
