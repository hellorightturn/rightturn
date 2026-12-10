"use client";

import React from "react";
import Link from "next/link";
import { BRAND_CONTACT } from "../data/siteData";
import { useLeadModal } from "../context/ModalContext";
import { Reveal } from "./MotionPrimitives";

export default function Footer() {
  const { openModal } = useLeadModal();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-brand-surface">
      <Reveal className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link
            href="/"
            className="font-heading text-2xl font-bold text-brand-surface"
          >
            <img
              src="/primary-logo.png"
              alt="Right Turn Logo"
              className="w-32 sm:w-36"
            />
          </Link>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
            A clearer direction for your brand's next move. Social media,
            paid advertising, and content creation built around business growth.
          </p>
          <button
            type="button"
            onClick={() => openModal()}
            className="mt-5 cursor-pointer rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-hover"
          >
            Discuss Your Brand
          </button>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wider text-slate-400 uppercase">
            Pages
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
            <li>
              <Link href="/" className="transition hover:text-brand-surface">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="transition hover:text-brand-surface"
              >
                Services
              </Link>
            </li>
            <li>
              <Link href="/work" className="transition hover:text-brand-surface">
                Our Work
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-brand-surface">
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="transition hover:text-brand-surface"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="transition hover:text-brand-surface"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wider text-slate-400 uppercase">
            Get in Touch
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
            <li>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="transition hover:text-brand-surface"
              >
                {BRAND_CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={BRAND_CONTACT.phoneHref}
                className="transition hover:text-brand-surface"
              >
                {BRAND_CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={BRAND_CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand-primary hover:underline"
              >
                Message us on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </Reveal>

      <div className="border-t border-slate-800 px-4 py-5 text-center text-xs text-slate-400">
        © 2026 Right Turn. All rights reserved.
      </div>
    </footer>
  );
}