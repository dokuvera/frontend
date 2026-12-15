import { createFileRoute } from "@tanstack/react-router";
import { ProductHero, TechnologyFoundation, TechnicalArchitecture, EnterpriseGovernance, ProductCTA } from "@/components/product/ProductSections";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product — Dokuvera" },
      { name: "description", content: "Dokuvera's technical foundation, three-layer architecture and enterprise governance for document operations." },
      { property: "og:title", content: "Product — Dokuvera" },
      { property: "og:description", content: "The foundation of intelligent document operations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Product,
});

function Product() {
  return (
    <>
      <ProductHero />
      <TechnologyFoundation />
      <TechnicalArchitecture />
      <EnterpriseGovernance />
      <ProductCTA />
    </>
  );
}
