import { createSeoMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import TechStrip from "@/components/home/TechStrip";
import HomeServices from "@/components/home/HomeServices";
import HomeWork from "@/components/home/HomeWork";
import HomeProcess from "@/components/home/HomeProcess";
import HomeIndustries from "@/components/home/HomeIndustries";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import HomeFAQ from "@/components/home/HomeFAQ";

export const metadata = createSeoMetadata({
  path: "/",
  title: "Maldonite | Software, Web Apps & SaaS Development",
  description:
    "Maldonite designs and builds websites, web apps, SaaS products, and AI-powered software for ambitious teams—from product strategy and UX through launch.",
});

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
