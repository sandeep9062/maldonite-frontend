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

  return (
    <section className="bg-white text-gray-800 dark:bg-darkbg1 dark:text-white py-10 sm:py-14 md:py-20 px-4 sm:px-6 md:px-10 lg:px-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-xl shadow-md"
        >
          <Image
            src={!teamUrl || teamFailed ? FALLBACK_IMAGE.src : teamUrl}
            alt={
              !teamUrl || teamFailed
                ? FALLBACK_IMAGE.alt
                : teamMaldoniteImage?.altText || FALLBACK_IMAGE.alt
            }
            width={600}
            height={400}
            className="w-full h-auto object-cover rounded-xl"
            onError={() => setTeamFailed(true)}
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 md:mb-6 text-navy dark:text-white">
            Our Story
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Founded in 2020, <strong>Maldonite </strong> emerged with a vision
            to revolutionize digital transformation through modern, scalable,
            and intelligent software solutions. From our roots in Panchkula
            (HR), we quickly became one of the region&rsquo;s first fully remote
            tech teams&mdash;collaborating with clients across the U.S., U.K.,
            Canada, and UAE. Our mission is to craft web applications that go
            beyond functionality, offering performance, security, and a seamless
            user experience. With deep expertise in full-stack SaaS development
            using the MERN stack and Next.js, we turn complex ideas into
            high-impact platforms. Our approach blends beautiful UI/UX design
            with real-time interactivity, cloud-native architecture, and
            intelligent automation. At our core, we&rsquo;re not just
            builders&mdash;we&rsquo;re partners in growth, delivering results
            fast while staying committed to long-term success.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
