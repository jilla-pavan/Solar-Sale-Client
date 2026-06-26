import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const SubsidySection = () => {
  const subsidyCards = [
    {
      amount: "₹30,000",
      capacity: "1 kW",
    },
    {
      amount: "₹60,000",
      capacity: "2 kW",
    },
    {
      amount: "₹78,000",
      capacity: "3 kW+",
    },
  ];

  const steps = [
    {
      id: "01",
      title: "Register",
    },
    {
      id: "02",
      title: "Approval",
    },
    {
      id: "03",
      title: "Install",
    },
    {
      id: "04",
      title: "Get Credit",
    },
  ];

  const trustBadges = [
    "Empanelled Vendor",
    "Documentation Support",
    "Direct Benefit Transfer",
  ];

  return (
    <section id="subsidies" className="bg-white text-zinc-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-widest text-zinc-500 uppercase">
            Subsidy Support
          </p>

          <h2 className="text-3xl md:text-5xl font-semibold mt-3 leading-tight">
            Government incentives,{" "}
            <span className="text-orange-500 italic">made simple.</span>
          </h2>

          <p className="mt-4 text-zinc-600 max-w-2xl mx-auto">
            We guide homeowners through subsidy approvals, documentation, and
            net-metering from start to finish.
          </p>
        </motion.div>

        {/* SUBSIDY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {subsidyCards.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="border border-zinc-100 rounded-2xl p-8 text-center bg-white"
            >
              <p className="text-2xl font-semibold text-zinc-950">
                {item.amount}
              </p>
              <p className="text-sm text-zinc-500 mt-2">
                {item.capacity} Rooftop System
              </p>
            </motion.div>
          ))}
        </div>

        {/* TIMELINE HEADER (Part 2 will complete this) */}
        <div className="text-center mb-8">
          <p className="text-sm text-zinc-500 uppercase tracking-widest">
            Process Flow
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
            className="relative flex flex-col items-center text-center"
          >
            {/* Step Circle */}
            <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-sm font-semibold bg-white">
              {step.id}
            </div>

            {/* Connector Line */}
            {index !== steps.length - 1 && (
              <div className="hidden md:block absolute top-6 left-[calc(50%+24px)] w-full h-px bg-zinc-100" />
            )}

            <p className="mt-3 text-sm text-zinc-600 font-medium">
              {step.title}
            </p>
          </motion.div>
        ))}
      </div>

      {/* TRUST BADGES */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="border-t border-zinc-100 pt-10"
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
          {trustBadges.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-zinc-700"
            >
              <CheckCircle className="w-4 h-4 text-orange-500" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SubsidySection;
