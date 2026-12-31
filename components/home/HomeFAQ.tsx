"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

// Answers stick to what the site already states (pricing/timelines from
// /industries, stack, locations) — no new promises.
const faqs = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope. As a guide, most industry projects start between $7,000 and $15,000 — see Industries and Pricing for detail, or send an enquiry for a quote based on your needs.",
  },
  {
    q: "How long does it take to build?",
    a: "Typical projects take 6–14 weeks depending on complexity. We agree a timeline with you during discovery, before any build work starts.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We're a remote-first team and work with clients across the U.S., U.K., Canada and UAE.",
  },
  {
    q: "What technology do you use?",
    a: "Mostly Next.js, React and Node.js with MongoDB or PostgreSQL, deployed on modern cloud platforms. For AI features we integrate tools like OpenAI for chatbots, OCR, text-to-speech and automation.",
  },
  {
    q: "Can you improve a product we already have?",
    a: "Yes. We run UI/UX audits and product strategy work, and can take over, redesign or extend an existing codebase.",
  },
];

export default function HomeFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 sm:py-28 dark:bg-ink-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink dark:text-gold-accent">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.1] tracking-tight text-ink dark:text-white">
            Questions, answered.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted dark:text-white/70">
            Can&rsquo;t find what you need? Ask Maldo, our AI assistant, or
            talk to the team.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-ink-black px-5 py-3 text-sm font-semibold text-white hover:bg-ink-black/90 dark:bg-white dark:text-ink dark:hover:bg-white/90"
            >
              Contact us
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/maldo"
              className="inline-flex items-center rounded-xl border border-line px-5 py-3 text-sm font-semibold text-ink hover:border-gold-accent hover:text-ink dark:border-white/15 dark:text-white dark:hover:text-gold-accent"
            >
              Ask Maldo
            </Link>
          </div>
        </div>

        <ul className="divide-y divide-line border-y border-line dark:divide-white/10 dark:border-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-semibold text-ink dark:text-white">
                    {f.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isOpen
                        ? "rotate-45 border-gold-accent bg-gold-accent text-ink"
                        : "border-line text-ink dark:border-white/15 dark:text-white"
                    }`}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-base leading-relaxed text-ink-muted dark:text-white/70">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
