import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Settings2, FileCheck2, Wrench, ShieldCheck } from "lucide-react";

import { PROCESS_STEPS } from "../../constants";

const stepIcons = [Eye, Settings2, FileCheck2, Wrench, ShieldCheck];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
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
            left-1/2
            top-24
            h-[360px]
            w-[720px]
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
            Our Process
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
            From consultation to
            <span className="text-orange-500 italic"> clean energy.</span>
          </h2>

          <p
            className="
              mt-2
              mx-auto
              max-w-2xl
              text-sm
              leading-8
              text-zinc-600
            "
          >
            A streamlined process designed to deliver your solar system
            efficiently, transparently, and without complications.
          </p>
        </div>

        {/* Desktop Step Navigation */}
        <div className="hidden lg:block mt-20">
          <div className="relative">
            {/* Base Line */}
            <div
              className="
                absolute
                left-0
                right-0
                top-8
                h-px
                bg-zinc-200
              "
            />

            {/* Active Line */}
            <motion.div
              className="
                absolute
                left-0
                top-8
                h-px
                bg-orange-500
              "
              animate={{
                width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%`,
              }}
              transition={{
                duration: 0.35,
              }}
            />

            <div className="grid grid-cols-5">
              {PROCESS_STEPS.map((step, index) => {
                const Icon = stepIcons[index];

                const active = index === activeStep;

                const completed = index < activeStep;

                return (
                  <button
                    key={step.step}
                    onClick={() => setActiveStep(index)}
                    className="
                        relative
                        flex
                        flex-col
                        items-center
                      "
                  >
                    <div
                      className={`
                          relative
                          z-10
                          flex
                          h-16
                          w-16
                          items-center
                          justify-center
                          rounded-full
                          border
                          transition-all
                          duration-300
                          ${
                            active
                              ? `
                                border-orange-500
                                bg-orange-500
                                text-white
                                shadow-lg
                                shadow-orange-200
                              `
                              : completed
                                ? `
                                border-zinc-950
                                bg-zinc-950
                                text-white
                              `
                                : `
                                border-zinc-200
                                bg-white
                                text-zinc-400
                                hover:border-orange-300
                                hover:text-orange-500
                              `
                          }
                        `}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span
                      className={`
                          mt-5
                          text-[10px]
                          uppercase
                          tracking-[0.25em]
                          transition-colors
                          ${active ? "text-orange-500" : "text-zinc-400"}
                        `}
                    >
                      Step {step.step}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        {/* Active Step Content */}
        <motion.div
          key={activeStep}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.35,
          }}
          className="
            hidden
            lg:block
            mt-16
            mx-auto
            max-w-3xl
          "
        >
          <div
            className="
              rounded-[32px]
              border
              border-zinc-500
              bg-zinc-50/60
              p-10
              text-center
            "
          >
            <span
              className="
                text-[10px]
                uppercase
                tracking-[0.28em]
                text-orange-500
              "
            >
              Step {PROCESS_STEPS[activeStep].step}
            </span>

            <h3
              className="
                mt-4
                text-3xl
                font-medium
                tracking-tight
                text-zinc-950
              "
            >
              {PROCESS_STEPS[activeStep].title}
            </h3>

            <p
              className="
                mt-5
                mx-auto
                max-w-2xl
                text-sm
                leading-8
                text-zinc-600
              "
            >
              {PROCESS_STEPS[activeStep].desc}
            </p>
          </div>
        </motion.div>

        {/* Mobile Timeline */}
        <div
          className="
            mt-8
            flex
            flex-col
            gap-8
            lg:hidden
          "
        >
          {PROCESS_STEPS.map((step, index) => {
            const Icon = stepIcons[index];

            return (
              <motion.div
                key={step.step}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="
                  flex
                  gap-5
                "
              >
                {/* Left Side */}
                <div
                  className="
                    relative
                    flex
                    flex-col
                    items-center
                  "
                >
                  <div
                    className="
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

                  {index !== PROCESS_STEPS.length - 1 && (
                    <div
                      className="
                        mt-3
                        h-full
                        w-px
                        bg-zinc-200
                      "
                    />
                  )}
                </div>

                {/* Right Side */}
                <div className="pb-8">
                  <span
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.28em]
                      text-orange-500
                    "
                  >
                    Step {step.step}
                  </span>

                  <h4
                    className="
                      mt-3
                      text-xl
                      font-medium
                      tracking-tight
                      text-zinc-950
                    "
                  >
                    {step.title}
                  </h4>

                  <p
                    className="
                      mt-3
                      text-sm
                      leading-7
                      text-zinc-600
                    "
                  >
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
