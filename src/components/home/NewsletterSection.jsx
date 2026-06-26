import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "../common/Button";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="relative py-8 bg-white border-t border-zinc-100 overflow-hidden">
      {/* soft glow (calculator system) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-24 -translate-x-1/2 w-[700px] h-[380px] bg-orange-50 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-[980px] mx-auto px-6 lg:px-8 text-center">
        {/* BADGE (calculator style) */}
        <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-5 py-2 text-[10px] uppercase tracking-[0.28em] text-zinc-500">
          SunVolt Insights
        </span>

        {/* TITLE */}
        <h2 className="mt-4 text-4xl md:text-5xl font-medium tracking-tight text-zinc-950">
          Stay informed about{" "}
          <span className="text-orange-500 italic">solar incentives</span>
        </h2>

        {/* SUBTITLE */}
        <p className="mt-2 mx-auto max-w-2xl text-sm leading-8 text-zinc-600">
          Updates on government schemes, subsidies, and clean energy
          opportunities — no spam.
        </p>

        {/* FORM / SUCCESS */}
        <div className="mt-14">
          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-zinc-100 bg-white"
            >
              <CheckCircle2 className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-zinc-800">
                You’re subscribed successfully
              </span>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto"
            >
              <input
                type="email"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 h-14 rounded-2xl border border-zinc-100 bg-white px-6 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-orange-500"
              />

              <Button
                type="submit"
                className="h-14 px-8 rounded-2xl bg-zinc-950 text-white flex items-center justify-center gap-2 hover:bg-black"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
