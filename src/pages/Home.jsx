import React from "react";
import { Helmet } from "react-helmet-async";

import Hero from "../components/home/Hero";
import TrustedBrands from "../components/home/TrustedBrands";
import Stats from "../components/home/Stats";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ServicesPreview from "../components/home/ServicesPreview";
import Process from "../components/home/Process";
import SavingsCalculator from "../components/home/SavingsCalculator";
import SubsidySection from "../components/home/SubsidySection";
import Projects from "../components/home/Projects";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
import ContactSection from "../components/home/ContactSection";
import NewsletterSection from "../components/home/NewsletterSection";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>
          SunVolt Energy Solutions | Premium Solar Systems & Installation
        </title>

        <meta
          name="description"
          content="Premium solar energy solutions for homes and businesses. Government subsidy support, professional installation, and long-term savings."
        />

        <meta
          name="keywords"
          content="solar panels, solar installation, rooftop solar, PM Surya Ghar, solar subsidy, Hyderabad solar company"
        />
      </Helmet>

      <main className="overflow-x-hidden">
        {/* HERO */}
        <Hero />
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>

        {/* CREDIBILITY */}
        <Stats />
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* WHY US */}
        <section>
          <WhyChooseUs />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* SHOW WORK BEFORE SELLING */}
        <section className="bg-zinc-50">
          <Projects />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* SERVICES */}
        <section>
          <ServicesPreview />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* PROCESS */}
        <section className="border-zinc-100">
          <Process />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* SAVINGS */}
        <section className="bg-zinc-50">
          <SavingsCalculator />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* SUBSIDIES
        <section className="py-28">
          <SubsidySection />
        </section> */}

        {/* SOCIAL PROOF */}
        <section className="">
          <Testimonials />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* FAQ */}
        <section>
          <FAQ />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* CONTACT */}
        <section>
          <ContactSection />
        </section>
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
        {/* NEWSLETTER */}
        <NewsletterSection />
        <div className="flex justify-center py-6">
          <div
            className="
      h-[4px]
      w-full
      rounded-full
      bg-black
    "
          />
        </div>
      </main>
    </>
  );
}
