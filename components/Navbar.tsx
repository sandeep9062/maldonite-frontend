"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  Briefcase,
  FolderKanban,
  Boxes,
  Building2,
  Workflow,
  Users,
  Newspaper,
  Sparkles,
  Bot,
} from "lucide-react";
import {
  FaCode,
  FaPaintBrush,
  FaRobot,
  FaChartLine,
  FaShoppingCart,
  FaMobileAlt,
  FaCloud,
  FaCogs,
} from "react-icons/fa";
import ToggleButton from "./ToggleButton";
import { getNavbarData } from "@/app/actions/navbarData";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  FaCode,
  FaPaintBrush,
  FaRobot,
  FaChartLine,
  FaShoppingCart,
  FaMobileAlt,
  FaCloud,
  FaCogs,
};

type MenuItem = {
  name: string;
  href: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

// Grouped navigation — fewer top-level choices, every route still reachable.
const workItems: MenuItem[] = [
  {
    name: "Portfolio",
    href: "/portfolio",
    desc: "Selected client work and case studies",
    icon: Briefcase,
  },
  {
    name: "Projects",
    href: "/projects",
    desc: "Featured builds across industries",
    icon: FolderKanban,
  },
  {
    name: "SaaS Products",
    href: "/products",
    desc: "Products we've designed and built",
    icon: Boxes,
  },
];

const companyItems: MenuItem[] = [
  {
    name: "About us",
    href: "/about",
    desc: "Our story, mission and team",
    icon: Building2,
  },

  {
    name: "Careers",
    href: "/career",
    desc: "Join our remote-first team",
    icon: Users,
  },
  {
    name: "Blog",
    href: "/blog",
    desc: "Notes on software, AI and growth",
    icon: Newspaper,
  },
];

type TopItem =
  | { kind: "link"; name: string; href: string }
  | { kind: "menu"; id: "services" | "work" | "company"; name: string };

const topItems: TopItem[] = [
  { kind: "menu", id: "services", name: "Services" },
  { kind: "menu", id: "work", name: "Work" },
  { kind: "link", name: "Industries", href: "/industries" },
  { kind: "link", name: "Pricing", href: "/pricing" },
  { kind: "menu", id: "company", name: "Company" },
];

// Dropdown-close grace period. Mirrors --duration-fast (MOTION DURATION
// TOKENS in globals.css).
const NAVBAR_DROPDOWN_CLOSE_DELAY_MS = 300;

export default function Navbar() {
  const [navbarData, setNavbarData] = useState<{
    siteSettings: any;
    services: any[];
  }>({ siteSettings: null, services: [] });

  useEffect(() => {
    getNavbarData()
      .then(setNavbarData)
      .catch((error) => console.error("Failed to fetch navbar data:", error));
  }, []);

  const { siteSettings, services } = navbarData;
  // 🖼️ Hybrid: CMS logo first, local public asset as safety net
  const logoUrl = siteSettings?.logoUrl;
  const [logoFailed, setLogoFailed] = useState(false);
  useEffect(() => setLogoFailed(false), [logoUrl]);
  const logoSrc = !logoUrl || logoFailed ? "/ignot-logo.png" : logoUrl;

  const email: string | undefined = siteSettings?.email;
  const phone: string | undefined = siteSettings?.contactNo1;

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const pathname = usePathname();
  const closeTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  // Lock page scroll while the mobile panel is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Escape closes any open menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openNow = useCallback((id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(id);
  }, []);
  const closeSoon = useCallback(() => {
    closeTimer.current = setTimeout(
      () => setOpenMenu(null),
      NAVBAR_DROPDOWN_CLOSE_DELAY_MS,
    );
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const menuActive = (id: string) => {
    if (id === "services")
      return pathname === "/services" || pathname.startsWith("/service/");
    if (id === "work") return workItems.some((i) => isActive(i.href));
    if (id === "company") return companyItems.some((i) => isActive(i.href));
    return false;
  };

  const renderServiceIcon = (name?: string) => {
    const Icon = name ? iconMap[name] : undefined;
    return Icon ? (
      <Icon size={15} className="text-gold-text dark:text-gold" />
    ) : (
      <Sparkles size={15} className="text-gold-text dark:text-gold" />
    );
  };

  const topLinkClass = (active: boolean, open = false) =>
    `relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
      active
        ? "text-navy dark:text-white bg-gold/15"
        : open
          ? "text-navy dark:text-white bg-navy/5 dark:bg-white/10"
          : "text-navy/75 dark:text-white/75 hover:text-navy dark:hover:text-white hover:bg-navy/5 dark:hover:bg-white/10"
    }`;

  const panelClass =
    "absolute top-full mt-3 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_30px_70px_-25px_rgba(13,19,33,0.4)] z-(--z-dropdown) dark:border-white/10 dark:bg-darkbg2";

  const panelMotion = {
    initial: { opacity: 0, y: -6, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -6, scale: 0.98 },
    transition: { duration: 0.18, ease: "easeOut" as const },
  };

  const renderMenuRow = (item: MenuItem) => {
    const Icon = item.icon;
    return (
      <Link
        key={item.href}
        href={item.href}
        role="menuitem"
        className={`group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gold/10 ${
          isActive(item.href) ? "bg-gold/10" : ""
        }`}
      >
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-navy/10 bg-white text-navy transition-colors group-hover:border-gold/50 group-hover:text-gold-text dark:border-white/10 dark:bg-white/5 dark:text-white dark:group-hover:text-gold">
          <Icon size={16} />
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1 text-sm font-semibold text-navy dark:text-white">
            {item.name}
            <ArrowRight
              size={13}
              className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 text-gold-text dark:text-gold"
            />
          </span>
          <span className="mt-0.5 block text-xs text-slate-600 dark:text-silver">
            {item.desc}
          </span>
        </span>
      </Link>
    );
  };

  const mobileRowClass = (active: boolean) =>
    `flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors ${
      active
        ? "bg-gold/10 text-gold-text dark:text-gold"
        : "text-navy dark:text-white hover:bg-navy/5 dark:hover:bg-white/5"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-(--z-navbar)">
      {/* ── Utility bar (desktop, collapses on scroll) ──────────── */}
      <div
        className={`hidden lg:block overflow-hidden bg-navy text-white transition-all duration-300 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-5 text-silver">
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <Mail size={13} className="text-gold" />
                {email}
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <Phone size={13} className="text-gold" />
                {phone}
              </a>
            )}
            <span className="hidden xl:inline">
              Remote-first · Clients in the U.S., U.K., Canada &amp; UAE
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/maldo"
              className="inline-flex items-center gap-1.5 text-silver hover:text-gold transition-colors"
            >
              <Bot size={13} className="text-gold" />
              Ask Maldo, our AI assistant
            </Link>
            <Link
              href="/career"
              className="text-silver hover:text-gold transition-colors"
            >
              Careers
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main bar — full width at top, floating pill on scroll ── */}
      <div
        className={`transition-all duration-300 ${
          scrolled ? "px-3 sm:px-5 pt-3" : "px-0 pt-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "max-w-6xl h-16 rounded-2xl border border-navy/10 bg-white/80 px-4 sm:px-5 shadow-[0_16px_40px_-20px_rgba(13,19,33,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-navy/80"
              : "max-w-7xl h-20 border border-transparent bg-transparent px-5 sm:px-8"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2"
            aria-label="Maldonite home"
          >
            <Image
              src={logoSrc}
              alt="Maldonite"
              width={38}
              height={38}
              className="object-contain transition-transform duration-300 group-hover:-rotate-6"
              onError={() => setLogoFailed(true)}
            />
            <span className="leading-none">
              <span className="block text-lg sm:text-xl font-semibold [font-family:var(--font-heading)] text-navy dark:text-white">
                Maldon<span className="text-gold">i</span>te
              </span>
              <span className="block mt-1 text-[9px] tracking-[0.18em] uppercase text-slate-600 dark:text-silver">
                Shaping Digital Gold
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {topItems.map((item) => {
              if (item.kind === "link") {
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={topLinkClass(isActive(item.href))}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                );
              }

              const open = openMenu === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => openNow(item.id)}
                  onMouseLeave={closeSoon}
                >
                  <button
                    type="button"
                    className={topLinkClass(menuActive(item.id), open)}
                    aria-expanded={open}
                    aria-haspopup="menu"
                    onClick={() => setOpenMenu(open ? null : item.id)}
                  >
                    {item.name}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {open && item.id === "services" && (
                      <motion.div
                        {...panelMotion}
                        role="menu"
                        aria-label="Services"
                        className={`${panelClass} left-0 w-[760px] grid grid-cols-[1fr_250px]`}
                      >
                        <div className="p-4">
                          <div className="flex items-center justify-between px-3 pb-2">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600 dark:text-silver">
                              What we build
                            </span>
                            <Link
                              href="/services"
                              className="group inline-flex items-center gap-1 text-xs font-semibold text-gold-text hover:text-navy dark:text-gold dark:hover:text-white"
                            >
                              All services
                              <ChevronRight
                                size={13}
                                className="transition-transform group-hover:translate-x-0.5"
                              />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            {services.length === 0
                              ? [...Array(6)].map((_, i) => (
                                  <div
                                    key={i}
                                    className="m-1 h-14 animate-pulse rounded-xl bg-navy/5 dark:bg-white/5"
                                  />
                                ))
                              : services.slice(0, 8).map((service) => (
                                  <Link
                                    key={service.slug}
                                    href={`/service/${service.slug}`}
                                    role="menuitem"
                                    className={`group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gold/10 ${
                                      pathname === `/service/${service.slug}`
                                        ? "bg-gold/10"
                                        : ""
                                    }`}
                                  >
                                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/10 transition-colors group-hover:bg-gold/20">
                                      {renderServiceIcon(service.icon)}
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block text-sm font-semibold text-navy dark:text-white line-clamp-1">
                                        {service.title}
                                      </span>
                                      {service.category && (
                                        <span className="mt-0.5 block text-xs text-slate-600 dark:text-silver line-clamp-1">
                                          {service.category}
                                        </span>
                                      )}
                                    </span>
                                  </Link>
                                ))}
                          </div>
                        </div>

                        {/* Featured panel */}
                        <div className="relative flex flex-col justify-between overflow-hidden bg-navy p-6 text-white">
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/20 blur-3xl"
                          />
                          <div className="relative">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
                              <Sparkles size={11} />
                              Free estimate
                            </span>
                            <p className="mt-4 text-lg font-semibold leading-snug">
                              Not sure what you need?
                            </p>
                            <p className="mt-2 text-sm text-silver leading-relaxed">
                              Tell us about your idea and we&rsquo;ll suggest
                              the right scope, stack and budget.
                            </p>
                          </div>
                          <div className="relative mt-6 space-y-3">
                            <Link
                              href="/quote"
                              className="group flex items-center justify-center gap-1.5 rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-gold/90"
                            >
                              Get a quote
                              <ArrowRight
                                size={14}
                                className="transition-transform group-hover:translate-x-0.5"
                              />
                            </Link>
                            <Link
                              href="/maldo"
                              className="flex items-center justify-center gap-1.5 text-xs font-medium text-silver hover:text-gold transition-colors"
                            >
                              <Bot size={13} />
                              Or ask Maldo, our AI assistant
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {open && item.id === "work" && (
                      <motion.div
                        {...panelMotion}
                        role="menu"
                        aria-label="Work"
                        className={`${panelClass} left-0 w-[340px] p-2`}
                      >
                        {workItems.map(renderMenuRow)}
                      </motion.div>
                    )}

                    {open && item.id === "company" && (
                      <motion.div
                        {...panelMotion}
                        role="menu"
                        aria-label="Company"
                        className={`${panelClass} right-0 w-[560px] grid grid-cols-2`}
                      >
                        <div className="p-2">
                          {companyItems.map(renderMenuRow)}
                        </div>
                        <div className="m-2 flex flex-col justify-between rounded-xl bg-gold-cream/70 p-5 dark:bg-white/5">
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-text dark:text-gold">
                              Since 2020
                            </span>
                            <p className="mt-3 text-base font-semibold leading-snug text-navy dark:text-white">
                              A remote-first team from Panchkula, building for
                              clients worldwide.
                            </p>
                          </div>
                          <Link
                            href="/contact"
                            className="group mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold-text hover:text-navy dark:text-gold dark:hover:text-white"
                          >
                            Talk to our team
                            <ArrowUpRight
                              size={14}
                              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ToggleButton />
            <Link
              href="/contact"
              className={`hidden xl:inline-flex rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/contact")
                  ? "text-navy dark:text-white bg-gold/15"
                  : "text-navy/75 hover:text-navy hover:bg-navy/5 dark:text-white/75 dark:hover:text-white dark:hover:bg-white/10"
              }`}
            >
              Contact
            </Link>
            <Link
              href="/quote"
              className="group hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-navy shadow-[0_8px_20px_-8px_rgba(212,175,55,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold/90"
            >
              Get a Quote
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <button
              type="button"
              className="lg:hidden rounded-xl p-2 text-navy hover:bg-navy/5 dark:text-white dark:hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile panel ───────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-navy/50 backdrop-blur-sm z-(--z-drawer)"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key="panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="lg:hidden fixed top-0 right-0 bottom-0 w-full max-w-sm flex flex-col bg-white dark:bg-navy shadow-2xl z-(--z-drawer)"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-navy/10 dark:border-white/10">
                <Link href="/" className="flex items-center gap-2">
                  <Image
                    src={logoSrc}
                    alt="Maldonite"
                    width={32}
                    height={32}
                    className="object-contain"
                    onError={() => setLogoFailed(true)}
                  />
                  <span className="text-lg font-semibold [font-family:var(--font-heading)] text-navy dark:text-white">
                    Maldon<span className="text-gold">i</span>te
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl p-2 text-navy hover:bg-navy/5 dark:text-white dark:hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav
                className="flex-1 overflow-y-auto px-3 py-4"
                aria-label="Mobile"
              >
                {topItems.map((item) => {
                  if (item.kind === "link") {
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={mobileRowClass(isActive(item.href))}
                      >
                        {item.name}
                      </Link>
                    );
                  }
                  const expanded = mobileSection === item.id;
                  const rows =
                    item.id === "services"
                      ? services.slice(0, 8).map((s) => ({
                          name: s.title as string,
                          href: `/service/${s.slug}`,
                        }))
                      : (item.id === "work" ? workItems : companyItems).map(
                          (i) => ({ name: i.name, href: i.href }),
                        );
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSection(expanded ? null : item.id)
                        }
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-navy/5 dark:hover:bg-white/5 ${
                          menuActive(item.id)
                            ? "text-gold-text dark:text-gold"
                            : "text-navy dark:text-white"
                        }`}
                        aria-expanded={expanded}
                      >
                        {item.name}
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 mb-2 border-l border-gold/40 pl-3">
                              {item.id === "services" && (
                                <Link
                                  href="/services"
                                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-gold-text dark:text-gold"
                                >
                                  All services
                                  <ChevronRight size={14} />
                                </Link>
                              )}
                              {rows.map((r) => (
                                <Link
                                  key={r.href}
                                  href={r.href}
                                  className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                                    isActive(r.href)
                                      ? "text-gold-text dark:text-gold font-semibold"
                                      : "text-slate-700 dark:text-silver hover:text-navy dark:hover:text-white"
                                  }`}
                                >
                                  {r.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
                <Link
                  href="/contact"
                  className={mobileRowClass(isActive("/contact"))}
                >
                  Contact
                </Link>

                <Link
                  href="/maldo"
                  className="mt-4 flex items-center gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-4"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gold text-navy">
                    <Bot size={18} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-navy dark:text-white">
                      Ask Maldo
                    </span>
                    <span className="block text-xs text-slate-600 dark:text-silver">
                      Our AI assistant answers project questions
                    </span>
                  </span>
                </Link>
              </nav>

              <div className="border-t border-navy/10 dark:border-white/10 p-5 space-y-3">
                {(email || phone) && (
                  <div className="flex flex-col gap-2 text-sm">
                    {email && (
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-2 text-slate-700 dark:text-silver"
                      >
                        <Mail
                          size={15}
                          className="text-gold-text dark:text-gold"
                        />
                        {email}
                      </a>
                    )}
                    {phone && (
                      <a
                        href={`tel:${phone}`}
                        className="inline-flex items-center gap-2 text-slate-700 dark:text-silver"
                      >
                        <Phone
                          size={15}
                          className="text-gold-text dark:text-gold"
                        />
                        {phone}
                      </a>
                    )}
                  </div>
                )}
                <Link
                  href="/quote"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gold py-3 text-sm font-semibold text-navy shadow-[0_8px_20px_-8px_rgba(212,175,55,0.7)] hover:bg-gold/90 transition-colors"
                >
                  Get a Quote
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
