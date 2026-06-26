import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../../constants";

export default function TestimonialsMarquee() {
  // duplicate for infinite loop effect
  const looped = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="relative py-8 bg-white border-t border-zinc-100 overflow-hidden"
    >
      {/* HEADER (calculator style) */}
      <div className="text-center max-w-[980px] mx-auto px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500">
          Social Proof
        </span>

        <h2 className="mt-4 text-4xl md:text-5xl font-medium tracking-tight text-zinc-950">
          What our <span className="text-orange-500 italic">customers say</span>
        </h2>

        <p className="mt-2 text-sm leading-8 text-zinc-600 max-w-2xl mx-auto">
          Real feedback from homeowners who switched to solar and reduced their
          electricity costs.
        </p>
      </div>

      {/* MARQUEE */}
      <div className="mt-16 relative">
        {/* fade edges (premium look) */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <motion.div
          className="flex gap-6 w-max"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          {looped.map((t, i) => (
            <div
              key={i}
              className="w-[320px] flex-shrink-0 bg-white border border-zinc-100 rounded-[36px] p-8"
            >
              {/* stars */}
              <div className="flex gap-1 text-orange-500 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange-500" />
                ))}
              </div>

              {/* quote */}
              <p className="text-sm leading-8 text-zinc-600">“{t.quote}”</p>

              {/* footer */}
              <div className="mt-10 pt-6 border-t border-zinc-100">
                <h4 className="text-sm font-medium text-zinc-950">{t.name}</h4>
                <p className="text-xs text-zinc-500 mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
