import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TechStrip from "@/components/home/TechStrip";
import HomeServices from "@/components/home/HomeServices";
import HomeWork from "@/components/home/HomeWork";
import HomeProcess from "@/components/home/HomeProcess";
import HomeIndustries from "@/components/home/HomeIndustries";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import HomeFAQ from "@/components/home/HomeFAQ";

export const metadata: Metadata = {
  title: {
    absolute: "Maldonite | Software, Web Apps & SaaS Development",
  },
  description:
    "Maldonite designs and builds websites, web apps, SaaS products, and AI-powered software for ambitious teams—from product strategy and UX through launch.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Maldonite | Software, Web Apps & SaaS Development",
    description:
      "Websites, web apps, SaaS products, and AI-powered software—designed and built with Maldonite, from product strategy through launch.",
    url: "/",
    siteName: "Maldonite",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Maldonite — shaping digital products, web apps, and software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maldonite | Software, Web Apps & SaaS Development",
    description:
      "Websites, web apps, SaaS products, and AI-powered software—designed and built with Maldonite, from product strategy through launch.",
    images: ["/opengraph-image"],
  },
};

export default function Home() {
  return (
    <main className="home-theme bg-white text-ink dark:bg-ink-black dark:text-white">
      {/* Hero canvas sits behind the fixed transparent header so the navbar
          blends into it. Soft grey wash in light mode, primary black in dark. */}
      <div className="relative overflow-hidden bg-white dark:bg-ink-black">
        <Hero />
      </div>

      <TechStrip />
      <HomeServices />
      <HomeWork />
      <HomeProcess />
      <HomeIndustries />
      <HomeTestimonials />
      <HomeFAQ />
    </main>
  );
}
