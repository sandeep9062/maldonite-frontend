"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Bot,
  Send,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";
import {
  GoogleReCaptchaProvider,
  useGoogleReCaptcha,
} from "react-google-recaptcha-v3";
import toast from "react-hot-toast";
import { getFooterData } from "@/app/actions/footerData";
import { subscribeToNewsletterAction } from "@/app/actions/newsletter";

type FooterLink = { name: string; href: string };

// Mirrors the navbar's grouping so the site has one mental model.
const workLinks: FooterLink[] = [
  { name: "Portfolio", href: "/portfolio" },
  { name: "Projects", href: "/projects" },
  { name: "SaaS Products", href: "/products" },
  { name: "Industries", href: "/industries" },
];

const companyLinks: FooterLink[] = [
  { name: "About us", href: "/about" },
  { name: "Careers", href: "/career" },
  { name: "Blog", href: "/blog" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
  { name: "Meet Maldo", href: "/maldo" },
];

const legalLinks: FooterLink[] = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Service", href: "/terms" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const ColumnTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
    {children}
  </h3>
);

const FooterNavLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Link
    href={href}
    className="group inline-flex items-center gap-1 text-sm text-silver transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-gold"
  >
    {children}
    <ArrowUpRight
      size={13}
      className="text-gold opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
    />
  </Link>
);

const SkeletonLine = ({ width }: { width: string }) => (
  <div className={`h-3 ${width} animate-pulse rounded bg-white/10`} />
);

