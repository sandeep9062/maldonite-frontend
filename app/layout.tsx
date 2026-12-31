import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTopButton from "@/components/ScrollToTopButton";

// Heading font — Bricolage Grotesque (bold)
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-heading",
  display: "swap",
});

// Body font — Figtree
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maldonite | Websites, Web Apps & SaaS Products",
    template: "%s | Maldonite",
  },
  metadataBase: new URL("https://www.maldonite.com"),
  description:
    "Maldonite designs and builds websites, web apps, SaaS products, and AI-powered software for ambitious teams.",
  authors: [{ name: "Maldonite Team" }],
  openGraph: {
    title: "Maldonite | Websites, Web Apps & SaaS Products",
    description:
      "Maldonite designs and builds websites, web apps, SaaS products, and AI-powered software for ambitious teams.",
    url: "/",
    siteName: "Maldonite",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Maldonite — websites, web apps, SaaS products, and software",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maldonite | Websites, Web Apps & SaaS Products",
    description:
      "Maldonite designs and builds websites, web apps, SaaS products, and AI-powered software for ambitious teams.",
    images: ["/opengraph-image"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Maldonite",
    url: "https://www.maldonite.com",
    logo: "https://www.maldonite.com/ignot-logo.png",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Maldonite",
    url: "https://www.maldonite.com",
    publisher: {
      "@type": "Organization",
      name: "Maldonite",
      url: "https://www.maldonite.com",
    },
  };

  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`}>
      <head>
        {/* Preconnect to critical origins for faster resource loading */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="bg-white dark:bg-black">
        <SmoothScroll>
            <Toaster position="bottom-center" />
            <script
              id="organization-schema"
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
              }}
            />
            <script
              id="website-schema"
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
              }}
            />
            <BreadcrumbSchema />
            <Navbar />
            {children}
            <Footer />
            <WhatsAppWidget />
            <ScrollToTopButton />
          </SmoothScroll>
      </body>
    </html>
  );
}
