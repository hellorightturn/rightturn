"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Lightbulb,
  Sparkles,
  Layers,
} from "lucide-react";
import { useLeadModal } from "../../context/ModalContext";
import { CASE_STUDIES } from "../../data/siteData";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../components/MotionPrimitives";

const CATEGORIES = [
  "All",
  "Social Media & Content",
  "Pinterest Content",
  "Paid Advertising",
] as const;

type TabKey = "whatWeDid" | "challenge";

// Matches the services breakdown card dark palette + light inset panel aesthetic
const SERVICE_STYLE_CARD_THEMES = [
  "bg-slate-950 border-slate-800 text-brand-surface",
  "bg-slate-900 border-slate-800 text-brand-surface",
  "bg-zinc-950 border-slate-800 text-brand-surface",
];

const CLIENT_LOGO_MAP: Record<string, string> = {
  "AK Brothers Chemicals": "/Client%20Logos/AK-Brothers-Chemical.png",
  "AK Brothers Chemical": "/Client%20Logos/AK-Brothers-Chemical.png",
  AKCO: "/Client%20Logos/AKCO.png",
  "Balaji Comfort Home": "/Client%20Logos/Balaji-Comfort-Home.png",
  Feb30: "/Client%20Logos/Feb30.png",
  FFI: "/Client%20Logos/FFI.png",
  "Gautam Homeo Clinic": "/Client%20Logos/Gautam-Homoeo-Clinic.png",
  "Gautam Homoeo Clinic": "/Client%20Logos/Gautam-Homoeo-Clinic.png",
  "Nails and Nakhre": "/Client%20Logos/Nails-and-Nakhre.png",
  Psittacus: "/Client%20Logos/Psittacus.png",
  Saathphere: "/Client%20Logos/SaathPhere.png",
  SaathPhere: "/Client%20Logos/SaathPhere.png",
  ServerSetu: "/Client%20Logos/ServerSetu.png",
  Travonest: "/Client%20Logos/Travonest-Holidays.png",
  "Travonest Holidays": "/Client%20Logos/Travonest-Holidays.png",
  UltraZiddi: "/Client%20Logos/UltraZiddi-Detergent-Powder.png",
  "UltraZiddi Detergent Powder": "/Client%20Logos/UltraZiddi-Detergent-Powder.png",
  Vellae: "/Client%20Logos/Vellae.png",
};

