import { createFileRoute } from "@tanstack/react-router";
import {
  ProductHero,
  ProductCapabilities,
  ProductWorkflow,
  ProductGovernance,
  ProductRoadmap,
  ProductCTA,
} from "@/components/product/ProductSections";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product — Dokuvera" },
      {
        name: "description",
        content:
          "Bring documents, structured information, validation, and approvals together in one clear workspace with Dokuveras.",
      },
      { property: "og:title", content: "Product — Dokuvera" },
      {
        property: "og:description",
        content:
          "A clearer way to organize documents, manage information, and move reviews forward.",
      },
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
      <ProductCapabilities />
      <ProductWorkflow />
      <ProductGovernance />
      <ProductRoadmap />
      <ProductCTA />
    </>
  );
}
