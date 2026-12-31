"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { Quote } from "lucide-react";
import { getTestimonials } from "@/app/actions/testimonials";

const Avatar = ({ src, name }: { src?: string; name: string }) => {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  if (!src || failed) {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-accent text-sm font-semibold text-ink">
        {initials}
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt={name}
      width={44}
      height={44}
      className="h-11 w-11 rounded-full object-cover"
      onError={() => setFailed(true)}
    />
  );
};

export default function HomeTestimonials() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    getTestimonials()
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  if (items.length === 0) return null;

  // Highest-rated first; one featured quote + a grid of the rest
  const sorted = [...items].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  // The hero already quotes the top-rated review, so lead with the next one.
  const featured = sorted.length > 1 ? sorted[1] : sorted[0];
  const grid = sorted
    .filter((t) => t !== featured && (sorted.length < 6 || t !== sorted[0]))
    .slice(0, 4);
  const avg =
    items.reduce((sum, t) => sum + (Number(t.rating) || 0), 0) / items.length;

  const meta = (t: any) =>
    [t.designation, t.company].filter(Boolean).join(", ") || t.location;

  return (
    <section className="bg-soft py-20 sm:py-28 dark:bg-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink dark:text-gold-accent">
              Client stories
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-ink dark:text-white">
              Don&rsquo;t take our word for it.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <FaStar className="h-5 w-5 text-gold-accent" aria-hidden />
            <p className="text-sm text-ink-muted dark:text-white/70">
              <span className="font-semibold text-ink dark:text-white">
                {avg.toFixed(1)}/5
              </span>{" "}
              average from {items.length} client reviews
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          {/* Featured */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink-black p-8 sm:p-10 text-white"
          >
            <Quote
              aria-hidden
              className="absolute right-8 top-8 h-20 w-20 text-gold-accent/15"
            />
            <blockquote className="relative text-xl sm:text-2xl font-medium leading-relaxed">
              &ldquo;{featured.message}&rdquo;
            </blockquote>
            <figcaption className="relative mt-10 flex items-center gap-4">
              <Avatar src={featured.image} name={featured.name} />
              <div>
                <p className="font-semibold">{featured.name}</p>
                {meta(featured) && (
                  <p className="text-sm text-white/70">{meta(featured)}</p>
                )}
              </div>
            </figcaption>
          </motion.figure>

          {/* Others */}
          <div className="grid gap-4 sm:grid-cols-2">
            {grid.map((t, i) => (
              <motion.figure
                key={t._id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex flex-col justify-between rounded-3xl border border-line bg-white p-6 dark:border-white/10 dark:bg-ink-black"
              >
                <div>
                  <div className="flex gap-0.5">
                    {[...Array(Math.round(t.rating ?? 5))].map((_, s) => (
                      <FaStar key={s} className="h-3.5 w-3.5 text-gold-accent" />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-ink line-clamp-5 dark:text-white">
                    &ldquo;{t.message}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 flex items-center gap-3">
                  <Avatar src={t.image} name={t.name} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink dark:text-white">
                      {t.name}
                    </p>
                    {meta(t) && (
                      <p className="truncate text-xs text-ink-muted dark:text-white/70">
                        {meta(t)}
                      </p>
                    )}
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
