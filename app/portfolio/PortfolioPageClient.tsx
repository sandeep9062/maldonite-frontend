"use client";

import Milestones from "./milestones/Milestones";
import BottomCTA from "../services/BottomCTA/BottomCTA";
import ProjectsPageClient from "../projects/ProjectsPageClient";
import ProductsPageClient from "../products/ProductsPageClient";

const PortfolioPageClient = ({
  initialProjects,
  products,
  siteSettings,
}: {
  initialProjects: any[];
  products: any[];
  siteSettings: any;
}) => {
  return (
    <>
      <section className="bg-cream dark:bg-black border-b border-border-warm dark:border-white/15 pt-32 pb-14 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-warm dark:text-text-on-dark">
            <span className="h-px w-8 bg-marigold" /> Maldonite / Selected work
          </p>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h1 className="max-w-4xl font-heading text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-dark dark:text-text-on-dark sm:text-7xl lg:text-[6rem]">
              Work that moves <span className="text-marigold">business</span>{" "}
              forward.
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-warm dark:text-text-on-dark lg:justify-self-end">
              A selection of products, platforms, and partnerships built to
              solve real problems and stand up to real use.
            </p>
          </div>
        </div>
      </section>
      <Milestones siteSettings={siteSettings} />
      <ProjectsPageClient
        initialProjects={initialProjects}
        showEditorialHero={false}
      />
      <ProductsPageClient products={products} />
      <BottomCTA />
    </>
  );
};

export default PortfolioPageClient;
