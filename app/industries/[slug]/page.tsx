import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { createSeoMetadata, absoluteSiteUrl } from "@/lib/seo";
import { industries } from "@/data/industries-data";

type Props = { params: Promise<{ slug: string }> };

const findIndustry = (slug: string) => industries.find((i) => i.slug === slug);

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = findIndustry(slug);
  if (!industry) return {};
  return createSeoMetadata({
    path: absoluteSiteUrl(`/industries/${industry.slug}`),
    title: `${industry.name} software development`,
    description: industry.description,
    image: industry.image,
    imageAlt: `${industry.name} industry`,
  });
}

const chip =
  "rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-dark dark:bg-ink dark:text-text-on-dark/80";
const heading = "font-heading text-2xl font-bold tracking-tight sm:text-3xl";
const card =
  "rounded-[20px] border border-border-warm bg-white p-5 dark:border-white/15 dark:bg-ink";

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = findIndustry(slug);
  if (!industry) notFound();

  const Icon = industry.icon;
  // Show the photo only once the file has been added to /public.
  const hasImage = fs.existsSync(
    path.join(process.cwd(), "public", industry.image),
  );

  return (
    <main className="overflow-hidden bg-white text-dark dark:bg-black dark:text-text-on-dark">
      <section className="border-b border-border-warm bg-cream px-5 pb-16 pt-32 dark:border-white/10 dark:bg-ink sm:px-8 sm:pt-40">
        <div
          className={`mx-auto grid max-w-7xl gap-10 ${hasImage ? "lg:grid-cols-2 lg:items-center" : ""}`}
        >
          <div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
            >
              <ArrowLeft size={15} /> All industries
            </Link>
            <span className="mt-8 grid h-14 w-14 place-items-center rounded-2xl bg-pale-marigold text-dark dark:bg-black dark:text-gold">
              <Icon size={26} strokeWidth={1.8} />
            </span>
            <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-6xl">
              {industry.name}
            </h1>
            <p className="mt-4 text-xl font-semibold">{industry.tagline}</p>
            <p className="mt-4 max-w-2xl leading-relaxed dark:text-text-on-dark/80">
              {industry.overview}
            </p>
            <Link
              href="/quote"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-dark hover:bg-pale-marigold"
            >
              Discuss a project <ArrowRight size={16} />
            </Link>
          </div>
          {hasImage && (
            <div className="relative aspect-[3/2] overflow-hidden rounded-[24px]">
              <Image
                src={industry.image}
                alt={`${industry.name} industry`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className={heading}>Common challenges</h2>
            <ul className="mt-6 space-y-3">
              {industry.challenges.map((item) => (
                <li key={item} className={card}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>What we can build</h2>
            <ul className="mt-6 space-y-3">
              {industry.solutions.map((item) => (
                <li key={item} className={`${card} flex gap-3`}>
                  <Check size={18} className="mt-0.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-7xl gap-8 border-t border-border-warm pt-10 dark:border-white/15 md:grid-cols-3">
          {[
            { title: "Focus areas", items: industry.focus },
            { title: "Integrations", items: industry.integrations },
            { title: "Ideal for", items: industry.idealFor },
          ].map((group) => (
            <div key={group.title}>
              <h2 className="font-heading text-lg font-bold">{group.title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className={chip}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
