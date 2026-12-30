"use client";

import { FaUsers, FaGlobe, FaCode, FaCalendarCheck } from "react-icons/fa";
import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function Milestones({ siteSettings }: { siteSettings: any }) {
  const milestones = [
    {
      icon: <FaCalendarCheck size={28} />,
      title: "Founded",
      value: siteSettings?.foundedIn,
      suffix: "",
      description:
        "Started with a mission to build better digital experiences.",
    },
    {
      icon: <FaUsers size={28} />,
      title: "Clients Served",
      value: siteSettings?.clientsServed,
      suffix: "+",
      description: "From startups to enterprises across various industries.",
    },
    {
      icon: <FaGlobe size={28} />,
      title: "Countries Reached",
      value: siteSettings?.countriesReached,
      suffix: "+",
      description: "Worked with clients in over 6 countries.",
    },
    {
      icon: <FaCode size={28} />,
      title: "Projects Delivered",
      value: siteSettings?.projectsCompleted,
      suffix: "+",
      description: "Web, mobile, eCommerce, and more.",
    },
  ];

  return (
    <section className="pt-28 sm:pt-36 pb-12 sm:pb-20 px-4 bg-white dark:bg-darkbg1 transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-navy dark:text-white mb-6 sm:mb-12">
          Our Milestones
        </h2>

        <div className="grid gap-3 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          {milestones.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + idx * 0.2 }}
              className="
              p-3 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-darkbg2 dark:text-white 
              hover:shadow-xl hover:border-gold transition-all duration-300 group
              "
            >
              <div className="mb-2 sm:mb-4 text-gold [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-7 sm:[&>svg]:h-7">
                {item.icon}
              </div>
              <h3 className="text-base sm:text-2xl font-semibold mb-1">
                {item.value !== undefined ? (
                  <CountUp end={Number(item.value) ?? 0} duration={2} />
                ) : (
                  "0"
                )}
                {item.suffix}
              </h3>
              <p className="text-xs sm:text-md font-medium text-gray-800 dark:text-gray-300 mb-1">
                {item.title}
              </p>
              <p className="text-[10px] sm:text-sm text-gray-600 dark:text-gray-400 leading-tight sm:leading-normal">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
