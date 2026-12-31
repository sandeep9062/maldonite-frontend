import { createSeoMetadata } from "@/lib/seo";
import CareersPageClient from "./CareersPageClient";

export const metadata = createSeoMetadata({
  path: "/career",
  title: "Careers at Maldonite | Open Roles",
  description:
    "Explore current roles at Maldonite and see how our team works across software engineering, product design, and business operations.",
});

export default function CareersPage() {
  return <CareersPageClient />;
}
