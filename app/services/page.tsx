import { createSeoMetadata } from "@/lib/seo";
import { getServices } from "@/app/actions/services";
import ServicesPageClient from "./ServicesPageClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = createSeoMetadata({
  path: "/services",
  title: "Web Development & Product Services | Maldonite",
  description:
    "Explore Maldonite’s services for building digital products, from web development and SaaS engineering to UI/UX, AI integration, and e-commerce.",
});

export default async function ServicesPage() {
  const services = await getServices();
  return <ServicesPageClient services={services} />;
}
