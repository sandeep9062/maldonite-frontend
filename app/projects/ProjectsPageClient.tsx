"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink, ArrowUpRight } from "lucide-react";
interface Project {
  _id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  image: string | string[]; // ✅ allow string or array
}

interface ProjectsPageClientProps {
  initialProjects: Project[];
  showEditorialHero?: boolean;
}

const PROJECTS_PER_PAGE = 9;

const ProjectsPageClient = ({
  initialProjects = [],
  showEditorialHero = true,
}: ProjectsPageClientProps) => {
  const projects = initialProjects || [];

  // console.log("ProjectsPageClient: initialProjects", initialProjects);
  const [active, setActive] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  // A helper to normalize category names for comparison
  const normalizeCat = (cat: string) => cat.toLowerCase().replace(/\s+/g, "");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => normalizeCat(p.type) === normalizeCat(active));

  const totalPages = Math.ceil((filtered?.length || 0) / PROJECTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const paginatedProjects = filtered.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE,
  );

  const handleCategoryChange = (cat: string) => {
    setActive(cat);
    setCurrentPage(1);
  };

  // 🖼️ Hybrid: CMS image first, bundled asset as safety net
  const PROJECT_FALLBACK = "/images/maldonite.png";

  const ProjectCoverImage = ({ src, alt }: { src?: string; alt: string }) => {
    const [failed, setFailed] = useState(false);
    return (
      <Image
        src={!failed && src ? src : PROJECT_FALLBACK}
        alt={alt}
        width={600}
        height={400}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        onError={() => setFailed(true)}
      />
    );
  };

  // ✅ Corrected category names to match database format
  const categories = [
    "All",
    "WEB",
    "SAAS",
    "DIGITAL MARKETING",
    "MOBILE",
    "AI",
    "OTHER",
  ];

  return (
    <>
      {showEditorialHero && (
        <section className="border-b border-border-warm bg-cream dark:border-white/15 dark:bg-black pt-32 pb-14 sm:pt-40 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-warm dark:text-text-on-dark">
              <span className="h-px w-8 bg-marigold" /> Maldonite{" "}
              <span className="text-marigold">/</span> Project archive
            </p>
            <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <h1 className="max-w-4xl font-heading text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-dark dark:text-text-on-dark sm:text-7xl lg:text-[6rem]">
                Ideas made <span className="text-marigold">real.</span>
              </h1>
              <p className="max-w-md text-lg leading-relaxed text-muted-warm dark:text-text-on-dark lg:justify-self-end">
                A closer look at the digital products and platforms we’ve shaped
                with ambitious teams.
              </p>
            </div>
          </div>
        </section>
      )}
      <section className="bg-white dark:bg-black pb-16 pt-12 sm:pb-24 sm:pt-16 px-4 sm:px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-dark dark:text-text-on-dark mb-6 sm:mb-8"
          >
            Project collection
          </motion.h2>

          {/* Category Filters */}
          <div className="flex justify-start gap-2 flex-wrap mb-6 sm:mb-10 border-b border-border-warm pb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={active === cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-full border font-medium transition duration-200 ${
                  active === cat
                    ? "bg-marigold text-dark border-marigold"
                    : "text-muted-warm border-border-warm hover:bg-cream dark:text-text-on-dark dark:border-white/15 dark:hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-warm dark:text-text-on-dark">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}{" "}
              <span className="text-marigold">/</span>{" "}
              {active === "All" ? "Selected work" : active}
            </p>
            {totalPages > 1 && (
              <p className="text-xs text-muted-warm">
                Page {currentPage} of {totalPages}
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
            {paginatedProjects.map((project, index) => {
              const coverImage = Array.isArray(project.image)
                ? project.image[0]
                : project.image || PROJECT_FALLBACK;

              return (
                <motion.article
                  key={project._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                  viewport={{ once: true }}
                  className="group overflow-hidden rounded-[20px] border border-border-warm bg-cream dark:border-white/15 dark:bg-dark transition-colors duration-200 hover:border-marigold"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex h-full flex-col"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-black">
                      <ProjectCoverImage
                        src={coverImage}
                        alt={project.title || "Project image"}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-dark dark:bg-black dark:text-text-on-dark">
                        {project.type}
                      </span>
                      <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-marigold text-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-warm dark:text-text-on-dark">
                        Case study <span className="px-1 text-marigold">/</span>{" "}
                        {String(startIndex + index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-heading text-xl font-bold leading-tight tracking-tight text-dark dark:text-text-on-dark transition-colors group-hover:text-marigold sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-warm dark:text-text-on-dark">
                        {project.description}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-border-warm pt-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-dark dark:text-text-on-dark">
                          Explore case study
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-marigold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>

          {/* No Projects Found */}
          {filtered.length === 0 && (
            <p className="text-center text-muted-warm dark:text-text-on-dark mt-6 sm:mt-10">
              No projects found for &ldquo;{active}&rdquo;
            </p>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Project pages"
              className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-warm pt-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-warm">
                Page {currentPage} <span className="text-marigold">/</span>{" "}
                {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  disabled={currentPage === 1}
                  className="rounded-full border border-border-warm px-4 py-2 text-sm font-semibold text-dark transition-colors hover:border-marigold hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to page ${i + 1}`}
                    aria-current={currentPage === i + 1 ? "page" : undefined}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`h-10 min-w-10 rounded-full px-3 text-sm font-semibold transition-colors ${currentPage === i + 1 ? "bg-marigold text-dark" : "text-muted-warm hover:bg-cream hover:text-dark"}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-full border border-border-warm px-4 py-2 text-sm font-semibold text-dark transition-colors hover:border-marigold hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </nav>
          )}
        </div>
      </section>
    </>
  );
};

export default ProjectsPageClient;
