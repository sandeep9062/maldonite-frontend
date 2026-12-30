"use client";

import { getClientsAction } from "@/app/actions/client";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import Image from "next/image";

// 🖼️ Hybrid: hide broken CMS logos instead of showing a broken image
const ClientLogo = ({ src, name }: { src?: string; name: string }) => {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <Image
      src={src}
      alt={name}
      width={60}
      height={60}
      className="object-contain w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24"
      onError={() => setFailed(true)}
    />
  );
};

const OurClients = () => {
  const [clients, setClients] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function fetchClients() {
      try {
        const result = await getClientsAction();
        if (result.success) {
          setClients(result.clients);
        } else {
          setIsError(true);
        }
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }
    fetchClients();
  }, []);

  if (isLoading) {
    return (
      <section className="py-10 sm:py-14 md:py-20 bg-white dark:bg-darkbg1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-navy dark:text-white mb-2 sm:mb-3 md:mb-4">
            Trusted by Global <span className="text-gold">Clients</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 md:mb-10">
            We&rsquo;ve had the privilege of working with forward-thinking
            companies.
          </p>
          <div className="flex justify-center gap-3 sm:gap-4 md:gap-6 flex-wrap">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError || !clients || clients.length === 0) {
    return null; // or show a fallback message
  }

  return (
    <section className="py-10 sm:py-14 md:py-20 bg-white dark:bg-darkbg1">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-navy dark:text-white mb-2 sm:mb-3 md:mb-4">
          Trusted by Global <span className="text-gold">Clients</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 md:mb-10">
          We have had the privilege of working with many forward-thinking
          companies.
        </p>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={12}
          slidesPerView={2}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={2500}
          breakpoints={{
            400: { slidesPerView: 2, spaceBetween: 12 },
            480: { slidesPerView: 2, spaceBetween: 16 },
            640: { slidesPerView: 3, spaceBetween: 16 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 24 },
          }}
        >
          {clients?.map((client: any, i: number) => (
            <SwiperSlide key={client._id ?? i}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 rounded-lg sm:rounded bg-white dark:bg-darkbg2 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:border-gold transition-all duration-300"
              >
                <ClientLogo src={client.icon} name={client.name} />
                <span className="mt-1 sm:mt-2 text-[10px] sm:text-xs md:text-sm text-gray-800 dark:text-gray-300 truncate max-w-full">
                  {client.name}
                </span>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default OurClients;
