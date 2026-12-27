import type { Metadata } from "next";
import ProcessPageClient from "./ProcessPageClient";

export const metadata: Metadata = {
  title: "Our Process | Maldonite",
  description:
    "Maldonite's proven 5-step process from discovery to launch. Transparent, collaborative, and built to deliver results for your business.",
  openGraph: {
    title: "Our Process | Maldonite",
    description:
      "Discover Maldonite's 5-step development process — Discovery, Design, Development, QA, Launch — delivering scalable software and digital experiences.",
    url: "https://www.maldonite.com/process",
    images: [
      {
        url: "https://www.maldonite.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Our Process - Maldonite",
      },
    ],
  },
};

export default function ProcessPage() {
  return <ProcessPageClient />;
}