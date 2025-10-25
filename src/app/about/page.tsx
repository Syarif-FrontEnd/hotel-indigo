"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

export default function About() {
  const slides = [
    {
      id: 1,
      title: "SEMINYAK STREET",
      image: "/assets/seminyak.webp",
      desc: "Seminyak’s narrow streets buzz with an artistic vibe. Discover eclectic boutiques and international fashion houses along lanes that hide quirky cafés, stylish galleries, hip bars, and other undiscovered gems.",
    },
    {
      id: 2,
      title: "MESARI BEACH",
      image: "/assets/mesari.webp",
      desc: "Watch the world go by or play the day away on this beautiful white-sand beach. Soak up the tropical sun and ocean breeze, or take in one of Seminyak’s vivid sunsets.",
    },
    {
      id: 3,
      title: "PETITENGET TEMPLE",
      image: "/assets/temple.webp",
      desc: "This centuries-old Balinese temple is the Seminyak neighborhood’s greatest cultural landmark. Every 210 days it hosts vibrant anniversary celebrations, including traditional dance performances.",
    },
    {
      id: 4,
      title: "PETITENGET TEMPLE",
      image: "/assets/temple.webp",
      desc: "This centuries-old Balinese temple is the Seminyak neighborhood’s greatest cultural landmark. Every 210 days it hosts vibrant anniversary celebrations, including traditional dance performances.",
    },
    {
      id: 5,
      title: "PETITENGET TEMPLE",
      image: "/assets/temple.webp",
      desc: "This centuries-old Balinese temple is the Seminyak neighborhood’s greatest cultural landmark. Every 210 days it hosts vibrant anniversary celebrations, including traditional dance performances.",
    },
    {
      id: 6,
      title: "PETITENGET TEMPLE",
      image: "/assets/temple.webp",
      desc: "This centuries-old Balinese temple is the Seminyak neighborhood’s greatest cultural landmark. Every 210 days it hosts vibrant anniversary celebrations, including traditional dance performances.",
    },
  ];
  return (
    <>
      <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <Image
            src="/assets/slide1.webp"
            alt="Slideshow"
            fill
            priority
            className="w-full h-full object-cover scale-110 transition-transform duration-6000 ease-in-out"
          />
        </div>

        <div className="absolute top-0 left-0 w-full h-1/3 bg-linear-to-b from-black/80 via-black/40 to-transparent z-10" />
        <div className="absolute bottom-0 left-0 w-full h-2/3 bg-linear-to-t from-black/80 via-black/40 to-transparent z-10" />

        <div className="absolute inset-0 z-20 flex flex-col justify-end px-6 sm:px-10 md:px-16 pb-16">
          <div className="flex flex-col items-center text-center text-white mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-2xl md:text-3xl font-light tracking-widest mb-2"
            >
              HOTEL INDIGO BALI SEMINYAK BEACH
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-4xl md:text-6xl font-bold tracking-wide"
            >
              ABOUT US & NEIGHBORHOOD
            </motion.h1>
          </div>
        </div>
      </div>

      <div className="relative w-full py-20 bg-white overflow-hidden">
        <div className="py-10 sm:py-20 px-6 md:px-12 lg:px-24 grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-16">
            {/* Block 1 */}
            <div>
              <h4 className="text-[#a26928] text-sm font-semibold tracking-widest uppercase mb-2">
                HOTEL INDIGO
              </h4>
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                YOUR STYLISHLY ECLECTIC BEACHFRONT GETAWAY
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Hotel Indigo Bali Seminyak Beach weaves the vibrant flavors of
                Bali’s most stylish beachside neighborhood, Seminyak, into every
                detail of its eclectic designs and inspired services. Experience
                a unique getaway at one of the best hotels in Seminyak, where
                centuries of tradition meet a stylish contemporary lifestyle.
              </p>
            </div>

            {/* Block 2 */}
            <div>
              <h4 className="text-[#a26928] text-sm font-semibold tracking-widest uppercase mb-2">
                OUR DESIGN STORY
              </h4>
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                WHEN CENTURIES OF TRADITION MEET THE CONTEMPORARY LIFESTYLE
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our design-led concept is infused with local stories and
                reflects the evocative culture of our surroundings. Striking
                geometric patterns carved in wood make distinctive traditional
                accents throughout the property, inspired by Balinese songket
                weavings that decorate our beautifully crafted living spaces.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end items-center">
            <Image
              src="/assets/about.png"
              alt="Design Story Illustration"
              width={320}
              height={400}
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <div className="relative w-full bg-white text-[#002D5B] overflow-hidden">
        <div className="py-10 sm:py-20 px-6 md:px-12 lg:px-24 text-center">
          <h3 className="text-2xl text-[#a26928]">
            SEE, HEAR AND TASTE IN SEMINYAK
          </h3>
          <h1 className="text-3xl md:text-4xl text-[#002D5B] font-semibold mt-4">
            EMBRACE THE ART OF DISCOVERY
          </h1>
          <p className="mt-6 text-base">
            Embrace the art of discovery and explore the vibrant colors of
            Seminyak, where fashionable boutiques, a fusion of flavors, and
            buzzing beach vibes are intertwined in the rich culture of Bali.
            Spend your days learning the local wisdom through the astonishing
            details of the Hindu temples dotting the neighborhood, strolling
            down the long stretch of Seminyak’s shorelines, or simply updating
            your wardrobe.
          </p>
          <p className="mt-6 text-base">
            Here is a quick guide to a few of our local favourites near Seminyak
            Beach.
          </p>
          <div className="flex items-center gap-2 mt-6 justify-center hover:text-[#a26928] cursor-pointer">
            <p className="text-base">Neighborhood Guide</p>
            <MoveRight className="w-5 h-5" />
          </div>

          <div className="mt-16">
            <Swiper
              slidesPerView={1}
              spaceBetween={24}
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              modules={[Pagination]}
              className="mySwiper"
            >
              {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div className="bg-white rounded-lg overflow-hidden flex flex-col h-full shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className="relative w-full h-64">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8 text-left flex flex-col grow">
                      <h3 className="text-lg font-semibold text-[#002D5B] mb-4 uppercase">
                        {slide.title}
                      </h3>
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        {slide.desc}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </>
  );
}
