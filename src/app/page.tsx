"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Users,
  Magnet,
  IndianRupee,
  Compass,
  Wallet,
  Layers,
  Target,
  Share2,
  Megaphone,
  Clapperboard,
} from "lucide-react";
import { useLeadModal } from "../context/ModalContext";
import {
  HOME_STATS,
  PAIN_POINTS,
  HOW_WE_HELP,
  SERVICES_DETAIL,
} from "../data/siteData";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import LogoStrip from "../components/LogoStrip";
import TestimonialMarquee from "../components/TestimonialMarquee";

export type StatIconKey = "views" | "followers" | "leads" | "revenue";

const STAT_ICONS: Record<StatIconKey, React.ElementType> = {
  views: Eye,
  followers: Users,
  leads: Magnet,
  revenue: IndianRupee,
};
const PAIN_POINT_ICONS = [Compass, Wallet, Layers, Target];
const OFFER_ICONS: Record<string, React.ElementType> = {
  "social-media": Share2,
  "paid-ads": Megaphone,
  "content-creation": Clapperboard,
  content: Clapperboard,
};

const OFFER_FALLBACK_ICONS = [Share2, Megaphone, Clapperboard];

export default function HomePage() {
  const { openModal } = useLeadModal();

  return (
    <div className="bg-brand-surface text-slate-900">
      {/* SIDE-BY-SIDE AMBIENT HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-brand-surface px-4 pt-14 pb-12 sm:px-6 md:pt-20 md:pb-16">
        {/* Reference-matched Left Cool / Center White / Right Warm Mesh */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -top-24 -left-32 h-[540px] w-[55%] rounded-full bg-radial from-hero-glow-left via-hero-glow-left/45 to-transparent blur-3xl" />
          <div className="absolute -top-24 -right-32 h-[540px] w-[55%] rounded-full bg-radial from-hero-glow-right via-hero-glow-right/50 to-transparent blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-full bg-radial from-brand-surface/85 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-surface to-transparent" />
        </div>

        <div className="mx-auto max-w-6xl">
          {/* SIDE-BY-SIDE HEADER & HERO IMAGE */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="text-left lg:col-span-6">
              <Reveal>
                <h1 className="font-heading text-4xl leading-[1.1] tracking-tight text-brand-accent-hover sm:text-5xl md:text-6xl">
                  A clearer direction for your brand's{" "}
                  <span className="text-brand-primary">next move.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Right Turn helps businesses grow through social media, paid
                  advertising, and content creation — guiding you from clear
                  priorities to measurable enquiries.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openModal()}
                    className="group inline-flex cursor-pointer items-center gap-3.5 rounded-full bg-slate-950 py-2 pr-2 pl-6 text-sm font-semibold text-brand-surface shadow-sm transition-all duration-300 hover:bg-brand-primary"
                  >
                    <span>Discuss Your Brand</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-surface text-slate-950 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-primary">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  <Link
                    href="/work"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-brand-accent transition hover:underline"
                  >
                    View Our Work
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl p-2 sm:p-3">
                <img
                  src="/HeroSection.png"
                  alt="Right Turn creative direction, social media, and campaign showcase"
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* COMPACT STATS BAR WITH ICONS */}
          <StaggerGrid className="mt-14 grid grid-cols-2 gap-3 text-center sm:gap-4 lg:grid-cols-4">
            {HOME_STATS.map((stat, index) => {
              const fallbackIcons: StatIconKey[] = [
                "views",
                "followers",
                "leads",
                "revenue",
              ];
              const iconKey =
                ("icon" in stat && (stat.icon as StatIconKey)) ||
                fallbackIcons[index % fallbackIcons.length];
              const IconComponent = STAT_ICONS[iconKey];

              return (
                <StaggerItem
                  key={stat.label}
                  className="group rounded-2xl border border-slate-200/80 bg-brand-surface/80 p-5 backdrop-blur-xs transition hover:scale-105 hover:border-brand-primary/40 hover:bg-brand-accent/5 hover:shadow-md"
                >
                  <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-brand-surface">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
                    {stat.value}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">
                    {stat.label}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* DIVIDER WITH CENTERED TRUST CAPTION */}
          <Reveal delay={0.25} className="mt-10 mb-5 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200/90" />
            <p className="text-xs font-semibold text-slate-500 sm:text-sm">
              Trusted by growing brands across industries
            </p>
            <div className="h-px flex-1 bg-slate-200/90" />
          </Reveal>
        </div>

        {/* FLOATING LOGO STRIP */}
        <LogoStrip />
      </section>

      {/* PAIN POINTS */}
      <section className="px-4 py-20 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className="text-xs font-semibold tracking-wider text-brand-accent uppercase">
              Common Bottlenecks
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Does any of this sound familiar?
            </h2>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2">
            {PAIN_POINTS.map((item, index) => {
              const IconComponent =
                PAIN_POINT_ICONS[index % PAIN_POINT_ICONS.length];

              return (
                <StaggerItem
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/50 hover:bg-brand-surface hover:shadow-lg"
                >
                  {/* Subtle top highlight bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-primary to-brand-accent transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-brand-surface">
                      <IconComponent className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-slate-950 transition-colors duration-300 group-hover:text-brand-primary sm:text-xl">
                          {item.title}
                        </h3>
                        {/* <span className="font-heading text-xs font-bold text-slate-400 transition-colors duration-300 group-hover:text-brand-accent">
                          0{index + 1}
                        </span> */}
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal delay={0.15} className="mt-10">
            <button
              type="button"
              onClick={() => openModal()}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-brand-accent px-6 py-3.5 text-sm font-semibold text-brand-surface shadow-xs transition-all duration-300 hover:bg-brand-accent-hover hover:shadow-md"
            >
              <span>Here comes the Rightturn</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* HOW WE CAN HELP */}
      <section className="bg-slate-950 px-4 py-20 text-brand-surface sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl">
              How we can help.
            </h2>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_HELP.map((step, index) => (
              <StaggerItem
                key={step.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 transition hover:border-brand-primary"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary font-heading text-sm font-bold text-brand-surface">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-surface">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal delay={0.2} className="mt-10">
            <button
              type="button"
              onClick={() => openModal()}
              className="cursor-pointer rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-hover"
            >
              Discuss Your Brand
            </button>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="px-4 py-20 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                What we offer
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {SERVICES_DETAIL.map((service, index) => {
              const IconComponent =
                OFFER_ICONS[service.id] ||
                OFFER_ICONS[service.title.toLowerCase()] ||
                OFFER_FALLBACK_ICONS[index % OFFER_FALLBACK_ICONS.length];

              return (
                <StaggerItem
                  key={service.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-brand-surface p-7 shadow-xs transition hover:-translate-y-1 hover:scale-105 hover:border-brand-primary hover:shadow-lg"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-brand-surface">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-slate-950">
                      {service.title === "Content Creation"
                        ? "Content"
                        : service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent"
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <Reveal delay={0.15} className="mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-3.5 text-sm font-semibold text-brand-surface transition hover:bg-brand-accent-hover"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialMarquee />

      {/* CLOSING CTA BANNER */}
      <section className="px-4 py-20 sm:px-6">
        <Reveal className="mx-auto max-w-6xl rounded-3xl bg-brand-primary px-6 py-14 text-center text-brand-surface sm:px-12 md:py-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            What would you like to change about your marketing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-brand-surface/90 sm:text-base">
            Tell us what's working, what isn't, and where you want to
            go next.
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