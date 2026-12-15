import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PillInner({ children, variant = "light" }: { children: ReactNode; variant?: "light" | "orange" | "ghost" }) {
  return (
    <span className={cn(
      "group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-xs font-semibold uppercase tracking-wider transition-transform hover:-translate-y-0.5",
      variant === "light" && "bg-card text-card-foreground",
      variant === "orange" && "bg-primary text-primary-foreground shadow-ember",
      variant === "ghost" && "border border-border text-foreground hover:border-primary",
    )}>
      {children}
      <span className={cn("grid h-8 w-8 place-items-center rounded-full transition-transform group-hover:rotate-45", variant === "orange" ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground")}>
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </span>
  );
}
