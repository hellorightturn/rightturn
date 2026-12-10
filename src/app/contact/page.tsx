"use client";

import React from "react";
import { Mail, Phone, MessageSquare, Calendar } from "lucide-react";
import EnquiryForm from "../../components/EnquiryForm";
import { BRAND_CONTACT } from "../../data/siteData";
import { useLeadModal } from "../../context/ModalContext";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

const HELP_AREAS = [
  {
    title: "Social Media",
    description:
      "Planning, creating, and publishing content that helps people get to know your brand.",
  },
  {
    title: "Paid Ads",
    description:
      "Campaign strategy, creative, and management to reach potential customers and generate enquiries.",
  },
  {
    title: "Content",
    description:
      "Graphics, reels, product films, and animation, from the initial idea through to production.",
  },
];

export default function ContactPage() {
  const { openModal } = useLeadModal();

  return (
    <div className="bg-brand-surface text-slate-900">
      <section className="px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-24">
        <div className="mx-auto max-w-6xl">
          {/* INTRO + CONTACT IMAGE */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
                Contact
              </span>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                Tell us about your business.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Whether you need ongoing marketing support or content for an
                upcoming project, we'd like to hear what you have in mind.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90  shadow-sm">
                <img
                  src="/Contact.png"
                  alt="Contact Right Turn"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* SHARED SHORT ENQUIRY FORM */}
            <Reveal className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-brand-surface p-7 shadow-sm sm:p-9">
                <h2 className="text-2xl font-bold text-slate-950">
                  Start an enquiry
                </h2>
                <p className="mt-1 mb-6 text-sm text-slate-600">
                  Share a few details and we'll get back to you within one
                  business day.
                </p>
                <EnquiryForm />
              </div>
            </Reveal>

            {/* DIRECT CHANNELS & WHAT WE CAN HELP WITH */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-7">
                  <h2 className="text-xl font-bold text-slate-950">
                    Prefer to reach out directly?
                  </h2>

                  <div className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">Email us</p>
                        <a
                          href={`mailto:${BRAND_CONTACT.email}`}
                          className="text-brand-accent hover:underline"
                        >
                          {BRAND_CONTACT.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          Give us a call
                        </p>
                        <a
                          href={BRAND_CONTACT.phoneHref}
                          className="text-slate-700 hover:text-brand-primary"
                        >
                          {BRAND_CONTACT.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          Message us on WhatsApp
                        </p>
                        <a
                          href={BRAND_CONTACT.whatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-brand-primary hover:underline"
                        >
                          Start a conversation
                        </a>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 border-t border-slate-200 pt-4 text-xs font-semibold text-slate-600">
                    We usually respond within one business day.
                  </p>

                  <div className="mt-5 border-t border-slate-200 pt-5">
                    <p className="text-sm font-bold text-slate-900">
                      Get to know our work.
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Find our latest projects, creative ideas, and updates on
                      social media.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-brand-accent">
                      <a
                        href={BRAND_CONTACT.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        Instagram
                      </a>
                      <a
                        href={BRAND_CONTACT.socials.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        Facebook
                      </a>
                      <a
                        href={BRAND_CONTACT.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="rounded-3xl bg-slate-950 p-7 text-brand-surface">
                  <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
                    What can we help you with?
                  </span>
                  <StaggerGrid className="mt-4 space-y-4">
                    {HELP_AREAS.map((area) => (
                      <StaggerItem
                        key={area.title}
                        className="border-b border-slate-800 pb-3.5 last:border-b-0 last:pb-0"
                      >
                        <h3 className="text-base font-bold text-brand-surface">
                          {area.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {area.description}
                        </p>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>

                  <div className="mt-6 rounded-2xl bg-slate-900 p-5">
                    <p className="text-sm font-bold text-brand-surface">
                      Not sure where to start?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Book a free consultation call to discuss your marketing
                      challenges and the support your business needs.
                    </p>
                    <button
                      type="button"
                      onClick={() => openModal("Not Sure Yet")}
                      className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-hover"
                    >
                      <Calendar className="h-4 w-4" />
                      Book a Free Call
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}