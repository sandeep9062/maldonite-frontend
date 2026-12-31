import { createSeoMetadata } from "@/lib/seo";
import PortfolioPageClient from "./PortfolioPageClient";
import { getProjects } from "@/app/actions/projects";
import { getProducts } from "@/app/actions/products";
import { getSiteSettingsAction } from "@/app/actions/siteSettings";

export const metadata = createSeoMetadata({
  path: "/portfolio",
  title: "Maldonite Portfolio | Selected Digital Work",
  description:
    "Explore selected website, software, and digital product work from Maldonite, with projects spanning web development, SaaS, AI, and mobile.",
});

export default async function PortfolioPage() {
  const [projects, products, settingsResult] = await Promise.all([
    getProjects(),
    getProducts(),
    getSiteSettingsAction(),
  ]);
  console.log("Projects:", projects);

  return (
    <PortfolioPageClient
      initialProjects={projects}
      products={products}
      siteSettings={settingsResult.success ? settingsResult.settings : null}
    />
  );
}


