import { createSeoMetadata } from "@/lib/seo";
import PrivacyPolicyPageClient from "./PrivacyPolicyPageClient";

export const metadata = createSeoMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy | Maldonite",
  description:
    "Read Maldonite’s privacy policy to learn how personal information is collected, used, and protected when you visit the website or contact the team.",
});

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyPageClient />;
}
