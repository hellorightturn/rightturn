"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCheck } from "lucide-react";
import { BRAND_CONTACT } from "../data/siteData";

interface WhatsAppFloatingButtonProps {
  message?: string;
  senderName?: string;
}

function WhatsAppIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.2 28.8l6.564-1.72a12.74 12.74 0 0 0 6.24 1.624h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2Zm0 23.344h-.004a10.61 10.61 0 0 1-5.408-1.48l-.388-.23-3.896 1.022 1.04-3.798-.252-.402a10.584 10.584 0 0 1-1.626-5.652c0-5.864 4.772-10.636 10.64-10.636 2.84 0 5.51 1.108 7.518 3.116a10.568 10.568 0 0 1 3.114 7.524c0 5.864-4.772 10.636-10.638 10.636Zm5.834-7.966c-.32-.16-1.892-.934-2.186-1.04-.294-.108-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.494.14-.652.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.094 1.306 3.308c.16.214 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.616-.092 1.892-.774 2.158-1.52.266-.748.266-1.388.186-1.52-.08-.134-.294-.214-.614-.374Z" />
    </svg>
  );
}

export default function WhatsAppFloatingButton({
  senderName = "Right Turn",
  message = "Hi! Want to discuss your brand or a campaign? Tap to chat on WhatsApp.",
}: WhatsAppFloatingButtonProps) {
  const [hovered, setHovered] = useState(false);

  const prefilledHref = `${BRAND_CONTACT.whatsappHref}?text=${encodeURIComponent(
    "Hi Right Turn, I would like to discuss my brand and marketing requirements."
  )}`;

  return (
    <div
      className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* WHATSAPP-STYLE MESSAGE BUBBLE ON HOVER */}
      <AnimatePresence>
        {hovered && (
          <motion.a
            href={prefilledHref}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-72 rounded-2xl rounded-br-xs border border-emerald-200/80 bg-[#DCF8C6] p-3.5 text-slate-900 shadow-xl transition hover:brightness-[0.98] sm:w-80"
          >
            <div className="flex items-center justify-between border-b border-emerald-900/10 pb-1.5">
              <span className="font-heading text-xs font-bold text-brand-primary">
                {senderName}
              </span>
              <span className="text-[10px] font-semibold text-slate-500">
                WhatsApp
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
              {message}
            </p>

            <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] font-semibold text-slate-500">
              <span>Chat now</span>
              <CheckCheck className="h-3.5 w-3.5 text-brand-accent" />
            </div>
          </motion.a>
        )}
      </AnimatePresence>

      {/* FLOATING WHATSAPP ICON BUTTON */}
      <motion.a
        href={prefilledHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Right Turn on WhatsApp"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary text-brand-surface shadow-lg ring-4 ring-brand-primary/15 transition-colors duration-300 hover:bg-brand-primary-hover"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-brand-primary/25 transition-transform duration-500 group-hover:scale-125 group-hover:opacity-0"
        />
        <WhatsAppIcon className="h-7 w-7 transition-transform duration-200 group-hover:scale-110" />
      </motion.a>
    </div>
  );
}