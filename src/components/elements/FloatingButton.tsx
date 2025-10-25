"use client";
import { Plane } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function FloatingButton() {
  const [scrolled, setScrolled] = useState(false);

  // scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed right-4 z-50 group animate-bounce transition-all duration-500 ease-in-out ${
        scrolled ? "bottom-20" : "bottom-32"
      }`}
    >
      <Link
        href="https://seminyak.hotelindigo.com/en/offers/summer-bali"
        className="relative flex items-center justify-center bg-[#002d52] text-white w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <Plane size={22} />
      </Link>

      <div className="absolute right-16 bottom-1/2 translate-y-1/2 bg-white text-[#002d52]text-xs font-semibold px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap border border-gray-200">
        Get Free{" "}
        <span className="font-bold text-[#002d52]">Airport Transfer</span> Here
      </div>
    </div>
  );
}
