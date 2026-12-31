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
