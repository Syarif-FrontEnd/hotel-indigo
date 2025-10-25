"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Button from "@/components/elements/Button";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function AccommodationSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center end", "center start"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0.6, 1.05]);
  const translateY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const accommodations = [
    { src: "/assets/popup.webp", title: "ROOMS" },
    { src: "/assets/popup.webp", title: "SUITES" },
    { src: "/assets/popup.webp", title: "ONE BEDROOM VILLA" },
    { src: "/assets/popup.webp", title: "TWO BEDROOM VILLA" },
  ];

  return (
    <section
      ref={ref}
      className="relative w-full bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden block md:hidden xl:block"
    >
      <motion.div
        style={{ scaleX, y: translateY }}
        className="absolute left-0 top-1/4 origin-left w-[90%] md:w-[70%] lg:w-[20%] h-[75%] bg-[#002d52] hidden xl:block"
      />

      {/* Accommodation */}
      <div className="md:flex flex-col items-start gap-y-16 mb-32 hidden ">
        <motion.h2
          className="text-3xl xl:text-4xl font-light text-[#002d52] leading-tight text-center lg:text-left uppercase"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Accommodation
        </motion.h2>

        {/* Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
          {accommodations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-none group cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.title}
                width={600}
                height={420}
                className="object-cover w-full h-[420px] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-0 right-0 text-center">
                <h3 className="text-white text-sm md:text-base font-medium tracking-wider">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile slider */}
      <div className="block md:hidden relative mb-16">
        <motion.h2
          className="text-3xl xl:text-4xl font-semibold text-[#002d52] leading-tight text-center lg:text-left uppercase mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Accommodation
        </motion.h2>
        <Swiper
          modules={[Navigation]}
          slidesPerView={1}
          spaceBetween={20}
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
          className="overflow-visible!"
        >
          {accommodations.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="flex flex-col items-center">
                <div className="relative w-full h-[420px] overflow-hidden group">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />

                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <h3 className="text-white text-center text-sm font-semibold tracking-wide uppercase">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          <div className="absolute -bottom-20 left-0 right-0 flex justify-center items-center gap-6 z-10">
            <button
              ref={prevRef}
              className="w-15 h-15 flex items-center justify-center rounded-full bg-white/45 backdrop-blur-md text-[#002d52] hover:bg-[#002d52] hover:text-white transition"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button
              ref={nextRef}
              className="w-15 h-15 flex items-center justify-center rounded-full bg-white/45 backdrop-blur-md text-[#002d52] hover:bg-[#002d52] hover:text-white transition"
            >
              <ChevronRight className="w-10 h-10" />
            </button>
          </div>
        </Swiper>
      </div>

      {/* Dining */}
      <div className="hidden xl:flex flex-col items-start gap-y-16">
        <div className="flex items-center justify-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-[280px] sm:w-[360px] lg:w-[800px] h-[300px] sm:h-[360px] lg:h-[500px] rounded-bl-[120px] lg:rounded-bl-[150px] overflow-hidden shadow-xl"
          >
            <Image
              src="/assets/popup.webp"
              alt="Hotel Indigo Seminyak"
              fill
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              priority
            />
          </motion.div>

          <div className="flex flex-col text-center xl:text-left space-y-6 mt-10">
            <motion.h2
              className="text-3xl md:text-4xl font-light text-[#002d52] leading-tight uppercase"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              Dining
            </motion.h2>
            <motion.p
              className="max-w-3xl mx-auto text-gray-700 text-base leading-relaxed"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              Our unique food and beverage concept is inspired by the vibrant
              neighborhood we inhabit — a melting pot of flavors from around the
              world, while still strongly influenced by local culinary
              traditions.
            </motion.p>
            <motion.div
              className="pt-2"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Button label="Explore" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
