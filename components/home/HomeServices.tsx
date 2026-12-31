"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import * as FaIcon from "react-icons/fa";
import { getServices } from "@/app/actions/services";

const getIcon = (name?: string) =>
  (name && (FaIcon[name as keyof typeof FaIcon] as React.ComponentType<{
    className?: string;
  }>)) ||
  null;

export default function HomeServices() {
  const [services, setServices] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getServices()
      .then(setServices)
      .catch(() => setServices([]))
      .finally(() => setLoaded(true));
  }, []);

  const shown = services.slice(0, 8);

  return (
    <section className="bg-white py-20 sm:py-28 dark:bg-ink-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink dark:text-gold-accent">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-ink dark:text-white">
              Everything you need to launch and grow a digital product.
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-gold-accent hover:text-ink dark:border-white/15 dark:text-white dark:hover:text-gold-accent md:self-auto"
          >
            All services
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Lead card — sets context for the grid */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink-black p-7 text-white sm:col-span-2 lg:row-span-2 lg:col-span-2">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-accent/20 blur-3xl"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-accent/30 bg-gold-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-accent">
                <Sparkles size={12} />
                One team, end to end
              </span>
              <h3 className="mt-6 text-2xl sm:text-3xl font-bold leading-tight">
                Strategy, design, engineering and growth &mdash; under one roof.
              </h3>
              <p className="mt-4 max-w-md text-white/70 leading-relaxed">
                No hand-offs between agencies. The people who scope your
                product are the people who build and scale it.
              </p>
            </div>
            <div className="relative mt-10 flex flex-wrap gap-2">
              {["MVPs", "SaaS platforms", "eCommerce", "AI features", "Redesigns"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/90"
                  >
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>

          {!loaded
            ? [...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-52 animate-pulse rounded-3xl bg-soft dark:bg-white/5"
                />
              ))
            : shown.map((s, i) => {
                const Icon = getIcon(s.icon);
                return (
                  <motion.div
                    key={s.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                  >
                    <Link
                      href={`/service/${s.slug}`}
                      className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-gold-accent/60 hover:shadow-[0_24px_50px_-28px_rgba(11,11,12,0.35)] dark:border-white/10 dark:bg-card-dark"
                    >
                      <div className="mb-6 flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-accent/25 bg-gold-accent/10 text-ink dark:text-gold-accent">
                          {Icon ? (
                            <Icon className="h-5 w-5" />
                          ) : (
                            <Sparkles size={18} />
                          )}
                        </span>
                        <ArrowUpRight
                          size={18}
                          className="text-ink/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink dark:text-white/30 dark:group-hover:text-gold-accent"
                        />
                      </div>
                      <h3 className="text-lg font-semibold leading-snug text-ink dark:text-white">
                        {s.title}
                      </h3>
                      {s.desc && (
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted line-clamp-3 dark:text-white/70">
                          {s.desc}
                        </p>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
        </div>
      </div>
    </section>
  );
}
