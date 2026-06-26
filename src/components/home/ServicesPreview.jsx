import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

import { SERVICES } from "../../constants";

export default function ServicesPreview() {
  return (
    <section
      id="services"
      className="
        relative
        overflow-hidden
        border-t
        border-zinc-100
        bg-white
        py-8
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="
            absolute
            top-24
            left-1/2
            h-[380px]
            w-[760px]
            -translate-x-1/2
            rounded-full
            bg-orange-50
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 max-w-[1180px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-zinc-200
              bg-white
              px-5
              py-2
              text-[10px]
              font-medium
              uppercase
              tracking-[0.28em]
              text-zinc-500
            "
          >
            Our Services
          </span>

          <h2
            className="
              mt-4
              text-4xl
              md:text-5xl
              font-medium
              tracking-tight
              text-zinc-950
            "
          >
            Solar solutions for
            <span className="text-orange-500 italic"> every scale.</span>
          </h2>

          <p
            className="
              mt-3
              mx-auto
              max-w-2xl
              text-sm
              leading-8
              text-zinc-600
            "
          >
            Residential rooftops, commercial facilities, and long-term support
            services designed for reliability and performance.
          </p>
        </div>

        {/* Services Grid */}
        <div
          className="
            mt-8
            grid
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {SERVICES.map((service, index) => {
            const Icon = Icons[service.icon] || Icons.SunMedium;

            return (
              <motion.div
                key={service.id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="
                  group
                  rounded-[32px]
                  border-zinc-100
                  bg-white
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-orange-500 border-2
                "
              >
                {/* Icon */}
                <div
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-orange-200
                    bg-orange-50
                  "
                >
                  <Icon className="h-6 w-6 text-orange-500" />
                </div>

                {/* Content */}
                <span
                  className="
                    mt-8
                    block
                    text-[10px]
                    uppercase
                    tracking-[0.28em]
                    text-zinc-400
                  "
                >
                  {service.roi}
                </span>

                <h3
                  className="
                    mt-3
                    text-2xl
                    font-medium
                    tracking-tight
                    text-zinc-950
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    mt-4
                    text-sm
                    leading-7
                    text-zinc-600
                  "
                >
                  {service.shortDesc}
                </p>

                <div
                  className="
                    mt-8
                    flex
                    items-center
                    justify-between
                    border-t
                    border-zinc-100
                    pt-5
                  "
                >
                  <span
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.25em]
                      text-zinc-400
                    "
                  >
                    Warranty
                  </span>

                  <span
                    className="
                      text-sm
                      font-medium
                      text-orange-500
                    "
                  >
                    {service.warranty}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
