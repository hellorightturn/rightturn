"use client";

import React from "react";
import { motion } from "framer-motion";

const CLIENT_LOGOS = [
  { name: "AK Brothers Chemical", file: "AK-Brothers-Chemical.png" },
  { name: "AKCO", file: "AKCO.png" },
  { name: "Balaji Comfort Home", file: "Balaji-Comfort-Home.png" },
  { name: "Feb30", file: "Feb30.png" },
  { name: "FFI", file: "FFI.png" },
  { name: "Gautam Homoeo Clinic", file: "Gautam-Homoeo-Clinic.png" },
  { name: "Nails and Nakhre", file: "Nails-and-Nakhre.png" },
  { name: "Psittacus", file: "Psittacus.png" },
  { name: "SaathPhere", file: "SaathPhere.png" },
  { name: "ServerSetu", file: "ServerSetu.png" },
  { name: "Travonest Holidays", file: "Travonest-Holidays.png" },
  { name: "UltraZiddi Detergent Powder", file: "UltraZiddi-Detergent-Powder.png" },
  { name: "Vellae", file: "Vellae.png" },
];

export default function LogoStrip() {
  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="overflow-hidden border-y border-slate-200/80 bg-cyan-700/40 py-6">
      <motion.div
        className="flex w-max items-center gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 28,
        }}
      >
        {repeated.map((brand, idx) => (
          <div
            key={`${brand.file}-${idx}`}
            className="flex h-12 shrink-0 items-center justify-center px-3 opacity-80  transition-all duration-300 hover:opacity-100 hover:grayscale-0"
          >
            <img
              src={`/Client%20Logos/${encodeURIComponent(brand.file)}`}
              alt={brand.name}
              className="max-h-16 w-auto object-contain sm:max-h-10"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}