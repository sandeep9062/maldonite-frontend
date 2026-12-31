import type { Metadata } from "next";
import React from "react";

// Define metadata for the Meet Maldo page
export const metadata: Metadata = {
  title: "Meet Maldo, Maldonite’s AI Project Guide",
  description:
    "Meet Maldo, Maldonite’s AI guide for exploring services, shaping an early project idea, and finding a useful next step.",
  keywords: [
    "Meet Maldo",
    "Maldonite Maldo",
    "Maldonite team",
    "AI project guide",
    "project planning assistant",
    "web development",
    "Maldonite",
  ],
  openGraph: {
    title: "Meet Maldo, Maldonite’s AI Project Guide",
    description:
      "Explore services, talk through an early idea, and find your next step with Maldo, Maldonite’s AI project guide.",
    url: "https://www.maldonite.com/maldo",
    siteName: "Maldonite",
    images: [
      {
        url: "https://www.maldonite.com/images/og-image-maldo.jpg",
        width: 1200,
        height: 630,
        alt: "Meet Maldo - Maldonite’s AI project guide",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet Maldo, Maldonite’s AI Project Guide",
    description:
      "Explore services and shape your early project idea with Maldo, Maldonite’s AI project guide.",
    images: ["https://www.maldonite.com/images/twitter-card-maldo.jpg"],
    creator: "@maldoniteHQ",
  },
};

export default function MaldoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {/* The actual Maldo page component (now page.tsx) will be rendered as children */}
      {children}
    </section>
  );
}
