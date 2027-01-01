"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, MapPin, User } from "lucide-react";
import { getProjects } from "@/app/actions/projects";

const FALLBACK = "/images/maldonite.png";

const Cover = ({ src, alt }: { src?: string; alt: string }) => {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      src={!failed && src ? src : FALLBACK}
      alt={alt}
      fill
      sizes="(max-width: 1024px) 100vw, 50vw"
      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      onError={() => setFailed(true)}
    />
  );
};

export default function HomeWork() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch(() => setProjects([]))
      .finally(() => setLoaded(true));
  }, []);

  // The hero already shows the newest three — show the next ones here,
  // falling back to the newest if there aren't enough projects.
  const sorted = [...projects].sort(
    (a, b) =>
      new Date(b.updatedAt || b.createdAt || 0).getTime() -
      new Date(a.updatedAt || a.createdAt || 0).getTime(),
  );
  const rest = sorted.slice(3, 7);
  const shown = rest.length >= 2 ? rest : sorted.slice(0, 4);

  if (loaded && shown.length === 0) return null;

  return (
    <section className="bg-soft py-20 sm:py-28 dark:bg-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink dark:text-gold-accent">
              Selected work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-ink dark:text-white">
              Real products, shipped for real businesses.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-ink-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-black/90 dark:bg-white dark:text-ink dark:hover:bg-white/90 md:self-auto"
          >
            Full portfolio
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {!loaded
            ? [0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/3] animate-pulse rounded-3xl bg-soft dark:bg-white/5"
                />
              ))
            : shown.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                >
                  <Link href={`/projects/${p.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink-black">
                      <Cover src={p.image?.[0]} alt={p.title} />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      {p.type && (
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink backdrop-blur">
                          {p.type}
                        </span>
                      )}
                      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gold-accent text-ink opacity-0 transition-all group-hover:opacity-100">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <div className="mt-5">
                      <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-ink dark:text-white dark:group-hover:text-gold-accent">
                        {p.title}
                      </h3>
                      {p.description && (
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted line-clamp-2 dark:text-white/70">
                          {p.description}
                        </p>
                      )}
                      {(p.clientName || p.place || p.timeDuration) && (
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted dark:text-white/70">
                          {p.clientName && (
                            <span className="inline-flex items-center gap-1.5">
                              <User
                                size={13}
                                className="text-ink dark:text-gold-accent"
                              />
                              {p.clientName}
                            </span>
                          )}
                          {p.place && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin
                                size={13}
                                className="text-ink dark:text-gold-accent"
                              />
                              {p.place}
                            </span>
                          )}
                          {p.timeDuration && (
                            <span className="inline-flex items-center gap-1.5">
                              <Clock
                                size={13}
                                className="text-ink dark:text-gold-accent"
                              />
                              {p.timeDuration}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
