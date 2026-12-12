"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Share2,
  Megaphone,
  Clapperboard,
  Sparkles,
} from "lucide-react";
import { useLeadModal } from "../../context/ModalContext";
import {
  SERVICES_DETAIL,
  ENGAGEMENT_MODELS,
  SERVICE_FAQS,
} from "../../data/siteData";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../components/MotionPrimitives";

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "social-media": Share2,
  "paid-ads": Megaphone,
  "content-creation": Clapperboard,
  content: Clapperboard,
};

const SERVICE_FALLBACK_ICONS = [Share2, Megaphone, Clapperboard, Sparkles];

const VISUAL_TAGS_BY_SERVICE: Record<string, string[]> = {
  "social-media": [
    "Instagram Reels",
    "Carousel Posts",
    "Content Calendar",
    "Community Growth",
  ],
  "paid-ads": [
    "Meta & Google Ads",
    "Audience Targeting",
    "Lead Gen Funnels",
    "ROAS Tracking",
  ],
  "content-creation": [
    "Brand Graphics",
    "Short-Form Reels",
    "Product Films",
    "Motion & Animation",
  ],
  content: [
    "Brand Graphics",
    "Short-Form Reels",
    "Product Films",
    "Motion & Animation",
  ],
};

export default function ServicesPage() {
  const { openModal } = useLeadModal();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="bg-brand-surface text-slate-900">
      {/* INTRO */}
      <section className="px-4 pt-16 pb-14 sm:px-6 md:pt-24 md:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
                Services
              </span>
              <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                What does your brand need next ?
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Social media, paid ads, or launch content — tell us what
                you're building and we'll map the right next move.
              </p>

              {/* Quick-Jump Service Pills */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {SERVICES_DETAIL.map((service, index) => {
                  const Icon =
                    SERVICE_ICONS[service.id] ||
                    SERVICE_FALLBACK_ICONS[
                      index % SERVICE_FALLBACK_ICONS.length
                    ];

                  return (
                    <motion.a
                      key={service.id}
                      href={`#${service.id}`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-primary/50 hover:text-brand-primary"
                    >
                      <Icon className="h-3.5 w-3.5 text-brand-primary" />
                      <span>{service.title}</span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-8">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openModal()}
                  className="cursor-pointer rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-semibold text-brand-surface shadow-xs transition-colors hover:bg-brand-primary-hover"
                >
                  Discuss Your Brand
                </motion.button>
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-3xl"
              >
                <motion.img
                  src="/Services.png"
                  alt="Right Turn Services"
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE BREAKDOWNS */}
      <section className="space-y-12 px-4 py-10 sm:px-6 md:py-14">
        <div className="mx-auto max-w-6xl space-y-10">
          {SERVICES_DETAIL.map((service, index) => {
            const ServiceIcon =
              SERVICE_ICONS[service.id] ||
              SERVICE_FALLBACK_ICONS[index % SERVICE_FALLBACK_ICONS.length];

            const visualTags = VISUAL_TAGS_BY_SERVICE[service.id] ||
              VISUAL_TAGS_BY_SERVICE[service.title.toLowerCase()] || [
                "Strategy",
                "Creative Assets",
                "Execution",
                "Reporting",
              ];

            return (
              <Reveal key={service.id} delay={index * 0.05}>
                <div
                  id={service.id}
                  className={`group scroll-mt-24 rounded-3xl border border-slate-200 ${service.bgColor} p-7 shadow-xs transition-shadow duration-300 hover:shadow-md sm:p-10`}
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-6">
                      {/* Visual Icon + Pillar Tag */}
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-surface/15 text-brand-surface ring-1 ring-brand-surface/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                          <ServiceIcon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-brand-surface/10 px-3 py-1 font-heading text-xs font-bold tracking-wider text-brand-surface/90 uppercase">
                          0{index + 1} · {service.serviceOption }
                        </span>
                      </div>

                      <h2 className="mt-4 text-2xl font-bold text-brand-surface sm:text-3xl">
                        {service.title}
                      </h2>

                      <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-brand-surface/80 sm:text-base">
                        {service.intro.slice(0, 2).map((para) => (
                          <p key={para}>{para}</p>
                        ))}
                      </div>

                      {/* Compact Visual Format Strip */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {visualTags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-lg border border-brand-surface/20 bg-brand-surface/10 px-2.5 py-1 text-xs font-semibold text-brand-surface"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {service.note && (
                        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-100 px-4 py-2.5 text-xs font-semibold text-amber-800">
                          {service.note}
                        </p>
                      )}

                      <div className="mt-7">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => openModal(service.serviceOption)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-surface transition-colors hover:bg-brand-primary-hover"
                        >
                          {service.ctaLabel}
                          <ArrowRight className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-6 lg:col-span-6">
                      {/* Visual 3-Step Workflow Strip */}
                      <div className="mb-5 grid grid-cols-3 gap-2.5">
                        <div className="rounded-xl border border-brand-primary/20 bg-brand-primary/10 p-3">
                          <div className="h-2 w-8 rounded-full bg-brand-primary/40" />
                          <div className="mt-2 font-heading text-xs font-bold text-slate-900">
                            Plan
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-600">
                            Clear direction
                          </div>
                        </div>
                        <div className="rounded-xl border border-brand-accent/20 bg-brand-accent/10 p-3">
                          <div className="h-2 w-8 rounded-full bg-brand-accent/40" />
                          <div className="mt-2 font-heading text-xs font-bold text-slate-900">
                            Create
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-600">
                            Assets & copy
                          </div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-brand-surface p-3">
                          <div className="h-2 w-8 rounded-full bg-slate-400/50" />
                          <div className="mt-2 font-heading text-xs font-bold text-slate-900">
                            Refine
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-600">
                            Track & grow
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {service.deliverablesHeading}
                        </h3>
                        <span className="rounded-full bg-brand-primary/10 px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
                          {service.deliverables.length} items
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 rounded-lg px-1.5 py-1 text-sm text-slate-700 transition-all duration-200 hover:translate-x-1 hover:bg-brand-surface"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-brand-primary">
                              <Check className="h-3.5 w-3.5 text-green-950" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* HOW WOULD YOU LIKE TO WORK WITH US? */}
      <section className="mt-12 bg-slate-950 px-4 py-20 text-brand-surface sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
              Engagement Models
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              How would you like to work with us?
            </h2>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <StaggerItem
                key={model.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary"
              >
                <span className="font-heading text-sm font-bold text-brand-primary">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold text-brand-surface">
                  {model.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {model.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="px-4 py-20 sm:px-6 md:py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <span className="text-xs font-semibold tracking-wider text-brand-accent uppercase">
              FAQ
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              A few things you might want to know
            </h2>
          </Reveal>

          <StaggerGrid className="mt-10 space-y-3.5">
            {SERVICE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <StaggerItem
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-brand-surface"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-bold text-slate-900 transition hover:bg-slate-50 sm:text-lg"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-primary transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.25,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <Reveal className="mx-auto max-w-6xl rounded-3xl bg-brand-accent px-6 py-14 text-center text-brand-surface sm:px-12 md:py-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Tell us what you need help with.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-brand-surface/90 sm:text-base">
            Share a brief, a challenge, or an idea you'd like to explore.
            We'll discuss what the work could involve.
          </p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openModal()}
            className="mt-8 cursor-pointer rounded-lg bg-brand-surface px-7 py-3.5 text-sm font-semibold text-brand-accent shadow-sm transition-colors hover:bg-slate-100"
          >
            Discuss Your Brand
          </motion.button>
        </Reveal>
      </section>
    </div>
  );
}