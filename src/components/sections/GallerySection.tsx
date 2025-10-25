"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/elements/Button";

export default function GallerySection() {
  const images = {
    6: "/assets/popup.webp",
    10: "/assets/popup.webp",
    11: "/assets/popup.webp",
    12: "/assets/popup.webp",
    13: "/assets/popup.webp",
  };

  return (
    <section className="relative w-full bg-white mt-20 px-6 md:px-12 lg:px-24 overflow-hidden hidden xl:block">
      <div className="grid grid-cols-4 grid-rows-6 gap-4 h-[1000px]">
        <div className="row-span-2 col-start-1 row-start-1 flex flex-col justify-center items-start p-8">
          <motion.h2
            className="text-3xl font-light mb-4 uppercase tracking-wide text-[#002d52]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Take a Look Inside
          </motion.h2>
          <Button label="View All" />
        </div>

        {Object.entries(images).map(([key, src]) => (
          <motion.div
            key={key}
            className={`relative overflow-hidden rounded-2xl shadow-md ${
              key === "6"
                ? "row-span-3 col-start-1 row-start-3"
                : key === "10"
                ? "row-span-2 col-start-2 row-start-1"
                : key === "11"
                ? "col-span-2 row-span-3 col-start-2 row-start-3"
                : key === "12"
                ? "row-span-3 col-start-4 row-start-3"
                : "col-span-2 row-span-2 col-start-3 row-start-1"
            }`}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Image
              src={src}
              alt={`Gallery ${key}`}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 hover:translate-x-4"
              priority
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
