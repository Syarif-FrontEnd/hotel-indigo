"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

export default function PopupWelcome() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem("hasSeenPopup");

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setShowPopup(true);
        localStorage.setItem("hasSeenPopup", "true");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => setShowPopup(false);

  return (
    <AnimatePresence>
      {showPopup && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative bg-white rounded-lg overflow-hidden shadow-2xl flex flex-col md:flex-row w-[90%] md:w-[70%] max-w-[600px] md:h-[400px]"
          >
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-600 hover:text-black transition hidden md:block"
              aria-label="Close popup"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full md:w-[50%] h-64 md:h-auto">
              <Image
                src="/assets/popup.webp"
                alt="Welcome Image"
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="md:w-[55%] w-full p-8 md:p-10 flex flex-col justify-center text-[#002d52]">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-wide text-center md:text-left">
                Sign Up & Lets Mingle
              </h2>
              <div className="border-b-2 border-[#a26928] mb-5 w-40 mx-auto md:mx-0"></div>
              <p className="text-sm md:text-base leading-relaxed text-gray-600 mb-10 text-center md:text-left">
                Stay in the loop and be the first to discover exclusive updates
                and exciting news!
              </p>

              <form className="flex flex-col items-center gap-3 w-full">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full sm:flex-1 border border-gray-300 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#002d52]"
                />
                <button
                  type="submit"
                  className="bg-[#001E3C] hover:bg-[#002b5b] text-white font-semibold uppercase tracking-widest text-sm px-8 py-3 rounded-full transition-all shadow-md w-full"
                >
                  Subscribe
                </button>
              </form>

              <button
                onClick={closePopup}
                className="md:hidden mt-6 text-sm text-gray-500 underline hover:text-gray-700 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
