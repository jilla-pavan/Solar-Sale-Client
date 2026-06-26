import React, { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import { COMPANY_INFO } from "../../constants";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Residential Solar",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Hello,
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Service: ${formData.service}
Message: ${formData.message}`;

    window.open(
      `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  return (
    <section className="relative py-8 bg-white border-t border-zinc-100 overflow-hidden">
      {/* glow (same as calculator) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-24 -translate-x-1/2 w-[750px] h-[420px] bg-orange-50 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-[980px] mx-auto px-6 lg:px-8">
        {/* HEADER (EXACT calculator style) */}
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-5 py-2 text-[10px] uppercase tracking-[0.28em] text-zinc-500">
            Contact Us
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-medium tracking-tight text-zinc-950">
            Schedule Your{" "}
            <span className="text-orange-500 italic">Free Survey</span>
          </h2>

          <p className="mt-2 mx-auto max-w-2xl text-sm leading-8 text-zinc-600">
            Our engineers inspect your roof and provide an exact solar proposal
            with savings estimate.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT INFO */}
          <div className="rounded-[36px] border border-orange-500 bg-white p-10">
            <div className="text-[10px] uppercase tracking-[0.28em] text-orange-500 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Office Details
            </div>

            <h3 className="mt-4 text-3xl font-medium tracking-tight text-zinc-950">
              Get in touch with our team
            </h3>

            <p className="mt-2 text-sm leading-8 text-zinc-600">
              Speak directly with solar consultants for planning and subsidy
              support.
            </p>

            {/* DETAILS */}
            <div className="mt-10 space-y-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                  Address
                </p>
                <p className="mt-2 text-sm text-zinc-600 leading-8">
                  {COMPANY_INFO.address}
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                  Phone
                </p>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="mt-2 block text-sm text-zinc-600 hover:text-orange-500"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                  Email
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-2 block text-sm text-zinc-600 hover:text-orange-500"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[36px] border-2 border-orange-500 bg-white p-10"
          >
            <h3 className="text-3xl font-medium tracking-tight text-zinc-950">
              Consultation Intake
            </h3>

            <p className="mt-2 text-sm leading-8 text-zinc-600">
              Fill your details and we’ll connect you via WhatsApp.
            </p>

            {/* INPUT GRID */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Full Name" name="name" onChange={handleChange} />
              <Input
                label="Phone Number"
                name="phone"
                onChange={handleChange}
              />
              <Input
                label="Email Address"
                name="email"
                onChange={handleChange}
              />

              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 mb-2">
                  Service
                </p>

                <select
                  name="service"
                  onChange={handleChange}
                  className="w-full border border-zinc-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500"
                >
                  <option>Residential Solar</option>
                  <option>Commercial Solar</option>
                </select>
              </div>
            </div>

            {/* MESSAGE */}
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 mb-2">
                Message
              </p>

              <textarea
                name="message"
                rows="4"
                onChange={handleChange}
                className="w-full border border-zinc-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* CTA */}
            <div className="mt-10">
              <Button className="w-full py-4 rounded-2xl bg-zinc-950 text-white flex items-center justify-center gap-3">
                <Send className="w-4 h-4" />
                Submit & Open WhatsApp
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* INPUT */
function Input({ label, ...props }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 mb-2">
        {label}
      </p>
      <input
        {...props}
        className="w-full border border-zinc-100 rounded-2xl px-4 py-3 text-sm text-zinc-600 focus:outline-none focus:border-orange-500"
      />
    </div>
  );
}
