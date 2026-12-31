import { createSeoMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Compass,
  FileText,
  MessageCircle,
  MoveUpRight,
} from "lucide-react";

export const metadata = createSeoMetadata({
  path: "/maldo",
  title: "Meet Maldo | Maldonite AI Project Guide",
  description:
    "Meet Maldo, Maldonite’s AI project guide. Explore software services, shape an early product idea, and find a useful next step without a polished brief.",
  image: "/maldo/hero.png",
  imageAlt: "Maldo, Maldonite’s AI project guide",
});

const helpTopics = [
  {
    number: "01",
    icon: Compass,
    title: "Find your starting point",
    description:
      "Compare the kinds of products Maldonite builds and see which service might fit your situation.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Talk through the rough idea",
    description:
      "You don’t need a polished brief. Start with the problem, an audience, or even one open question.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Choose what happens next",
    description:
      "Get pointed toward a project quote, a service page, or a conversation with the Maldonite team.",
  },
];

const steps = [
  { number: "01", title: "Ask", text: "Share what you’re trying to make or solve." },
  { number: "02", title: "Get oriented", text: "Explore the options and details that matter." },
  { number: "03", title: "Move forward", text: "Take the next step with a clearer brief." },
];

const starterQuestions = [
  {
    number: "01",
    question: "Is a website enough, or do I need a web app?",
    note: "Talk through the difference and what your audience needs to do.",
  },
  {
    number: "02",
    question: "What should go into a first version of my product?",
    note: "Start sorting the essentials from the ideas that can come later.",
  },
  {
    number: "03",
    question: "What should I share when I ask for a quote?",
    note: "Get a simple sense of the details that help the team understand your brief.",
  },
];

export default function MaldoPage() {
  return (
    <main className="bg-white text-dark dark:bg-black dark:text-text-on-dark">
      <section className="relative overflow-hidden border-b border-border-warm bg-cream pt-32 dark:border-white/10 dark:bg-ink sm:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 sm:px-8 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24">
          <div className="relative z-10">
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-dark/70 dark:text-text-on-dark/75">
              <span className="h-px w-8 bg-gold" />
              Maldonite’s AI project guide
            </p>
            <h1 className="max-w-3xl font-heading text-5xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Meet Maldo.
              <span className="mt-1 block text-[#000000]/65 dark:text-text-on-dark/70">
                Start with a question.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-dark/80 dark:text-text-on-dark/80 sm:text-xl">
              Maldo is here to make the first step feel easier. Explore what
              Maldonite can build, talk through an early idea, and find a useful
              next move—no polished brief required.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-dark transition hover:bg-pale-marigold">
                Start a project brief <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="inline-flex items-center gap-3 rounded-full border border-border-warm px-6 py-3.5 text-sm font-semibold text-dark transition hover:border-gold hover:bg-white dark:border-white/20 dark:text-text-on-dark dark:hover:bg-black">
                Explore services <MoveUpRight size={16} />
              </Link>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-dark/65 dark:text-text-on-dark/70">
              Maldo helps you get oriented. The Maldonite team confirms scope,
              timelines, and pricing with you.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[28px] border border-border-warm bg-white dark:border-white/15 dark:bg-black">
              <Image
                src="/maldo/hero.png"
                alt="Maldo, Maldonite’s AI project guide, pictured in the mountains"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-contain object-bottom"
              />
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">Your first conversation</p>
                  <p className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl">Curious is a good place to start.</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold text-dark"><Bot size={21} /></span>
              </div>
            </div>
            <div className="absolute -left-3 top-8 max-w-[230px] rounded-2xl border border-border-warm bg-white px-4 py-3 shadow-[0_12px_34px_rgba(0,0,0,0.12)] dark:border-white/15 dark:bg-ink sm:-left-8 sm:top-12">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-dark/60 dark:text-text-on-dark/65">Try asking</p>
              <p className="mt-1 text-sm font-semibold">“I have an idea, where do I start?”</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-dark/65 dark:text-text-on-dark/70">A helpful first stop</p>
            <h2 className="font-heading text-3xl font-bold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              What can Maldo help with?
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {helpTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <article key={topic.number} className="rounded-[20px] border border-border-warm bg-white p-6 dark:border-white/15 dark:bg-ink sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pale-marigold text-dark dark:bg-black dark:text-gold"><Icon size={19} /></span>
                    <span className="font-heading text-sm font-bold text-dark/45 dark:text-text-on-dark/45">{topic.number}</span>
                  </div>
                  <h3 className="mt-7 font-heading text-xl font-bold tracking-tight sm:text-2xl">{topic.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-dark/75 dark:text-text-on-dark/75">{topic.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-16 dark:bg-ink sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-dark/65 dark:text-text-on-dark/70">A few ways to begin</p>
              <h2 className="max-w-2xl font-heading text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                You can start with a question, not a spec.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-dark/75 dark:text-text-on-dark/75 sm:text-base">
              Here are a few useful places to begin. Bring something different
              if that’s what’s on your mind.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {starterQuestions.map((item) => (
              <article key={item.number} className="flex min-h-[220px] flex-col rounded-[20px] border border-border-warm bg-white p-5 dark:border-white/15 dark:bg-black sm:p-6">
                <span className="font-heading text-sm font-bold text-dark/45 dark:text-text-on-dark/45">{item.number}</span>
                <h3 className="mt-7 font-heading text-xl font-bold leading-snug tracking-tight">“{item.question}”</h3>
                <p className="mt-auto pt-5 text-sm leading-relaxed text-dark/70 dark:text-text-on-dark/75">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 dark:bg-black sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-dark/65 dark:text-text-on-dark/70">Keep it simple</p>
              <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                No brief? No problem.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-dark/75 dark:text-text-on-dark/75">
                Start with what’s not working, what you want to change, or the
                outcome you’re hoping for. Maldo can help you shape the
                conversation before you talk with the team.
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number} className="rounded-2xl border border-border-warm bg-cream p-5 dark:border-white/15 dark:bg-ink sm:p-6">
                  <p className="font-heading text-sm font-bold text-dark/50 dark:text-text-on-dark/50">{step.number}</p>
                  <h3 className="mt-8 font-heading text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark/70 dark:text-text-on-dark/75">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[28px] bg-dark p-7 text-text-on-dark dark:bg-black dark:ring-1 dark:ring-white/15 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:p-14">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">Ready when you are</p>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Bring the question. We’ll help with the next step.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-on-dark/80 sm:text-base">
              Share the idea you have today. The Maldonite team can take it
              further with you when you’re ready.
            </p>
          </div>
          <Link href="/quote" className="inline-flex w-fit items-center gap-3 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-dark transition hover:bg-pale-marigold">
            Get a quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
