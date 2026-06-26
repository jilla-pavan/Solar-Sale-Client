import React from "react";
import { motion } from "framer-motion";
import { PARTNER_BRANDS } from "../../constants";

const clientBrands = [
  "MEENAKSHI INDUSTRIES",
  "HCS INSTITUTIONS",
  "GREEN PARK RESORTS",
  "REDDY LOGISTICS",
];

const TrustedBrands = () => {
  return (
    <section
      id="trusted-brands"
      className="
        relative
        overflow-hidden
        border-y
        border-zinc-100
        bg-white
        py-8
      "
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[280px]
            w-[700px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-orange-50/70
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-zinc-200
              bg-white/80
              backdrop-blur-sm
              px-5
              py-2
              text-[10px]
              font-medium
              uppercase
              tracking-[0.28em]
              text-zinc-500
            "
          >
            Trusted Across Telangana
          </span>

          <h2
            className="
              mt-6
              text-3xl
              md:text-4xl
              font-medium
              tracking-tight
              leading-tight
              text-zinc-950
            "
          >
            Powered by{" "}
            <span className="text-orange-500 italic font-semibold">
              World-Class Solar Technology
            </span>
          </h2>

          <p
            className="
              mt-2
              max-w-2xl
              mx-auto
              text-sm
              leading-7
              text-zinc-600
            "
          >
            Partnering with globally trusted manufacturers and delivering
            premium solar solutions for residential, commercial, and industrial
            projects.
          </p>
        </motion.div>

        {/* Technology Partners */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          <p
            className="
              mb-5
              text-center
              text-[10px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-zinc-400
            "
          >
            Technology Partners
          </p>

          <div
            className="
              flex
              flex-wrap
              items-center
              justify-center
              gap-3
            "
          >
            {PARTNER_BRANDS.map((brand, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="
                  rounded-xl
                  border
                  border-zinc-200
                  bg-white
                  px-4
                  py-2.5
                  text-[11px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                  text-zinc-700
                  shadow-sm
                  transition-all
                  duration-300
                  hover:border-orange-200
                  hover:text-orange-500
                  hover:shadow-md
                "
              >
                {brand.logoText}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedBrands;
