import type { Metadata } from "next";

export const SITE_URL = "https://www.maldonite.com";
export const DEFAULT_SHARE_IMAGE = "/opengraph-image";

type SeoMetadataInput = {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

/** Create consistent, route-specific search and social metadata. */
export function createSeoMetadata({
  path,
  title,
  description,
  image = DEFAULT_SHARE_IMAGE,
  imageAlt = title,
  type = "website",
  noIndex = false,
}: SeoMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Maldonite",
      locale: "en_US",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Flatten CMS text before using it in search snippets or social metadata. */
export function toSeoText(value: unknown, maxLength = 160): string {
  if (typeof value !== "string") return "";
  const text = value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  const shortened = text.slice(0, maxLength - 1).replace(/\s+\S*$/, "");
  return `${shortened || text.slice(0, maxLength - 1)}…`;
}

export function absoluteSiteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, SITE_URL).toString();
}
