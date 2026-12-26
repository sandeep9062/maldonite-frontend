"use client";

import Link from "next/link";
import {
  Check,
  Minus,
  MessageCircle,
  ArrowRight,
  Clock,
  ShieldCheck,
  BadgePercent,
  Sparkles,
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/*  Data — New transparent pricing: $3k / $8k POPULAR / $15k             */
/* ---------------------------------------------------------------------- */

type Tier = {
  key: string;
  name: string;
  type: string;
  badge?: "popular";
  usd: number;
  inr: number;
  delivery: string;
  suitedFor: string;
  bullets: string[];
};

const TIERS: Tier[] = [
  {
    key: "starter",
    name: "Starter",
    type: "Static website",
    usd: 3000,
    inr: 249999,
    delivery: "5–7 working days",
    suitedFor: "New shops & local businesses",
    bullets: [
      "3–5 page static website",
      "Fully responsive, mobile-ready",
      "Starter logo",
      "WhatsApp, call & map buttons",
      "Basic on-page SEO",
    ],
  },
  {
    key: "growth",
    name: "Growth",
    type: "Dynamic website",
    badge: "popular",
    usd: 8000,
    inr: 699999,
    delivery: "10–12 working days",
    suitedFor: "Growing brands & services",
    bullets: [
      "Up to 10 page dynamic website",
      "Google Business Profile setup",
      "Custom branding kit",
      "WhatsApp lead alerts",
      "Website analytics",
      "3 months Care Plan free",
    ],
  },
  {
    key: "scale",
    name: "Scale",
    type: "Enterprise platform",
    usd: 15000,
    inr: 1299999,
    delivery: "15–18 working days",
    suitedFor: "Ordering, bookings & SaaS",
    bullets: [
      "Fully dynamic platform, as per need",
      "Complete identity system",
      "Self-update admin panel",
      "Online booking & payments",
      "WhatsApp lead alerts + analytics",
      "12 months Care Plan free",
    ],
  },
];

type Cell = string | boolean;

type Row = {
  feature: string;
  values: [Cell, Cell, Cell];
};

const ROWS: Row[] = [
  {
    feature: "Pages",
    values: ["3–5", "Up to 10", "As per need"],
  },
  { feature: "Revisions", values: ["2", "5", "Unlimited"] },
  {
    feature: "Logo",
    values: ["Starter", "Custom kit", "Full identity system"],
  },
  { feature: "Visiting card", values: [false, true, true] },
  { feature: "ID cards & signage", values: [false, "Template", "Custom + flex"] },
  { feature: "Invoice/quotation & social kit", values: [false, false, true] },
  { feature: "WhatsApp, call & map buttons", values: [true, true, true] },
  { feature: "On-page SEO", values: ["Basic", "Full", "Full + technical"] },
  { feature: "Google Business Profile", values: [false, true, true] },
  { feature: "WhatsApp lead alerts", values: [false, true, true] },
  { feature: "Website analytics", values: [false, true, true] },
  { feature: "Self-update panel", values: [false, false, true] },
  { feature: "Online booking", values: [false, false, true] },
  { feature: "Care Plan free", values: [false, "3 months", "12 months"] },
];

const currency = (n: number) => new Intl.NumberFormat("en-IN").format(n);

const USD_RATE = 83;
const usd = (n: number) =>
  `US$ ${Math.round(n / USD_RATE).toLocaleString("en-US")}`;

/* WhatsApp — matches site-wide float widget (WhatsAppWidget.tsx). */
const WHATSAPP_NUMBER = "919034009062";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Maldonite! I'd like to know more about your website packages and transparent pricing."
)}`;

const whatsappUrl = (tier: Tier) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Maldonite! I'm interested in the ${tier.name} package (${tier.type}, $${tier.usd} / ₹${currency(tier.inr)}). Can you share the details?`
  )}`;

type Cell = string | boolean;

type Row = {
  feature: string;
  values: [Cell, Cell, Cell, Cell];
};

const ROWS: Row[] = [
  {
    feature: "Pages",
    values: ["3–5", "Up to 7", "As per need", "As per need"],
  },
  { feature: "Revisions", values: ["2", "3", "5", "8"] },
  {
    feature: "Logo",
    values: ["Starter", "Starter", "Custom kit", "Custom kit"],
  },
  {
    feature: "Tagline, letterhead, founder story",
    values: [false, false, true, true],
  },
  { feature: "Visiting card", values: [false, true, true, true] },
  {
    feature: "ID cards & signage",
    values: [false, false, "Template + 1", "Custom + flex/banner"],
  },
  {
    feature: "Invoice/quotation & social kit",
    values: [false, false, false, true],
  },
  { feature: "WhatsApp, call & map buttons", values: [true, true, true, true] },
  { feature: "On-page SEO", values: ["Basic", "Full", "Full", "Full"] },
  { feature: "Google Business Profile", values: [false, true, true, true] },
  { feature: "WhatsApp lead alerts", values: [false, false, true, true] },
  { feature: "Website analytics", values: [false, false, true, true] },
  { feature: "Self-update panel", values: [false, false, false, true] },
  { feature: "Online booking", values: [false, false, false, true] },
  {
    feature: "Care Plan free",
    values: [false, false, "3 months", "12 months"],
  },
];

const currency = (n: number) => new Intl.NumberFormat("en-IN").format(n);

// Approximate USD equivalent — rate locked for pricing page display only.
// (metadata promises "priced in INR with short USD equivalents").
const USD_RATE = 83;
const usd = (n: number) =>
  `US$ ${Math.round(n / USD_RATE).toLocaleString("en-US")}`;



/* ---------------------------------------------------------------------- */
/*  WhatsApp links                                                         */
/*  Number below matches the site-wide float widget (WhatsAppWidget.tsx). */
/* ---------------------------------------------------------------------- */

const WHATSAPP_NUMBER = "919034009062";

// Generic pricing inquiry — used by the bottom "WhatsApp us" CTA.
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Maldonite! I'd like to know more about your website packages and pricing.",
)}`;

