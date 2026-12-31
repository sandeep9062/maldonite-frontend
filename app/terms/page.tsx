import { createSeoMetadata } from "@/lib/seo";
import TermsPageClient from "./TermsPageClient";

export const metadata = createSeoMetadata({
  path: "/terms",
  title: "Terms of Service | Maldonite",
  description:
    "Read Maldonite’s terms of service for the conditions that apply when you use the website or engage Maldonite for its services.",
});

export default function TermsPage() {
  return <TermsPageClient />;
}
