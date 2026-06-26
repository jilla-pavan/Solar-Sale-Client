import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "../../constants";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="relative py-8 bg-white border-t border-zinc-100 overflow-hidden"
    >
      {/* subtle glow (same system as calculator) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-24 -translate-x-1/2 w-[700px] h-[400px] bg-orange-50 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-[980px] mx-auto px-6 lg:px-8">
        {/* HEADER (calculator typography system) */}
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500">
            Resources
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-medium tracking-tight text-zinc-950">
            Frequently Asked{" "}
            <span className="text-orange-500 italic">Questions</span>
          </h2>

          <p className="mt-2 mx-auto max-w-2xl text-sm leading-8 text-zinc-600">
            Clear answers about installation, subsidies, net-metering, and solar
            payback timelines.
          </p>
        </div>

        {/* ACCORDION */}
        <div className="mt-16 max-w-3xl mx-auto flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = index === openIndex;

            return (
              <div
                key={index}
                className="border border-zinc-100 rounded-[28px] bg-white overflow-hidden transition-all"
              >
                {/* QUESTION */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between px-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3 pr-6">
                    <HelpCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />

                    <span className="text-sm md:text-base font-medium text-zinc-950 leading-7">
                      {faq.q}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-orange-500" : ""
                    }`}
                  />
                </button>

                {/* ANSWER */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-0 border-t border-zinc-100">
                        <p className="text-sm leading-8 text-zinc-600 pt-5">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