// Per-package pre-filled message — each card's "Get started" button opens
// WhatsApp with the specific package name so our team can quote accurately.
const whatsappUrl = (tier: Tier) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Maldonite! I'd like to know more about the ${tier.name} package (${tier.type}, ₹${currency(tier.price)} + GST）. Can you share the details?`,
  )}`;

/* ---------------------------------------------------------------------- */
/*  Small building blocks                                                 */
/* ---------------------------------------------------------------------- */

function FractureRule() {
  // A thin, cracked divider line — a nod to the fracture pattern left when
  // a gold-bismuth casting is broken out of its mould.
  return (
    <svg
      viewBox="0 0 640 16"
      className="mx-auto h-4 w-40 text-gold"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 8 L120 8 L138 2 L156 14 L180 8 L640 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Eyebrow label:  [— gold rule —] CAPS LABEL [— gold rule —] */
function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text dark:text-gold">
        {children}
      </span>
      <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
    </div>
  );
}

/* Ambient dot-grid background, used behind heroes (same as Careers page). */
function DotGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 text-gray-900 opacity-[0.04] dark:text-white dark:opacity-[0.05]"
      style={{
        backgroundImage:
          "radial-gradient(circle, currentColor 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    />
  );
}

function Cell({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <Check
        className="mx-auto h-4 w-4 text-gold"
        strokeWidth={2.5}
        aria-label="Included"
      />
    );
  }
  if (value === false) {
    return (
      <Minus
        className="mx-auto h-4 w-4 text-gray-300 dark:text-white/20"
        strokeWidth={2}
        aria-label="Not included"
      />
    );
  }
  return (
    <span className="text-sm text-gray-600 dark:text-white/80">{value}</span>
  );
}

/*  Page                                                                   */
/* ---------------------------------------------------------------------- */

export default function PricingPage() {
  return (
    <main className="overflow-hidden bg-white text-gray-900 transition-colors duration-300 dark:bg-darkbg1 dark:text-white">
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden px-4 pb-16 pt-28 text-center sm:px-6 sm:pt-36 md:pb-24">
        {/* Ambient background — gold wash, floating orbs, dot grid */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-gold/10 to-transparent" />
          <div
            className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-accent-blue/10 blur-3xl"
          />
          <div
            className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
          />
          <DotGrid />
        </div>

        <div
          className="relative z-10 mx-auto max-w-4xl"
        >
          {/* Eyebrow badge */}
          <div
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold-text backdrop-blur-sm shadow-lg shadow-gold/5 dark:text-gold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
              Website packages
            </span>
          </div>

          <h1
            className="mx-auto mt-5 max-w-3xl font-[var(--font-heading)] text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            Pricing built like the work
            <br />
            <span>solid, considered, built to last.</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-xl text-balance text-base text-gray-500 dark:text-gray-400 md:text-lg"
          >
            Four packages, priced in INR with short USD equivalents — fifty
            percent advance, the balance on go-live. No hidden charges, ever.
          </p>

          {/* CTAs */}
          <div
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="#plans"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-gold/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold/90 hover:shadow-xl hover:shadow-gold/30 sm:w-auto"
            >
              Explore packages
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#compare"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 px-7 py-3.5 text-sm font-semibold text-gold-text transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold/10 dark:text-gold sm:w-auto"
            >
              Compare plans
            </a>
          </div>

          {/* Trust chips */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {[
              { icon: ShieldCheck, label: "No hidden charges, ever" },
              { icon: Clock, label: "Delivery committed in writing" },
              { icon: BadgePercent, label: "50% advance, balance on go-live" },
            ].map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-gray-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300"
              >
                <chip.icon className="h-3.5 w-3.5 text-gold" />
                {chip.label}
              </span>
            ))}
          </div>

          <div
            className="mt-9"
          >
            <FractureRule />
          </div>
        </div>
      </section>
      {/* ---------------------------------------------------------------- */}
      {/* Pricing cards                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section id="plans" className="scroll-mt-24 px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-1 lg:grid-cols-3">
          {TIERS.map((tier) => {
            const isPopular = tier.badge === "popular";
            return (
              <div
                key={tier.key}
                className={`relative flex flex-col rounded-3xl border p-8 transition-shadow duration-300 ${
                  isPopular
                    ? "border-accent-blue/50 bg-gradient-to-b from-accent-blue/[0.08] to-transparent shadow-2xl shadow-accent-blue/15 ring-1 ring-accent-blue/40 xl:-translate-y-3 xl:scale-[1.04]"
                    : "border-gray-800/50 bg-white/[0.03] hover:border-accent-blue/40 hover:shadow-lg hover:shadow-accent-blue/20"
                }`}
              >
                {tier.badge && (
                  <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-blue/40 bg-accent-blue/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-accent-blue">
                    <span className="h-2 w-2 rounded-full bg-accent-blue animate-pulse" />
                    Most popular
                  </span>
                )}

                <h2 className="text-2xl font-[var(--font-heading)] font-bold text-white">
                  {tier.name}
                </h2>
                <p className="mt-2 text-sm uppercase tracking-widest text-accent-blue/70 font-medium">
                  {tier.type}
                </p>

                {/* Price */}
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="font-[var(--font-heading)] text-5xl font-extrabold tracking-tight text-white">
                    ${tier.usd}
                  </span>
                  <span className="text-sm text-accent-blue">/mo</span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                  <span>≈ ₹{currency(tier.inr)}</span>
                </div>

                {/* Delivery */}
                <div className="mt-6 flex items-center gap-2 rounded-xl border border-gray-700/50 bg-gray-900/40 px-4 py-2.5 text-sm text-gray-300">
                  <Clock className="h-4 w-4 shrink-0 text-accent-blue" />
                  Delivery in {tier.delivery}
                </div>

                {/* Bullets */}
                <ul className="mt-7 flex-1 space-y-3">
                  {tier.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" strokeWidth={3} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs text-gray-500">
                  Best suited for {tier.suitedFor.toLowerCase()}
                </p>

                {/* CTA — gold stays gold per accent rule */}
                <Link
                  href={whatsappUrl(tier)}
                  className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-lg shadow-gold/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold/90 hover:shadow-xl hover:shadow-gold/30`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Get started
                </Link>
              </div>
            );
          })}
        </div>
      </section>
      {/* ---------------------------------------------------------------- */}
      {/* Full comparison table                                            */}
      {/* ---------------------------------------------------------------- */}
      <section
        id="compare"
        className="scroll-mt-24 border-t border-gray-800/50 px-4 py-20 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div
          >
            <SectionEyebrow>Comprehensive breakdown</SectionEyebrow>
            <h2 className="mt-3 text-center font-[var(--font-heading)] text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              Full feature comparison
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-gray-400">
              Everything committed to in writing — and delivered before time,
              wherever we can.
            </p>
          </div>

          <div
            className="mt-10 overflow-hidden rounded-3xl border border-gray-800/50 bg-gray-900/[0.3] shadow-xl"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-800/50 bg-gray-900/[0.2]">
                    <th className="w-56 px-5 py-5 text-sm font-bold uppercase tracking-wider text-gray-400">
                      Feature
                    </th>
                    {TIERS.map((tier) => (
                      <th
                        key={tier.key}
                        className={`px-5 py-5 text-left ${
                          tier.badge === "popular"
                            ? "bg-accent-blue/10"
                            : ""
                        }`}
                      >
                        <div
                          className={`text-base font-semibold ${
                            tier.badge === "popular"
                              ? "text-accent-blue"
                              : "text-white"
                          }`}
                        >
                          {tier.name}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-accent-blue">
                          ${tier.usd}
                          <span className="ml-1.5 font-normal text-gray-500">
                            ≈ ₹{currency(tier.inr)}
                          </span>
                        </div>
                        {tier.badge && (
                          <div className="mt-1 text-xs font-semibold text-accent-blue">
                            Most popular
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-800/30 hover:bg-gray-800/30">
                    <td className="px-5 py-4 text-sm font-medium text-gray-400">
                      Website type
                    </td>
                    {TIERS.map((tier) => (
                      <td
                        key={tier.key}
                        className={`px-5 py-4 text-center text-sm text-gray-300 ${
                          tier.badge === "popular"
                            ? "bg-accent-blue/10"
                            : ""
                        }`}
                      >
                        {tier.type}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-800/30 hover:bg-gray-800/30">
                    <td className="px-5 py-4 text-sm font-medium text-gray-400">
                      Delivery time
                    </td>
                    {TIERS.map((tier) => (
                      <td
                        key={tier.key}
                        className={`px-5 py-4 text-center text-sm text-gray-300 ${
                          tier.badge === "popular"
                            ? "bg-accent-blue/10"
                            : ""
                        }`}
                      >
                        {tier.delivery}
                      </td>
                    ))}
                  </tr>
                  {ROWS.map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-gray-800/30 last:border-0 hover:bg-gray-800/30"
                    >
                      <td className="px-5 py-4 text-sm font-medium text-gray-400">
                        {row.feature}
                      </td>
                      {row.values.map((v, i) => (
                        <td
                          key={TIERS[i].key}
                          className={`px-5 py-4 text-center ${
                            TIERS[i].badge === "popular"
                              ? "bg-accent-blue/10"
                              : ""
                          }`}
                        >
                          <Cell value={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="px-5 py-5 text-sm font-bold uppercase tracking-wider text-gray-400">
                      Best suited for
                    </td>
                    {TIERS.map((tier) => (
                      <td
                        key={tier.key}
                        className={`px-5 py-5 text-center text-sm font-medium text-gray-300 ${
                          tier.badge === "popular"
                            ? "bg-accent-blue/10"
                            : ""
                        }`}
                      >
                        {tier.suitedFor}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      {/* ---------------------------------------------------------------- */}
      {/* Trust strip                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Transparent pricing",
              text: "No hidden charges. What you see is what you pay.",
            },
            {
              icon: Clock,
              title: "Delivery committed in writing",
              text: "Every deadline put on paper and honoured, mostly ahead of time.",
            },
            {
              icon: Sparkles,
              title: "Care Plan included",
              text: "Free Care Plan on Growth & Scale tiers, so your site keeps working.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="flex items-start gap-4 rounded-2xl border border-gray-800/50 bg-gray-900/[0.3] p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10">
                <f.icon className="h-5 w-5 text-accent-blue" />
              </div>
              <div>
                <p className="font-semibold text-white">
                  {f.title}
                </p>
                <p className="mt-0.5 text-sm text-gray-400">
                  {f.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* ---------------------------------------------------------------- */}
      {/* Guidance CTA — gold panel */}
      {/* ---------------------------------------------------------------- */}
      <section className="px-4 pb-20 pt-16 sm:px-6">
        <div
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gold px-6 py-12 text-center sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-navy opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle, currentColor 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-navy/70">
              Not sure yet?
            </p>
            <h2 className="mt-3 font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Tell us what your business needs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-navy/80 sm:text-base">
              Every package carries the same promise — no hidden charges,
              delivery committed in writing, and a team that stays until it
              works. Compare the full breakdown above, or send us a message and
              we&apos;ll point you to the right one.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#compare"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105"
              >
                Compare all plans
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href={WHATSAPP_URL}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow-md transition-transform duration-300 hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
