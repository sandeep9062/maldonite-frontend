import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import Project from "@/lib/models/Projects";
import Service from "@/lib/models/Services";
import Product from "@/lib/models/Product";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

type SlugRecord = {
  slug?: string;
  updatedAt?: Date | string;
};

const staticPaths = [
  "/",
  "/about",
  "/blog",
  "/career",
  "/contact",
  "/industries",
  "/maldo",
  "/portfolio",
  "/pricing",
  "/privacy-policy",
  "/products",
  "/projects",
  "/quote",
  "/services",
  "/terms",
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatLastModified(value?: Date | string): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export async function GET() {
  await connectDB();

  const [blogs, projects, services, products] = await Promise.all([
    Blog.find({ status: "published" }).select("slug updatedAt").lean(),
    Project.find({}).select("slug updatedAt").lean(),
    Service.find({}).select("slug updatedAt").lean(),
    Product.find({}).select("slug updatedAt").lean(),
  ]);

  const dynamicEntries: Array<{ path: string; updatedAt?: Date | string }> = [
    ...(blogs as SlugRecord[]).map((item) => ({
      path: `/blog/${encodeURIComponent(item.slug || "")}`,
      updatedAt: item.updatedAt,
    })),
    ...(projects as SlugRecord[]).map((item) => ({
      path: `/projects/${encodeURIComponent(item.slug || "")}`,
      updatedAt: item.updatedAt,
    })),
    ...(services as SlugRecord[]).map((item) => ({
      // Service detail pages are served from the singular /service route.
      path: `/service/${encodeURIComponent(item.slug || "")}`,
      updatedAt: item.updatedAt,
    })),
    ...(products as SlugRecord[]).map((item) => ({
      path: `/products/${encodeURIComponent(item.slug || "")}`,
      updatedAt: item.updatedAt,
    })),
  ].filter((item) => !item.path.endsWith("/"));

  const entries: Array<{ path: string; updatedAt?: Date | string }> = [
    ...staticPaths.map((path) => ({ path })),
    ...dynamicEntries,
  ];

  const urls = entries
    .map(({ path, updatedAt }) => {
      const lastmod = formatLastModified(updatedAt);
      return `<url><loc>${escapeXml(new URL(path, SITE_URL).toString())}</loc>${
        lastmod ? `<lastmod>${lastmod}</lastmod>` : ""
      }</url>`;
    })
    .join("");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
