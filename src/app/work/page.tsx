"use client";

import React, { useState } from "react";
import { useLeadModal } from "../../context/ModalContext";
import { CASE_STUDIES } from "../../data/siteData";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

const CATEGORIES = [
  "All",
  "Social Media & Content",
  "Pinterest Content",
  "Paid Advertising",
] as const;

export default function WorkPage() {
  const { openModal } = useLeadModal();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filteredStudies =
    selectedCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-brand-surface text-slate-900">
      {/* HEADER */}
      <section className="px-4 pt-16 pb-10 sm:px-6 md:pt-24 md:pb-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className="inline-flex items-center rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
              Our Work
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Our work
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              See how we've helped businesses reach customers, build their
              social presence, and generate enquiries.
            </p>
          </Reveal>

          {/* CATEGORY FILTER PILLS */}
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-brand-primary text-brand-surface"
                        : "border border-slate-200 bg-brand-surface text-slate-700 hover:border-brand-accent hover:text-brand-accent"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="px-4 py-8 sm:px-6 md:py-12">
        <StaggerGrid
          key={selectedCategory}
          className="mx-auto max-w-6xl space-y-8"
        >
          {filteredStudies.map((study) => (
            <StaggerItem
              key={study.client}
              className="rounded-3xl border border-slate-200 bg-brand-surface p-7 shadow-xs transition hover:border-brand-primary/40 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <div>
                  <span className="inline-block rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-semibold text-brand-accent">
                    {study.category}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                    {study.client}
                  </h2>
                </div>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                    The challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {study.challenge}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                    What we did
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {study.whatWeDid}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary">
                  The results
                </h3>
                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  {study.results.map((res) => (
                    <div
                      key={res.label}
                      className="rounded-2xl border border-brand-primary/20 bg-brand-primary/5 p-5"
                    >
                      <div className="font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
                        {res.metric}
                      </div>
                      <p className="mt-1 text-xs font-semibold text-slate-700 sm:text-sm">
                        {res.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* CLOSING CTA */}
      <section className="px-4 py-20 sm:px-6">
        <Reveal className="mx-auto max-w-6xl rounded-3xl bg-brand-primary px-6 py-14 text-center text-brand-surface sm:px-12 md:py-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            What would you like to achieve?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-brand-surface/90 sm:text-base">
            Tell us about your business and the challenge you're working
            through.
          </p>
          <button
            type="button"
            onClick={() => openModal()}
            className="mt-8 cursor-pointer rounded-lg bg-brand-surface px-7 py-3.5 text-sm font-semibold text-brand-primary shadow-sm transition hover:bg-slate-100"
          >
            Discuss Your Brand
          </button>
        </Reveal>
      </section>
    </div>
  );
}