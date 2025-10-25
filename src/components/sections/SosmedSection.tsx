"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import Button from "@/components/elements/Button";

export default function SosmedSection() {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);

  const photos = [
    "/assets/popup.webp",
    "/assets/popup.webp",
    "/assets/popup.webp",
    "/assets/popup.webp",
    "/assets/popup.webp",
    "/assets/popup.webp",
    "/assets/popup.webp",
  ];

  return (
    <section className="relative w-full bg-white px-6 md:px-12 lg:px-24">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-light text-[#002d52] uppercase tracking-wide">
          HIT US UP ON THE GRAM
        </h2>
        <div className="mt-6">
          <Button label="GO SOCIAL" />
        </div>
      </motion.div>

      <div className="relative">
        <div
          ref={prevRef}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-gray-200/70 hover:bg-[#a26928] transition cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </div>
        <div
          ref={nextRef}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-gray-200/70 hover:bg-[#a26928] transition cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </div>

        <Swiper
          modules={[Navigation]}
          slidesPerView={4}
          spaceBetween={10}
          loop={true}
          centeredSlides={false}
          breakpoints={{
            0: { slidesPerView: 2 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 5 },
          }}
          onInit={(swiper) => {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            swiper.params.navigation.prevEl = prevRef.current;
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          className="overflow-hidden"
        >
          {photos.map((src, i) => (
            <SwiperSlide key={i}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative w-full h-80 rounded-md overflow-hidden group"
              >
                <Image
                  src={src}
                  alt={`Instagram ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  priority
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                  <Instagram className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
