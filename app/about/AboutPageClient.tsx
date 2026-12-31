"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FaUsers,
  FaLaptopCode,
  FaIndustry,
  FaBrain,
  FaShoppingCart,
  FaPaintBrush,
  FaCloud,
  FaChartLine,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaGlobe,
} from "react-icons/fa";

import OurClients from "./ourClients/OurClients";
import OurStory from "./ourStory/OurStory";
import CTAWithForm from "../../components/CTAWithForm";

import { getSiteSettingsAction } from "@/app/actions/siteSettings";
import { getWebsiteImageByContext } from "@/app/actions/websiteImages";

// Services — copy taken from the existing "What We Do" list.
const services = [
  {
    icon: FaLaptopCode,
    title: "Full-stack development",
    desc: "Web apps and SaaS platforms built on MERN and Next.js.",
  },
  {
    icon: FaShoppingCart,
    title: "eCommerce portals",
    desc: "Tailored storefronts with real-time analytics.",
  },
  {
    icon: FaPaintBrush,
    title: "UI/UX systems",
    desc: "Intuitive interfaces and responsive design systems.",
  },
  {
    icon: FaCloud,
    title: "API & cloud",
    desc: "API-first architecture with cloud-native deployment.",
  },
  {
    icon: FaChartLine,
    title: "SEO & growth marketing",
    desc: "Data-driven SEO and growth-focused digital marketing.",
  },
  {
    icon: FaBrain,
    title: "AI integrations",
    desc: "Chatbots, OCR, text-to-speech and workflow automation.",
  },
];

// Principles — taken from the existing mission copy.
const principles = [
  {
    title: "Grounded in research",
    desc: "We start from your users and your data, not assumptions.",
  },
  {
    title: "Driven by performance",
    desc: "Fast, secure and reliable is the baseline, not an upgrade.",
  },
  {
    title: "Built to scale",
    desc: "Architecture that grows with your product, from MVP to enterprise.",
  },
];

const heroFacts = [
  { icon: FaCalendarAlt, label: "Founded 2020" },
  { icon: FaMapMarkerAlt, label: "Panchkula, India" },
  { icon: FaGlobe, label: "Fully remote team" },
];

// 🖼️ Hybrid image strategy: CMS/API images first, bundled assets as safety net
const FALLBACK_LOGO = { src: "/ignot-logo.png", alt: "Maldonite logo" };
const FALLBACK_MISSION = {
  src: "/images/mission.jpg",
  alt: "Maldonite mission — building scalable software",
};
const FALLBACK_WHAT_WE_DO = {
  src: "/images/what-we-do.jpg",
  alt: "Maldonite team collaborating on software solutions",
};

