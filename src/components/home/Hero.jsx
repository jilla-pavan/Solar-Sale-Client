import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

import Button from "../common/Button";
import { COMPANY_INFO } from "../../constants";

const Hero = () => {
  const whatsappUrl = `https://wa.me/${
    COMPANY_INFO.whatsappRaw
  }?text=${encodeURIComponent(
    "Hello, I am interested in getting a solar consultation for my property.",
  )}`;

  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        flex
        items-center
        overflow-hidden
        bg-white
        mt-28
      "
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            top-[-20%]
            right-[-10%]
            h-[600px]
            w-[600px]
            rounded-full
            bg-orange-100/50
            blur-3xl
          "
        />

        <div
          className="
            absolute
            bottom-[-30%]
            left-[-10%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-yellow-50
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            inline-flex
            items-center
            rounded-full
            border
            border-zinc-200
            bg-white/80
            backdrop-blur-sm
            px-5
            text-xs
            font-medium
            uppercase
            tracking-[0.25em]
            text-zinc-600
          "
        >
          Sustainable Energy • Hyderabad
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="
            mt-8
            text-5xl
            md:text-6xl
            xl:text-7xl
            font-semibold
            tracking-tight
            leading-[0.95]
            text-zinc-950
          "
        >
          Powering Modern INDIA
          <br />
          <span>
            Through Smart{" "}
            <span className="text-orange-500 italic font-extrabold">
              Solar Energy
            </span>
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="
            mt-4
            max-w-3xl
            mx-auto
            text-sm
            md:text-md
            leading-8
            text-zinc-600
          "
        >
          Reduce electricity{" "}
          <span className="text-orange-500 italic"> costs by up to 90%</span>,
          unlock government subsidies, and invest in a cleaner future with
          premium solar solutions engineered for homes and businesses.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="
    mt-10
    flex
    flex-col
    sm:flex-row
    justify-center
    items-center
    gap-5
  "
        >
          {/* WhatsApp URL */}
          {(() => {
            const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
              "Hello, I want to book a solar consultation for my home.",
            )}`;

            return (
              <>
                {/* BOOK CONSULTATION → WHATSAPP */}
                <Button
                  as="a"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
            !h-12
            !px-8
            !rounded-2xl
            !bg-zinc-950
            hover:!bg-black
            !font-semibold
            shadow-lg
            hover:shadow-2xl
            hover:-translate-y-1
            hover:scale-[1.03]
            transition-all
            duration-300
            ease-out
          "
                >
                  <span className="flex items-center gap-3 text-base">
                    Book Consultation
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </Button>

                {/* WhatsApp Button */}
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  className="
            !h-12
            !px-8
            !rounded-2xl
            border-2
            border-green-500
            bg-white
            text-green-600
            font-semibold
            shadow-md
            hover:bg-green-500
            hover:text-white
            hover:border-green-500
            hover:shadow-2xl
            hover:-translate-y-1
            hover:scale-[1.03]
            transition-all
            duration-300
            ease-out
          "
                >
                  <span className="flex items-center gap-3 text-base">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp Us
                  </span>
                </Button>
              </>
            );
          })()}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="
    mt-20
    flex
    flex-wrap
    justify-center
    divide-x
    divide-zinc-200
  "
        >
          {[
            { value: "25+", label: "Years Warranty" },
            { value: "90%", label: "Energy Savings" },
            { value: "MNRE", label: "Approved Partner" },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="
        px-8
        md:px-14
        py-4
        text-center
      "
            >
              <h3
                className="
          text-4xl
          md:text-5xl
          font-semibold
          tracking-tight
          text-zinc-950
        "
              >
                {item.value}
              </h3>

              <p
                className="
          mt-3
          text-xs
          uppercase
          tracking-[0.25em]
          text-zinc-500
        "
              >
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
