import React from "react";
import { Phone } from "lucide-react";
import { COMPANY_INFO } from "../../constants";

export default function FloatingCall() {
  return (
    <a
      href={`tel:${COMPANY_INFO.phoneRaw}`}
      className="
        fixed
        bottom-24
        right-5
        z-50
        w-14
        h-14
        rounded-full
        bg-white
        border-2 border-zinc-900
        shadow-lg
        flex
        items-center
        justify-center
        hover:scale-110
        transition-all
        duration-300
      "
      aria-label="Call Now"
    >
      <Phone className="w-5 h-5 text-zinc-900" />
    </a>
  );
}