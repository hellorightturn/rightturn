"use client";

import React from "react";
import { TESTIMONIALS } from "../data/siteData";
import { Marquee } from "./Marquee";
import { Reveal } from "./MotionPrimitives";

type TestimonialItem = (typeof TESTIMONIALS)[number];

const AVATAR_GRADIENTS = [
  "from-brand-primary via-teal-500 to-brand-accent",
  "from-brand-accent via-sky-400 to-brand-primary",
  "from-emerald-600 via-brand-primary to-lime-400",
  "from-indigo-600 via-brand-accent to-cyan-400",
];

function TestimonialCard({
  item,
  index,
}: {
  item: TestimonialItem;
  index: number;
}) {
  const initials = item.author
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const gradientClass = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];

  return (
    <figure className="w-72 shrink-0 rounded-2xl border border-slate-200/90 bg-brand-surface p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-md sm:w-88">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradientClass} font-heading text-xs font-bold text-brand-surface shadow-xs`}
        >
          {initials}
        </div>
        <figcaption className="min-w-0">
          <div className="truncate font-heading text-sm font-bold text-slate-950">
            {item.author}
          </div>
          <p className="truncate text-xs font-semibold text-slate-500">
            {item.role}
          </p>
        </figcaption>
      </div>

      <blockquote className="mt-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
        “{item.quote}”
      </blockquote>
    </figure>
  );
}

export default function TestimonialMarquee() {
  const firstRow = TESTIMONIALS.slice(0, 2);
  const secondRow = TESTIMONIALS.slice(2);

  return (
    <section className="overflow-hidden  mx-auto   bg-slate-50/70 py-20 md:py-24">
      <div className="mx-auto max-w-7xl  px-4 sm:px-6">
        <Reveal>
          <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
            Client Feedback
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Testimonials
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-10 flex mx-auto max-w-7xl flex-col gap-4">
        <Marquee pauseOnHover durationSeconds={26}>
          {firstRow.map((item, idx) => (
            <TestimonialCard key={item.author} item={item} index={idx} />
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover durationSeconds={30}>
          {secondRow.map((item, idx) => (
            <TestimonialCard key={item.author} item={item} index={idx + 2} />
          ))}
        </Marquee>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent sm:w-32" />
      </div>
    </section>
  );
}