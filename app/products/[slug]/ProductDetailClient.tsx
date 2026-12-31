"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Layers3,
} from "lucide-react";
import { useEffect, useState } from "react";

import { getProductBySlugAction } from "@/app/actions/products";
import { getProductImageBySlug } from "../productImages";
import { absoluteSiteUrl } from "@/lib/seo";

const PRODUCT_FALLBACK = "/images/maldonite.png";

interface ProductData {
  name: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  tagline?: string;
  features?: string[];
  technologies?: string[];
}

export default function ProductDetailClient({
  initialProduct,
}: {
  initialProduct?: ProductData;
}) {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<ProductData | null>(null);
  const [isLoading, setIsLoading] = useState(!initialProduct);
  const [isError, setIsError] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (initialProduct || !slug) return;

    let active = true;
    getProductBySlugAction(slug)
      .then((data) => {
        if (!active) return;
        if (data) setProduct(data);
        else setIsError(true);
      })
      .catch(() => {
        if (active) setIsError(true);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, initialProduct]);

  const currentProduct = product || initialProduct;

  if (isLoading && !initialProduct) {
    return (
      <main className="min-h-[70vh] bg-cream dark:bg-ink flex items-center justify-center px-6 text-dark dark:text-text-on-dark">
        <div className="flex items-center gap-3 rounded-full border border-border-warm bg-white px-5 py-3 text-sm font-medium dark:bg-black dark:border-white/15">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-marigold border-t-transparent" />
          Loading product details
        </div>
      </main>
    );
  }

  if (isError || !currentProduct) {
    return (
      <main className="min-h-[70vh] bg-cream dark:bg-ink flex flex-col items-center justify-center gap-5 px-6 text-center text-dark dark:text-text-on-dark">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-black/55 dark:text-text-on-dark/60">
          Product unavailable
        </p>
        <h1 className="text-3xl font-bold tracking-tight">We couldn’t find that product.</h1>
        <Link href="/products" className="inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-3 font-semibold text-black transition hover:bg-pale-marigold">
          <ArrowLeft size={17} /> Back to products
        </Link>
      </main>
    );
  }

  const image = imageFailed
    ? PRODUCT_FALLBACK
    : currentProduct.image || getProductImageBySlug(slug);
  const features = currentProduct.features || [];
  const technologies = currentProduct.technologies || [];
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: currentProduct.name,
    description: currentProduct.description,
    applicationCategory: currentProduct.category,
    operatingSystem: "Web",
    url: absoluteSiteUrl(`/products/${currentProduct.slug}`),
    image: absoluteSiteUrl(image),
    publisher: {
      "@type": "Organization",
      name: "Maldonite",
      url: "https://www.maldonite.com",
    },
  };

  return (
    <>
    <script
      id={`product-schema-${currentProduct.slug}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(productSchema).replace(/</g, "\\u003c"),
      }}
    />
    <main className="bg-white text-dark dark:bg-ink dark:text-text-on-dark transition-colors duration-300">
      <section className="bg-cream px-5 pb-12 pt-32 dark:bg-black sm:px-8 sm:pb-16 sm:pt-36 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-sm font-medium text-black/55 dark:text-text-on-dark/65">
            <Link href="/" className="transition hover:text-black dark:hover:text-white">Home</Link>
            <ChevronRight size={15} />
            <Link href="/products" className="transition hover:text-black dark:hover:text-white">Products</Link>
            <ChevronRight size={15} />
            <span className="text-black dark:text-white" aria-current="page">{currentProduct.name}</span>
          </nav>

          <div className="grid items-end gap-9 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="pb-1"
            >
              <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-black/60 dark:text-text-on-dark/65">
                <span className="h-px w-8 bg-marigold" />
                {currentProduct.category}
              </div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                {currentProduct.name}<span className="text-marigold">.</span>
              </h1>
              {currentProduct.tagline && (
                <p className="mt-6 max-w-xl text-xl leading-snug text-black/65 dark:text-text-on-dark/75 sm:text-2xl">
                  {currentProduct.tagline}
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="group inline-flex items-center gap-3 rounded-full bg-marigold px-6 py-3.5 font-semibold text-black transition hover:bg-pale-marigold">
                  Talk to our team
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link href="/products" className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 font-semibold text-black transition hover:bg-white dark:border-white/20 dark:text-white dark:hover:bg-white/10">
                  <ArrowLeft size={17} /> All products
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="relative min-h-[300px] overflow-hidden rounded-[28px] bg-white shadow-[0_18px_50px_rgba(0,0,0,0.10)] dark:bg-black sm:min-h-[390px] lg:min-h-[470px]"
            >
              <Image
                src={image}
                alt={`${currentProduct.name} product preview`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 52vw"
                priority
                onError={() => setImageFailed(true)}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/35 bg-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:bottom-7 sm:left-7">
                <span className="h-2 w-2 rounded-full bg-marigold" />
                Maldonite product
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-black/55 dark:text-text-on-dark/60">
              <span className="h-px w-8 bg-marigold" /> Product overview
            </p>
            <h2 className="max-w-md text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">
              Built to make the everyday work better.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-black/70 dark:text-text-on-dark/80 sm:text-xl sm:leading-9">
              {currentProduct.description}
            </p>
            {features.length > 0 && (
              <div className="mt-10 border-t border-border-warm dark:border-white/15">
                <div className="flex items-center gap-3 py-5">
                  <Layers3 size={19} className="text-marigold" />
                  <h3 className="text-sm font-bold uppercase tracking-[0.16em]">What it brings together</h3>
                </div>
                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {features.map((feature, index) => (
                    <li key={`${feature}-${index}`} className="flex gap-3 border-t border-border-warm py-4 text-base leading-6 text-black/75 dark:border-white/15 dark:text-text-on-dark/80">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pale-marigold text-black dark:bg-marigold">
                        <Check size={13} strokeWidth={2.5} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {technologies.length > 0 && (
        <section className="border-y border-border-warm bg-cream px-5 py-12 dark:border-white/10 dark:bg-black sm:px-8 sm:py-14 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/55 dark:text-text-on-dark/60">Technology</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">The tools behind the product</h2>
            </div>
            <div className="flex max-w-3xl flex-wrap gap-2.5">
              {technologies.map((tech, index) => (
                <span key={`${tech}-${index}`} className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-medium text-black dark:border-white/20 dark:bg-ink dark:text-text-on-dark">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-[28px] bg-black px-7 py-9 text-white dark:bg-white dark:text-black sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-marigold">Have a similar challenge?</p>
            <h2 className="text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Let’s shape the right product for your team.</h2>
          </div>
          <Link href="/contact" className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-marigold px-6 py-3.5 font-semibold text-black transition hover:bg-pale-marigold">
            Start a conversation
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
    </>
  );
}
