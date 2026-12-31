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
  title: "Maldonite | Web Apps, SaaS & AI Product Development",
  description:
    "Maldonite is a full-stack development agency specializing in Next.js, MERN, AI integration, UI/UX design, and SaaS development. Build high-performing, modern projects with a team that treats your vision like gold-accent.",
  openGraph: {
    title: "Maldonite | Web Apps, SaaS & AI Product Development",
    description:
      "Maldonite is a full-stack development agency specializing in Next.js, MERN, AI integration, UI/UX design, and SaaS development.",
    url: "https://www.maldonite.com",
    images: [
      {
        url: "https://www.maldonite.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maldonite - Full-Stack Development Agency",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      {/* Hero canvas sits behind the fixed transparent header so the navbar
          blends into it. Soft grey wash in light mode, primary black in dark. */}
      <div className="relative overflow-hidden bg-gradient-to-b from-soft via-white to-white dark:from-card-dark dark:via-ink-black dark:to-ink-black">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-gold-accent/10 blur-3xl dark:bg-gold-accent/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(11,11,12,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,12,0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]"
        />
        <Hero />
      </div>

      <TechStrip />
      <HomeServices />
      <HomeWork />
      <HomeProcess />
      <HomeIndustries />
      <HomeTestimonials />
      <HomeFAQ />
    </>
  );
}
