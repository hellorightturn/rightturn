"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLeadModal } from "../context/ModalContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { openModal } = useLeadModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className=" z-40   px-4  sm:px-6 lg:px-20"
      >
        <div className="mx-auto flex items-center justify-between gap-4 py-3.5 sm:px-6">
          {/* LEFT: BRAND MARK + WORDMARK */}
          <Link href="/" className="group flex items-center gap-2.5">
            <img
              src="/primary-logo.png"
              alt="Right Turn Logo"
              className="w-28 sm:w-32"
            />
          </Link>

          {/* CENTER: PILL NAVIGATION TRACK */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center rounded-full border border-slate-200/80 bg-slate-100/90 p-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-slate-950"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-0 rounded-full bg-brand-surface shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: PILL CTA WITH CIRCULAR ARROW BADGE */}
          <div className="hidden items-center md:flex">
            <button
              type="button"
              onClick={() => openModal()}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-brand-accent py-1.5 pr-1.5 pl-5 text-sm font-semibold text-brand-surface shadow-xs transition-all duration-300 hover:translate-x-1 hover:bg-brand-primary"
            >
              <span>Discuss Your Brand</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-surface text-slate-950 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-primary">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="cursor-pointer rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-800 transition hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </motion.header>

      {/* FLOATING MOBILE SIDE POPUP DRAWER */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* SUBTLE DARK BACKDROP OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
            />

            {/* SLIDING FLOATING PANEL FROM RIGHT */}
            <motion.aside
              initial={{ x: "100%", opacity: 0.85 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.85 }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              className="fixed top-3 right-3 bottom-3 z-10 flex w-[80vw] max-w-xs flex-col justify-between rounded-3xl border border-slate-200/90 bg-brand-surface/95 p-5 shadow-2xl backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <img
                    src="/primary-logo.png"
                    alt="Right Turn Logo"
                    className="w-24"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close Menu"
                    className="cursor-pointer rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:bg-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav
                  aria-label="Mobile Navigation"
                  className="mt-4 flex flex-col space-y-1.5"
                >
                  {NAV_LINKS.map((link, index) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ x: 18, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{
                          delay: 0.05 + index * 0.04,
                          duration: 0.25,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                            isActive
                              ? "bg-brand-primary/10 text-brand-primary"
                              : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
                          }`}
                        >
                          <span>{link.label}</span>
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-brand-primary" />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openModal();
                }}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-between rounded-full bg-brand-accent py-2 pr-2 pl-5 text-sm font-semibold text-brand-surface shadow-sm transition hover:bg-brand-primary"
              >
                <span>Discuss Your Brand</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-surface text-slate-950">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}