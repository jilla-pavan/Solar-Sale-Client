import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { COMPANY_INFO } from "../../constants";

const FloatingActions = () => {
  const [hovered, setHovered] = useState(null);

  const whatsappUrl = `https://wa.me/${
    COMPANY_INFO.whatsappRaw
  }?text=${encodeURIComponent(
    "Hello, I would like to know more about your solar solutions.",
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-end">
      {/* WHATSAPP BUTTON */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered("wa")}
        onMouseLeave={() => setHovered(null)}
        className="
          relative
          w-14 h-14
          rounded-full
          bg-[#25D366]
          flex items-center justify-center
          shadow-lg
          border-2 border-white
        "
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 260 }}
      >
        {/* pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />

        {/* icon */}
        <svg className="w-7 h-7 fill-white relative z-10" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        </svg>
      </motion.a>

      {/* CALL BUTTON */}
      <motion.a
        href={`tel:${COMPANY_INFO.phoneRaw}`}
        onMouseEnter={() => setHovered("call")}
        onMouseLeave={() => setHovered(null)}
        className="
          relative
          w-14 h-14
          rounded-full
          bg-white
          border-2 border-zinc-900
          flex items-center justify-center
          shadow-lg
        "
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 260 }}
      >
        {/* pulse ring */}
        <span className="absolute inset-0 rounded-full border-2 border-zinc-900 opacity-30 animate-ping" />

        <Phone className="w-5 h-5 text-zinc-900 relative z-10" />
      </motion.a>
    </div>
  );
};

export default FloatingActions;
