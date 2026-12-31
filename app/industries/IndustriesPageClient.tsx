"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  GraduationCap,
  HeartPulse,
  Plane,
  Rocket,
  ShoppingBag,
  Truck,
  WalletCards,
} from "lucide-react";

const industries = [
  {
    name: "Healthcare",
    number: "01",
    icon: HeartPulse,
    description:
      "Make the path through care easier to navigate—for patients, practitioners, and the teams behind every visit.",
    focus: ["Patient portals", "Care operations", "Telehealth"],
  },
  {
    name: "Commerce",
    number: "02",
    icon: ShoppingBag,
    description:
      "Connect product discovery, checkout, fulfilment, and customer care in one experience built for repeat business.",
    focus: ["Digital storefronts", "Checkout flows", "Inventory"],
  },
  {
    name: "Financial services",
    number: "03",
    icon: WalletCards,
    description:
      "Turn complex financial workflows into clear, dependable tools people can understand and use with confidence.",
    focus: ["Client onboarding", "Dashboards", "Workflow tools"],
  },
  {
    name: "Real estate",
    number: "04",
    icon: Building2,
    description:
      "Help people move from browsing to decision with better property discovery and more connected operations.",
    focus: ["Property search", "Agent workspaces", "Lead journeys"],
  },
  {
    name: "Education",
    number: "05",
    icon: GraduationCap,
    description:
      "Give learners and educators a more useful digital home for courses, progress, and the work around learning.",
    focus: ["Learning platforms", "Enrollment", "Student systems"],
  },
  {
    name: "Travel & hospitality",
    number: "06",
    icon: Plane,
    description:
      "Make planning and booking feel effortless, while giving operators a clearer view of what happens next.",
    focus: ["Booking journeys", "Guest services", "Itineraries"],
  },
  {
    name: "Logistics",
    number: "07",
    icon: Truck,
    description:
      "Bring movement, inventory, and decisions into focus with tools that make day-to-day operations easier to act on.",
    focus: ["Shipment visibility", "Fleet tools", "Operations"],
  },
  {
    name: "Startups & SaaS",
    number: "08",
    icon: Rocket,
    description:
      "Find the smallest useful version of your idea, then build a foundation that can grow with the product.",
    focus: ["MVPs", "SaaS products", "Product foundations"],
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the work",
    text: "We get close to the people, process, and constraints behind the brief before choosing a solution.",
  },
  {
    number: "02",
    title: "Shape the right thing",
    text: "We turn the opportunity into a focused scope, clear priorities, and an experience people can follow.",
  },
  {
    number: "03",
    title: "Build for what’s next",
    text: "We deliver a practical first release with room for the product and the business to evolve.",
  },
];

export default function IndustriesPageClient() {
  return (
    <main className="overflow-hidden bg-white text-dark dark:bg-black dark:text-text-on-dark">
      <section className="relative border-b border-border-warm bg-cream px-5 pb-16 pt-32 dark:border-white/10 dark:bg-ink sm:px-8 sm:pb-20 sm:pt-40 lg:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-16">
          <div>
            <div className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#000000] dark:text-text-on-dark/75">
              <span className="h-px w-8 bg-gold" />
              Who we build for
            </div>
            <h1 className="max-w-5xl font-heading text-5xl font-bold leading-[0.96] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Industry is context.
              <br />
              <span className="text-[#000000] dark:text-pale-marigold">
                Better work is the goal.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#000000] dark:text-text-on-dark/80 sm:text-xl">
              Every sector has its own language, friction, and pace. We learn
              what makes yours different, then build the digital tools that
              move it forward.
            </p>
          </div>

          <div className="rounded-[24px] border border-border-warm bg-white p-6 dark:border-white/15 dark:bg-black sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#000000] dark:text-text-on-dark/70">
              Our starting point
            </p>
            <p className="mt-4 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              Not an industry template. Your real-world problem.
            </p>
            <Link
              href="#sectors"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-dark transition hover:text-[#000000] dark:text-text-on-dark dark:hover:text-pale-marigold"
            >
              Explore the sectors <ArrowDownRight size={17} className="text-gold-text dark:text-gold" />
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-14 flex max-w-7xl flex-wrap gap-x-8 gap-y-3 border-t border-border-warm pt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#000000] dark:border-white/15 dark:text-text-on-dark/70 sm:mt-20">
          <span>Digital products</span><span className="text-gold">/</span>
          <span>Business platforms</span><span className="text-gold">/</span>
          <span>Automation & integrations</span>
        </div>
      </section>

      <section id="sectors" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#000000] dark:text-pale-marigold">Where we can help</p>
              <h2 className="font-heading text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Different worlds, shared ambition.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[#000000] dark:text-text-on-dark/75 sm:text-base">
              From customer-facing experiences to the systems that keep a team
              moving, we work across the full product journey.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <article
                  key={industry.number}
                  className="group flex min-h-[330px] flex-col rounded-[20px] border border-border-warm bg-white p-5 transition-colors hover:border-gold dark:border-white/15 dark:bg-ink dark:hover:border-gold sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pale-marigold text-dark dark:bg-black dark:text-gold">
                      <Icon size={21} strokeWidth={1.8} />
                    </span>
                    <span className="font-heading text-sm font-bold tracking-wide text-[#6B7280] dark:text-text-on-dark/45">
                      {industry.number}
                    </span>
                  </div>
                  <h3 className="mt-8 font-heading text-xl font-bold tracking-tight sm:text-2xl">
                    {industry.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#000000] dark:text-text-on-dark/75">
                    {industry.description}
                  </p>
                  <div className="mt-5 border-t border-border-warm pt-4 dark:border-white/15">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#000000] dark:text-pale-marigold">
                      Potential focus
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {industry.focus.map((item) => (
                        <span key={item} className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-medium text-[#000000] dark:bg-black dark:text-text-on-dark/80">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href="/quote"
                    aria-label={`Discuss a ${industry.name} project`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-dark transition-colors group-hover:text-[#000000] dark:text-text-on-dark dark:group-hover:text-pale-marigold"
                  >
                    Discuss a project <ArrowRight size={15} className="text-gold-text transition-transform group-hover:translate-x-1 dark:text-gold" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-16 dark:bg-ink sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#000000] dark:text-pale-marigold">How we get there</p>
            <h2 className="font-heading text-3xl font-bold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Good technology starts with good questions.
            </h2>
          </div>
          <div className="grid gap-8 border-t border-border-warm dark:border-white/15 md:grid-cols-3 md:gap-6">
            {approach.map((step) => (
              <div key={step.number} className="pt-5 sm:pt-7">
                <p className="mb-6 font-heading text-sm font-bold text-[#000000] dark:text-pale-marigold">{step.number} <span className="ml-2 inline-block h-px w-10 align-middle bg-gold/60" /></p>
                <h3 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#000000] dark:text-text-on-dark/75">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[28px] bg-dark p-7 text-text-on-dark dark:bg-black dark:ring-1 dark:ring-white/15 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:p-14">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">Your sector not listed?</p>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              We’ll start with the opportunity, not a template.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-on-dark/80 sm:text-base">
              Tell us what’s getting in the way or what you want to make
              possible. We’ll help you find a practical next step.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-dark transition-colors hover:bg-pale-marigold"
          >
            Start a conversation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
