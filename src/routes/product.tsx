import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/data/site";
import {
  ProductHero,
  ProductCapabilities,
  ProductWorkflow,
  ProductGovernance,
  ProductRoadmap,
  ProductCTA,
} from "@/components/product/ProductSections";

export const Route = createFileRoute("/product")({
  head: () =>
    seoHead({
      title: "Product Dokuvera",
      description:
        "Explore Dokuvera's document management, information structuring, validation, and approval workspace.",
      path: "/product",
      keywords: "document management, information management, validation, approvals, Dokuvera",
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
