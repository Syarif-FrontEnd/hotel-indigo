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

export default function EventsSection() {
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

  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);

  const slides = [
    {
      title: "ACTIVITIES",
      desc: "Balancing your holiday with a curated wellness and vibrant activities, inspired by the neighborhood of Seminyak. Join the series of activities available daily within our resort and around the neighborhood.",
      image: "/assets/popup.webp",
    },
    {
      title: "SAVA SPA",
      desc: "Crowned as The Best Spa in 5-star Hotel, Sava Spa brings the essence of traditional Balinese healing with a modern approach to rejuvenation and relaxation.",
      image: "/assets/popup.webp",
    },
    {
      title: "GYM",
      desc: "Our 24-hour fitness center offers state-of-the-art equipment, designed for those who wish to stay fit even while traveling.",
      image: "/assets/popup.webp",
    },
    {
      title: "GYM",
      desc: "Our 24-hour fitness center offers state-of-the-art equipment, designed for those who wish to stay fit even while traveling.",
      image: "/assets/popup.webp",
    },
    {
      title: "GYM",
      desc: "Our 24-hour fitness center offers state-of-the-art equipment, designed for those who wish to stay fit even while traveling.",
      image: "/assets/popup.webp",
    },
    {
      title: "GYM",
      desc: "Our 24-hour fitness center offers state-of-the-art equipment, designed for those who wish to stay fit even while traveling.",
      image: "/assets/popup.webp",
    },
  ];

  return (
    <>
      <section
        ref={ref}
        className="relative w-full bg-white py-24 sm:py-32 px-6 md:px-12 lg:px-24 overflow-hidde hidden xl:block"
      >
        <motion.div
          style={{ scaleX, y: translateY }}
          className="absolute right-0 top-1/4 origin-right w-[90%] md:w-[70%] lg:w-[20%] h-[50%] bg-[#002d52] hidden lg:block"
        />
        {/* Events */}
        <div className="grid grid-cols-3 gap-2 mb-32">
          <div className="max-w-xl mx-auto flex flex-col gap-y-10 items-start">
            <div className="flex flex-col text-left space-y-6 mt-10">
              <motion.h2
                className="text-3xl md:text-4xl font-light text-[#002d52] leading-tight uppercase"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                Wedding
              </motion.h2>
              <motion.p
                className="text-gray-700 text-base leading-relaxed"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                Celebrate your love in the heart of Bali’s most vibrant
                beachside spot at Hotel Indigo Bali Seminyak Beach.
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
            <div className="flex flex-col text-left space-y-6 mt-10">
              <motion.h2
                className="text-3xl md:text-4xl font-light text-[#002d52] leading-tight uppercase"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                Events
              </motion.h2>
              <motion.p
                className="text-gray-700 text-base leading-relaxed"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                Leave it to us to keep your guests refreshed with themed break
                selections served in our unique breakout room or under the
                Balinese skies on our pre-function lawn.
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
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-[450px] h-[550px] rounded-lg shadow-xl"
          >
            <Image
              src="/assets/popup.webp"
              alt="Hotel Indigo Seminyak"
              fill
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              priority
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-[450px] h-[550px] rounded-br-[150px] overflow-hidden shadow-xl"
          >
            <Image
              src="/assets/popup.webp"
              alt="Hotel Indigo Seminyak"
              fill
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              priority
            />
          </motion.div>
        </div>

        {/* Wellness */}
        <div className="relative mx-auto px-6 lg:px-12 z-10">
          <motion.h2
            className="text-3xl xl:text-4xl font-light text-[#002D52] mb-12 uppercase"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Wellness
          </motion.h2>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div
              ref={prevRef}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/40 backdrop-blur-md hover:bg-[#a26928] cursor-pointer transition"
            >
              <ChevronLeft className="text-white w-6 h-6" />
            </div>

            <div
              ref={nextRef}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/40 backdrop-blur-md hover:bg-[#a26928] cursor-pointer transition"
            >
              <ChevronRight className="text-white w-6 h-6" />
            </div>

            <Swiper
              modules={[Navigation]}
              slidesPerView={"auto"}
              centeredSlides={true}
              spaceBetween={30}
              loop={true}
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
              {slides.map((slide, i) => (
                <SwiperSlide
                  key={i}
                  className="w-[85%]! lg:w-[70%]! relative rounded-xl overflow-hidden group"
                >
                  <div className="relative w-full h-[480px] rounded-xl overflow-hidden">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

                    <div className="absolute bottom-0 left-0 p-10 text-white max-w-2xl">
                      <h3 className="text-2xl font-light mb-3 uppercase">
                        {slide.title}
                      </h3>
                      <p className="text-sm leading-relaxed mb-5">
                        {slide.desc}
                      </p>
                      <Button
                        className="bg-[#002D52] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#00437D] transition"
                        label="EXPLORE"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </section>
    </>
  );
}
