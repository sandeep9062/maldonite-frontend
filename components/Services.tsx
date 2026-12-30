"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import * as Icon from "react-icons/fa";
import { getServices } from "@/app/actions/services";

const Services = () => {
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getServices();
        setServices(data);
      } catch (error) {
        console.error("Failed to fetch services:", error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  // Handle loading and error states
  if (isLoading) {
    return (
      <main className="bg-white mt-20 dark:bg-navy text-black dark:text-white">
        <section className="text-center py-16 px-4">
          <h1 className="text-4xl font-bold">Loading Services...</h1>
        </section>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="bg-white mt-20 dark:bg-navy text-black dark:text-white">
        <section className="text-center py-16 px-4">
          <h1 className="text-4xl font-bold">Error loading services.</h1>
        </section>
      </main>
    );
  }

  // A helper function to get the correct icon component
  const getIconComponent = (iconName: string) => {
    // We use a type assertion to inform TypeScript about the dynamic property access
    const IconComponent = Icon[iconName as keyof typeof Icon];
    return IconComponent || null;
  };

  return (
    <section className="relative w-full py-12 sm:py-20 px-3 sm:px-4 bg-gradient-to-br from-white to-gray-50 dark:from-darkbg1 dark:to-darkbg2 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-navy/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Heading with fade-up animation */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white px-2">
            Our Core Services
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto px-2 sm:px-4">
            At Maldonite, we don't just deliver services—we craft digital
            experiences. From web and mobile apps to AI-powered platforms and
            enterprise SaaS solutions, our expertise helps businesses scale
            faster, innovate smarter, and stay ahead in the digital age.
          </p>
        </div>

        {/* Grid with staggered animation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6 lg:gap-8 mt-8 sm:mt-12">
          {services.map((service, index) => {
            // Get the correct icon component for the service
            const ServiceIcon = service.icon
              ? getIconComponent(service.icon)
              : null;
            return (
              <div key={index}>
                <Link
                  href={`/service/${service.slug}`}
                  className="
                  block w-full max-w-[140px] sm:max-w-[160px] h-28 sm:h-40 mx-auto group
                  rounded-xl bg-white dark:bg-darkbg2 shadow-lg
                  border border-gray-200 dark:border-gray-700
                  flex flex-col items-center justify-center text-center space-y-1 sm:space-y-3
                  transform hover:scale-105 hover:shadow-xl hover:border-gold
                  transition-all duration-300 px-2
                "
                >
                  {/* Icon Container */}
                  <div
                    className="
                    w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl
                    transition-all duration-300
                  
                  "
                  >
                    {/* Correctly render the dynamic icon */}
                    {ServiceIcon && (
                      <ServiceIcon className="text-xl sm:text-3xl text-gold dark:text-gold" />
                    )}
                  </div>

                  {/* Text Container */}
                  <span className="text-xs sm:text-md font-semibold text-gray-800 dark:text-gray-200 px-1 sm:px-2 leading-tight sm:leading-normal">
                    {service.title}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
