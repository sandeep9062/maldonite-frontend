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
  {
    feature: "ID cards & signage",
    values: [false, "Template", "Custom + flex"],
  },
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
const dollars = (n: number) => new Intl.NumberFormat("en-US").format(n);

/* WhatsApp — matches site-wide float widget (WhatsAppWidget.tsx). */
const WHATSAPP_NUMBER = "919034009062";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Maldonite! I'd like to know more about your website packages and transparent pricing.",
)}`;

const whatsappUrl = (tier: Tier) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Maldonite! I'm interested in the ${tier.name} package (${tier.type}, $${dollars(tier.usd)} / ₹${currency(tier.inr)}). Can you share the details?`,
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
      className="pointer-events-none absolute inset-0 text-dark opacity-[0.035] dark:text-white dark:opacity-[0.04]"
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
        className="mx-auto h-4 w-4 text-[#8A857B] dark:text-white/30"
        strokeWidth={2}
        aria-label="Not included"
      />
    );
  }
  return (
    <span className="text-sm text-[#5A544B] dark:text-text-on-dark/85">{value}</span>
  );
}

/*  Page                                                                   */
/* ---------------------------------------------------------------------- */

export default function PricingPage() {
  return (
    <main className="overflow-hidden bg-white text-dark transition-colors duration-300 dark:bg-black dark:text-text-on-dark">
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-cream px-4 pb-16 pt-28 text-center dark:bg-black sm:px-6 sm:pt-36 md:pb-24">
        {/* Quiet editorial texture, no competing colour effects. */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <DotGrid />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Eyebrow badge */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-dark dark:border-white/15 dark:bg-ink dark:text-text-on-dark">
              <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
              Website packages
            </span>
          </div>

          <h1 className="mx-auto mt-5 max-w-4xl font-heading text-4xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-5xl md:text-6xl">
            Pricing built like the work
            <br />
            <span className="text-[#765616] dark:text-pale-marigold">solid, considered, built to last.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-[#5A544B] dark:text-text-on-dark/80 md:text-lg">
            Three packages, priced in USD with INR equivalents — fifty percent
            advance, the balance on go-live. No hidden charges, ever.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#plans"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-dark transition-colors hover:bg-pale-marigold sm:w-auto"
            >
              Explore packages
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#compare"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-warm px-7 py-3.5 text-sm font-semibold text-dark transition-colors hover:border-gold hover:bg-white dark:border-white/20 dark:text-text-on-dark dark:hover:bg-ink sm:w-auto"
            >
              Compare plans
            </a>
          </div>

          {/* Trust chips */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { icon: ShieldCheck, label: "No hidden charges, ever" },
              { icon: Clock, label: "Delivery committed in writing" },
              { icon: BadgePercent, label: "50% advance, balance on go-live" },
            ].map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-white px-3.5 py-1.5 text-xs font-medium text-[#5A544B] dark:border-white/15 dark:bg-ink dark:text-text-on-dark/80"
              >
                <chip.icon className="h-3.5 w-3.5 text-gold" />
                {chip.label}
              </span>
            ))}
          </div>

          <div className="mt-9">
            <FractureRule />
          </div>
        </div>
      </section>
      {/* ---------------------------------------------------------------- */}
      {/* Pricing cards                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section id="plans" className="scroll-mt-24 px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {TIERS.map((tier) => {
            const isPopular = tier.badge === "popular";
            return (
              <div
                key={tier.key}
                className={`relative flex flex-col rounded-[24px] border p-6 transition-colors duration-300 sm:p-8 ${
                  isPopular
                    ? "border-gold bg-cream ring-1 ring-gold/30 dark:bg-ink"
                    : "border-border-warm bg-white hover:border-gold dark:border-white/15 dark:bg-black"
                }`}
              >
                {tier.badge && (
                  <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-dark">
                    <span className="h-2 w-2 rounded-full bg-dark" />
                    Most popular
                  </span>
                )}

                <h2 className="font-heading text-2xl font-bold text-dark dark:text-text-on-dark">
                  {tier.name}
                </h2>
                <p className="mt-2 text-sm font-medium uppercase tracking-widest text-[#765616] dark:text-pale-marigold">
                  {tier.type}
                </p>

                {/* Price */}
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="font-heading text-5xl font-bold tracking-[-0.04em] text-dark dark:text-text-on-dark">
                    ${dollars(tier.usd)}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-[#5A544B] dark:text-text-on-dark/75">
                  <span>≈ ₹{currency(tier.inr)}</span>
                </div>

                {/* Delivery */}
                <div className="mt-6 flex items-center gap-2 rounded-xl border border-border-warm bg-white px-4 py-2.5 text-sm text-dark dark:border-white/15 dark:bg-black dark:text-text-on-dark">
                  <Clock className="h-4 w-4 shrink-0 text-gold-text dark:text-gold" />
                  Delivery in {tier.delivery}
                </div>

                {/* Bullets */}
                <ul className="mt-7 flex-1 space-y-3">
                  {tier.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-sm text-[#5A544B] dark:text-text-on-dark/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-text dark:text-gold"
                        strokeWidth={3}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs leading-relaxed text-[#5A544B] dark:text-text-on-dark/75">
                  Best suited for: {tier.suitedFor}
                </p>

                {/* CTA — gold stays gold per accent rule */}
                <Link
                  href={whatsappUrl(tier)}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-dark px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink dark:bg-gold dark:text-dark dark:hover:bg-pale-marigold"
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
        className="scroll-mt-24 border-t border-border-warm px-4 py-20 dark:border-white/15 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div>
            <SectionEyebrow>Comprehensive breakdown</SectionEyebrow>
            <h2 className="mt-3 text-center font-heading text-3xl font-bold tracking-tight text-dark dark:text-text-on-dark sm:text-4xl">
              Full feature comparison
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center leading-relaxed text-[#5A544B] dark:text-text-on-dark/75">
              Everything committed to in writing — and delivered before time,
              wherever we can.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[24px] border border-border-warm bg-white dark:border-white/15 dark:bg-ink">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border-warm bg-cream dark:border-white/15 dark:bg-black">
                    <th className="w-56 px-5 py-5 text-sm font-bold uppercase tracking-wider text-[#5A544B] dark:text-text-on-dark/75">
                      Feature
                    </th>
                    {TIERS.map((tier) => (
                      <th
                        key={tier.key}
                        className={`px-5 py-5 text-left ${
                          tier.badge === "popular" ? "bg-pale-marigold/60 dark:bg-gold/10" : ""
                        }`}
                      >
                        <div
                          className={`text-base font-semibold ${
                            tier.badge === "popular"
                              ? "text-[#765616] dark:text-pale-marigold"
                              : "text-dark dark:text-text-on-dark"
                          }`}
                        >
                          {tier.name}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-dark dark:text-gold">
                          ${dollars(tier.usd)}
                          <span className="ml-1.5 font-normal text-[#5A544B] dark:text-text-on-dark/70">
                            ≈ ₹{currency(tier.inr)}
                          </span>
                        </div>
                        {tier.badge && (
                          <div className="mt-1 text-xs font-semibold text-[#765616] dark:text-pale-marigold">
                            Most popular
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border-warm hover:bg-cream/60 dark:border-white/10 dark:hover:bg-black/50">
                    <td className="px-5 py-4 text-sm font-medium text-[#5A544B] dark:text-text-on-dark/75">
                      Website type
                    </td>
                    {TIERS.map((tier) => (
                      <td
                        key={tier.key}
                        className={`px-5 py-4 text-center text-sm text-dark dark:text-text-on-dark ${
                          tier.badge === "popular" ? "bg-pale-marigold/60 dark:bg-gold/10" : ""
                        }`}
                      >
                        {tier.type}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-border-warm hover:bg-cream/60 dark:border-white/10 dark:hover:bg-black/50">
                    <td className="px-5 py-4 text-sm font-medium text-[#5A544B] dark:text-text-on-dark/75">
                      Delivery time
                    </td>
                    {TIERS.map((tier) => (
                      <td
                        key={tier.key}
                        className={`px-5 py-4 text-center text-sm text-dark dark:text-text-on-dark ${
                          tier.badge === "popular" ? "bg-pale-marigold/60 dark:bg-gold/10" : ""
                        }`}
                      >
                        {tier.delivery}
                      </td>
                    ))}
                  </tr>
                  {ROWS.map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-border-warm last:border-0 hover:bg-cream/60 dark:border-white/10 dark:hover:bg-black/50"
                    >
                      <td className="px-5 py-4 text-sm font-medium text-[#5A544B] dark:text-text-on-dark/75">
                        {row.feature}
                      </td>
                      {row.values.map((v, i) => (
                        <td
                          key={TIERS[i].key}
                          className={`px-5 py-4 text-center ${
                            TIERS[i].badge === "popular"
                              ? "bg-pale-marigold/60 dark:bg-gold/10"
                              : ""
                          }`}
                        >
                          <Cell value={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="px-5 py-5 text-sm font-bold uppercase tracking-wider text-[#5A544B] dark:text-text-on-dark/75">
                      Best suited for
                    </td>
                    {TIERS.map((tier) => (
                      <td
                        key={tier.key}
                        className={`px-5 py-5 text-center text-sm font-medium text-dark dark:text-text-on-dark ${
                          tier.badge === "popular" ? "bg-pale-marigold/60 dark:bg-gold/10" : ""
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
              icon: ShieldCheck,
              title: "Care Plan included",
              text: "Free Care Plan on Growth & Scale tiers, so your site keeps working.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="flex items-start gap-4 rounded-2xl border border-border-warm bg-white p-5 dark:border-white/15 dark:bg-ink"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pale-marigold dark:bg-black">
                <f.icon className="h-5 w-5 text-gold-text dark:text-gold" />
              </div>
              <div>
                <p className="font-semibold text-dark dark:text-text-on-dark">
                  {f.title}
                </p>
                <p className="mt-0.5 text-sm text-[#5A544B] dark:text-text-on-dark/75">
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
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] bg-gold px-6 py-12 text-center text-dark sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-dark opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle, currentColor 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-dark/80">
              Not sure yet?
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-dark sm:text-4xl">
              Tell us what your business needs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-dark/90 sm:text-base">
              Every package carries the same promise — no hidden charges,
              delivery committed in writing, and a team that stays until it
              works. Compare the full breakdown above, or send us a message and
              we&apos;ll point you to the right one.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#compare"
                className="inline-flex items-center gap-2 rounded-full bg-dark px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
              >
                Compare all plans
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href={WHATSAPP_URL}
                className="inline-flex items-center gap-2 rounded-full border border-dark/15 bg-white px-6 py-3 text-sm font-semibold text-dark transition-colors hover:bg-cream"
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
