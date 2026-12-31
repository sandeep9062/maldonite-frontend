"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Eye,
  ThumbsUp,
  Clock,
  ArrowLeft,
  User,
} from "lucide-react";
import Newsletter from "../../../components/NewsLetter";
import { absoluteSiteUrl } from "@/lib/seo";

interface Comment {
  name: string;
  email: string;
  comment: string;
  createdAt: string;
}

interface Blog {
  _id: string;
  title: string;
  slug: string;
  desc: string;
  content: string;
  image?: string;
  category: string;
  tags: string[];
  author: string;
  authorImage?: string;
  date: string;
  readTime: number;
  views: number;
  likes: number;
  isFeatured: boolean;
  seoMetaTitle?: string;
  seoMetaDescription?: string;
  status: "draft" | "published" | "archived";
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

export default function BlogDetails({ blog }: { blog: Blog }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [authorImageFailed, setAuthorImageFailed] = useState(false);

  const {
    title,
    category,
    author,
    authorImage,
    date,
    views,
    likes,
    readTime,
    desc,
    image,
    content,
    tags,
    comments,
    status,
    seoMetaDescription,
  } = blog;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: seoMetaDescription || desc,
    image: absoluteSiteUrl(image || "/images/maldonite.png"),
    mainEntityOfPage: absoluteSiteUrl(`/blog/${blog.slug}`),
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "Maldonite",
      logo: {
        "@type": "ImageObject",
        url: absoluteSiteUrl("/ignot-logo.png"),
      },
    },
    datePublished: date,
    dateModified: blog.updatedAt || date,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="min-h-screen bg-cream px-4 pb-16 pt-28 text-dark dark:bg-black dark:text-text-on-dark sm:px-6 sm:pt-36 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <Link href="/blog" className="group mb-10 inline-flex items-center gap-3 text-sm font-semibold text-[#000000] transition hover:text-dark dark:text-text-on-dark/75 dark:hover:text-white">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-border-warm transition group-hover:border-gold group-hover:bg-white dark:border-white/15 dark:group-hover:bg-ink"><ArrowLeft size={17} /></span>
            Back to Journal
          </Link>

          <header className="mx-auto max-w-5xl pb-8 sm:pb-12">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#000000] dark:text-text-on-dark/75">
              <span className="h-px w-8 bg-gold" />
              <span>{category || "Maldonite Journal"}</span>
              {status && <span className="rounded-full border border-border-warm px-3 py-1 text-[10px] tracking-[0.14em] dark:border-white/15">{status}</span>}
            </div>
            <h1 className="font-heading text-4xl font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">{title}</h1>
            {desc && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#000000] dark:text-text-on-dark/80 sm:text-xl">{desc}</p>}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-border-warm pt-5 text-sm text-[#000000] dark:border-white/15 dark:text-text-on-dark/75">
              <div className="flex items-center gap-3 font-semibold text-dark dark:text-text-on-dark">
                {authorImage && !authorImageFailed ? <Image src={authorImage} alt={author} width={42} height={42} className="h-10 w-10 rounded-full object-cover" onError={() => setAuthorImageFailed(true)} /> : <span className="grid h-10 w-10 place-items-center rounded-full bg-pale-marigold text-dark"><User size={18} /></span>}
                <span>{author}</span>
              </div>
              <span className="flex items-center gap-2"><CalendarDays size={15} className="text-gold" />{new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
              <span className="flex items-center gap-2"><Clock size={15} className="text-gold" />{readTime || 5} min read</span>
              <span className="flex items-center gap-2"><Eye size={15} className="text-gold" />{views || 0} views</span>
              <span className="flex items-center gap-2"><ThumbsUp size={15} className="text-gold" />{likes || 0} likes</span>
            </div>
          </header>

          <div className="relative mx-auto mb-10 aspect-[16/9] max-w-7xl overflow-hidden rounded-[24px] bg-ink dark:bg-ink sm:mb-14 sm:aspect-[16/7] sm:rounded-[28px]">
            <Image src={!image || imageFailed ? "/images/maldonite.png" : image} alt={title} fill sizes="(max-width: 768px) 100vw, 1200px" className="object-cover" priority onError={() => setImageFailed(true)} />
          </div>

          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
            <article className="min-w-0 rounded-[24px] border border-border-warm bg-white px-5 py-8 dark:border-white/10 dark:bg-ink sm:px-10 sm:py-12 lg:px-14">
              {content && <div className="blog-article-content" dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, "<br />") }} />}
              {tags?.length > 0 && <div className="mt-12 border-t border-border-warm pt-7 dark:border-white/15"><p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#000000] dark:text-text-on-dark/75">Filed under</p><div className="flex flex-wrap gap-2">{tags.map((tag: string, i: number) => <span key={i} className="rounded-full bg-cream px-3.5 py-2 text-xs font-semibold text-dark dark:bg-black dark:text-text-on-dark">#{tag}</span>)}</div></div>}
            </article>

            <aside className="space-y-4 lg:pt-2">
              <div className="rounded-[20px] border border-border-warm bg-white p-5 dark:border-white/10 dark:bg-ink lg:sticky lg:top-28">
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#000000] dark:text-text-on-dark/75">In this story</p>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-4"><span className="text-[#000000] dark:text-text-on-dark/75">Reading time</span><span className="font-semibold">{readTime || 5} min</span></div>
                  <div className="flex items-center justify-between gap-4"><span className="text-[#000000] dark:text-text-on-dark/75">Readers</span><span className="font-semibold">{views || 0}</span></div>
                  <div className="flex items-center justify-between gap-4"><span className="text-[#000000] dark:text-text-on-dark/75">Responses</span><span className="font-semibold">{comments?.length || 0}</span></div>
                </div>
                <div className="mt-6 border-t border-border-warm pt-5 dark:border-white/15"><Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-dark transition hover:text-gold dark:text-text-on-dark"><ArrowLeft size={15} />More stories</Link></div>
              </div>
            </aside>
          </div>

          {comments?.length > 0 && <section className="mx-auto mt-12 max-w-6xl border-t border-border-warm pt-10 dark:border-white/15 sm:mt-16"><p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">Conversation</p><h2 className="mb-6 font-heading text-2xl font-bold sm:text-3xl">Reader responses <span className="text-[#000000] dark:text-text-on-dark/70">({comments.length})</span></h2><div className="grid gap-3 sm:grid-cols-2">{comments.map((c: { name: string; comment: string; createdAt: string }, i: number) => <div key={i} className="rounded-2xl border border-border-warm bg-white p-5 dark:border-white/10 dark:bg-ink"><div className="flex items-start justify-between gap-4"><p className="font-semibold">{c.name}</p><p className="shrink-0 text-xs text-[#000000] dark:text-text-on-dark/70">{new Date(c.createdAt).toLocaleDateString()}</p></div><p className="mt-3 text-sm leading-relaxed text-[#000000] dark:text-text-on-dark/80">{c.comment}</p></div>)}</div></section>}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
