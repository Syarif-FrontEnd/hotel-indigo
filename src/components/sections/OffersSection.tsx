"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Button from "@/components/elements/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import Swiper styles
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";

export default function OffersSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center end", "center start"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0.6, 1.05]);
  const translateY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  //   const opacity = useTransform(
  //     scrollYProgress,
  //     [0, 0.2, 0.8, 1],
  //     [0, 1, 1, 0.8]
  //   );

  const prevDesktopRef = useRef<HTMLDivElement>(null);
  const nextDesktopRef = useRef<HTMLDivElement>(null);
  const prevMobileRef = useRef<HTMLButtonElement>(null);
  const nextMobileRef = useRef<HTMLButtonElement>(null);

  const slides = [
    {
      title: "ACTIVITIES",
      subtitle: "Exclusive Offer",
      desc: "Balancing your holiday with a curated wellness and vibrant activities, inspired by the neighborhood of Seminyak. Join the series of activities available daily within our resort and around the neighborhood.",
      image: "/assets/popup.webp",
    },
    {
      title: "SAVA SPA",
      subtitle: "Exclusive Offer",
      desc: "Crowned as The Best Spa in 5-star Hotel, Sava Spa brings the essence of traditional Balinese healing with a modern approach to rejuvenation and relaxation.",
      image: "/assets/popup.webp",
    },
    {
      title: "GYM",
      subtitle: "Exclusive Offer",
      desc: "Our 24-hour fitness center offers state-of-the-art equipment, designed for those who wish to stay fit even while traveling.",
      image: "/assets/popup.webp",
    },
  ];

  return (
    <>
      <section
        ref={ref}
        className="relative w-full bg-white py-24 px-6 md:px-12 lg:px-24 overflow-hidden block md:hidden xl:block"
      >
        <motion.div
          style={{ scaleX, y: translateY }}
          className="absolute left-0 top-1/4 origin-left w-[90%] md:w-[70%] lg:w-[20%] h-[70%] bg-[#002d52] hidden lg:block"
        />

        {/* Offers */}
        <div className="relative mx-auto px-6 lg:px-12 z-10 hidden md:block">
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div
              ref={prevDesktopRef}
              className="absolute left-16 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-[#002d52] hover:bg-[#a26928] cursor-pointer transition"
            >
              <ChevronLeft className="text-white w-6 h-6" />
            </div>

            <div
              ref={nextDesktopRef}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-[#002d52] hover:bg-[#a26928]  cursor-pointer transition"
            >
              <ChevronRight className="text-white w-6 h-6" />
            </div>

            <Swiper
              modules={[Navigation]}
              slidesPerView={1}
              centeredSlides={false}
              spaceBetween={0}
              loop={true}
              className="overflow-hidden!"
              onInit={(swiper) => {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                swiper.params.navigation.prevEl = prevDesktopRef.current;
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                swiper.params.navigation.nextEl = nextDesktopRef.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }}
            >
              {slides.map((slide, i) => (
                <SwiperSlide
                  key={i}
                  className="w-full! relative overflow-hidden group"
                >
                  <div className="flex items-center justify-center gap-16">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="relative w-[280px] sm:w-[360px] lg:w-[800px] h-[300px] sm:h-[360px] lg:h-[500px] rounded-tr-[120px] lg:rounded-tr-[150px] overflow-hidden shadow-xl"
                    >
                      <Image
                        src={slide.image}
                        alt="Hotel Indigo Seminyak"
                        fill
                        className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                        priority
                      />
                    </motion.div>
                    <div className="flex flex-col text-center xl:text-left space-y-2 mt-10">
                      <motion.p
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="text-[#a26928] text-xl"
                      >
                        {slide.subtitle}
                      </motion.p>
                      <motion.h2
                        className="text-3xl md:text-4xl font-light text-[#002d52] leading-tight uppercase mb-4"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                      >
                        {slide.title}
                      </motion.h2>
                      <motion.p
                        className="max-w-xl mx-auto text-gray-700 text-base leading-relaxed"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                      >
                        {slide.desc}
                      </motion.p>
                      <motion.div
                        className="pt-2"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                      >
                        <Button label="View All" />
                      </motion.div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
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
            Exclusive Offers
          </motion.h2>
          <Swiper
            modules={[Navigation]}
            slidesPerView={1}
            spaceBetween={20}
            onInit={(swiper) => {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              swiper.params.navigation.prevEl = prevMobileRef.current;
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              swiper.params.navigation.nextEl = nextMobileRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            className="overflow-visible!"
          >
            {slides.map((item, i) => (
              <SwiperSlide key={i}>
                <div className="relative w-full h-[420px] overflow-hidden group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-10 text-white max-w-2xl">
                    <h3 className="text-2xl font-semibold mb-3 uppercase">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-5">{item.desc}</p>
                    <Button
                      className="bg-[#002D52] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#00437D] transition"
                      label="EXPLORE"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}

            <div className="absolute -bottom-20 left-0 right-0 flex justify-center items-center gap-6 z-10">
              <button
                ref={prevMobileRef}
                className="w-15 h-15 flex items-center justify-center rounded-full bg-white/45 backdrop-blur-md text-[#002d52] hover:bg-[#002d52] hover:text-white transition"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button
                ref={nextMobileRef}
                className="w-15 h-15 flex items-center justify-center rounded-full bg-white/45 backdrop-blur-md text-[#002d52] hover:bg-[#002d52] hover:text-white transition"
              >
                <ChevronRight className="w-10 h-10" />
              </button>
            </div>
          </Swiper>
        </div>
      </section>
    </>
  );
}
