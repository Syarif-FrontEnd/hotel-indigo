"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const mobileImages = [
  {
    src: "/assets/popup.webp",
    title: "Dining",
  },
  {
    src: "/assets/popup.webp",
    title: "Meeting",
  },
  {
    src: "/assets/popup.webp",
    title: "Wedding",
  },
  {
    src: "/assets/popup.webp",
    title: "Wellness",
  },
  {
    src: "/assets/popup.webp",
    title: "Gallery",
  },
];

export default function GroupMobileSection() {
  return (
    <section className="block md:hidden px-6 bg-white">
      <div className="grid grid-cols-4 gap-3 relative">
        {/* Gambar 1 - Kiri atas, persegi */}
        <Link
          href="/dining"
          className="col-span-3 row-span-2 relative h-40 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Image
              src={mobileImages[0].src}
              alt={mobileImages[0].title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <p className="text-white text-sm font-semibold">
                {mobileImages[0].title}
              </p>
            </div>
          </motion.div>
        </Link>

        {/* Gambar 2 - Kanan atas, agak panjang */}
        <Link
          href="/meeting"
          className="col-span-1 row-span-2 relative h-40 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Image
              src={mobileImages[1].src}
              alt={mobileImages[1].title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <p className="text-white text-sm font-semibold">
                {mobileImages[1].title}
              </p>
            </div>
          </motion.div>
        </Link>

        {/* Gambar 3 - kiri bawah, agak panjang */}
        <Link
          href="/wedding"
          className="col-span-2 relative h-36 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
        >
          <motion.div
            className="col-span-2 relative h-36 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Image
              src={mobileImages[2].src}
              alt={mobileImages[2].title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <p className="text-white text-sm font-semibold">
                {mobileImages[2].title}
              </p>
            </div>
          </motion.div>
        </Link>

        {/* Gambar 4 - kanan bawah, persegi */}
        <Link
          href="/wellness"
          className="col-span-2 relative h-36 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
        >
          <motion.div
            className="col-span-2 relative h-36 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Image
              src={mobileImages[3].src}
              alt={mobileImages[3].title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <p className="text-white text-sm font-semibold">
                {mobileImages[3].title}
              </p>
            </div>
          </motion.div>
        </Link>

        {/* Gambar 5 - bawah tengah isi ruang kosong */}
        <Link
          href="/gallery"
          className="col-span-4 relative h-44 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Image
              src={mobileImages[4].src}
              alt={mobileImages[4].title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <p className="text-white text-sm font-semibold">
                {mobileImages[4].title}
              </p>
            </div>
          </motion.div>
        </Link>
      </div>
    </section>
  );
}
