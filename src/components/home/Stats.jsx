import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Users, BarChart3, Leaf } from "lucide-react";

import { STATS } from "../../constants";

const icons = [Lightbulb, Users, BarChart3, Leaf];

export default function Stats() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-zinc-950
        py-20
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[300px]
            w-[700px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-orange-500/5
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <p
            className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.30em]
              text-orange-400
            "
          >
            Our Impact
          </p>

          <h2
            className="
              mt-4
              text-3xl
              md:text-4xl
              font-medium
              tracking-tight
              text-white
            "
          >
            Numbers that reflect our commitment
          </h2>
        </div>

        {/* Orange Divider */}
        <div className="my-10 flex justify-center">
          <div className="h-[3px] w-24 rounded-full bg-orange-500" />
        </div>

        {/* Stats Grid */}
        <div
          className="
            grid
            grid-cols-2
            lg:grid-cols-4
            border-y
            border-white/10
          "
        >
          {STATS.map((stat, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -2,
                }}
                className={`
                  flex
                  flex-col
                  items-center
                  text-center
                  px-6
                  py-10
                  transition-all
                  duration-300
                  ${
                    index !== STATS.length - 1
                      ? "lg:border-r lg:border-white/10"
                      : ""
                  }
                `}
              >
                {/* Icon */}
                <div
                  className="
                    mb-5
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-orange-500/20
                    bg-orange-500/10
                  "
                >
                  <Icon className="h-5 w-5 text-orange-400" />
                </div>

                {/* Value */}
                <h3
                  className="
                    text-4xl
                    md:text-5xl
                    font-medium
                    tracking-tight
                    text-white
                  "
                >
                  {stat.value}
                </h3>

                {/* Label */}
                <p
                  className="
                    mt-3
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-[0.25em]
                    text-zinc-400
                  "
                >
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
