"use client";

import Link from "next/link";
import {
  Stethoscope,
  ShoppingCart,
  GraduationCap,
  Building,
  Plane,
  Truck,
  Rocket,
  BarChart3,
} from "lucide-react";

const industries = [
  {
    name: "Healthcare",
    category: "Health & Wellness",
    icon: Stethoscope,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
    description:
      "HIPAA-compliant patient portals, telemedicine platforms, and clinic management systems built for care providers.",
    duration: "6–10 weeks",
    pricing: "Starting from $8,000",
  },
  {
    name: "E-commerce",
    category: "Retail & Commerce",
    icon: ShoppingCart,
    color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    description:
      "Conversion-focused online stores with inventory, payments, and order management — built to scale sales.",
    duration: "8–12 weeks",
    pricing: "Starting from $10,000",
  },
  {
    name: "FinTech",
    category: "Financial Services",
    icon: BarChart3,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    description:
      "Secure financial dashboards, payment gateways, and banking tools with enterprise-grade encryption.",
    duration: "10–14 weeks",
    pricing: "Starting from $15,000",
  },
  {
    name: "Real Estate",
    category: "Property",
    icon: Building,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    description:
      "Property listing platforms, virtual tours, and CRM tools for agents, brokers, and developers.",
    duration: "6–9 weeks",
    pricing: "Starting from $7,000",
  },
  {
    name: "Education",
    category: "EdTech",
    icon: GraduationCap,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    description:
      "Learning management systems, course marketplaces, and student portals for institutions and educators.",
    duration: "8–12 weeks",
    pricing: "Starting from $9,000",
  },
  {
    name: "Travel & Hospitality",
    category: "Travel",
    icon: Plane,
    color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400",
    description:
      "Booking engines, itinerary planners, and hospitality management systems for hotels and travel brands.",
    duration: "7–11 weeks",
    pricing: "Starting from $8,500",
  },
  {
    name: "Logistics",
    category: "Supply Chain",
    icon: Truck,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    description:
      "Fleet tracking, warehouse management, and route optimization platforms for logistics operators.",
    duration: "8–12 weeks",
    pricing: "Starting from $10,000",
  },
  {
    name: "Startups & SaaS",
    category: "Technology",
    icon: Rocket,
    color: "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
    description:
      "MVP development, SaaS platforms, and scalable architecture for early-stage and growth-stage startups.",
    duration: "8–14 weeks",
    pricing: "Starting from $12,000",
  },
];

export default function IndustriesPageClient() {
  return (
    <main className="bg-white text-gray-900 transition-colors duration-300 dark:bg-darkbg1 dark:text-white">
      {/* Hero */}
      <section
        className="relative overflow-hidden px-4 pt-36 pb-20 text-center sm:px-6 sm:pt-48 sm:pb-24"
      >
        <div className="absolute inset-x-0 top-0 h-[300px] bg-gradient-to-b from-gold/10 to-transparent" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold-text backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            Industries
          </span>
          <h1 className="mt-5 font-[var(--font-heading)] text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Industries<br />
            <span className="text-gold">we serve.</span>
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-base text-gray-500 dark:text-gray-400 sm:text-lg">
            From startups to enterprises, Maldonite builds industry-specific
            digital solutions that drive growth and efficiency.
          </p>
        </div>
      </section>

      {/* Industry grid */}
      <section id="industries" className="scroll-mt-24 px-4 pb-24 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-[var(--font-heading)] text-3xl font-extrabold tracking-tight sm:text-4xl">
            Our industry expertise
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industries.map((ind) => (
              <Link
                key={ind.name}
                href="#"
                className="group relative flex flex-col rounded-3xl border border-gray-200 bg-white p-8 hover:border-accent-blue/50 hover:shadow-xl hover:shadow-accent-blue/10 transition-all duration-300 dark:border-white/10 dark:bg-darkbg2"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl {ind.color}">
                  <ind.icon size={24} />
                </div>
                <h3 className="text-xl font-[var(--font-heading)] font-bold text-white group-hover:text-gold transition-colors">
                  {ind.name}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-400 font-medium">
                  {ind.category}
                </p>
                <p className="mt-4 flex-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {ind.description}
                </p>
                <div className="mt-6 pt-6 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-medium text-accent-blue">
                    {ind.duration}
                  </div>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {ind.pricing}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gold px-6 py-12 text-center sm:py-16">
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-navy/70">
              Your industry here?
            </p>
            <h2 className="mt-3 font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Let&apos;s build for your sector
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-navy/80 sm:text-base">
              Even if your industry isn&apos;t listed, we&apos;ll craft a custom
              digital solution tailored to your business needs.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105"
              >
                Get a Quote
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}