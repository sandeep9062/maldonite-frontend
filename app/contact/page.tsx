import React from "react";
import { createSeoMetadata } from "@/lib/seo";
import ContactHeader from "./ContactHeader/ContactHeader";
import ContactInfoSection from "./ContactInfoSection/ContactInfoSection";
import SocialMediaLinks from "./SocialLinks/SocialMediaLinks";
import CTAWithForm from "@/components/CTAWithForm";
import BusinessStats from "@/components/BusinessStats";
import { getSiteSettingsAction } from "@/app/actions/siteSettings";

export const metadata = createSeoMetadata({
  path: "/contact",
  title: "Contact Maldonite | Discuss a Project",
  description:
    "Contact Maldonite to discuss a website, web app, SaaS platform, or AI project. Tell our team what you’re planning and explore the best next step.",
});

export default async function Contact() {
  const settingsResult = await getSiteSettingsAction();
  const siteSettings = settingsResult.success ? settingsResult.settings : null;

  return (
    <main className="contact-page">
      <ContactHeader />
      <CTAWithForm />
      <BusinessStats siteSettings={siteSettings} />
      <SocialMediaLinks />
      <ContactInfoSection siteSettings={siteSettings} />
    </main>
  );
}