export default function AboutPageClient() {
  const [siteSettings, setSiteSettings] = useState<any>(null);
  const [missionImage, setMissionImage] = useState<any>(null);
  const [whatWeDoImage, setWhatWeDoImage] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const [settingsRes, missionRes, whatWeDoRes] = await Promise.all([
        getSiteSettingsAction(),
        getWebsiteImageByContext("mission"),
        getWebsiteImageByContext("what-we-do"),
      ]);
      if (settingsRes.success) setSiteSettings(settingsRes.settings);
      setMissionImage(missionRes);
      setWhatWeDoImage(whatWeDoRes);
    }
    fetchData();
  }, []);

  // 🖼️ Hybrid: prefer CMS images, fall back to local assets on error/missing URL
  const logoUrl = siteSettings?.logoUrl;
  const missionUrl = missionImage?.url;
  const whatWeDoUrl = whatWeDoImage?.url;
  const [logoFailed, setLogoFailed] = useState(false);
  const [missionFailed, setMissionFailed] = useState(false);
  const [whatWeDoFailed, setWhatWeDoFailed] = useState(false);

  // Reset the failed flags whenever new CMS URLs arrive
  useEffect(() => setLogoFailed(false), [logoUrl]);
  useEffect(() => setMissionFailed(false), [missionUrl]);
  useEffect(() => setWhatWeDoFailed(false), [whatWeDoUrl]);

  const logoSrc = !logoUrl || logoFailed ? FALLBACK_LOGO.src : logoUrl;
  const missionSrc =
    !missionUrl || missionFailed ? FALLBACK_MISSION.src : missionUrl;
  const missionAlt =
    !missionUrl || missionFailed
      ? FALLBACK_MISSION.alt
      : missionImage?.altText || FALLBACK_MISSION.alt;
  const whatWeDoSrc =
    !whatWeDoUrl || whatWeDoFailed ? FALLBACK_WHAT_WE_DO.src : whatWeDoUrl;
  const whatWeDoAlt =
    !whatWeDoUrl || whatWeDoFailed
      ? FALLBACK_WHAT_WE_DO.alt
      : whatWeDoImage?.altText || FALLBACK_WHAT_WE_DO.alt;

  // Show a dash until CMS numbers arrive, instead of flashing "0+".
  const statValue = (n?: number) =>
    siteSettings ? `${n ?? 0}+` : "—";

  const aboutStats = [
    {
      icon: <FaUsers className="w-4 h-4" />,
      label: "Clients Served",
      value: statValue(siteSettings?.clientsServed),
    },
    {
      icon: <FaLaptopCode className="w-4 h-4" />,
      label: "Projects Completed",
      value: statValue(siteSettings?.projectsCompleted),
    },
    {
      icon: <FaIndustry className="w-4 h-4" />,
      label: "Industries Served",
      value: statValue(siteSettings?.industriesServed),
    },
    {
      icon: <FaBrain className="w-4 h-4" />,
      label: "AI Integrations",
      value: statValue(siteSettings?.aiIntegrations),
    },
  ];


  const eyebrow =
    "text-xs font-semibold uppercase tracking-[0.2em] text-gold-text dark:text-gold";
  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: "easeOut" as const },
  };

  return (
    <>
      <main className="bg-white dark:bg-darkbg1 text-navy dark:text-white transition-colors duration-300">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
          {/* Soft gold glow behind the headline */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-gold-glow/70 blur-3xl dark:bg-gold/10"
          />
          <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp}>
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-10 h-10 sparkle-animation">
                  <Image
                    src={logoSrc}
                    alt="Maldonite logo"
                    fill
                    sizes="40px"
                    className="object-contain"
                    priority
                    onError={() => setLogoFailed(true)}
                  />
                </div>
                <span className={eyebrow}>About Maldonite</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight mb-6">
                Software that scales, performs and{" "}
                <span className="text-gold-text dark:text-gold">
                  delivers results.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-silver leading-relaxed max-w-xl mb-8">
                We&rsquo;re a remote-first product team building robust, elegant
                software, scalable design and intelligent automation for
                startups and enterprises.
              </p>
              <ul className="flex flex-wrap gap-2 mb-10">
                {heroFacts.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-navy dark:border-white/10 dark:bg-white/5 dark:text-white"
                  >
                    <Icon className="w-3 h-3 text-gold-text dark:text-gold" />
                    {label}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-navy shadow-[0_8px_20px_-8px_rgba(212,175,55,0.7)] transition-all hover:-translate-y-0.5 hover:bg-gold/90"
                >
                  Work with us
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/portfolio"
                  className="text-sm font-semibold text-navy underline-offset-4 hover:text-gold-text hover:underline dark:text-white dark:hover:text-gold"
                >
                  See our work
                </Link>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] w-full overflow-hidden rounded-3xl">
                <Image
                  src={missionSrc}
                  alt={missionAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                  priority
                  onError={() => setMissionFailed(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/0 to-transparent" />
              </div>
              {/* Global reach card */}
              <div className="absolute -bottom-6 left-4 right-4 sm:left-auto sm:-left-6 sm:right-auto sm:max-w-xs rounded-2xl border border-gold/30 bg-navy p-5 text-white shadow-[0_24px_50px_-20px_rgba(13,19,33,0.6)]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-2">
                  Working with clients in
                </p>
                <p className="text-lg font-semibold">
                  U.S. · U.K. · Canada · UAE
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Stats strip ──────────────────────────────────────── */}
        <section className="px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-2xl border border-navy/10 dark:border-white/10">
            {aboutStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`p-6 sm:p-8 border-navy/10 dark:border-white/10 ${
                  index % 2 === 1 ? "border-l" : ""
                } ${index >= 2 ? "border-t lg:border-t-0" : ""} ${
                  index === 2 ? "lg:border-l" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-gold-text dark:text-gold mb-3">
                  {stat.icon}
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-silver">
                    {stat.label}
                  </span>
                </div>
                <p className="text-3xl sm:text-4xl font-bold tracking-tight">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ── Our story ─────────────────────────────────────────── */}
      <OurStory />

      {/* ── Mission & principles (navy band in both modes) ─────── */}
      <section className="relative overflow-hidden bg-navy text-white py-20 px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
              Our mission
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Empower businesses through strategic,{" "}
              <span className="text-gold">data-driven</span> digital products.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-silver leading-relaxed">
              We partner with visionary teams to co-create experiences that
              disrupt and delight &mdash; and we stay for the long run, not just
              the launch.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-4">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 transition-colors hover:border-gold/40"
              >
                <span className="block text-sm font-semibold text-gold mb-6">
                  0{i + 1}
                </span>
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-silver leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What we do ───────────────────────────────────────── */}
      <section className="bg-white dark:bg-darkbg1 text-navy dark:text-white py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
          <motion.div {...fadeUp} className="lg:sticky lg:top-28 self-start">
            <p className={`${eyebrow} mb-4`}>What we do</p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
              One team, from first sketch to scale.
            </h2>
            <p className="text-base text-slate-600 dark:text-silver leading-relaxed mb-8">
              Design, engineering, AI and growth under one roof, so your
              product doesn&rsquo;t get lost between agencies.
            </p>
            <div className="relative hidden lg:block aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={whatWeDoSrc}
                alt={whatWeDoAlt}
                fill
                sizes="35vw"
                className="object-cover"
                onError={() => setWhatWeDoFailed(true)}
              />
            </div>
            <Link
              href="/services"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-text hover:text-navy dark:text-gold dark:hover:text-white"
            >
              Explore all services
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: (i % 2) * 0.1 }}
                className="group rounded-2xl border border-navy/10 bg-white p-6 sm:p-7 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_20px_40px_-20px_rgba(13,19,33,0.25)] dark:border-white/10 dark:bg-darkbg2"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 transition-colors group-hover:bg-gold/20">
                  <Icon className="w-5 h-5 text-gold-text dark:text-gold" />
                </div>
                <h3 className="text-lg font-semibold mb-1.5">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-silver leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* <OurClients /> */}
      <CTAWithForm />
    </>
  );
}
