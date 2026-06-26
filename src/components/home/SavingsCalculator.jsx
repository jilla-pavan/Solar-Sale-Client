import React, { useState } from "react";
import { motion } from "framer-motion";
import { IndianRupee, Sun, ArrowRight } from "lucide-react";

import Button from "../common/Button";
import { COMPANY_INFO } from "../../constants";

export default function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(6000);

  const calculate = (bill) => {
    const units = Math.round(bill / 8);

    let capacity = Math.ceil(units / 120);

    capacity = Math.max(1, Math.min(50, capacity));

    const grossCost = capacity * 62000;

    let subsidy = 0;

    if (capacity === 1) subsidy = 30000;
    else if (capacity === 2) subsidy = 60000;
    else subsidy = 78000;

    const netCost = grossCost - subsidy;

    const yearlySavings = Math.round(bill * 0.9) * 12;

    const payback = (netCost / yearlySavings).toFixed(1);

    return {
      capacity,
      netCost,
      yearlySavings,
      payback,
    };
  };

  const results = calculate(monthlyBill);

  const whatsappUrl = `https://wa.me/${
    COMPANY_INFO.whatsappRaw
  }?text=${encodeURIComponent(
    `Hello, I calculated my savings estimate.\n\nMonthly Bill: ₹${monthlyBill}\nRecommended System: ${results.capacity}kW\nEstimated Investment: ₹${results.netCost.toLocaleString(
      "en-IN",
    )}\nPayback Period: ${
      results.payback
    } years.\n\nI'd like a free site survey.`,
  )}`;

  return (
    <section
      id="calculator"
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
            top-20
            h-[380px]
            w-[760px]
            -translate-x-1/2
            rounded-full
            bg-orange-50
            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 max-w-[980px] mx-auto px-6 lg:px-8">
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
            ROI Estimator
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
            See your potential
            <span className="text-orange-500 italic"> solar savings.</span>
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
            Estimate the ideal system size, investment, and payback period based
            on your monthly electricity bill.
          </p>
        </div>

        {/* Calculator Card */}
        <motion.div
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
            duration: 0.45,
          }}
          className="
            mt-16
            rounded-[36px]
            border
            border-zinc-500
            bg-white
            p-8
            md:p-12
          "
        >
          {/* Bill Input */}
          <div className="text-center">
            <span
              className="
                text-[10px]
                uppercase
                tracking-[0.28em]
                text-zinc-500
              "
            >
              Monthly Electricity Bill
            </span>

            <div
              className="
                mt-5
                flex
                items-center
                justify-center
                gap-2
              "
            >
              <IndianRupee className="h-7 w-7 text-orange-500" />

              <h3
                className="
                  text-5xl
                  font-medium
                  tracking-tight
                  text-zinc-950
                "
              >
                {monthlyBill.toLocaleString("en-IN")}
              </h3>
            </div>

            <div className="mt-10">
              <input
                type="range"
                min="2000"
                max="30000"
                step="500"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="
                  h-2
                  w-full
                  cursor-pointer
                  appearance-none
                  rounded-full
                  bg-zinc-200
                  accent-orange-500
                "
              />

              <div
                className="
                  mt-3
                  flex
                  justify-between
                  text-xs
                  text-zinc-400
                "
              >
                <span>₹2K</span>
                <span>₹15K</span>
                <span>₹30K+</span>
              </div>
            </div>
          </div>
          {/* Results */}
          <div
            className="
              mt-16
              grid
              gap-8
              border-t
              border-zinc-100
              pt-12
              md:grid-cols-2
            "
          >
            {[
              {
                label: "Recommended System",
                value: `${results.capacity} kW`,
              },
              {
                label: "Estimated Investment",
                value: `₹${results.netCost.toLocaleString("en-IN")}`,
              },
              {
                label: "Annual Savings",
                value: `₹${results.yearlySavings.toLocaleString("en-IN")}`,
              },
              {
                label: "Payback Period",
                value: `${results.payback} Years`,
              },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                }}
                className="text-center"
              >
                <p
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.28em]
                    text-zinc-400
                  "
                >
                  {item.label}
                </p>

                <h4
                  className="
                    mt-4
                    text-3xl
                    md:text-4xl
                    font-medium
                    tracking-tight
                    text-zinc-950
                  "
                >
                  {item.value}
                </h4>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="
              mt-16
              border-t
              border-zinc-100
              pt-10
              text-center
            "
          >
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                !h-12
                !rounded-2xl
                !bg-zinc-950
                hover:!bg-black
                !px-8
                shadow-lg
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >
              <span className="flex items-center gap-3">
                <Sun className="h-4 w-4" />
                Get Free Site Survey
                <ArrowRight className="h-4 w-4" />
              </span>
            </Button>

            <p
              className="
                mt-5
                text-xs
                text-zinc-400
              "
            >
              Estimates are indicative and may vary based on roof conditions,
              tariffs, and subsidy eligibility.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
