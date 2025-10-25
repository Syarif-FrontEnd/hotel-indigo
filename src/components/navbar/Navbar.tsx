"use client";

// Node Modules
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

// Assets & Components
import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Menus } from "./menu";

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
  }, [mobileOpen]);

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white shadow-lg navbar-bg-enter"
            : "bg-transparent navbar-shadow-enter"
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto flex items-center justify-between px-6 transition-all duration-500 ${
            scrolled ? "py-4" : ""
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center justify-center w-full md:w-auto"
          >
            <Image
              src={scrolled ? "/assets/logo.png" : "/assets/logo_light.png"}
              alt="Hotel Indigo Logo"
              width={180}
              height={80}
              priority
              className="transition-all duration-500"
            />
          </Link>

          {/* Toggle Button */}
          <button
            className={`hidden md:flex xl:hidden transition ${
              scrolled ? "text-gray-800" : "text-white"
            }`}
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Desktop menu */}
          <div className="hidden xl:flex space-x-6 items-center relative">
            {Menus.map((menu) => {
              const isActive = pathname === menu.href;

              return (
                <div
                  key={menu.name}
                  className="relative group"
                  onMouseEnter={() => setOpenMenu(menu.name)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <span
                    className={`absolute left-0 bottom-[-3px] w-10 h-0.5 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                      scrolled ? "bg-[#a26928]" : "bg-white"
                    } ${isActive ? "scale-x-100" : ""}`}
                  />

                  {/* Teks menu */}
                  <Link
                    href={menu.href ?? "#"}
                    className={`flex items-center space-x-1 transition font-semibold text-sm uppercase ${
                      scrolled
                        ? "text-gray-800 hover:text-gray-900"
                        : "text-white hover:text-gray-200"
                    }`}
                  >
                    <span>{menu.name}</span>
                    {menu.subMenu && <ChevronDown className="w-4 h-4 mt-1" />}
                  </Link>

                  {/* Dropdown menu */}
                  <AnimatePresence>
                    {openMenu === menu.name && menu.subMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute mt-12 ${
                          scrolled ? "bg-white/90" : "bg-white/70"
                        } backdrop-blur-md rounded-xl shadow-lg p-5 min-w-[400px] ${
                          menu.name === "EN" ? "right-0" : "left-0"
                        }`}
                      >
                        <div
                          className={`grid ${
                            menu.gridCols === 3
                              ? "grid-cols-3"
                              : menu.gridCols === 2
                              ? "grid-cols-2"
                              : "grid-cols-1"
                          } gap-4`}
                        >
                          {menu.subMenu.map((sub, idx) => (
                            <Link
                              key={idx}
                              href={sub.href || "#"}
                              className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg transition"
                            >
                              {sub.icon && (
                                <sub.icon
                                  className={`w-10 h-10 ${
                                    scrolled ? "text-gray-800" : "text-gray-900"
                                  }`}
                                />
                              )}
                              <div>
                                <p className="font-medium">{sub.name}</p>
                                {sub.desc && (
                                  <p className="text-sm text-gray-500">
                                    {sub.desc}
                                  </p>
                                )}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bottom Bar */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-white/90 backdrop-blur-md border-t border-gray-200 shadow-lg flex"
          >
            <div className="flex flex-1 justify-around items-center py-4">
              <button
                onClick={() => setMobileOpen(true)}
                className="flex flex-col items-center text-gray-800 cursor-pointer"
              >
                <Menu className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Menu</span>
              </button>

              <Link
                href="#"
                className="flex flex-col items-center text-gray-800 cursor-pointer"
              >
                <Phone className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Call</span>
              </Link>

              <Link
                href="#"
                className="flex flex-col items-center text-gray-800 cursor-pointer"
              >
                <MessageCircle className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Chat</span>
              </Link>
            </div>

            <Link
              href="https://www.ihg.com/hotelindigo/hotels/us/en/find-hotels/select-roomrate?fromRedirect=true&qSrt=sBR&qIta=99502222&icdv=99502222&qSlH=DPSIN&setPMCookies=true&qSHBrC=IN&qDest=Jl.%20Camplung%20Tanduk%20No.%2010,%20Bali,%20ID&srb_u=1&qRmFltr="
              className="bg-[#002d52] hover:bg-[#a26928] text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center px-6 transition-all hover:brightness-110"
            >
              Check Avaibility
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black z-50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 w-96 h-full bg-white p-6 z-50 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <Image
                  src={"/assets/logo.png"}
                  alt="Logo"
                  width={120}
                  height={28}
                  className="rounded-sm"
                />
                <button onClick={() => setMobileOpen(false)}>
                  <X size={22} />
                </button>
              </div>

              <div className="border-b border-[#a26928] mb-5"></div>

              <ul className="space-y-4">
                {Menus.map((menu) => {
                  const isActive = pathname === menu.href;

                  return (
                    <li key={menu.name}>
                      <button
                        onClick={() =>
                          menu.subMenu
                            ? toggleMenu(menu.name)
                            : setMobileOpen(false)
                        }
                        className={`w-full flex justify-between items-center px-3 py-2 rounded-md transition font-semibold ${
                          isActive
                            ? "bg-gray-200 text-blue-700"
                            : "text-gray-800 hover:bg-gray-200"
                        }`}
                      >
                        {menu.name}
                        {menu.subMenu && (
                          <ChevronDown
                            className={`transition-transform ${
                              openMenu === menu.name ? "rotate-180" : ""
                            }`}
                            size={18}
                          />
                        )}
                      </button>

                      <AnimatePresence>
                        {openMenu === menu.name && menu.subMenu && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="pl-4 mt-2 space-y-2"
                          >
                            {menu.subMenu.map((sub, idx) => (
                              <li
                                key={idx}
                                className="flex items-center gap-2 text-gray-700 font-medium hover:text-gray-800 px-3 py-2 hover:bg-gray-200 rounded-md transition"
                              >
                                {sub.icon && <sub.icon className="w-4 h-4" />}
                                <Link
                                  href={sub.href || "#"}
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}

                <div className="pt-4">
                  <Link href="https://www.ihg.com/hotelindigo/hotels/us/en/find-hotels/select-roomrate?fromRedirect=true&qSrt=sBR&qIta=99502222&icdv=99502222&qSlH=DPSIN&setPMCookies=true&qSHBrC=IN&qDest=Jl.%20Camplung%20Tanduk%20No.%2010,%20Bali,%20ID&srb_u=1&qRmFltr=">
                    <button className="w-full text-white bg-[#002d52] hover:bg-[#a26928] py-2 rounded-md font-medium">
                      Book Now
                    </button>
                  </Link>
                </div>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
