"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getProductImageBySlug } from "./productImages";

interface Product {
  slug: string;
  name: string;
  description: string;
  category: string;
}

// 🖼️ Hybrid: bundled asset (by slug) first, safety net as final fallback
const PRODUCT_FALLBACK = "/images/maldonite.png";

const ProductImage = ({
  slug,
  alt,
  priority,
}: {
  slug: string;
  alt: string;
  priority?: boolean;
}) => {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      src={!failed ? getProductImageBySlug(slug) : PRODUCT_FALLBACK}
      alt={alt}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, 50vw"
      priority={priority}
      onError={() => setFailed(true)}
    />
  );
};

export default function ProductsPageClient({
  products = [],
}: {
  products: Product[];
}) {
  return (
    <>
      <section className="border-b border-border-warm bg-cream dark:border-white/15 dark:bg-black pt-32 pb-14 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-warm dark:text-text-on-dark">
            <span className="h-px w-8 bg-marigold" /> Maldonite{" "}
            <span className="text-marigold">/</span> Products
          </p>
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <h1 className="max-w-4xl font-heading text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-dark dark:text-text-on-dark sm:text-7xl lg:text-[6rem]">
              Useful by <span className="text-marigold">design.</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-warm dark:text-text-on-dark lg:justify-self-end">
              Focused software products built around clear problems, thoughtful
              details, and everyday utility.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white dark:bg-black px-4 py-12 sm:px-6 sm:py-20 md:px-10">
        <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
          {products.map((product, index) => (
            <motion.article
              key={product.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: index * 0.06,
              }}
              viewport={{ once: true }}
              className={`grid overflow-hidden rounded-[28px] border border-border-warm bg-cream dark:border-white/15 dark:bg-dark md:grid-cols-2 ${index % 2 ? "" : ""}`}
            >
              <div
                className={`relative min-h-[240px] overflow-hidden bg-black sm:min-h-[360px] ${index % 2 ? "md:order-2" : ""}`}
              >
                <ProductImage
                  slug={product.slug}
                  alt={product.name}
                  priority={index === 0}
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-warm dark:text-text-on-dark">
                  Product <span className="px-1 text-marigold">/</span>{" "}
                  {product.category}
                </p>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-dark dark:text-text-on-dark sm:text-5xl">
                  {product.name}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-warm dark:text-text-on-dark sm:text-lg">
                  {product.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="rounded-full bg-marigold px-6 py-3 text-sm font-semibold text-dark transition-colors hover:bg-marigold/90"
                  >
                    Explore product
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-full border border-border-warm dark:border-white/15 px-6 py-3 text-sm font-semibold text-dark dark:text-text-on-dark transition-colors hover:border-marigold hover:bg-white"
                  >
                    Book a demo
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
