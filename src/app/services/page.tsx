"use client";

import React, { useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useLeadModal } from "../../context/ModalContext";
import {
  SERVICES_DETAIL,
  ENGAGEMENT_MODELS,
  SERVICE_FAQS,
} from "../../data/siteData";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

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
                Help managing your social media, getting more from advertising, or
                creating content for an upcoming launch? Tell us what you're
                working towards.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="cursor-pointer rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-hover"
                >
                  Discuss Your Brand
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl ">
                <img
                  src="/Services.png"
                  alt="Right Turn Services"
                  className="h-full w-full object-cover "
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICE BREAKDOWNS */}
      <section className="space-y-12 px-4 py-10 sm:px-6 md:py-14">
        <div className="mx-auto max-w-6xl space-y-10">
          {SERVICES_DETAIL.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <div
                id={service.id}
                className={`scroll-mt-24 rounded-3xl border border-slate-200 ${service.bgColor} p-7 shadow-xs sm:p-10`}
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-6">
                    <h2 className="mt-2 text-2xl font-bold text-brand-surface/90 sm:text-3xl">
                      {service.title}
                    </h2>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-surface/70 sm:text-base">
                      {service.intro.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    {service.note && (
                      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-100 px-4 py-2.5 text-xs font-semibold text-amber-800">
                        {service.note}
                      </p>
                    )}

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => openModal(service.serviceOption)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-hover"
                      >
                        {service.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 lg:col-span-6">
                    <h3 className="text-base font-bold text-slate-900">
                      {service.deliverablesHeading}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-700"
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
          ))}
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
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-7 transition hover:border-brand-primary"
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
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {faq.a}
                    </div>
                  )}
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
          <button
            type="button"
            onClick={() => openModal()}
            className="mt-8 cursor-pointer rounded-lg bg-brand-surface px-7 py-3.5 text-sm font-semibold text-brand-accent shadow-sm transition hover:bg-slate-100"
          >
            Discuss Your Brand
          </button>
        </Reveal>
      </section>
    </div>
  );
}