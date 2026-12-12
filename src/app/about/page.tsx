"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLeadModal } from "../../context/ModalContext";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

const EXPECTATIONS = [
  {
    title: "Questions before recommendations",
    description:
      "We ask about your customers, previous marketing, and business goals before suggesting a direction.",
  },
  {
    title: "A reason behind the work",
    description:
      "You'll understand why we recommend a campaign, content idea, or change in approach.",
  },
  {
    title: "Regular conversations",
    description:
      "We keep you involved through planning, approvals, and reviews, with room for feedback from your team.",
  },
  {
    title: "Attention after launch",
    description:
      "We look at how people respond and which enquiries progress, then use that learning to plan the next round.",
  },
];

export default function AboutPage() {
  const { openModal } = useLeadModal();

  return (
    <div className="bg-brand-surface text-slate-900">
      {/* ABOUT RIGHT TURN & RAJ */}
      <section className="px-4 pt-16 pb-16 sm:px-6 md:pt-24 md:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
                About Right Turn
              </span>
              <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                About Right Turn
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Right Turn is a digital marketing agency working across social
                media, paid advertising, and content creation.
              </p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Our work starts with understanding how a business gets its
                customers. That shapes the stories we tell, the campaigns we
                run, and the results we track.
              </p>
              <p className="mt-4 max-w-3xl text-base font-semibold text-slate-800 sm:text-lg">
                We work with businesses on ongoing marketing and individual
                projects.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50 shadow-sm">
                <img
                  src="/About%20Us.png"
                  alt="About Right Turn"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <div className="mt-14 rounded-3xl border border-slate-200 bg-slate-50/70 p-7 sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-8">
                  <span className="text-xs font-semibold tracking-wider text-brand-accent uppercase">
                    Founder Perspective
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                    Hi, I'm Raj.
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    <p>
                      Over the past four years, I've worked with businesses launching
                      their first campaigns, rebuilding their social presence, and reaching
                      buyers in new markets.
                    </p>
                    <p>
                      My experience covers research, campaign management, content
                      planning, scripts, creative production, and performance reporting.
                      Being involved across these areas helps me connect the initial idea
                      with how it performs after launch.
                    </p>
                    <p>
                      Clients trust me with those details because I take the time to
                      understand them, explain my recommendations, and stay involved as
                      the work develops.
                    </p>
                  </div>
                  <div className="mt-7">
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-surface transition hover:bg-brand-accent-hover"
                    >
                      Explore Our Work
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-4">
                  <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-brand-surface shadow-sm">
                    <img
                      src="/Raj.png"
                      alt="Raj, Founder of Right Turn"
                      className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                </div>


              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT YOU CAN EXPECT */}
      <section className="bg-slate-950 px-4 py-20 text-brand-surface sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
              How We Partner
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              What you can expect.
            </h2>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2">
            {EXPECTATIONS.map((item, idx) => (
              <StaggerItem
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-7 transition hover:border-brand-primary"
              >
                {/* <span className="font-heading text-sm font-bold text-brand-primary">
                  0{idx + 1}
                </span> */}
                <h3 className="mt-2 text-xl font-bold text-brand-surface">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="px-4 py-20 sm:px-6 md:py-24">
        <StaggerGrid className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <StaggerItem>
            <div className="h-full rounded-3xl border border-slate-200 bg-brand-surface p-8 shadow-xs">
              <span className="text-xs font-semibold tracking-wider text-brand-primary uppercase">
                Our Mission
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                Make good businesses harder to overlook.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                We help brands find what makes them worth choosing and express it
                through ideas, content, and campaigns that bring customers
                closer.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="h-full rounded-3xl border border-slate-200 bg-brand-surface p-8 shadow-xs">
              <span className="text-xs font-semibold tracking-wider text-brand-accent uppercase">
                Our Vision
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                Be the agency businesses trust with their next big move.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                We want Right Turn to be a lasting part of the brands we help
                build, earning that place through thoughtful work, honest
                conversations, and a shared ambition to grow.
              </p>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </section>

      {/* CLOSING CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <Reveal className="mx-auto max-w-6xl rounded-3xl bg-brand-primary px-6 py-14 text-center text-brand-surface sm:px-12 md:py-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Tell us about your business.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-brand-surface/90 sm:text-base">
            What are you building, and what would you like your marketing to do
            next?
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