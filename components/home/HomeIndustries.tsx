"use client";

import Link from "next/link";
import {
  Stethoscope,
  ShoppingCart,
  BarChart3,
  Building,
  GraduationCap,
  Plane,
  Truck,
  Rocket,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

// Same industries, timelines and starting prices as /industries.
const industries = [
  { name: "Healthcare", icon: Stethoscope, duration: "6–10 weeks", from: "$8,000" },
  { name: "E-commerce", icon: ShoppingCart, duration: "8–12 weeks", from: "$10,000" },
  { name: "FinTech", icon: BarChart3, duration: "10–14 weeks", from: "$15,000" },
  { name: "Real Estate", icon: Building, duration: "6–9 weeks", from: "$7,000" },
  { name: "Education", icon: GraduationCap, duration: "8–12 weeks", from: "$9,000" },
  { name: "Travel & Hospitality", icon: Plane, duration: "7–11 weeks", from: "$8,500" },
  { name: "Logistics", icon: Truck, duration: "8–12 weeks", from: "$10,000" },
  { name: "Startups & SaaS", icon: Rocket, duration: "8–14 weeks", from: "$12,000" },
];

export default function HomeIndustries() {
  return (
    <section className="bg-white py-20 sm:py-28 dark:bg-ink-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-[1fr_1.7fr]">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink dark:text-gold-accent">
            Industries
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.1] tracking-tight text-ink dark:text-white">
            We know your sector&rsquo;s problems before the first call.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted dark:text-white/70">
            Typical timelines and starting budgets, so you can plan before you
            talk to us.
          </p>
          <Link
            href="/industries"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:underline underline-offset-4 dark:text-gold-accent dark:hover:text-white"
          >
            Explore industries
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 dark:border-white/10 dark:bg-white/10">
          {industries.map(({ name, icon: Icon, duration, from }) => (
            <li key={name}>
              <Link
                href="/industries"
                className="group flex h-full items-center gap-4 bg-white p-5 sm:p-6 transition-colors hover:bg-soft dark:bg-ink-black dark:hover:bg-white/5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line text-ink transition-colors group-hover:border-gold-accent group-hover:bg-gold-accent group-hover:text-ink dark:border-white/10 dark:text-white">
                  <Icon size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink dark:text-white">
                    {name}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-muted dark:text-white/70">
                    {duration} · from {from}
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-ink/30 transition-colors group-hover:text-ink dark:text-white/30 dark:group-hover:text-gold-accent"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
