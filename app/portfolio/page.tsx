import type { Metadata } from "next";
import PortfolioPageClient from "./PortfolioPageClient";
import { getProjects } from "@/app/actions/projects";
import { getProducts } from "@/app/actions/products";
import { getSiteSettingsAction } from "@/app/actions/siteSettings";

export const metadata: Metadata = {
  title: "Portfolio | Maldonite",
  description:
    "Explore Maldonite's portfolio showcasing projects, SaaS products, and milestones across web development, AI, mobile apps, and digital marketing.",
  openGraph: {
    title: "Portfolio | Maldonite - Projects & SaaS Products",
    description:
      "Browse Maldonite's portfolio of featured projects, SaaS products, and company milestones.",
    url: "https://www.maldonite.com/portfolio",
    images: [
      {
        url: "https://www.maldonite.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maldonite Portfolio - Projects & SaaS Products",
      },
    ],
  },
};

export default async function PortfolioPage() {
  const [projects, products, settingsResult] = await Promise.all([
    getProjects(),
    getProducts(),
    getSiteSettingsAction(),
  ]);
  console.log("Projects:", projects);

  return (
    <PortfolioPageClient
      initialProjects={projects}
      products={products}
      siteSettings={settingsResult.success ? settingsResult.settings : null}
    />
  );
}


