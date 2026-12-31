"use client";
import { likeService } from "@/app/actions/services";
import { useState } from "react";
import { useParams } from "next/navigation";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { IconType } from "react-icons";
import * as Icon from "react-icons/fa";
import {
  ArrowLeft,
  Clock,
  DollarSign,
  Users,
  CheckCircle,
  Wrench,
  Star,
  Tag,
  Award,
  Heart,
} from "lucide-react";
import { getServiceImageBySlug } from "./serviceImages";
import { absoluteSiteUrl } from "@/lib/seo";

// 🖼️ Hybrid: CMS image first, bundled asset as safety net
const SERVICE_FALLBACK = "/images/maldonite.png";

interface ServiceData {
  title: string;
  desc: string;
  longDesc?: string;
  serviceImage?: string;
  category?: string;
  icon?: string;
  duration?: string;
  pricing?: string;
  targetAudience?: string;
  points?: string[];
  valueProvide?: string[];
  tools?: string[];
  whyChooseUs?: string;
  tags?: string[];
  keywords?: string[];
  likes?: number;
  cta?: string;
}

export default function ServiceDetailClient({
  initialService,
}: {
  initialService?: ServiceData;
}) {
  const params = useParams();
  const slug = params.slug as string;

  const currentService = initialService;
  const [likes, setLikes] = useState(currentService?.likes || 0);

  const handleLike = async () => {
    try {
      const updatedService = await likeService(slug);
      if (updatedService) {
        setLikes(updatedService.likes);
      }
    } catch (error) {
      console.error("Error liking service:", error);
    }
  };

  const [serviceImageFailed, setServiceImageFailed] = useState(false);

  const getIconComponent = (iconName: string) => {
    const IconComponent = (Icon as { [key: string]: IconType })[iconName];
    return IconComponent || null;
  };

  const ACCENT_COLOR = "var(--color-gold)"; // Gold

  if (!currentService) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white text-dark dark:bg-black dark:text-text-on-dark">
        <p className="text-xl font-medium text-[#000000] dark:text-text-on-dark/75">
          Service not found or an error occurred.
        </p>
      </main>
    );
  }

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.42, 0, 0.58, 1] },
    },
  };

  const ServiceIcon = currentService.icon
    ? getIconComponent(currentService.icon)
    : null;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: currentService.title,
    description: currentService.desc,
    serviceType: currentService.category,
    url: absoluteSiteUrl(`/service/${slug}`),
    image: absoluteSiteUrl(
      currentService.serviceImage || getServiceImageBySlug(slug),
    ),
    provider: {
      "@type": "Organization",
      name: "Maldonite",
      url: "https://www.maldonite.com",
    },
  };

  return (
    <>
    <script
      id={`service-schema-${slug}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
      }}
    />
    <main className="min-h-screen bg-white px-4 pb-20 pt-28 text-dark dark:bg-black dark:text-text-on-dark sm:px-6 sm:pt-36 lg:px-8">
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.1 }}
        className="mx-auto max-w-7xl"
      >
        <motion.div variants={sectionVariants} className="mb-8">
          <Link href="/services" className="group inline-flex items-center gap-3 text-sm font-semibold text-[#000000] transition-colors hover:text-dark dark:text-text-on-dark/75 dark:hover:text-white">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-border-warm transition-colors group-hover:border-gold group-hover:bg-cream dark:border-white/15 dark:group-hover:bg-ink"><ArrowLeft size={17} /></span>
            <span>All services</span>
          </Link>
        </motion.div>

        <motion.header variants={sectionVariants} className="grid items-end gap-8 border-b border-border-warm pb-8 dark:border-white/15 lg:grid-cols-[1fr_auto] lg:pb-12">
          <div className="max-w-4xl">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#000000] dark:text-text-on-dark/75">
              <span className="h-px w-8 bg-gold" />
              <span>{currentService.category || "Maldonite services"}</span>
              <span className="text-gold">/</span>
              <span>What we do</span>
            </div>
            <div className="flex items-start gap-4 sm:gap-6">
              {ServiceIcon && <span className="mt-1 hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream text-dark dark:bg-ink dark:text-gold sm:grid"><ServiceIcon className="text-2xl" /></span>}
              <h1 className="font-heading text-4xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">{currentService.title}</h1>
            </div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#000000] dark:text-text-on-dark/75 sm:text-xl">{currentService.desc}</p>
          </div>
          <button
            onClick={handleLike}
            aria-label={`Like ${currentService.title}`}
            className="inline-flex h-12 w-fit items-center gap-2 rounded-full border border-border-warm px-5 text-sm font-semibold transition hover:border-gold hover:bg-cream dark:border-white/15 dark:hover:bg-ink"
          >
            <Heart size={17} className="text-gold" />
            <span>{likes}</span>
          </button>
        </motion.header>

        <motion.div variants={sectionVariants} className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[28px] bg-cream dark:bg-ink sm:aspect-[16/7]">
          <Image src={serviceImageFailed ? SERVICE_FALLBACK : getServiceImageBySlug(slug)} alt={currentService.title} fill sizes="(max-width: 768px) 100vw, 1200px" className="object-cover" priority onError={() => setServiceImageFailed(true)} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:bottom-8 sm:left-8">
            <span className="h-2 w-2 rounded-full bg-gold" />
            Built around your next stage
          </div>
        </motion.div>

        <motion.section variants={sectionVariants} className="grid gap-8 border-b border-border-warm py-12 dark:border-white/15 sm:py-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">01 / Overview</p>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">A clearer path from idea to impact.</h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-relaxed text-dark dark:text-text-on-dark sm:text-xl">{currentService.longDesc || currentService.desc}</p>
          </div>
        </motion.section>

        {(currentService.duration || currentService.pricing || currentService.targetAudience) && (
          <motion.section variants={sectionVariants} className="grid gap-px overflow-hidden rounded-[20px] border border-border-warm bg-border-warm dark:border-white/15 dark:bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Typical timeline", value: currentService.duration, Icon: Clock },
              { label: "Investment", value: currentService.pricing, Icon: DollarSign },
              { label: "Best for", value: currentService.targetAudience, Icon: Users },
            ].filter((item) => item.value).map(({ label, value, Icon: DetailIcon }) => (
              <div key={label} className="bg-white p-5 dark:bg-black sm:p-7">
                <div className="mb-5 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.16em] text-[#000000] dark:text-text-on-dark/75">{label}</span><DetailIcon size={19} className="text-gold" /></div>
                <p className="text-base font-semibold leading-relaxed">{value}</p>
              </div>
            ))}
          </motion.section>
        )}

        {currentService.points && currentService.points.length > 0 && (
          <motion.section variants={sectionVariants} className="py-12 sm:py-16">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">02 / Capabilities</p><h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">What’s included</h2></div><p className="max-w-md text-sm leading-relaxed text-[#000000] dark:text-text-on-dark/75">The essential pieces, brought together to make the whole experience work better.</p></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {currentService.points.map((point, index) => <div key={index} className="flex items-start gap-4 rounded-2xl border border-border-warm bg-white p-5 dark:border-white/15 dark:bg-ink sm:p-6"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pale-marigold text-dark"><CheckCircle size={16} /></span><p className="pt-1 text-sm font-medium leading-relaxed sm:text-base">{point}</p></div>)}
            </div>
          </motion.section>
        )}

        {currentService.valueProvide && currentService.valueProvide.length > 0 && (
          <motion.section variants={sectionVariants} className="rounded-[28px] bg-cream p-6 dark:bg-ink sm:p-10 lg:p-12">
            <div className="mb-8"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">03 / The difference</p><h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Value that keeps compounding.</h2></div>
            <div className="grid gap-6 sm:grid-cols-2">
              {currentService.valueProvide.map((value, index) => <div key={index} className="border-t border-border-warm pt-5 dark:border-white/15"><div className="mb-4 flex items-center gap-3"><span className="font-heading text-sm font-bold text-gold">0{index + 1}</span><Star size={16} className="text-gold" /></div><p className="text-base leading-relaxed text-dark dark:text-text-on-dark">{value}</p></div>)}
            </div>
          </motion.section>
        )}

        {currentService.tools && currentService.tools.length > 0 && (
          <motion.section variants={sectionVariants} className="py-12 sm:py-16"><div className="mb-6"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">04 / Our toolkit</p><h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Tools & technologies</h2></div><div className="flex flex-wrap gap-2.5">{currentService.tools.map((tool, index) => <span key={index} className="inline-flex items-center gap-2 rounded-full border border-border-warm px-4 py-2.5 text-sm font-medium dark:border-white/15"><Wrench size={14} className="text-gold" />{tool}</span>)}</div></motion.section>
        )}

        {currentService.whyChooseUs && (
          <motion.section variants={sectionVariants} className="grid gap-6 rounded-[28px] bg-dark p-7 text-text-on-dark dark:bg-ink sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-14"><div><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">Why Maldonite</p><h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">A thoughtful partner, from first sketch to launch.</h2></div><div className="border-l-2 border-gold pl-5 sm:pl-7"><div className="mb-4 flex items-center gap-3"><Award size={21} className="text-gold" /><span className="text-sm font-semibold">Our commitment</span></div><p className="text-base leading-relaxed text-text-on-dark sm:text-lg">{currentService.whyChooseUs}</p></div></motion.section>
        )}

        {(currentService.tags?.length || currentService.keywords?.length) ? <motion.section variants={sectionVariants} className="flex flex-wrap items-center gap-2 border-t border-border-warm pt-8 dark:border-white/15">{[...(currentService.tags || []), ...(currentService.keywords || [])].map((term, index) => <span key={`${term}-${index}`} className="rounded-full bg-cream px-3.5 py-2 text-xs font-medium text-[#000000] dark:bg-ink dark:text-text-on-dark/80"><Tag size={12} className="mr-1.5 inline text-gold" />{term}</span>)}</motion.section> : null}

        {currentService.cta && (
          <motion.section variants={sectionVariants} className="mt-12 overflow-hidden rounded-[28px] bg-gold p-7 text-dark sm:p-10 lg:p-14"><div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"><div className="max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em]">Ready when you are</p><h2 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Let’s make the next move count.</h2><p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">{currentService.cta}</p></div><Link href="/contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-black">Talk to our team <ArrowLeft className="rotate-180" size={16} /></Link></div></motion.section>
        )}
      </motion.div>
    </main>
    </>
  );
}
