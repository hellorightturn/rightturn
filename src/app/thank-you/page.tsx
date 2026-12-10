"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight} from "lucide-react";
import { BRAND_CONTACT } from "../../data/siteData";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

export default function ThankYouPage() {
  return (
    <div className="bg-brand-surface px-4 py-20 text-slate-900 sm:px-6 md:py-28">
      <Reveal className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-brand-surface p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Thanks for getting in touch.
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600">
          We've received your enquiry. We'll review what you've
          shared and get back to you within one business day.
        </p>

        <p className="mt-3 text-sm font-semibold text-slate-700">
          Follow us on Instagram for our latest work and updates.
        </p>

        <StaggerGrid className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <StaggerItem>
            <a
              href={BRAND_CONTACT.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-hover"
            >
              {/* <Instagram className="h-4 w-4" /> */}
              Follow Us on Instagram
            </a>
          </StaggerItem>

          <StaggerItem>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-accent px-5 py-3 text-sm font-semibold text-brand-accent transition hover:bg-brand-accent hover:text-brand-surface"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </StaggerItem>

          <StaggerItem>
            <Link
              href="/"
              className="inline-block rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to Home
            </Link>
          </StaggerItem>
        </StaggerGrid>
      </Reveal>
    </div>
  );
}