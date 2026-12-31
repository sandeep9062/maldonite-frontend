import { getProductBySlugAction } from "@/app/actions/products";
import ProductDetailClient from "./ProductDetailClient";
import { notFound } from "next/navigation";
import { getProductImageBySlug } from "../productImages";
import { createSeoMetadata, toSeoText } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlugAction(slug);

  if (!product) {
    return createSeoMetadata({
      path: `/products/${slug}`,
      title: "Product Not Found | Maldonite",
      description: "The Maldonite product you requested could not be found.",
      noIndex: true,
    });
  }

  const description = toSeoText(
    product.description || `${product.name} — a software product by Maldonite.`,
    160,
  );
  return createSeoMetadata({
    path: `/products/${product.slug}`,
    title: `${toSeoText(product.name, 48)} | Maldonite`,
    description,
    image: getProductImageBySlug(slug),
    imageAlt: product.name,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlugAction(slug);
  if (!product) {
    notFound();
  }

  // 🖼️ Serve the image from the local public folder, chosen by product slug
  const productWithLocalImage = {
    ...product,
    image: getProductImageBySlug(slug),
  };

  return <ProductDetailClient initialProduct={productWithLocalImage} />;
}
