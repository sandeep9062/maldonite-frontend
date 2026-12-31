"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import { getWebsiteImageByContext } from "@/app/actions/websiteImages";

// 🖼️ Hybrid: CMS image first, bundled asset as safety net
const FALLBACK_IMAGE = {
  src: "/images/team-maldonite.jpg",
  alt: "The Maldonite team collaborating on scalable software",
};

export default function OurStory() {
  const [teamMaldoniteImage, setTeamMaldoniteImage] = useState<any>(null);

  useEffect(() => {
    async function fetchImage() {
      const image = await getWebsiteImageByContext("team-maldonite");
      setTeamMaldoniteImage(image);
    }
    fetchImage();
  }, []);

  const teamUrl = teamMaldoniteImage?.url;
  const [teamFailed, setTeamFailed] = useState(false);

  // Reset the failed flag whenever a new CMS URL arrives
  useEffect(() => setTeamFailed(false), [teamUrl]);

  // Timeline — every entry comes from the original story copy.
  const milestones = [
    {
      tag: "2020",
      title: "Founded in Panchkula",
      desc: "Started with one goal: modern, scalable, intelligent software for digital transformation.",
    },
    {
      tag: "Remote-first",
      title: "One of the region\u2019s first fully remote tech teams",
      desc: "Built to collaborate across time zones from day one.",
    },
    {
      tag: "Global",
      title: "Clients across four countries",
      desc: "Shipping for teams in the U.S., U.K., Canada and UAE.",
    },
    {
      tag: "Today",
      title: "Full-stack SaaS, design & AI",
      desc: "MERN and Next.js platforms with real-time UX, cloud-native architecture and intelligent automation.",
    },
  ];

  return (
    <section className="bg-gold-cream/60 dark:bg-darkbg2 text-navy dark:text-white py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Text + timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-text dark:text-gold mb-4">
            Our story
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-5">
            Not just builders &mdash; partners in growth.
          </h2>
          <p className="text-base sm:text-lg text-slate-700 dark:text-silver leading-relaxed mb-10">
            We build web applications that go beyond working: they&rsquo;re
            fast, secure and a pleasure to use. We turn complex ideas into
            high-impact platforms, deliver quickly, and stay committed to your
            long-term success.
          </p>

          <ol className="relative border-l border-gold/40 ml-2 space-y-8">
            {milestones.map((m) => (
              <li key={m.tag} className="relative pl-8">
                <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold bg-white dark:bg-darkbg2" />
                <span className="inline-block rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold-text dark:text-gold mb-2">
                  {m.tag}
                </span>
                <h3 className="text-lg font-semibold mb-1">{m.title}</h3>
                <p className="text-sm text-slate-600 dark:text-silver leading-relaxed">
                  {m.desc}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2 lg:sticky lg:top-28"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(13,19,33,0.45)]">
            <Image
              src={!teamUrl || teamFailed ? FALLBACK_IMAGE.src : teamUrl}
              alt={
                !teamUrl || teamFailed
                  ? FALLBACK_IMAGE.alt
                  : teamMaldoniteImage?.altText || FALLBACK_IMAGE.alt
              }
              width={800}
              height={600}
              className="w-full h-auto object-cover"
              onError={() => setTeamFailed(true)}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
