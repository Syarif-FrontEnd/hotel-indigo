"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Partner() {
  const logos = [
    "/assets/partner/partner-1.webp",
    "/assets/partner/partner-2.webp",
    "/assets/partner/partner-3.webp",
    "/assets/partner/partner-4.webp",
    "/assets/partner/partner-5.svg",
    "/assets/partner/partner-6.png",
    "/assets/partner/partner-7.webp",
    "/assets/partner/partner-8.svg",
    "/assets/partner/partner-9.svg",
    "/assets/partner/partner-10.svg",
    "/assets/partner/partner-11.webp",
    "/assets/partner/partner-12.webp",
    "/assets/partner/partner-13.webp",
    "/assets/partner/partner-14.webp",
    "/assets/partner/partner-15.webp",
    "/assets/partner/partner-16.webp",
    "/assets/partner/partner-17.webp",
    "/assets/partner/partner-18.webp",
    "/assets/partner/partner-19.webp",
    "/assets/partner/partner-20.webp",
  ];

  return (
    <section className="relative w-full py-20">
      <div className="px-4 md:px-10 lg:px-16">
        <motion.div
          className="relative border border-gray-700 py-32 px-16"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="absolute -top-8 md:left-50 left-40 -translate-x-1/2 px-4 bg-white">
            <Image
              src="/assets/ihg-1.webp"
              alt="Logo"
              width={180}
              height={50}
            />
          </div>
          <div className="absolute -bottom-8 md:-right-20 -right-25 -translate-x-1/2 px-4 bg-white">
            <Image
              src="/assets/ihg-1.webp"
              alt="Logo"
              width={180}
              height={50}
            />
          </div>

          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
            {logos.map((logo, i) => (
              <div
                key={i}
                className="w-28 h-16 md:w-36 md:h-20 flex items-center justify-center"
              >
                <Image
                  src={logo}
                  alt={`Partner Logo ${i + 1}`}
                  width={200}
                  height={60}
                  className="object-contain opacity-80 hover:opacity-100 transition-all"
                />
              </div>
            ))}
          </div>
        </motion.div>
        <motion.p
          className="text-center text-base lg:text-lg py-20 lg:py-0 mt-0 lg:mt-20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          &copy; 2025 Hotel Indigo Bali Seminyak Beach. All rights reserved.
          This hotel is owned by PT. Bali Perkasasukses and managed by{" "}
          <span className="hover:text-[#a26928]">
            <Link href="https://www.ihg.com/hotels/id/in/reservation">
              InterContinental Hotels Group.
            </Link>
          </span>
        </motion.p>
      </div>
    </section>
  );
}
