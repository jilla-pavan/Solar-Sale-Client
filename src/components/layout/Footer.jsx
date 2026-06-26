import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { Phone, Mail, MapPin, Shield } from "lucide-react";
import { COMPANY_INFO, SOCIAL_LINKS } from "../../constants";

export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: "Home", to: "home" },
    { label: "Stats", to: "stats" },
    { label: "Why Solar", to: "why-solar" },
    { label: "Services", to: "services" },
    { label: "Calculator", to: "calculator" },
    { label: "Subsidies", to: "subsidies" },
    { label: "Projects", to: "projects" },
    { label: "Testimonials", to: "testimonials" },
    { label: "FAQ", to: "faq" },
    { label: "Contact", to: "contact" },
  ];

  return (
    <footer className="relative bg-white border-t border-zinc-100 py-20 overflow-hidden">
      {/* soft glow (calculator style) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-24 -translate-x-1/2 w-[900px] h-[420px] bg-orange-50 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-zinc-950">
              {COMPANY_INFO.name}
            </h2>

            <p className="mt-3 text-sm leading-7 text-zinc-600">
              Solar systems engineered for efficiency, subsidy optimization, and
              long-term energy savings.
            </p>

            {/* SOCIAL */}
            <div className="mt-6 flex gap-3">
              {[
                SOCIAL_LINKS.facebook,
                SOCIAL_LINKS.instagram,
                SOCIAL_LINKS.linkedin,
              ].map((link, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    w-10 h-10
                    rounded-xl
                    border border-zinc-100
                    flex items-center justify-center
                    text-zinc-500
                    hover:text-orange-500
                    hover:border-orange-200
                    transition-all
                  "
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                </a>
              ))}
            </div>
          </div>

          {/* LINKS */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              Navigation
            </p>

            <div className="mt-6 space-y-3">
              {links.map((l) => (
                <ScrollLink
                  key={l.to}
                  to={l.to}
                  smooth
                  offset={-80}
                  duration={500}
                  className="
                    block
                    text-sm
                    text-zinc-600
                    hover:text-orange-500
                    transition-colors
                    cursor-pointer
                  "
                >
                  {l.label}
                </ScrollLink>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              Contact
            </p>

            <div className="mt-6 space-y-5 text-sm">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                <p className="text-zinc-600 leading-6">
                  {COMPANY_INFO.address}
                </p>
              </div>

              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="text-zinc-600 hover:text-orange-500 transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex gap-3">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-zinc-600 hover:text-orange-500 transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* TRUST */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              Trust
            </p>

            <div className="mt-6 space-y-4">
              <div className="p-4 rounded-2xl border border-zinc-100 bg-white">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-orange-500" />
                  <p className="text-sm font-medium text-zinc-900">
                    MNRE Approved
                  </p>
                </div>
                <p className="text-xs text-zinc-500 mt-2">
                  Government subsidy eligible vendor
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-zinc-100 bg-white">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-orange-500" />
                  <p className="text-sm font-medium text-zinc-900">
                    ISO Certified
                  </p>
                </div>
                <p className="text-xs text-zinc-500 mt-2">
                  Quality installation standards
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="mt-16 border-t border-zinc-100" />

        {/* BOTTOM BAR */}
        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            © {year} {COMPANY_INFO.name}. All rights reserved.
          </p>

          <div className="flex gap-6 text-xs text-zinc-500">
            <a className="hover:text-orange-500 cursor-pointer">Privacy</a>
            <a className="hover:text-orange-500 cursor-pointer">Terms</a>
            <a className="hover:text-orange-500 cursor-pointer">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
