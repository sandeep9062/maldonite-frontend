"use client";

import { ArrowRight, Check, Clock, Rocket, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Proposal",
    description:
      "We understand your goals, audience, and budget to prepare a tailored plan with timelines and deliverables.",
    icon: Clock,
  },
  {
    number: "02",
    title: "Design & Wireframing",
    description:
      "Our UI/UX team creates mockups and prototypes for a seamless, pixel-perfect experience across devices.",
    icon: Rocket,
  },
  {
    number: "03",
    title: "Development & Iterations",
    description:
      "Frontend and backend come alive in agile sprints with frequent client feedback loops and transparency.",
    icon: Check,
  },
  {
    number: "04",
    title: "QA & Optimization",
    description:
      "Rigorous testing across browsers and devices. We optimize performance, security, and SEO before go-live.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "We deploy with care, hand over the site, and provide ongoing Care Plan support for growth and stability.",
    icon: ArrowRight,
  },
];

export default function ProcessPageClient() {
  return (
    <main className="bg-white text-gray-900 transition-colors duration-300 dark:bg-darkbg1 dark:text-white">
      {/* Hero */}
      <section
        className="relative overflow-hidden px-4 pt-36 pb-20 text-center sm:px-6 sm:pt-48 sm:pb-24"
      >
        <div className="absolute inset-x-0 top-0 h-[300px] bg-gradient-to-b from-gold/10 to-transparent" />
        <div
          className="pointer-events-none absolute inset-0 text-gray-900 opacity-[0.04] dark:text-white dark:opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold-text backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            Our process
          </span>
          <h1 className="mt-5 font-[var(--font-heading)] text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            How we build<br />
            <span className="text-gold">digital gold.</span>
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-base text-gray-500 dark:text-gray-400 sm:text-lg">
            A proven 5-step process — from first conversation to launch and
            beyond. Transparent, collaborative, no surprises.
          </p>
        </div>
      </section>

      {/* 5-Step grid */}
      <section id="steps" className="scroll-mt-24 px-4 pb-24 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mx-auto mb-6 h-14 w-14 rounded-full border-2 border-gold bg-white flex items-center justify-center text-gold font-[var(--font-heading)] text-2xl font-bold dark:border-gold dark:bg-darkbg2 dark:text-gold">
                  {step.number}
                  <step.icon className="absolute h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-[var(--font-heading)] font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-400 max-w-xs mx-auto leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process CTA */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gold px-6 py-12 text-center sm:py-16">
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-navy/70">
              Ready to start?
            </p>
            <h2 className="mt-3 font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Tell us about your project
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-navy/80 sm:text-base">
              Every project follows this same 5-step process — so you always
              know what to expect and when.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}