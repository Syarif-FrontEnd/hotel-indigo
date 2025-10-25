"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation } from "swiper/modules";
import {
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Slack,
  Twitter,
  Youtube,
} from "lucide-react";
import Button from "@/components/elements/Button";
import Link from "next/link";

export default function Awards() {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);

  const logos = [
    "/assets/awards/award-1.png",
    "/assets/awards/award-2.png",
    "/assets/awards/award-3.png",
    "/assets/awards/award-4.png",
    "/assets/awards/award-5.png",
    "/assets/awards/award-6.png",
    "/assets/awards/award-7.png",
    "/assets/awards/award-8.png",
    "/assets/awards/award-9.png",
    "/assets/awards/award-10.png",
    "/assets/awards/award-11.png",
    "/assets/awards/award-12.png",
  ];

  return (
    <section className="bg-[#002d52] w-full py-20">
      {/* Awards */}
      <div className="w-full flex flex-col items-center gap-10 px-4 md:px-10 lg:px-16">
        <motion.h1
          className="text-2xl lg:text-3xl font-light text-white uppercase tracking-wide text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Awards
        </motion.h1>

        <div className="relative w-full max-w-[1440px]">
          <div
            ref={prevRef}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-[#a26928] transition cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </div>

          <div
            ref={nextRef}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white/30 hover:bg-[#a26928] transition cursor-pointer"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </div>

          <Swiper
            modules={[Navigation]}
            loop={true}
            spaceBetween={30}
            slidesPerView={6}
            breakpoints={{
              0: { slidesPerView: 2, spaceBetween: 15 },
              640: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 6, spaceBetween: 30 },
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
            {logos.map((src, i) => (
              <SwiperSlide key={i}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="relative flex items-center justify-center bg-white/10 rounded-lg py-6 px-4 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="relative w-[120px] h-20 md:w-[150px] md:h-[100px] flex items-center justify-center">
                    <Image
                      src={src}
                      alt={`Award ${i + 1}`}
                      fill
                      className="object-contain"
                    />
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Form */}
      <div className="w-full flex flex-col items-center gap-10 px-4 md:px-10 lg:px-16 mt-32">
        <motion.h1
          className="text-2xl lg:text-3xl font-light text-white uppercase tracking-wide text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          BE THE FIRST TO KNOW
        </motion.h1>
        <motion.div
          className="w-full max-w-3xl bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">First Name</label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full px-4 py-2 rounded-md bg-white/20 border border-white/30 focus:ring-2 focus:ring-[#a26928] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  className="w-full px-4 py-2 rounded-md bg-white/20 border border-white/30 focus:ring-2 focus:ring-[#a26928] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-md bg-white/20 border border-white/30 focus:ring-2 focus:ring-[#a26928] outline-none"
              />
            </div>

            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="option"
                  className="accent-[#a26928]"
                />
                <span>I have read & agree to the Privacy Policy</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="option"
                  className="accent-[#a26928]"
                />
                <span>
                  Yes, I would like to receive emails with exclusive specials &
                  offers
                </span>
              </label>
            </div>

            <div className="bg-white/10 border border-white/30 rounded-md py-6 text-center text-sm text-gray-200">
              [ Google reCAPTCHA Placeholder ]
            </div>

            <div className="flex justify-center">
              <Button label="SUBMIT" />
            </div>
          </form>
        </motion.div>
      </div>

      {/* Footer Link */}
      <div className="w-full px-4 md:px-10 lg:px-16 mt-32">
        <div className="flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-row lg:justify-between items-center lg:items-start gap-12 lg:gap-20">
          <motion.div
            className="flex justify-center md:justify-start"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Image
              src="/assets/logo_light.png"
              alt="Hotel Indigo Logo"
              width={200}
              height={60}
              className="object-contain"
            />
          </motion.div>

          <motion.div
            className="flex flex-col items-center md:items-start gap-6"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl text-white font-semibold text-center md:text-left">
              Follow Us
            </h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {[Facebook, Instagram, Twitter, Slack, Youtube, Linkedin].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/30 text-white hover:scale-105 transition-all"
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                )
              )}
            </div>
          </motion.div>

          <div className="flex flex-col items-center md:col-span-2 lg:col-span-1 lg:items-start gap-6">
            <div className="grid grid-cols-2 gap-8">
              <motion.div
                className="flex flex-col gap-2 text-center md:text-left"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  About IHG
                </Link>
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  IHG Global Brands
                </Link>
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  Explore Hotels
                </Link>
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  Site Map
                </Link>
              </motion.div>
              <motion.div
                className="flex flex-col gap-2 text-center md:text-left"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  Careers
                </Link>
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  Contact Us
                </Link>
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  Privacy Statement
                </Link>
                <Link
                  href="/"
                  className="text-base text-white hover:text-[#a26928]"
                >
                  Terms of Use
                </Link>
              </motion.div>
            </div>

            <motion.div
              className="flex flex-wrap justify-center lg:justify-start items-center gap-8 mt-6"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Image
                src="/assets/ihg-2.png"
                alt="IHG Logo"
                width={140}
                height={40}
                className="object-contain"
              />
              <Image
                src="/assets/ihg-2.png"
                alt="IHG Rewards Logo"
                width={140}
                height={40}
                className="object-contain"
              />
            </motion.div>
          </div>

          <div className="flex flex-col items-center md:items-start gap-6 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl text-white uppercase font-semibold">
                Best Price Guarantee
              </h3>
              <p className="text-base text-white">When you book with us</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <p className="text-base text-white uppercase">
                Book Online / Call
              </p>
              <Link href="/" className="text-xl text-[#a26928] font-semibold">
                001 803 016 0061
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
