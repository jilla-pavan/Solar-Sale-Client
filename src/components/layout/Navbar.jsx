import React, { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "../common/Button";
import { COMPANY_INFO } from "../../constants";

const navItems = [
  { label: "Home", to: "home" },
  { label: "Why Solar", to: "why-solar" },
  { label: "Projects", to: "projects" },
  { label: "Services", to: "services" },
  { label: "Process", to: "process" },
  { label: "Calculator", to: "calculator" },
  { label: "Testimonials", to: "testimonials" },
  { label: "FAQ", to: "faq" },
  { label: "Contact", to: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    "Hello, I want to book a solar consultation for my property.",
  )}`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* NAV WRAPPER */}
          <div
            className="
              h-[72px]
              rounded-2xl
              flex
              items-center
              justify-between
              px-5 lg:px-6
              bg-white
              border-2 border-zinc-900
              shadow-[0_8px_30px_rgba(0,0,0,0.06)]
              overflow-hidden
            "
          >
            {/* LOGO */}
            <ScrollLink
              to="home"
              smooth
              duration={600}
              offset={-80}
              className="flex items-center gap-3 cursor-pointer shrink-0"
            >
              <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 100 100" className="w-6 h-6">
                  <path d="M52 28 L36 60 H50 L43 84 L68 52 H54 Z" fill="#fff" />
                </svg>
              </div>

              <div className="leading-tight">
                <h2 className="text-base font-medium text-zinc-900 tracking-tight">
                  SUNVOLT
                </h2>
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                  Energy Solutions
                </p>
              </div>
            </ScrollLink>

            {/* DESKTOP NAV */}
            <nav className="hidden xl:flex flex-1 justify-center">
              <div className="flex items-center gap-6 2xl:gap-8 flex-wrap justify-center">
                {navItems.map((item) => (
                  <ScrollLink
                    key={item.to}
                    to={item.to}
                    smooth
                    duration={500}
                    offset={-80}
                    className="
                      text-sm
                      text-zinc-600
                      hover:text-orange-500
                      cursor-pointer
                      transition-colors
                      whitespace-nowrap
                      px-2 py-1
                      rounded-md
                      hover:bg-zinc-50
                    "
                  >
                    {item.label}
                  </ScrollLink>
                ))}
              </div>
            </nav>

            {/* CTA (WHATSAPP) */}
            <div className="hidden lg:flex items-center shrink-0">
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  !h-11
                  !px-6
                  !rounded-xl
                  !bg-zinc-950
                  hover:!bg-black
                  !text-white
                  !shadow-none
                  shrink-0
                "
              >
                <span className="flex items-center gap-2">
                  Consultation
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Button>
            </div>

            {/* MOBILE */}
            <button
              onClick={() => setMobileOpen(true)}
              className="
                lg:hidden
                w-10 h-10
                rounded-xl
                border border-zinc-200
                flex items-center justify-center
                shrink-0
              "
            >
              <Menu className="w-5 h-5 text-zinc-700" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/10 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="
                fixed
                top-4 left-4 right-4
                z-50
                bg-white
                border-2 border-zinc-900
                rounded-3xl
                p-6
                shadow-2xl
              "
            >
              <div className="flex justify-between mb-6">
                <span className="text-sm font-medium">SUNVOLT</span>
                <button onClick={() => setMobileOpen(false)}>
                  <X />
                </button>
              </div>

              <div className="space-y-1">
                {navItems.map((item) => (
                  <ScrollLink
                    key={item.to}
                    to={item.to}
                    smooth
                    offset={-80}
                    onClick={() => setMobileOpen(false)}
                    className="
                      block
                      text-sm
                      text-zinc-600
                      hover:text-orange-500
                      py-3
                      px-3
                      rounded-lg
                      hover:bg-zinc-50
                    "
                  >
                    {item.label}
                  </ScrollLink>
                ))}
              </div>

              <div className="mt-6">
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full !h-12 !rounded-xl !bg-zinc-950 !text-white"
                >
                  Book Consultation
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
