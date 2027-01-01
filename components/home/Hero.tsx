"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Check, Loader2, Phone } from "lucide-react";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import {
  GoogleReCaptchaProvider,
  useGoogleReCaptcha,
} from "react-google-recaptcha-v3";
import toast from "react-hot-toast";
import { getSiteSettingsAction } from "@/app/actions/siteSettings";
import { getProjects } from "@/app/actions/projects";
import { getTestimonials } from "@/app/actions/testimonials";
import { addLeadAction } from "@/app/actions/lead";

// What visitors can enquire about — mirrors the services we offer.
const projectTypes = [
  "Website",
  "Web app / SaaS",
  "eCommerce",
  "AI integration",
  "UI/UX design",
  "Not sure yet",
];

const PROJECT_FALLBACK = "/images/maldonite.png";

const ProjectCover = ({
  src,
  alt,
  sizes,
}: {
  src?: string;
  alt: string;
  sizes: string;
}) => {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      src={!failed && src ? src : PROJECT_FALLBACK}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      onError={() => setFailed(true)}
    />
  );
};

/* ── Quick enquiry form ─────────────────────────────────────────── */
// Rendered only inside GoogleReCaptchaProvider.
const EnquiryForm = () => {
  const [type, setType] = useState(projectTypes[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!executeRecaptcha) {
      toast.error("Form isn't ready yet. Please try again in a moment.");
      return;
    }
    setStatus("sending");
    try {
      const recaptchaToken = await executeRecaptcha("hero_enquiry");
      const res = await addLeadAction({
        name,
        email,
        query: `Homepage enquiry — wants to build: ${type}`,
        recaptchaToken,
      });
      if (res.success) {
        setStatus("sent");
      } else {
        toast.error(res.message || "Something went wrong. Please try again.");
        setStatus("idle");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex items-start gap-3 rounded-xl bg-gold-accent/10 p-4">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-accent text-ink">
          <Check size={16} />
        </span>
        <div>
          <p className="font-semibold text-ink dark:text-white">
            Thanks, {name.split(" ")[0] || "there"} — we&rsquo;ve got it.
          </p>
          <p className="mt-0.5 text-sm text-ink-muted dark:text-white/70">
            We&rsquo;ll be in touch at {email}. Want to share more detail?{" "}
            <Link
              href="/quote"
              className="font-semibold text-ink underline underline-offset-2 decoration-gold-accent decoration-2 dark:text-gold-accent"
            >
              Add project details
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-3 text-sm font-semibold text-ink dark:text-white">
        What do you want to build?
      </p>
      <div
        className="mb-4 flex flex-wrap gap-2"
        role="radiogroup"
        aria-label="Project type"
      >
        {projectTypes.map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={type === t}
            onClick={() => setType(t)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              type === t
                ? "border-gold-accent bg-gold-accent text-ink"
                : "border-line text-ink hover:border-gold-accent/60 dark:border-white/15 dark:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <label className="sr-only" htmlFor="hero-name">
          Your name
        </label>
        <input
          id="hero-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="h-12 rounded-xl border border-line bg-white px-4 text-sm text-ink placeholder:text-ink-muted focus:border-gold-accent focus:outline-none focus:ring-2 focus:ring-gold-accent/30 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/50"
        />
        <label className="sr-only" htmlFor="hero-email">
          Work email
        </label>
        <input
          id="hero-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email"
          className="h-12 rounded-xl border border-line bg-white px-4 text-sm text-ink placeholder:text-ink-muted focus:border-gold-accent focus:outline-none focus:ring-2 focus:ring-gold-accent/30 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/50"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold-accent px-6 text-sm font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(232,174,44,0.8)] transition-all hover:-translate-y-0.5 hover:bg-gold-accent/90 disabled:opacity-70"
        >
          {status === "sending" ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>
              Send enquiry
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

const Hero = () => {
  const [siteSettings, setSiteSettings] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);

  useEffect(() => {
    getSiteSettingsAction().then((res) => {
      if (res.success) setSiteSettings(res.settings);
    });
    getProjects()
      .then(setProjects)
      .catch(() => setProjects([]));
    getTestimonials()
      .then(setTestimonials)
      .catch(() => setTestimonials([]));
  }, []);

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  // Proof: newest three projects, best testimonial
  const featured = [...projects]
    .sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt || 0).getTime() -
        new Date(a.updatedAt || a.createdAt || 0).getTime(),
    )
    .slice(0, 3);
  const topTestimonial = [...testimonials].sort(
    (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
  )[0];

  const phone: string | undefined = siteSettings?.contactNo1;
  const waDigits = (siteSettings?.whatsAppNo as string | undefined)?.replace(
    /\D/g,
    "",
  );
  const whatsAppHref = waDigits
    ? `https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}`
    : undefined;

  const stats = [
    { value: siteSettings?.projectsCompleted, label: "Projects delivered" },
    { value: siteSettings?.clientsServed, label: "Clients served" },
    { value: siteSettings?.industriesServed, label: "Industries" },
  ];

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-14 lg:pb-28">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
        {/* ── Left: what we build + enquiry ───────────────────── */}
        <div>
          <motion.div {...fade(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-accent/30 bg-white/70 px-3 py-1 text-xs font-medium text-ink backdrop-blur dark:bg-white/5 dark:text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-accent" />
              Software development studio · Since 2020
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-ink dark:text-white"
          >
            We build web apps, SaaS &amp; AI products{" "}
            <span className="relative whitespace-nowrap text-ink dark:text-white">
              <span
                aria-hidden
                className="absolute inset-x-[-0.08em] bottom-[0.08em] -z-10 h-[0.38em] rounded-sm bg-gold-accent"
              />
              that scale.
            </span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-ink-muted dark:text-white/70"
          >
            Design, full-stack engineering and AI integration for startups and
            growing businesses &mdash; from first MVP to enterprise platform.
          </motion.p>

          {/* Enquiry card */}
          <motion.div
            {...fade(0.24)}
            className="mt-8 rounded-2xl border border-line bg-white/90 p-5 sm:p-6 shadow-[0_30px_60px_-30px_rgba(11,11,12,0.3)] backdrop-blur dark:border-white/10 dark:bg-card-dark/80"
          >
            {siteKey ? (
              <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
                <EnquiryForm />
              </GoogleReCaptchaProvider>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm font-semibold text-ink dark:text-white">
                  Tell us what you want to build.
                </p>
                <Link
                  href="/quote"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold-accent px-6 text-sm font-semibold text-ink hover:bg-gold-accent/90"
                >
                  Send enquiry <ArrowRight size={16} />
                </Link>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs text-ink-muted dark:border-white/10 dark:text-white/70">
              <span>Prefer to talk?</span>
              {phone && (
                <a
                  href={`tel:+91${phone}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4 dark:text-white dark:hover:text-gold-accent"
                >
                  <Phone size={13} className="text-ink dark:text-gold-accent" />
                  +91 {phone}
                </a>
              )}
              {whatsAppHref && (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4 dark:text-white dark:hover:text-gold-accent"
                >
                  <FaWhatsapp
                    size={14}
                    className="text-ink dark:text-gold-accent"
                  />
                  WhatsApp
                </a>
              )}
              <Link
                href="/quote"
                className="inline-flex items-center gap-1 font-semibold text-ink hover:underline underline-offset-2 dark:text-gold-accent"
              >
                Detailed quote
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.dl
            {...fade(0.32)}
            className="mt-8 grid grid-cols-3 gap-4 max-w-lg"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl sm:text-3xl font-bold tracking-tight text-ink dark:text-white [font-family:var(--font-heading)]">
                  {siteSettings ? `${s.value ?? 0}+` : "—"}
                </dd>
                <dd className="mt-1 text-xs text-ink-muted dark:text-white/70">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ── Right: proof — real projects + testimonial ──────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink dark:text-gold-accent">
              Recent work
            </span>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-ink hover:underline underline-offset-4 dark:text-white dark:hover:text-gold-accent"
            >
              View portfolio
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {featured.length === 0
              ? [0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`animate-pulse rounded-2xl bg-soft dark:bg-white/5 ${
                      i === 0
                        ? "col-span-2 aspect-[2/1] lg:aspect-[16/9]"
                        : "aspect-[3/2] lg:aspect-[4/3]"
                    }`}
                  />
                ))
              : featured.map((p, i) => (
                  <Link
                    key={p._id}
                    href={`/projects/${p.slug}`}
                    className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-black dark:border-white/10 ${
                      i === 0
                        ? "col-span-2 aspect-[2/1] lg:aspect-[16/9]"
                        : "aspect-[3/2] lg:aspect-[4/3]"
                    }`}
                  >
                    <ProjectCover
                      src={p.image?.[0]}
                      alt={p.title}
                      sizes={
                        i === 0
                          ? "(max-width: 1024px) 100vw, 45vw"
                          : "(max-width: 1024px) 50vw, 22vw"
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-black/90 via-ink-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                      <div className="min-w-0">
                        {p.type && (
                          <span className="mb-1 inline-block rounded-full bg-gold-accent/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink">
                            {p.type}
                          </span>
                        )}
                        <p
                          className={`truncate font-semibold text-white ${
                            i === 0 ? "text-base sm:text-lg" : "text-sm"
                          }`}
                        >
                          {p.title}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors group-hover:bg-gold-accent group-hover:text-ink">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </Link>
                ))}
          </div>

          {/* Testimonial */}
          {topTestimonial && (
            <figure className="relative mt-3 rounded-2xl border border-line bg-white p-5 shadow-[0_20px_50px_-25px_rgba(11,11,12,0.35)] dark:border-white/10 dark:bg-card-dark lg:-ml-10 lg:max-w-sm">
              <div className="flex items-center gap-0.5">
                {[...Array(Math.round(topTestimonial.rating ?? 5))].map(
                  (_, i) => (
                    <FaStar key={i} className="h-3.5 w-3.5 text-gold-accent" />
                  ),
                )}
              </div>
              <blockquote className="mt-2 text-sm leading-relaxed text-ink dark:text-white line-clamp-3">
                &ldquo;{topTestimonial.message}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs text-ink-muted dark:text-white/70">
                <span className="font-semibold text-ink dark:text-white">
                  {topTestimonial.name}
                </span>
                {(topTestimonial.designation || topTestimonial.company) && (
                  <>
                    {" · "}
                    {[topTestimonial.designation, topTestimonial.company]
                      .filter(Boolean)
                      .join(", ")}
                  </>
                )}
              </figcaption>
            </figure>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
