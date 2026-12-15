const items = ["Document Management", "Workflow Coordination", "Information Validation", "Enterprise Governance", "Structured Records"];
export function TrustSection() {
  return (
    <section aria-label="Platform pillars" className="mx-auto grid max-w-6xl gap-6 px-6 py-12 md:grid-cols-[200px_1fr] md:items-center">
      <p className="text-xs text-muted-foreground">Built around five pillars of document operations</p>
      <ul className="flex flex-wrap gap-x-10 gap-y-3">
        {items.map((i) => (<li key={i} className="font-display text-lg font-semibold text-muted-foreground/70">{i}</li>))}
      </ul>
    </section>
  );
}
