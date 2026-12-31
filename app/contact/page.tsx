import React from "react";
import type { Metadata } from "next";
import ContactHeader from "./ContactHeader/ContactHeader";
import ContactInfoSection from "./ContactInfoSection/ContactInfoSection";
import SocialMediaLinks from "./SocialLinks/SocialMediaLinks";
import CTAWithForm from "@/components/CTAWithForm";
import BusinessStats from "@/components/BusinessStats";
import { getSiteSettingsAction } from "@/app/actions/siteSettings";

export const metadata: Metadata = {
  title: "Contact | Maldonite",
  description:
    "Get in touch with Maldonite for full-stack development, AI integration, UI/UX design, and digital marketing services. Let's build something great together.",
  openGraph: {
    title: "Contact Maldonite | Full-Stack Development & Digital Solutions",
    description:
      "Reach out to Maldonite for scalable software development, AI solutions, and digital products. Start your project today.",
    url: "https://www.maldonite.com/contact",
    images: [
      {
        url: "https://www.maldonite.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Maldonite",
      },
    ],
  },
};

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

