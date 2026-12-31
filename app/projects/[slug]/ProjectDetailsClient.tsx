"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import BottomCTA from "@/app/services/BottomCTA/BottomCTA";
import Head from "next/head";

// 🖼️ Hybrid: CMS image first, bundled asset as safety net
const PROJECT_FALLBACK = "/images/maldonite.png";

const ProjectGalleryImage = ({ src, alt }: { src: string; alt: string }) => {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      src={!failed && src ? src : PROJECT_FALLBACK}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
};

// Interface for a single project for type safety
interface Project {
  _id: string;
  title: string;
  slug: string;
  live: string;
  type: string;
  github: string;
  description: string;
  clientName: string;
  place: string;
  timeDuration: string;
  cost: number;
  technologiesUsed: string[];
  deployment: string;
  features: string[];
  specialFeature: string;
  numberOfPages: number;
  image: string[];
  createdAt: string;
  updatedAt: string;
}

export default function ProjectDetailsClient({ project }: { project: Project }) {
  // --- Animation Variants ---
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.4,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
  // --------------------------

  // 🖼️ Hybrid: always show a gallery — CMS images first, local asset as safety net
  const galleryImages: string[] =
    project.image && project.image.length > 0
      ? project.image
      : [PROJECT_FALLBACK];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    applicationCategory: "SoftwareDevelopment",
    description: project.description,
    operatingSystem: "WEB",
    url: `https://www.maldonite.com/projects/${project.slug}`,
    image: project.image && project.image.length > 0 ? project.image[0] : '/images/maldonite.png',
    author: {
      "@type": "Organization",
      name: "Maldonite",
      url: "https://www.maldonite.com"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      "reviewCount": "15"
    },
    "offers": {
      "@type": "Offer",
      "price": project.cost,
      "priceCurrency": "INR"
    }
  };

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="min-h-screen bg-white px-4 pb-16 pt-28 text-dark dark:bg-black dark:text-text-on-dark sm:px-6 sm:pb-24 sm:pt-36 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div variants={itemVariants} className="mb-8">
            <Link href="/portfolio" className="group inline-flex items-center gap-3 text-sm font-semibold text-[#000000] transition hover:text-gold-text dark:text-text-on-dark/75 dark:hover:text-gold">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-border-warm transition group-hover:border-gold group-hover:bg-cream dark:border-white/15 dark:group-hover:bg-ink"><ArrowLeft size={17} /></span>
              Back to portfolio
            </Link>
          </motion.div>

          <motion.header variants={itemVariants} className="grid gap-8 border-b border-border-warm pb-8 dark:border-white/15 sm:pb-10 lg:grid-cols-[1fr_300px] lg:items-end">
            <div className="max-w-4xl">
              <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#000000] dark:text-text-on-dark/75">
                <span className="h-px w-8 bg-gold" />
                <span>Selected work</span>
                {project.type && <><span className="text-gold">/</span><span>{project.type}</span></>}
              </div>
              <h1 className="font-heading text-4xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">{project.title}</h1>
              {project.description && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#000000]/75 dark:text-text-on-dark/80 sm:text-xl">{project.description}</p>}
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {project.live && <Link href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-dark transition hover:bg-pale-marigold">View live project <ExternalLink size={15} /></Link>}
              {project.github && <Link href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border-warm px-5 py-3 text-sm font-semibold text-dark transition hover:border-gold hover:bg-cream dark:border-white/15 dark:text-text-on-dark dark:hover:bg-ink">Source code <ExternalLink size={15} /></Link>}
            </div>
          </motion.header>

          {galleryImages.length > 0 && <motion.div variants={itemVariants} className="mt-8 overflow-hidden rounded-[24px] border border-border-warm bg-cream dark:border-white/10 dark:bg-ink sm:mt-10 sm:rounded-[28px]">
            <Swiper modules={[Navigation, Pagination, Autoplay]} navigation pagination={{ clickable: true }} autoplay={{ delay: 4000, disableOnInteraction: false }} loop={galleryImages.length > 1} className="swiper-container-custom group overflow-hidden">
              {galleryImages.map((img: string, i: number) => <SwiperSlide key={i}><div className="relative aspect-[16/10] w-full sm:aspect-[16/8]"><ProjectGalleryImage src={img} alt={`${project.title} image ${i + 1}`} /></div></SwiperSlide>)}
            </Swiper>
          </motion.div>}

          <motion.section variants={itemVariants} className="my-12 grid gap-8 border-b border-border-warm pb-12 dark:border-white/15 sm:my-16 sm:pb-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-text dark:text-gold">Project snapshot</p><h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">The brief, at a glance.</h2></div>
            <div className="grid gap-px overflow-hidden rounded-[20px] border border-border-warm bg-border-warm dark:border-white/15 dark:bg-white/15 sm:grid-cols-2">
              {[
                { label: "Client", value: project.clientName },
                { label: "Location", value: project.place, icon: MapPin },
                { label: "Timeline", value: project.timeDuration, icon: CalendarDays },
                { label: "Investment", value: project.cost ? `₹${new Intl.NumberFormat("en-IN").format(project.cost)}` : "" },
                { label: "Pages", value: project.numberOfPages ? `${project.numberOfPages} pages` : "" },
                { label: "Deployment", value: project.deployment },
              ].filter((item) => item.value).map((item) => {
                const DetailIcon = item.icon;
                return <div key={item.label} className="bg-white p-5 dark:bg-black sm:p-6"><div className="mb-4 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[0.16em] text-[#000000]/65 dark:text-text-on-dark/70">{item.label}</span>{DetailIcon && <DetailIcon size={16} className="text-gold-text dark:text-gold" />}</div><p className="text-sm font-semibold leading-relaxed sm:text-base">{item.value}</p></div>;
              })}
            </div>
          </motion.section>

          {project.specialFeature && <motion.section variants={itemVariants} className="mb-12 grid gap-5 rounded-[24px] bg-dark p-6 text-text-on-dark dark:bg-ink sm:mb-16 sm:grid-cols-[180px_1fr] sm:items-start sm:p-9"><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Standout detail</p><p className="font-heading text-xl font-semibold leading-relaxed sm:text-2xl">{project.specialFeature}</p></motion.section>}

          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            {project.features?.length > 0 && <motion.section variants={itemVariants}><p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-text dark:text-gold">What it does</p><h2 className="mb-7 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Key features</h2><ul className="divide-y divide-border-warm dark:divide-white/15">{project.features.map((feature, i) => <li key={i} className="flex items-start gap-4 py-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-pale-marigold text-dark"><Check size={14} strokeWidth={2.5} /></span><span className="pt-0.5 text-base leading-relaxed">{feature}</span></li>)}</ul></motion.section>}
            {project.technologiesUsed?.length > 0 && <motion.section variants={itemVariants} className="lg:border-l lg:border-border-warm lg:pl-10 dark:lg:border-white/15"><p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-text dark:text-gold">Built with</p><h2 className="mb-7 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Technology</h2><div className="flex flex-wrap gap-2.5">{project.technologiesUsed.map((tech, i) => <span key={i} className="rounded-full border border-border-warm bg-white px-4 py-2.5 text-sm font-medium dark:border-white/15 dark:bg-ink">{tech}</span>)}</div></motion.section>}
          </div>

          <motion.div variants={itemVariants} className="mt-14 flex flex-col gap-5 border-t border-border-warm pt-7 dark:border-white/15 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-text dark:text-gold">Have a similar challenge?</p><p className="mt-2 font-heading text-xl font-bold">Let’s make the next one yours.</p></div>
            <Link href="/quote" className="inline-flex w-fit items-center gap-3 rounded-full bg-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-ink dark:bg-gold dark:text-dark dark:hover:bg-pale-marigold">Start a project <ArrowRight size={16} /></Link>
          </motion.div>
        </div>
      </motion.main>

      <BottomCTA />
    </>
  );
}
