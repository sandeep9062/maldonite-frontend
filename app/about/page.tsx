import { createSeoMetadata } from "@/lib/seo";
import AboutPageClient from "./AboutPageClient";

export const metadata = createSeoMetadata({
  path: "/about",
  title: "About Maldonite | Software Studio",
  description:
    "Learn about Maldonite, a software studio building websites, web apps, SaaS products, and AI-powered software with a thoughtful, end-to-end approach.",
});

export default function AboutPage() {
  return <AboutPageClient />;
}
