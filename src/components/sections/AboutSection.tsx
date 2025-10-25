"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Button from "@/components/elements/Button";

export default function AboutSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center end", "center start"],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [300, -600]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-300, 600]);
  const yShape = useTransform(scrollYProgress, [0, 1], [300, -300]);
  const opacity = useTransform(
    scrollYProgress,
    [0.1, 0.3, 0.7, 0.9],
    [0, 1, 1, 0.8]
  );

  return (
    <section
      ref={ref}
      className="relative w-full bg-white py-10 sm:py-20 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-16 xl:gap-28 items-stretch">
        <motion.div
          style={{ y: yLeft, opacity }}
          className="hidden xl:flex flex-col justify-end text-center xl:text-left space-y-4"
        >
          <h2 className="text-4xl xl:text-5xl font-bold text-[#002d52] leading-tight uppercase">
            The First 5-star Hotel Indigo In A Resort Location
          </h2>
        </motion.div>

        {/* Mobile (tanpa animasi) */}
        <motion.div
          className="xl:hidden flex flex-col justify-end text-center space-y-4"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="max-w-xl mx-auto text-3xl md:text-4xl font-bold text-[#002d52] leading-tight uppercase">
            The First 5-star Hotel Indigo In A Resort Location
          </h2>
        </motion.div>

        <div className="relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="
              relative 
              w-[280px] sm:w-[360px] lg:w-[800px] 
              h-[300px] sm:h-[360px] lg:h-[500px] 
              rounded-tl-[120px] lg:rounded-tl-[150px] 
              overflow-hidden 
              shadow-xl lg:shadow-2xl 
              border border-gray-100
            "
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
            style={{ y: yShape }}
            className="
              absolute right-0 md:-right-16 w-10 sm:w-[45px] md:w-[50px] h-[220px] sm:h-[250px] md:h-[300px] bg-[#002d52] rounded-md hidden xl:block"
          />
        </div>

        <motion.div
          style={{ y: yRight, opacity }}
          className="hidden xl:flex flex-col justify-start text-center xl:text-left space-y-6"
        >
          <h2 className="text-4xl xl:text-5xl font-bold text-[#002d52] leading-tight uppercase">
            About Us & Our Neighborhood
          </h2>
          <p className="text-gray-700 text-base xl:text-lg leading-relaxed">
            Hotel Indigo Bali Seminyak Beach is situated in the heart of one of
            Bali’s most vibrant districts, a place where centuries of tradition
            and culture blend seamlessly with an atmosphere of casual
            sophistication.
          </p>
          <div className="pt-2">
            <Button label="Explore" />
          </div>
        </motion.div>

        {/* Mobile (tanpa animasi) */}
        <motion.div
          className="xl:hidden flex flex-col text-center space-y-6 mt-10"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002d52] leading-tight uppercase">
            About Us & Our Neighborhood
          </h2>
          <p className="text-gray-700 text-base leading-relaxed">
            Hotel Indigo Bali Seminyak Beach is situated in the heart of one of
            Bali’s most vibrant districts, a place where centuries of tradition
            and culture blend seamlessly with an atmosphere of casual
            sophistication.
          </p>
          <div className="pt-2">
            <Button label="Explore" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
