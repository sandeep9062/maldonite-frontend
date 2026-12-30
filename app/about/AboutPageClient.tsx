"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import {
  FaUsers,
  FaLaptopCode,
  FaIndustry,
  FaBrain,
  FaCheckCircle,
} from "react-icons/fa";

import OurClients from "./ourClients/OurClients";
import OurStory from "./ourStory/OurStory";
import CTAWithForm from "../../components/CTAWithForm";

import { getSiteSettingsAction } from "@/app/actions/siteSettings";
import { getWebsiteImageByContext } from "@/app/actions/websiteImages";

const missionPoints = [
  "Full-stack development using MERN & Next.js",
  "Tailored eCommerce portals with real-time analytics",
  "Intuitive UI/UX systems and responsive design",
  "API-first architecture & cloud-native deployment",
  "Data-driven SEO & growth-focused digital marketing",
  "AI integrations: Chatbots, OCR, TTS, and automation",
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

  const aboutStats = [
    {
      icon: <FaUsers className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "Clients Served",
      value: `${siteSettings?.clientsServed ?? 0}+`,
    },
    {
      icon: <FaLaptopCode className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "Projects Completed",
      value: `${siteSettings?.projectsCompleted ?? 0}+`,
    },
    {
      icon: <FaIndustry className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "Industries Served",
      value: `${siteSettings?.industriesServed ?? 0}+`,
    },
    {
      icon: <FaBrain className="w-5 h-5 sm:w-6 sm:h-6" />,
      label: "AI Integrations",
      value: `${siteSettings?.aiIntegrations ?? 0}+`,
    },
  ];

  return (
    <>
      <main className="min-h-screen pt-28 sm:pt-36 text-gray-800 dark:text-gray-100 bg-white dark:bg-darkbg1 px-4 sm:px-6 md:px-8 lg:px-12 transition-colors duration-300">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto px-0 sm:px-4">
          <div className="relative mx-auto mb-4 sm:mb-6 sparkle-animation w-16 h-16 sm:w-20 sm:h-20">
            <Image
              src={logoSrc}
              alt="Maldonite logo"
              fill
              sizes="80px"
              className="object-contain"
              priority
              onError={() => setLogoFailed(true)}
            />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4 md:mb-6 leading-tight">
            About Maldon<span className="text-gold">i</span>te
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Empowering businesses with modern software, scalable design, and
            intelligent automation. We specialize in building robust, elegant
            digital experiences for startups and enterprises alike.
          </p>
        </section>

        <Separator className="my-8 sm:my-10 md:my-12 lg:my-16" />

        {/* Mission Section */}
        <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left Image */}
          <div className="relative w-full aspect-[4/3] sm:aspect-video md:aspect-auto md:h-80 lg:h-96 rounded-xl overflow-hidden">
            <Image
              src={missionSrc}
              alt={missionAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover rounded-xl"
              onError={() => setMissionFailed(true)}
            />
          </div>

          {/* Right Text */}
          <div className="text-left">
            <h2 className="font-bold mb-2 sm:mb-3 md:mb-4 text-2xl sm:text-3xl md:text-4xl text-navy dark:text-white">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 mb-2 sm:mb-3 md:mb-4 leading-relaxed">
              At <strong>Maldonite</strong>, we craft software that scales,
              performs, and delivers results. Our goal is to empower businesses
              through strategic, data-driven digital products.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              We partner with visionary teams to co-create experiences that
              disrupt and delight. Every product we build is grounded in
              research, driven by performance, and built to scale.
            </p>
          </div>
        </section>

        <Separator className="my-8 sm:my-10 md:my-12 lg:my-16" />

        {/* What We Do Section */}
        <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left Text — shows first on mobile (text first), image below */}
          <div className="text-left order-1 md:order-none">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 md:mb-4 text-navy dark:text-white">
              What We Do
            </h2>
            <ul className="space-y-2 sm:space-y-3 md:space-y-4 text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300">
              {missionPoints.map((point, index) => (
                <li key={index} className="flex gap-2 sm:gap-3 items-start">
                  <FaCheckCircle className="text-gold w-4 h-4 sm:w-5 sm:h-5 mt-0.5 sm:mt-1 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image */}
          <div className="relative w-full aspect-[4/3] sm:aspect-video md:aspect-auto md:h-80 lg:h-96 rounded-xl overflow-hidden order-2 md:order-none">
            <Image
              src={whatWeDoSrc}
              alt={whatWeDoAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover rounded-xl"
              onError={() => setWhatWeDoFailed(true)}
            />
          </div>
        </section>

        <Separator className="my-8 sm:my-10 md:my-12 lg:my-16" />

        {/* Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 text-center max-w-6xl mx-auto mb-12 sm:mb-16 md:mb-20">
          {aboutStats.map((stat, index) => (
            <div
              key={index}
              className="bg-muted dark:bg-darkbg2 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="mb-2 sm:mb-3 flex justify-center text-gold">
                {stat.icon}
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-navy dark:text-white">
                {stat.value}
              </h3>
              <p className="text-sm sm:text-sm md:text-base text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        <Separator />
      </main>

      {/* Additional Sections */}
      <OurStory />
      {/* <OurClients /> */}
      <CTAWithForm />
    </>
  );
}
