"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Maps() {
  return (
    <div className="bg-[#002d52] w-full py-20 lg:py-32 mt-32">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 items-center lg:items-start gap-10">
        {/* Map */}
        <motion.div
          className="relative w-full h-[500px] rounded-none lg:rounded-bl-[150px] overflow-hidden shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.9626243598154!2d115.16251119999998!3d-8.695099299999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2471dd960a693%3A0x6f9e6d8e8197a4de!2sHotel%20Indigo%20Bali%20Seminyak%20Beach%2C%20an%20IHG%20Hotel!5e0!3m2!1sid!2sid!4v1761368496134!5m2!1sid!2sid"
            className="absolute inset-0 w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>

        <motion.div
          className="text-white flex flex-col text-center lg:text-left"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-light uppercase leading-tight mb-12">
            Jl. Camplung Tanduk No. 10 Bali, 80361, Indonesia
          </h2>
          <div className="mb-12 max-w-md mx-auto lg:mx-0">
            <p className="text-base lg:text-lg opacity-90 underline">
              Tel: +62-361-2099999
            </p>
            <p className="text-base lg:text-lg opacity-90 underline">
              Email: hotelindigobali.reservations@ihg.com
            </p>
          </div>
          <p className="text-base lg:text-lg max-w-sm mx-auto lg:mx-0 opacity-90 underline mb-12">
            Check-in Time: 3PM | Check-out Time: 12PM *Minimum check-in age is
            18 years old
          </p>
          <div className="mb-12 max-w-xs mx-auto lg:mx-0">
            <h3 className="text-lg font-medium uppercase mb-2">
              SHUTTLE SERVICE
            </h3>
            <p className="text-base lg:text-lg opacity-90 underline">
              Drop off to Seminyak Village mall Daily at 11AM & 4PM
            </p>
          </div>
          <div className="mb-12 max-w-md mx-auto lg:mx-0">
            <p className="text-base lg:text-lg opacity-90 underline">
              Transportation / Airport Transfer Price List
            </p>
            <p className="text-base lg:text-lg opacity-90 underline">
              International Airport Arrival Pick-up Information
            </p>
          </div>
          <div>
            <Link
              href="/"
              className="bg-white hover:bg-[#a26928] text-[#002d52] hover:text-white font-semibold uppercase text-xs tracking-widest px-6 py-3 rounded-md mt-2 md:mt-5 transition-all"
            >
              RESORT MAP
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
