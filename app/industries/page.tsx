import type { Metadata } from "next";
import IndustriesPageClient from "./IndustriesPageClient";

export const metadata: Metadata = {
  title: "Industries We Serve | Maldonite",
  description:
    "Explore how Maldonite shapes digital products for healthcare, commerce, financial services, real estate, education, travel, logistics, and startups.",
  openGraph: {
    title: "Industries We Serve | Maldonite",
    description:
      "From customer experiences to the systems behind them, discover how Maldonite approaches digital products across industries.",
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
