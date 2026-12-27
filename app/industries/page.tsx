import type { Metadata } from "next";
import IndustriesPageClient from "./IndustriesPageClient";

export const metadata: Metadata = {
  title: "Industries We Serve | Maldonite",
  description:
    "Maldonite serves businesses across Healthcare, E-commerce, FinTech, Real Estate, Education, Travel, Logistics, and Startups. Industry-specific digital solutions.",
  openGraph: {
    title: "Industries We Serve | Maldonite",
    description:
      "Explore Maldonite's industry-specific solutions — from healthcare to SaaS, we build digital experiences for every sector.",
    url: "https://www.maldonite.com/industries",
    images: [
      {
        url: "https://www.maldonite.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Industries We Serve - Maldonite",
      },
    ],
  },
};

export default function IndustriesPage() {
  return <IndustriesPageClient />;
}