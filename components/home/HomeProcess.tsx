"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  PenTool,
  Code2,
  Rocket,
  CalendarCheck,
  Eye,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    icon: Compass,
    title: "Discover",
    desc: "We dig into your goals, users and constraints, then agree scope, timeline and budget.",
  },
  {
    icon: PenTool,
    title: "Design",
    desc: "Flows and interfaces you can click through and sign off before any code is written.",
  },
  {
    icon: Code2,
    title: "Build",
    desc: "Short sprints with working software at the end of each one — no black box.",
  },
  {
    icon: Rocket,
    title: "Launch & grow",
    desc: "We ship, monitor and keep improving with SEO, analytics and new features.",
  },
];

const promises = [
  {
    icon: CalendarCheck,
    title: "Weekly progress",
    desc: "Regular updates and demos, so you always know where things stand.",
  },
  {
    icon: Eye,
    title: "Full transparency",
    desc: "Shared boards and real-time reporting — you see what we see.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    desc: "Secure, scalable architecture that doesn't need rebuilding at 10× users.",
  },
];

export default function HomeProcess() {
  return (
    <section className="relative overflow-hidden bg-ink-black py-20 sm:py-28 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-gold-accent/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-accent">
              How we work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight">
              A clear path from idea to launch.
            </h2>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-white/70 lg:max-w-md lg:justify-self-end">
            Four stages, agreed up front. You know what happens next, what it
            costs and when you&rsquo;ll see it.
          </p>
        </div>

        {/* Steps */}
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-3xl border border-white/10 bg-card-dark p-6 transition-colors hover:border-gold-accent/40"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-accent text-ink">
                  <Icon size={20} />
                </span>
                <span className="text-4xl font-bold text-white/15 [font-family:var(--font-heading)]">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>
            </motion.li>
          ))}
        </ol>

        {/* Promises */}
        <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
          {promises.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4 bg-card-dark p-6">
              <Icon size={20} className="mt-0.5 shrink-0 text-gold-accent" />
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link
            href="/quote"
            className="group inline-flex items-center gap-2 rounded-xl bg-gold-accent px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(232,174,44,0.8)] transition-all hover:-translate-y-0.5 hover:bg-gold-accent/90"
          >
            Start with a free quote
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-semibold text-white underline-offset-4 hover:text-gold-accent hover:underline"
          >
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
