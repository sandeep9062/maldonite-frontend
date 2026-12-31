"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ArrowUpRight, Clock, Tags } from "lucide-react";

// 🖼️ Hybrid: CMS image first, bundled asset as safety net
const BLOG_FALLBACK = "/images/maldonite.png";

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  desc: string;
  image?: string;
  images?: string[];
  category: string;
  author: string;
  authorImage?: string;
  date: string;
  readTime?: number;
}

export default function BlogCard({ blog }: { blog: Blog }) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  // 🖼️ Support both `images` (array) and `image` (string) shapes from the API
  const coverSrc =
    (Array.isArray(blog.images) ? blog.images[0] : undefined) ||
    blog.image ||
    BLOG_FALLBACK;

  return (
    <article className="group relative flex flex-col bg-white rounded-[20px] overflow-hidden border border-border-warm hover:border-marigold transition-colors duration-200">
      <Link href={`/blog/${blog.slug}`} className="flex flex-col h-full">
        {/* ── Image ── */}
        <div className="relative w-full aspect-[3/2] overflow-hidden">
          <Image
            src={coverFailed ? BLOG_FALLBACK : coverSrc}
            alt={blog.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
            onError={() => setCoverFailed(true)}
          />

          {/* Category pill */}
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-marigold text-[10px] font-bold tracking-[0.14em] uppercase text-dark">
              <Tags size={8} className="shrink-0" />
              {blog.category}
            </span>
          </div>

          {/* Arrow icon — appears on hover */}
          <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 border border-white/30 backdrop-blur-sm flex items-center justify-center opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
            <ArrowUpRight size={15} className="text-gold" />
          </div>

          {/* Date + read time at bottom of image */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-3 text-[11px] text-white uppercase tracking-widest font-semibold">
              <span className="flex items-center gap-1.5">
                <CalendarDays size={11} className="text-gold/80" />
                {new Date(blog.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              {blog.readTime && (
                <>
                  <span className="w-[3px] h-[3px] rounded-full bg-white/30" />
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} className="text-gold/80" />
                    {blog.readTime} min
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="flex flex-col flex-1 px-5 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5 relative">
          {/* Title */}
          <h3 className="text-[16px] sm:text-[18px] leading-[1.25] font-bold tracking-[-0.01em] text-dark mb-3 line-clamp-2 group-hover:text-marigold transition-colors duration-300">
            {blog.title}
          </h3>

          {/* Description */}
          <p className="text-[13px] sm:text-[13.5px] text-muted-warm leading-[1.65] line-clamp-2 flex-1 mb-5">
            {blog.desc}
          </p>

          {/* ── Footer ── */}
          <div className="flex items-center justify-between pt-4 border-t border-border-warm group-hover:border-marigold transition-colors duration-300">
            {/* Author */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-7 h-7 rounded-full overflow-hidden ring-[1.5px] ring-marigold/25 group-hover:ring-marigold/60 flex-shrink-0 transition-all duration-300">
                {blog.authorImage && !avatarFailed ? (
                  <Image
                    src={blog.authorImage}
                    alt={blog.author}
                    fill
                    sizes="28px"
                    className="object-cover"
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full bg-marigold flex items-center justify-center text-[10px] font-bold text-black">
                    {blog.author[0]}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-muted-warm truncate uppercase tracking-[0.1em] font-medium">
                  {blog.author}
                </p>
              </div>
            </div>

            {/* Read CTA */}
            <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-warm group-hover:text-dark transition-colors duration-300 shrink-0 ml-2">
              Read
              <ArrowUpRight
                size={13}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
