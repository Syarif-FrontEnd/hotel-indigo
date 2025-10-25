"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  CirclePause,
  Play,
  VolumeX,
  Volume2,
  MapPinned,
  Video,
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/elements/Button";

const videos = ["/assets/hero1.mp4", "/assets/hero2.mp4", "/assets/hero3.mp4"];
const images = [
  "/assets/slide1.webp",
  "/assets/slide2.webp",
  "/assets/slide3.png",
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isImageMode, setIsImageMode] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mounted, setMounted] = useState(false);

  const toggleCameraMode = () => {
    setIsImageMode((prev) => {
      const video = videoRef.current;
      if (prev && video) {
        video.play();
      } else if (!prev && video) {
        video.pause();
      }
      return !prev;
    });
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setFade(true);

      setTimeout(() => {
        setCurrent(
          (prev) => (prev + 1) % (isImageMode ? images.length : videos.length)
        );
        setFade(false);
      }, 800);
    }, 8000);

    return () => clearInterval(interval);
  }, [isPlaying, isImageMode]);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* === Video === */}
      {!isImageMode && (
        <video
          ref={videoRef}
          key={videos[current]}
          src={videos[current]}
          autoPlay
          loop
          muted={isMuted}
          preload="metadata"
          className="absolute top-0 left-0 w-full h-full object-cover transition-all duration-700"
        />
      )}

      {/* === Image === */}
      {isImageMode && (
        <motion.div
          key={images[current]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute top-0 left-0 w-full h-full overflow-hidden"
        >
          <motion.img
            src={images[current]}
            alt="Slideshow"
            className="w-full h-full object-cover scale-110"
            initial={{ x: "-3%" }}
            animate={{ x: "3%" }}
            transition={{
              duration: 10,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </motion.div>
      )}

      <AnimatePresence>
        {fade && (
          <motion.div
            key="fade-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 bg-black z-15"
          />
        )}
      </AnimatePresence>

      <div className="absolute top-0 left-0 w-full h-1/3 bg-linear-to-b from-black/80 via-black/40 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 w-full h-2/3 bg-linear-to-t from-black/80 via-black/40 to-transparent z-10" />

      <div className="absolute inset-0 z-20 flex flex-col justify-end max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 pb-16">
        <div className="flex flex-col items-center text-center text-white mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-2xl md:text-4xl font-light tracking-widest mb-1"
          >
            BOUTIQUE HOTEL STEPS FROM
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-3xl md:text-5xl font-bold tracking-wide"
          >
            SEMINYAK BEACH FRONT
          </motion.h1>
        </div>

        <div className="flex flex-col items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="bg-white/15 backdrop-blur-lg border border-white/20 rounded-xl flex flex-wrap justify-center items-center gap-4 md:gap-6 p-6 w-[92%] md:w-auto"
          >
            {[
              { label: "ARRIVAL", type: "date" },
              { label: "DEPARTURE", type: "date" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-start">
                <label className="text-xs text-white/70 mb-1 tracking-widest">
                  {item.label}
                </label>
                <input
                  type={item.type}
                  className="bg-transparent text-white text-sm border border-white/40 rounded-md px-4 py-2 w-36 focus:outline-none"
                />
              </div>
            ))}

            {[
              { label: "GUESTS", options: ["1 Guest", "2 Guests", "3 Guests"] },
              { label: "ROOMS", options: ["1 Room", "2 Rooms", "3 Rooms"] },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-start">
                <label className="text-xs text-white/70 mb-1 tracking-widest">
                  {item.label}
                </label>
                <select className="bg-transparent text-white text-sm border border-white/40 rounded-md px-4 py-2 w-36 focus:outline-none">
                  {item.options.map((opt, j) => (
                    <option key={j} className="bg-gray-900">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            <Button label="Book Now" onClick={() => alert("Booking...")} />
          </motion.div>

          <div className="flex items-center justify-between w-full max-w-[600px] mt-8 px-4 text-white">
            <div className="flex items-center gap-6">
              {isImageMode ? (
                <Video
                  onClick={toggleCameraMode}
                  className="w-8 h-8 md:w-9 md:h-9 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110"
                />
              ) : (
                <Camera
                  onClick={toggleCameraMode}
                  className="w-8 h-8 md:w-9 md:h-9 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110"
                />
              )}
              {!isImageMode && (
                <>
                  {isPlaying ? (
                    <CirclePause
                      onClick={togglePlay}
                      className="w-8 h-8 md:w-9 md:h-9 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110"
                    />
                  ) : (
                    <Play
                      onClick={togglePlay}
                      className="w-8 h-8 md:w-9 md:h-9 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110"
                    />
                  )}
                  {isMuted ? (
                    <VolumeX
                      onClick={toggleMute}
                      className="w-8 h-8 md:w-9 md:h-9 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110"
                    />
                  ) : (
                    <Volume2
                      onClick={toggleMute}
                      className="w-8 h-8 md:w-9 md:h-9 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110"
                    />
                  )}
                </>
              )}
            </div>

            <Link href="https://indigo.view360.se/tour.html">
              <MapPinned className="w-9 h-9 md:w-10 md:h-10 text-white hover:text-gray-300 cursor-pointer transition-transform hover:scale-110" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