function CaseStudyCard({
  study,
  index,
}: {
  study: (typeof CASE_STUDIES)[number];
  index: number;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("whatWeDid");
  const [showBothNotes, setShowBothNotes] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const initials = study.client
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const logoSrc =
    ("logo" in study && typeof study.logo === "string" && study.logo) ||
    CLIENT_LOGO_MAP[study.client];

  const cardThemeClass =
    ("bgColor" in study &&
      typeof study.bgColor === "string" &&
      study.bgColor) ||
    SERVICE_STYLE_CARD_THEMES[index % SERVICE_STYLE_CARD_THEMES.length];

  return (
    <StaggerItem
      className={`group relative overflow-hidden rounded-3xl border shadow-xs transition-all duration-300 hover:border-brand-primary/60 hover:shadow-md ${cardThemeClass} p-6 sm:p-9`}
    >
      {/* TOP HEADER: CLIENT LOGO + CATEGORY + STORY MODE CONTROLS */}
      <div className="flex flex-col justify-between gap-4 border-b border-brand-surface/15 pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/95 p-2 shadow-2xs transition-transform duration-300 group-hover:scale-105">
            {logoSrc && !logoFailed ? (
              <img
                src={logoSrc}
                alt={`${study.client} logo`}
                onError={() => setLogoFailed(true)}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <span className="font-heading text-sm font-bold text-brand-primary">
                {initials}
              </span>
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-surface/15 px-3 py-0.5 text-xs font-semibold text-brand-surface">
                {study.category}
              </span>
              {/* <span className="font-heading text-xs font-bold text-brand-surface/65">
                0{index + 1}
              </span> */}
            </div>
            <h2 className="mt-1 text-2xl font-bold text-brand-surface sm:text-3xl">
              {study.client}
            </h2>
          </div>
        </div>

        {/* INTERACTIVE STORY TOGGLE */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={`${study.client} case study details`}
            className="inline-flex rounded-full border border-brand-surface/20 bg-brand-surface/10 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!showBothNotes && activeTab === "whatWeDid"}
              onClick={() => {
                setShowBothNotes(false);
                setActiveTab("whatWeDid");
              }}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                !showBothNotes && activeTab === "whatWeDid"
                  ? "bg-brand-primary text-brand-surface shadow-2xs"
                  : "text-brand-surface/80 hover:text-brand-surface"
              }`}
            >
              What We Did
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!showBothNotes && activeTab === "challenge"}
              onClick={() => {
                setShowBothNotes(false);
                setActiveTab("challenge");
              }}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                !showBothNotes && activeTab === "challenge"
                  ? "bg-brand-primary text-brand-surface shadow-2xs"
                  : "text-brand-surface/80 hover:text-brand-surface"
              }`}
            >
              Challenge
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowBothNotes((prev) => !prev)}
            className="cursor-pointer rounded-full border border-brand-surface/20 bg-brand-surface/10 px-3 py-1.5 text-xs font-semibold text-brand-surface/85 transition hover:border-brand-primary hover:text-brand-surface"
          >
            {showBothNotes ? "Compact View" : "Compare Both"}
          </button>
        </div>
      </div>

      {/* RESULTS STRIP FIRST (MATCHING LIGHT DELIVERABLES CARD SURFACE) */}
      <div className="mt-6">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brand-surface/80 uppercase">
          <BarChart3 className="h-4 w-4 text-brand-primary" />
          <span>Key Outcomes</span>
        </div>

        <div className="mt-3 grid gap-3.5 sm:grid-cols-3">
          {study.results.map((res) => (
            <div
              key={res.label}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 text-slate-900 transition-all duration-200 hover:-translate-y-0.5 sm:p-5"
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

      {/* INTERACTIVE CHALLENGE / WHAT WE DID PANEL */}
      <div className="mt-6">
        {showBothNotes ? (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 text-slate-900">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brand-accent uppercase">
                <Lightbulb className="h-4 w-4" />
                <span>The Challenge</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {study.challenge}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 text-slate-900">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brand-primary uppercase">
                <Sparkles className="h-4 w-4" />
                <span>What We Did</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {study.whatWeDid}
              </p>
            </div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 text-slate-900"
            >
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
                {activeTab === "challenge" ? (
                  <>
                    <Lightbulb className="h-4 w-4 text-brand-accent" />
                    <span className="text-brand-accent">The Challenge</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-brand-primary" />
                    <span className="text-brand-primary">What We Did</span>
                  </>
                )}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {activeTab === "challenge" ? study.challenge : study.whatWeDid}
              </p>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </StaggerItem>
  );
}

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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
              <Layers className="h-3.5 w-3.5" />
              <span>Our Work</span>
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Our work
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              See how we've helped businesses reach customers, build their
              social presence, and generate enquiries.
            </p>
          </Reveal>

          {/* CATEGORY FILTER PILLS WITH COUNTS */}
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === "All"
                    ? CASE_STUDIES.length
                    : CASE_STUDIES.filter((item) => item.category === category)
                        .length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-brand-primary text-brand-surface shadow-xs"
                        : "border border-slate-200 bg-brand-surface text-slate-700 hover:border-brand-accent hover:text-brand-accent"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        active
                          ? "bg-brand-surface/20 text-brand-surface"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {count}
                    </span>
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
          {filteredStudies.map((study, index) => (
            <CaseStudyCard key={study.client} study={study} index={index} />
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
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openModal()}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand-surface px-7 py-3.5 text-sm font-semibold text-brand-primary shadow-sm transition hover:bg-slate-100"
          >
            <span>Discuss Your Brand</span>
            <ArrowUpRight className="h-4 w-4" />
          </motion.button>
        </Reveal>
      </section>
    </div>
  );
}