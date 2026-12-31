"use client";

import { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Search,
  TrendingUp,
  Code,
  Palette,
  Globe,
  Zap,
  BarChart3,
  Cloud,
  Rocket,
} from "lucide-react";
import BlogCard, { Blog } from "@/components/BlogCard";

const categories = [
  "All",
  "SaaS",
  "AI",
  "DevTools",
  "UI/UX",
  "Web Development",
  "Product",
  "SEO",
  "Marketing",
  "Cloud",
];

const categoryIcons: Record<string, React.ReactNode> = {
  All: <TrendingUp size={11} />,
  SaaS: <Rocket size={11} />,
  AI: <Zap size={11} />,
  DevTools: <Code size={11} />,
  "UI/UX": <Palette size={11} />,
  "Web Development": <Globe size={11} />,
  Product: <TrendingUp size={11} />,
  SEO: <BarChart3 size={11} />,
  Marketing: <TrendingUp size={11} />,
  Cloud: <Cloud size={11} />,
};

const POSTS_PER_PAGE = 15;

export default function BlogList({ blogs }: { blogs: Blog[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = useMemo(
    () =>
      activeCategory === "All"
        ? blogs
        : blogs.filter((b) => b.category === activeCategory),
    [activeCategory, blogs],
  );

  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);
  const paginatedBlogs = filteredBlogs.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  );

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-white text-dark pb-24">
      {/* ── Category filter bar ── */}
      <nav className="sticky top-0 z-40 border-b border-border-warm bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-3">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategory(cat)}
                  className={`
                    inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full
                    text-xs font-semibold tracking-wide
                    whitespace-nowrap flex-shrink-0
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-marigold text-dark"
                        : "text-muted-warm hover:text-dark hover:bg-cream"
                    }
                  `}
                >
                  <span
                    className={
                      isActive ? "text-black/70" : "text-current opacity-70"
                    }
                  >
                    {categoryIcons[cat]}
                  </span>
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── Main content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        {/* Result count */}
        {filteredBlogs.length > 0 && (
          <p className="text-xs uppercase tracking-[0.16em] text-muted-warm font-semibold mb-6 sm:mb-8">
            {filteredBlogs.length}{" "}
            {filteredBlogs.length === 1 ? "story" : "stories"}
            {activeCategory !== "All" && (
              <>
                {" "}
                &mdash; <span className="text-marigold">{activeCategory}</span>
              </>
            )}
          </p>
        )}

        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {paginatedBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        ) : (
          /* ── Empty state ── */
          <div className="flex flex-col items-center justify-center py-28 sm:py-40 text-center">
            <div className="w-14 h-14 mb-6 rounded-2xl bg-cream border border-border-warm flex items-center justify-center">
              <Search
                size={20}
                className="text-muted-warm"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-dark mb-2">
              No stories found
            </h3>
            <p className="text-sm text-muted-warm mb-8 max-w-[240px] leading-relaxed">
              Nothing in{" "}
              <span className="text-marigold">{activeCategory}</span> yet. Try
              another category.
            </p>
            <button
              onClick={() => handleCategory("All")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cream hover:bg-pale-marigold border border-border-warm hover:border-marigold text-marigold text-[11px] font-bold uppercase tracking-[0.12em] transition-all duration-200"
            >
              <ArrowRight size={13} />
              Show all stories
            </button>
          </div>
        )}

        {/* ── Pagination ── */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-16 sm:mt-20 pt-8 border-t border-border-warm">
            {/* Prev */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-border-warm text-muted-warm hover:text-dark hover:border-marigold disabled:opacity-25 disabled:pointer-events-none transition-all duration-200"
            >
              <ChevronLeft size={15} />
            </button>

            {/* Page numbers */}
            <div className="flex items-center gap-1.5">
              {[...Array(Math.min(totalPages, 5))].map((_, idx) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = idx + 1;
                } else if (currentPage <= 3) {
                  pageNum = idx + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + idx;
                } else {
                  pageNum = currentPage - 2 + idx;
                }
                const isActive = currentPage === pageNum;
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 rounded-lg text-[13px] font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-marigold text-dark"
                        : "text-muted-warm hover:text-slate-700 hover:text-slate-300 hover:bg-cream"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            {/* Next */}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-border-warm text-muted-warm hover:text-dark hover:border-marigold disabled:opacity-25 disabled:pointer-events-none transition-all duration-200"
            >
              <ChevronRight size={15} />
            </button>

            {/* Page context */}
            <span className="ml-2 text-[11px] text-muted-warm uppercase tracking-[0.1em] font-medium">
              {currentPage} / {totalPages}
            </span>
          </div>
        )}
      </main>
    </div>
  );
}
