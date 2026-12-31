import { createSeoMetadata } from "@/lib/seo";
import PricingClient from "./PricingClient";

export const metadata = createSeoMetadata({
  path: "/pricing",
  title: "Website Packages & Pricing | Maldonite",
  description:
    "Compare Maldonite’s website packages, pricing, and deliverables. Find a starting point for your project and request a tailored estimate when you need more.",
});

export default function PricingPage() {
  return <PricingClient />;
}