/* ── Compact newsletter (same action + reCAPTCHA as components/NewsLetter) ── */
const FooterNewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!executeRecaptcha) {
      toast.error("reCAPTCHA is not ready yet. Please try again.");
      return;
    }
    setIsLoading(true);
    try {
      const recaptchaToken = await executeRecaptcha("subscribe_newsletter");
      const result = await subscribeToNewsletterAction({
        email,
        recaptchaToken,
      });
      if (result.success) {
        toast.success("Thanks for subscribing!");
        setEmail("");
      } else {
        toast.error(result.message || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <label htmlFor="footer-newsletter" className="sr-only">
        Email address
      </label>
      <input
        id="footer-newsletter"
        type="email"
        required
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-xl border border-white/15 bg-white/5 py-3 pl-4 pr-14 text-sm text-white placeholder:text-silver/70 transition-colors focus:border-gold/60 focus:bg-white/10 focus:outline-none"
      />
      <button
        type="submit"
        disabled={isLoading}
        aria-label="Subscribe"
        className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-navy transition-colors hover:bg-gold/90 disabled:opacity-60"
      >
        <Send size={15} className={isLoading ? "animate-pulse" : ""} />
      </button>
    </form>
  );
};

const FooterNewsletter = () => {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (!siteKey) return null; // Hide quietly instead of showing a broken form
  return (
    <div>
      <ColumnTitle>Stay in the loop</ColumnTitle>
      <p className="mb-4 text-sm leading-relaxed text-silver">
        Occasional notes on building, launching and scaling digital products.
        No spam.
      </p>
      <GoogleReCaptchaProvider reCaptchaKey={siteKey}>
        <FooterNewsletterForm />
      </GoogleReCaptchaProvider>
    </div>
  );
};

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [footerData, setFooterData] = useState<{
    siteSettings: any;
    services: any[];
  }>({ siteSettings: null, services: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getFooterData()
      .then(setFooterData)
      .catch((error) => console.error("Failed to fetch footer data:", error))
      .finally(() => setIsLoading(false));
  }, []);

  const { siteSettings, services } = footerData;
  const featuredServices = services.slice(0, 6);

  // 🖼️ Hybrid: CMS logo first, local public asset as safety net
  const logoUrl = siteSettings?.logoUrl;
  const [logoFailed, setLogoFailed] = useState(false);
  useEffect(() => setLogoFailed(false), [logoUrl]);
  const logoSrc = !logoUrl || logoFailed ? "/ignot-logo.png" : logoUrl;

  // Only show socials that are actually configured in the CMS
  const socials = [
    { icon: FaLinkedinIn, href: siteSettings?.linkedin, label: "LinkedIn" },
    { icon: FaInstagram, href: siteSettings?.instagram, label: "Instagram" },
    { icon: FaTwitter, href: siteSettings?.twitter, label: "Twitter" },
    { icon: FaFacebookF, href: siteSettings?.facebook, label: "Facebook" },
    { icon: FaGithub, href: siteSettings?.github, label: "GitHub" },
  ].filter((s) => Boolean(s.href));

  const whatsApp: string | undefined = siteSettings?.whatsAppNo;
  // wa.me needs the country code; CMS numbers are stored without +91.
  const waDigits = whatsApp?.replace(/\D/g, "");
  const whatsAppHref = waDigits
    ? `https://wa.me/${waDigits.length === 10 ? `91${waDigits}` : waDigits}`
    : undefined;

  const offices = [
    siteSettings?.mainOffice && {
      label: "Main office",
      address: siteSettings.mainOffice as string,
      href: siteSettings.googleMapUrl as string | undefined,
    },
    // Skip the branch card when the CMS lists the same address twice
    siteSettings?.branchOffice &&
      siteSettings.branchOffice.trim().toLowerCase() !==
        siteSettings.mainOffice?.trim().toLowerCase() && {
      label: "Branch office",
      address: siteSettings.branchOffice as string,
      href: undefined,
    },
  ].filter(Boolean) as { label: string; address: string; href?: string }[];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* Decorative glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── CTA band ─────────────────────────────────────────── */}
        <motion.div
          {...fadeUp()}
          className="relative -mb-px pt-16 sm:pt-20 pb-14 sm:pb-16 border-b border-white/10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
              Let&rsquo;s build together
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight">
              Have a product in mind?
              <br />
              <span className="text-gold">Let&rsquo;s make it real.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-silver leading-relaxed">
              From MVP to enterprise platform, we design, build and scale
              software for teams in the U.S., U.K., Canada and UAE.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-stretch xl:items-center lg:justify-end">
            <Link
              href="/quote"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-navy shadow-[0_10px_30px_-10px_rgba(212,175,55,0.8)] transition-all hover:-translate-y-0.5 hover:bg-gold/90"
            >
              Get a free quote
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold/60 hover:text-gold"
            >
              Talk to our team
            </Link>
          </div>
        </motion.div>

        {/* ── Main grid ────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr] gap-x-8 gap-y-12 py-14 sm:py-16">
          {/* Brand */}
          <motion.div
            {...fadeUp(0.05)}
            className="col-span-2 md:col-span-3 lg:col-span-1 space-y-6"
          >
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="Maldonite home"
            >
              <Image
                src={logoSrc}
                alt="Maldonite"
                width={44}
                height={44}
                className="object-contain transition-transform duration-300 group-hover:-rotate-6"
                onError={() => setLogoFailed(true)}
              />
              <span className="leading-none">
                <span className="block text-2xl font-semibold [font-family:var(--font-heading)]">
                  Maldon<span className="text-gold">i</span>te
                </span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-silver">
                  Shaping Digital Gold
                </span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-silver">
              A remote-first software team from Panchkula, building scalable
              web apps, SaaS platforms and AI integrations since 2020.
            </p>

            <ul className="space-y-2.5 text-sm">
              {isLoading && (
                <>
                  <li>
                    <SkeletonLine width="w-48" />
                  </li>
                  <li>
                    <SkeletonLine width="w-36" />
                  </li>
                </>
              )}
              {siteSettings?.email && (
                <li>
                  <a
                    href={`mailto:${siteSettings.email}`}
                    className="inline-flex items-center gap-2.5 text-white break-all hover:text-gold transition-colors"
                  >
                    <Mail size={15} className="text-gold shrink-0" />
                    {siteSettings.email}
                  </a>
                </li>
              )}
              {siteSettings?.contactNo1 && (
                <li>
                  <a
                    href={`tel:+91${siteSettings.contactNo1}`}
                    className="inline-flex items-center gap-2.5 text-white hover:text-gold transition-colors"
                  >
                    <Phone size={15} className="text-gold shrink-0" />
                    +91 {siteSettings.contactNo1}
                  </a>
                </li>
              )}
            </ul>

            {(socials.length > 0 || whatsAppHref) && (
              <div className="flex flex-wrap items-center gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-silver transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                  >
                    <Icon size={14} />
                  </a>
                ))}
                {whatsAppHref && (
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-silver transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                  >
                    <FaWhatsapp size={15} />
                  </a>
                )}
              </div>
            )}
          </motion.div>

          {/* Services */}
          <motion.nav {...fadeUp(0.1)} aria-label="Services">
            <ColumnTitle>Services</ColumnTitle>
            <ul className="space-y-3">
              {featuredServices.length > 0
                ? featuredServices.map((service) => (
                    <li key={service.slug || service._id}>
                      <FooterNavLink href={`/service/${service.slug}`}>
                        {service.title}
                      </FooterNavLink>
                    </li>
                  ))
                : ["w-32", "w-40", "w-28", "w-36"].map((w) => (
                    <li key={w}>
                      <SkeletonLine width={w} />
                    </li>
                  ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-white transition-colors"
                >
                  All services
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            </ul>
          </motion.nav>

          {/* Work */}
          <motion.nav {...fadeUp(0.15)} aria-label="Work">
            <ColumnTitle>Work</ColumnTitle>
            <ul className="space-y-3">
              {workLinks.map((l) => (
                <li key={l.href}>
                  <FooterNavLink href={l.href}>{l.name}</FooterNavLink>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Company */}
          <motion.nav {...fadeUp(0.2)} aria-label="Company">
            <ColumnTitle>Company</ColumnTitle>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <FooterNavLink href={l.href}>{l.name}</FooterNavLink>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Newsletter + Maldo */}
          <motion.div
            {...fadeUp(0.25)}
            className="col-span-2 md:col-span-3 lg:col-span-1 space-y-6"
          >
            <FooterNewsletter />
            <Link
              href="/maldo"
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-gold/40"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold text-navy">
                <Bot size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">
                  Questions? Ask Maldo
                </span>
                <span className="block text-xs text-silver">
                  Our AI assistant answers project questions
                </span>
              </span>
              <ArrowUpRight
                size={16}
                className="text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        </div>

        {/* ── Offices ──────────────────────────────────────────── */}
        {offices.length > 0 && (
          <div className={`grid gap-4 pb-12 ${offices.length > 1 ? "sm:grid-cols-2" : "sm:max-w-md"}`}>
            {offices.map((o) => {
              const inner = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                    <MapPin size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                      {o.label}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-white">
                      {o.address}
                    </span>
                  </span>
                </>
              );
              return o.href ? (
                <a
                  key={o.label}
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 p-5 transition-colors hover:border-gold/40"
                >
                  {inner}
                  <ArrowUpRight
                    size={16}
                    className="ml-auto shrink-0 text-silver transition-colors group-hover:text-gold"
                  />
                </a>
              ) : (
                <div
                  key={o.label}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 p-5"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Giant wordmark ─────────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden"
      >
        <p className="text-center font-bold leading-none tracking-tighter [font-family:var(--font-heading)] text-[22vw] lg:text-[16rem] bg-gradient-to-b from-white/[0.07] to-transparent bg-clip-text text-transparent -mb-[0.22em]">
          Maldonite
        </p>
      </div>

      {/* ── Bottom bar ─────────────────────────────────────────── */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-silver">
          <p>&copy; {currentYear} Maldonite. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-5">
            {legalLinks.map(({ name, href }) => (
              <Link
                key={name}
                href={href}
                className="hover:text-gold transition-colors"
              >
                {name}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 text-silver hover:text-gold transition-colors"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 text-gold transition-all group-hover:-translate-y-0.5 group-hover:bg-gold group-hover:text-navy">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
