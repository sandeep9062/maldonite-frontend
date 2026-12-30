"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import { usePathname } from "next/navigation";
import ToggleButton from "./ToggleButton";
import { motion, AnimatePresence } from "framer-motion";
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

const navLinks = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Process", href: "/process" },

  { name: "Portfolio", href: "/portfolio" },

  { name: "Meet Maldo", href: "/maldo" },
  { name: "Blogs", href: "/blog" },

  { name: "Contact", href: "/contact" },
];

// Dropdown-close grace period. Mirrors --duration-fast (MOTION DURATION
// TOKENS in globals.css); reading the CSS var from JS is not worth the
// runtime cost here, so this constant documents the coupling instead.
const NAVBAR_DROPDOWN_CLOSE_DELAY_MS = 300;

export default function Navbar() {
  const [navbarData, setNavbarData] = useState<{siteSettings: any, services: any[]}>({siteSettings: null, services: []});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getNavbarData();
        setNavbarData(data);
      } catch (error) {
        console.error("Failed to fetch navbar data:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const { siteSettings, services } = navbarData;
  // 🖼️ Hybrid: CMS logo first, local public asset as safety net
  const logoUrl = siteSettings?.logoUrl;
  const [logoFailed, setLogoFailed] = useState(false);
  useEffect(() => setLogoFailed(false), [logoUrl]);
  const logoSrc = !logoUrl || logoFailed ? "/ignot-logo.png" : logoUrl;

  // Helper function to get icon component dynamically
  const getIconComponent = (iconName: string | undefined) => {
    if (!iconName || typeof iconName !== "string") return null;

    // Try to get the icon from the iconMap
    const IconComponent = iconMap[iconName];
    return IconComponent || null;
  };

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Track scroll position to switch navbar background when scrolled down
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close drawer on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, NAVBAR_DROPDOWN_CLOSE_DELAY_MS); // = --duration-fast
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setServicesDropdownOpen(!servicesDropdownOpen);
    } else if (e.key === "Escape") {
      setServicesDropdownOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-(--z-navbar) transition-all duration-300 text-navy dark:text-white ${
        scrolled
          ? "bg-white/95 dark:bg-navy/95 shadow-md backdrop-blur-md "
          : "bg-transparent shadow-none border-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 pt-6 pb-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-[4px] sm:gap-[6px]">
          <Image
            src={logoSrc}
            alt="Maldonite"
            width={36}
            height={36}
            className="object-contain sm:w-[42px] sm:h-[42px]"
            onError={() => setLogoFailed(true)}
          />
          <div>
            <h1 className="text-base sm:text-xl font-semibold mt-1 sm:mt-2 leading-none">
              Maldon<span className="text-gold">i</span>te
            </h1>
            <p className="text-[8px] sm:text-[9px] text-gray-500 dark:text-silver">
              Shaping Digital Gold
            </p>
          </div>
        </Link>

        {/* Desktop Nav + Dark Mode Toggle + Quote Button */}
        <div className="hidden md:flex items-center gap-8">
          {/* Menu Links */}
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.name === "Services") {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      className={`text-xs font-medium tracking-wider uppercase transition px-2 py-1 rounded flex items-center gap-1 ${
                        pathname === link.href ||
                        pathname.startsWith("/service/")
                          ? "text-gold-text dark:text-gold font-semibold"
                          : "text-navy dark:text-white hover:text-gold-text dark:hover:text-gold"
                      }`}
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                      aria-label={`Services menu, ${servicesDropdownOpen ? "expanded" : "collapsed"}`}
                      onKeyDown={handleKeyDown}
                    >
                      {link.name}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${servicesDropdownOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {servicesDropdownOpen && services.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-0 mt-3 w-80 bg-navy border border-gray-700/50 rounded-xl shadow-2xl backdrop-blur-sm z-(--z-dropdown) overflow-hidden"
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                          role="menu"
                          aria-label="Services submenu"
                        >
                          {/* Header */}
                          <div className="px-4 py-3 border-b border-gray-700/50 bg-gradient-to-r from-gold/10 to-transparent">
                            <Link
                              href="/services"
                              className="flex items-center gap-2 text-sm text-gold hover:text-gold/80 transition-colors font-semibold group"
                              onClick={() => setServicesDropdownOpen(false)}
                            >
                              <span className="w-2 h-2 bg-gold rounded-full"></span>
                              All Services
                              <span className="ml-auto text-xs opacity-70 group-hover:opacity-100 transition-opacity">
                                →
                              </span>
                            </Link>
                          </div>

                          {/* Services List */}
                          <div className="max-h-96 overflow-y-auto">
                            {services.slice(0, 8).map((service, index) => (
                              <motion.div
                                key={service.slug}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.3,
                                  delay: index * 0.05,
                                }}
                              >
                                <Link
                                  href={`/service/${service.slug}`}
                                  className="flex items-start gap-3 px-4 py-3 text-sm text-white hover:bg-gradient-to-r hover:from-gray-700/50 hover:to-gold/10 hover:text-gold transition-all duration-200 group border-b border-gray-800/30 last:border-b-0"
                                  onClick={() => setServicesDropdownOpen(false)}
                                >
                                  {/* Icon */}
                                  <div className="flex-shrink-0 w-8 h-8 bg-gold/20 rounded-lg flex items-center justify-center mt-0.5 group-hover:bg-gold/30 transition-colors">
                                    {(() => {
                                      const IconComponent = getIconComponent(
                                        service.icon,
                                      );
                                      return IconComponent ? (
                                        <IconComponent
                                          size={16}
                                          className="text-gold group-hover:text-white transition-colors"
                                        />
                                      ) : (
                                        <div className="w-3 h-3 bg-gold rounded-full"></div>
                                      );
                                    })()}
                                  </div>

                                  {/* Content */}
                                  <div className="flex-1 min-w-0">
                                    <div className="font-medium text-white group-hover:text-gold transition-colors line-clamp-1">
                                      {service.title}
                                    </div>
                                    {service.desc && (
                                      <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors line-clamp-2 mt-0.5">
                                        {service.desc.length > 60
                                          ? `${service.desc.substring(0, 60)}...`
                                          : service.desc}
                                      </div>
                                    )}
                                    {service.category && (
                                      <div className="text-xs text-gold/70 mt-1 uppercase tracking-wide">
                                        {service.category}
                                      </div>
                                    )}
                                  </div>

                                  {/* Arrow */}
                                  <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ChevronDown
                                      size={14}
                                      className="rotate-[-90deg] text-gold"
                                    />
                                  </div>
                                </Link>
                              </motion.div>
                            ))}
                          </div>

                          {/* Footer */}
                          {services.length > 8 && (
                            <div className="px-4 py-3 border-t border-gray-700/50 bg-gradient-to-r from-transparent to-gold/5">
                              <Link
                                href="/services"
                                className="flex items-center justify-center gap-2 text-sm text-gold hover:text-white transition-colors font-semibold group"
                                onClick={() => setServicesDropdownOpen(false)}
                              >
                                <span>View All Services</span>
                                <ChevronDown
                                  size={14}
                                  className="rotate-[-90deg] group-hover:translate-x-1 transition-transform"
                                />
                              </Link>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-medium tracking-wider uppercase transition ${
                    pathname === link.href
                      ? "text-gold-text dark:text-gold font-semibold"
                      : "text-navy dark:text-white hover:text-gold-text dark:hover:text-gold"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Dark Mode Toggle + CTA */}
          <div className="flex items-center gap-3">
            <ToggleButton />
            <Link
              href="/quote"
              className="inline-flex items-center justify-center rounded-md bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:bg-gold/80 transition-colors"
            >
              Get Quote
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger & Theme Toggle */}
        <div className="md:hidden flex items-center gap-3">
          <ToggleButton />
          <button
            className="text-navy dark:text-white p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="absolute top-0 left-0 w-full bg-navy shadow-lg z-(--z-dropdown) max-h-screen overflow-y-auto"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 border-b border-gray-700">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-[4px] sm:gap-[5px]"
              >
                <Image
                  src={logoSrc}
                  alt="Maldonite"
                  width={32}
                  height={32}
                  className="object-contain sm:w-[35px] sm:h-[35px]"
                  onError={() => setLogoFailed(true)}
                />
                <h1 className="text-base sm:text-lg font-semibold">
                  Maldon<span className="text-gold">i</span>te
                </h1>
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="text-white hover:text-gold p-1"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col items-center gap-2 sm:gap-3 py-2 sm:py-3 px-3 sm:px-4">
              {navLinks.map((link) => {
                if (link.name === "Services") {
                  return (
                    <div key={link.name} className="w-full">
                      <button
                        onClick={() =>
                          setMobileServicesOpen(!mobileServicesOpen)
                        }
                        className={`flex items-center justify-center gap-1.5 sm:gap-2 text-xs font-medium tracking-wider uppercase transition w-full ${
                          pathname === link.href ||
                          pathname.startsWith("/service/")
                            ? "text-gold font-semibold"
                            : "text-white hover:text-gold"
                        }`}
                        aria-expanded={mobileServicesOpen}
                        aria-haspopup="true"
                        aria-label={`Mobile services menu, ${mobileServicesOpen ? "expanded" : "collapsed"}`}
                      >
                        {link.name}
                        {mobileServicesOpen ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && services.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-3 mx-4 space-y-1 overflow-hidden bg-navy border border-gray-700/50 rounded-xl"
                          >
                            {/* Mobile Services Header */}
                            <div className="px-4 py-2 border-b border-gray-700/50 bg-gradient-to-r from-gold/10 to-transparent">
                              <Link
                                href="/services"
                                className="flex items-center gap-2 text-sm text-gold font-semibold"
                                onClick={() => {
                                  setOpen(false);
                                  setMobileServicesOpen(false);
                                }}
                              >
                                <span className="w-2 h-2 bg-gold rounded-full"></span>
                                All Services
                              </Link>
                            </div>

                            {/* Mobile Services List */}
                            {services.slice(0, 8).map((service, index) => (
                              <motion.div
                                key={service.slug}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{
                                  duration: 0.3,
                                  delay: index * 0.05,
                                }}
                              >
                                <Link
                                  href={`/service/${service.slug}`}
                                  className="flex items-start gap-3 px-4 py-3 text-sm text-white hover:bg-gradient-to-r hover:from-gray-700/50 hover:to-gold/10 hover:text-gold transition-all duration-200 group border-b border-gray-800/30 last:border-b-0"
                                  onClick={() => {
                                    setOpen(false);
                                    setMobileServicesOpen(false);
                                  }}
                                >
                                  {/* Icon */}
                                  <div className="flex-shrink-0 w-8 h-8 bg-gold/20 rounded-lg flex items-center justify-center mt-0.5 group-hover:bg-gold/30 transition-colors">
                                    {(() => {
                                      const IconComponent = getIconComponent(
                                        service.icon,
                                      );
                                      return IconComponent ? (
                                        <IconComponent
                                          size={16}
                                          className="text-gold group-hover:text-white transition-colors"
                                        />
                                      ) : (
                                        <div className="w-3 h-3 bg-gold rounded-full"></div>
                                      );
                                    })()}
                                  </div>

                                  {/* Content */}
                                  <div className="flex-1 min-w-0">
                                    <div className="font-medium text-white group-hover:text-gold transition-colors line-clamp-1">
                                      {service.title}
                                    </div>
                                    {service.desc && (
                                      <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors line-clamp-2 mt-0.5">
                                        {service.desc.length > 50
                                          ? `${service.desc.substring(0, 50)}...`
                                          : service.desc}
                                      </div>
                                    )}
                                    {service.category && (
                                      <div className="text-xs text-gold/70 mt-1 uppercase tracking-wide">
                                        {service.category}
                                      </div>
                                    )}
                                  </div>

                                  {/* Arrow */}
                                  <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ChevronDown
                                      size={14}
                                      className="rotate-[-90deg] text-gold"
                                    />
                                  </div>
                                </Link>
                              </motion.div>
                            ))}

                            {/* Mobile Footer */}
                            {services.length > 8 && (
                              <div className="px-4 py-3 border-t border-gray-700/50 bg-gradient-to-r from-transparent to-gold/5">
                                <Link
                                  href="/services"
                                  className="flex items-center justify-center gap-2 text-sm text-gold hover:text-white transition-colors font-semibold group"
                                  onClick={() => {
                                    setOpen(false);
                                    setMobileServicesOpen(false);
                                  }}
                                >
                                  <span>View All Services</span>
                                  <ChevronDown
                                    size={14}
                                    className="rotate-[-90deg] group-hover:translate-x-1 transition-transform"
                                  />
                                </Link>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs font-medium tracking-wider uppercase transition ${
                      pathname === link.href
                        ? "text-gold font-semibold"
                        : "text-slate-800 dark:text-white hover:text-gold"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Button */}
            <div className="px-3 sm:px-4 py-3 sm:py-4">
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="block w-full text-center py-2.5 sm:py-3 rounded-md bg-gold text-black text-xs font-semibold uppercase tracking-wider hover:bg-gold/80 transition-colors"
              >
                Get Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
