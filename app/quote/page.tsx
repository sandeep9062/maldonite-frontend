import { createSeoMetadata } from "@/lib/seo";
import QuoteClient from "./QuoteClient";

export const metadata = createSeoMetadata({
  path: "/quote",
  title: "Request a Project Quote | Maldonite",
  description:
    "Share your project goals with Maldonite to get a tailored proposal for a website, web app, SaaS product, or AI-powered software solution.",
});

export default function QuotePage() {
  return <QuoteClient />;
}
