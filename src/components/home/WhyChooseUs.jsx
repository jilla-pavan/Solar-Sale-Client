import React from "react";
import { motion } from "framer-motion";
import {
  Eye,
  ShieldCheck,
  HeartHandshake,
  Award,
  CheckCircle2,
} from "lucide-react";

import { CERTIFICATIONS, WARRANTY_SUPPORT } from "../../constants";

const features = [
  {
    icon: Eye,
    title: "Engineering First",
    description:
      "Every installation begins with structural analysis, shade studies, and energy simulations to maximize long-term performance.",
  },
  {
    icon: HeartHandshake,
    title: "Transparent Execution",
    description:
      "No hidden costs, no material substitutions, and complete visibility across every phase of your solar investment.",
  },
  {
    icon: ShieldCheck,
    title: "Local Support Team",
    description:
      "Dedicated Hyderabad-based engineers ensure rapid response times and dependable post-installation assistance.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-solar"
      className="
        relative
        overflow-hidden
        bg-white
        py-8
        border-t
        border-zinc-100
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="
            absolute
            top-20
            left-1/2
            h-[350px]
            w-[700px]
            -translate-x-1/2
            rounded-full
            bg-orange-50
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-zinc-200
              bg-white/80
              px-5
              py-2
              text-[10px]
              font-medium
              uppercase
              tracking-[0.28em]
              text-zinc-500
            "
          >
            Why SunVolt
          </span>

          <h2
            className="
              mt-6
              text-4xl
              md:text-5xl
              font-medium
              tracking-tight
              text-zinc-950
            "
          >
            Built on{" "}
            <span className="text-orange-500 italic">trust, engineering,</span>{" "}
            and long-term reliability.
          </h2>

          <p
            className="
              mt-2
              max-w-3xl
              mx-auto
              text-sm
              leading-8
              text-zinc-600
            "
          >
            We combine premium technology, certified processes, and local
            expertise to deliver solar systems designed to perform for decades.
          </p>
        </div>

        {/* Trust Pillars */}
        <div className="grid gap-10 md:grid-cols-3 mt-6 border-2 border-orange-500 p-5 ">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                className="
                  text-center
                  px-6
                "
              >
                <div
                  className="
                    mx-auto
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-orange-200
                    bg-orange-50
                  "
                >
                  <Icon className="h-5 w-5 text-orange-500" />
                </div>

                <h3
                  className="
                    mt-6
                    text-lg
                    font-medium
                    tracking-tight
                    text-zinc-950
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-4
                    text-sm
                    leading-7
                    text-zinc-600
                  "
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
