"use client";

import Milestones from "./milestones/Milestones";
import BottomCTA from "../services/BottomCTA/BottomCTA";
import ProjectsPageClient from "../projects/ProjectsPageClient";
import ProductsPageClient from "../products/ProductsPageClient";

const PortfolioPageClient = ({ initialProjects, products, siteSettings }: { initialProjects: any[], products: any[], siteSettings: any }) => {
  return (
    <>
      <Milestones siteSettings={siteSettings} />
      <ProjectsPageClient initialProjects={initialProjects} />
      <ProductsPageClient products={products} />
      <BottomCTA />
    </>
  );
};

export default PortfolioPageClient;
