import { createSeoMetadata } from "@/lib/seo";
import IndustriesPageClient from "./IndustriesPageClient";

export const metadata = createSeoMetadata({
  path: "/industries",
  title: "Industries We Build Software For | Maldonite",
  description:
    "See how Maldonite designs and builds digital products for teams in healthcare, education, retail, real estate, finance, logistics, and more.",
});

export default function IndustriesPage() {
  return <IndustriesPageClient />;
}
