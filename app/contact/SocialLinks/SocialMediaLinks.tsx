"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import { getSiteSettingsAction } from "@/app/actions/siteSettings";

export default function SocialMediaLinks() {
  const [siteSettings, setSiteSettings] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const res = await getSiteSettingsAction();
      if (res.success) {
        setSiteSettings(res.settings);
      }
    }
    fetchData();
  }, []);

  const socialLinks = [
    {
      icon: <FaFacebookF />,
      href: siteSettings?.facebook,
      label: "Facebook",
      color: "hover:text-gold",
    },
    {
      icon: <FaInstagram />,
      href: siteSettings?.instagram,
      label: "Instagram",
      color: "hover:text-gold",
    },
    {
      icon: <FaLinkedinIn />,
      href: siteSettings?.linkedin,
      label: "LinkedIn",
      color: "hover:text-gold",
    },
    {
      icon: <FaTwitter />,
      href: siteSettings?.twitter,
      label: "Twitter",
      color: "hover:text-gold",
    },
    {
      icon: <FaGithub />,
      href: siteSettings?.github,
      label: "GitHub",
      color: "hover:text-gold",
    },
  ];
  return (
    <section className="text-center py-2 sm:py-3 bg-navy dark:bg-darkbg2">
      <div className="flex justify-center gap-4 sm:gap-6">
        {socialLinks.map((item, i) => (
          <a
            key={i}
            href={item.href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className={`text-base sm:text-xl text-white dark:text-gray-300 hover:scale-110 transition duration-300 ${item.color}`}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </section>
  );
}
