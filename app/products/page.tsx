import { createSeoMetadata } from "@/lib/seo";
import ProductsPageClient from "./ProductsPageClient";
import { getProducts } from "@/app/actions/products";

export const metadata = createSeoMetadata({
  path: "/products",
  title: "SaaS Products & Software | Maldonite",
  description:
    "Explore Maldonite’s software products, including digital tools built for industry-specific workflows and the teams that use them every day.",
});

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsPageClient products={products} />;
}
