import type { Metadata } from "next";
import CareersPageClient from "./CareersPageClient";

export const metadata: Metadata = {
  title: "Careers at Maldonite | Join Our Team",
  description:
    "Join Maldonite — explore career opportunities in full-stack development, AI/ML engineering, business operations, and more. Build the future with a team that values competence over credentials. We're hiring for remote-first roles in Chandigarh, Panchkula, and hybrid positions.",
  keywords: [
    "Maldonite careers",
    "Maldonite jobs",
    "work at Maldonite",
    "Maldonite hiring",
    "software developer jobs Chandigarh",
    "AI ML engineer jobs Panchkula",
    "full stack developer jobs",
    "internship Chandigarh",
    "remote software jobs",
    "join Maldonite team",
    "careers maldonite.com",
    "flutter intern",
    "Maldonite solutions careers",
  ],
  authors: [{ name: "Maldonite Team", url: "https://www.maldonite.com" }],
  openGraph: {
    title: "Careers at Maldonite | Join Our Team",
    description:
      "We're hiring passionate engineers and operators. Explore open positions at Maldonite and help us build high-performance custom software and intelligent AI systems.",
    url: "https://www.maldonite.com/career",
    siteName: "Maldonite",
    images: [
      {
        url: "https://www.maldonite.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Careers at Maldonite - Join Our Team",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@maldoniteHQ",
    creator: "@maldoniteHQ",
    title: "Careers at Maldonite | Join Our Team",
    description:
      "We're hiring passionate engineers and operators. Explore open positions at Maldonite.",
    images: ["https://www.maldonite.com/images/twitter-card.jpg"],
  },
  alternates: {
    canonical: "https://www.maldonite.com/career",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "application-name": "Maldonite",
    category: "careers",
  },
};

export default function CareersPage() {
  return <CareersPageClient />;
}
