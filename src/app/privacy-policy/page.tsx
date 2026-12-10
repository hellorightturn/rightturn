"use client";

import React from "react";
import { BRAND_CONTACT } from "../../data/siteData";
import { Reveal, StaggerGrid, StaggerItem } from "../../components/MotionPrimitives";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-brand-surface px-4 py-16 text-slate-900 sm:px-6 md:py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <span className="inline-flex items-center rounded-full bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-primary">
            Legal
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            Last updated - [Insert publication date]
          </p>
          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            This policy explains how Right Turn collects and uses information when
            you visit our website, submit an enquiry, or contact us about our
            services.
          </p>
        </Reveal>

        <StaggerGrid className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Information We Collect
              </h2>
              <p className="mt-3 text-slate-600">
                When you contact Right Turn, you may share your name, company or
                brand name, email address, phone number, and details about your
                requirements.
              </p>
              <p className="mt-2 text-slate-600">
                We also receive any information you choose to include in
                subsequent conversations.
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                How We Use Your Information
              </h2>
              <p className="mt-3 text-slate-600">We use this information to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
                <li>Respond to your enquiry and answer questions.</li>
                <li>Understand your requirements and prepare proposals.</li>
                <li>Communicate about projects and services you request.</li>
                <li>Maintain records of our business communications.</li>
              </ul>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Sharing Your Information
              </h2>
              <p className="mt-3 text-slate-600">
                Information may be processed by the service providers we use to
                receive enquiries, communicate with you, and operate our
                website.
              </p>
              <p className="mt-2 text-slate-500 italic">
                [Before publication, identify the relevant providers and confirm
                any other circumstances in which information is shared.]
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Cookies and Website Tracking
              </h2>
              <p className="mt-3 text-slate-500 italic">
                [Complete this section once the website's cookie,
                analytics, and advertising tools are confirmed. Explain what they
                collect, their purpose, and how visitors can manage their
                choices.]
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Protecting Your Information
              </h2>
              <p className="mt-3 text-slate-600">
                We aim to protect the personal information entrusted to us and
                limit access to people who need it for business purposes.
              </p>
              <p className="mt-2 text-slate-500 italic">
                [Confirm the access controls and security practices used before
                publication.]
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Keeping Your Information
              </h2>
              <p className="mt-3 text-slate-600">
                We retain enquiry and project information for as long as needed
                for the purposes described in this policy and any applicable
                record-keeping requirements.
              </p>
              <p className="mt-2 text-slate-500 italic">
                [Confirm the retention period or deletion criteria before
                publication.]
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                External Websites and Services
              </h2>
              <p className="mt-3 text-slate-600">
                Our website includes links to external websites and services,
                including social media platforms and WhatsApp. When you use those
                services, their own privacy policies apply to the information
                they collect.
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Your Requests
              </h2>
              <p className="mt-3 text-slate-600">
                You can contact us to ask about information you have shared,
                request a correction, or ask for its deletion. We will review
                your request and explain any information we need to retain.
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-950">
                Changes to This Policy
              </h2>
              <p className="mt-3 text-slate-600">
                We may update this policy as our website or business practices
                change. The latest version will appear on this page with an
                updated date.
              </p>
            </section>
          </StaggerItem>

          <StaggerItem>
            <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-bold text-slate-950">Contact Us</h2>
              <p className="mt-3 text-slate-600">
                For questions about this policy or your personal information,
                contact Right Turn.
              </p>
              <div className="mt-4 space-y-1 text-sm font-semibold">
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="text-brand-accent hover:underline"
                  >
                    {BRAND_CONTACT.email}
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a
                    href={BRAND_CONTACT.phoneHref}
                    className="text-brand-primary hover:underline"
                  >
                    {BRAND_CONTACT.phoneDisplay}
                  </a>
                </p>
              </div>
            </section>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </div>
  );
}