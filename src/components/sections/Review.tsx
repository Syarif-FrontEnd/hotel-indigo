"use client";

import Button from "@/components/elements/Button";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Review() {
  return (
    <div className="w-full px-6 mt-20 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-between">
        <div className="flex flex-col items-center lg:items-start gap-y-10 text-center lg:text-left">
          <motion.h1
            className="text-4xl font-light text-[#002d52] uppercase tracking-wide"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            YOU DONT HAVE TO TAKE OUR WORD FOR IT
          </motion.h1>
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-1">
              {[...Array(4)].map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#fb923c"
                  className="w-6 h-6"
                >
                  <path d="M12 .587l3.668 7.57L24 9.748l-6 5.85L19.336 24 12 19.897 4.664 24 6 15.598 0 9.748l8.332-1.591z" />
                </svg>
              ))}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6"
              >
                <defs>
                  <linearGradient id="half">
                    <stop offset="50%" stopColor="#fb923c" />
                    <stop offset="50%" stopColor="#d1d5db" />{" "}
                  </linearGradient>
                </defs>
                <path
                  d="M12 .587l3.668 7.57L24 9.748l-6 5.85L19.336 24 12 19.897 4.664 24 6 15.598 0 9.748l8.332-1.591z"
                  fill="url(#half)"
                />
              </svg>
            </div>
            <p className="text-base font-light">4.8/5(1147 Reviews)</p>
          </motion.div>
          <Button label="EXPLORE" />
        </div>
        <motion.div
          className="justify-self-center lg:justify-self-end lg:ml-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Image
            src="/assets/review.png"
            alt="Image-Review"
            width={400}
            height={400}
            className="object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
}
