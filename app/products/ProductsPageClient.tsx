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
    <section className="min-h-screen bg-white dark:bg-darkbg1 pt-28 sm:pt-36 pb-8 sm:pb-10 px-3 sm:px-6 md:px-10 transition-colors duration-300">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-xl sm:text-3xl md:text-4xl font-bold text-center text-navy dark:text-white mb-6 sm:mb-12"
      >
        Our SaaS Products
      </motion.h1>

      {products.map((product, index) => (
        <motion.section
          key={product.slug}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
          viewport={{ once: true }}
          className={`flex flex-col ${
            index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
          } items-center gap-4 sm:gap-10 py-8 sm:py-16 border-t border-gray-200 dark:border-gray-700`}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-full md:w-1/2 h-40 sm:h-64 md:h-96 relative rounded-xl sm:rounded-2xl overflow-hidden shadow-md"
          >
            <ProductImage
              slug={product.slug}
              alt={product.name}
              priority={index === 0}
            />
          </motion.div>

          <div className="w-full md:w-1/2">
            <h3 className="text-lg sm:text-3xl font-semibold text-navy dark:text-white mb-1 sm:mb-2">
              {product.name}
            </h3>
            <p className="text-[11px] sm:text-sm text-gray-500 dark:text-gray-400 mb-2 sm:mb-4 uppercase tracking-wide">
              {product.category}
            </p>
            <p className="text-sm sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4 sm:mb-6">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-4">
              <Link
                href={`/products/${product.slug}`}
                className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-gold text-black text-sm sm:text-base font-medium hover:bg-gold/80 transition"
              >
                Learn More
              </Link>
              <Link
                href="/contact"
                className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border border-gold text-gold text-sm sm:text-base font-medium hover:bg-gold/10 transition"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </motion.section>
      ))}
    </section>
  );
}
