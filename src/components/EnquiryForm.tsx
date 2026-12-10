"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ServiceOption } from "../context/ModalContext";

interface EnquiryFormProps {
  defaultService?: ServiceOption;
  onSuccess?: () => void;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  "Social Media",
  "Paid Ads",
  "Content",
  "Multiple Services",
  "Not Sure Yet",
];

export default function EnquiryForm({
  defaultService = "Not Sure Yet",
  onSuccess,
}: EnquiryFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState<ServiceOption>(defaultService);
  const [details, setDetails] = useState("");
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (onSuccess) onSuccess();
      router.push("/thank-you");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-800">
          Your name <span className="text-brand-primary">*</span>
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="w-full rounded-lg border border-slate-300 bg-brand-surface px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-800">
          Company or brand <span className="text-brand-primary">*</span>
        </label>
        <input
          type="text"
          required
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Enter your brand name"
          className="w-full rounded-lg border border-slate-300 bg-brand-surface px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-800">
          Email or WhatsApp number <span className="text-brand-primary">*</span>
        </label>
        <input
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Where can we reach you?"
          className="w-full rounded-lg border border-slate-300 bg-brand-surface px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-800">
          What do you need help with? <span className="text-brand-primary">*</span>
        </label>
        <select
          required
          value={service}
          onChange={(e) => setService(e.target.value as ServiceOption)}
          className="w-full rounded-lg border border-slate-300 bg-brand-surface px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-800">
          Tell us a little more
        </label>
        <textarea
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Share your goals or project requirements"
          className="w-full rounded-lg border border-slate-300 bg-brand-surface px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
        />
      </div>

      <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-slate-600">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-primary"
        />
        <span>
          I agree to Right Turn contacting me about my enquiry and have read the{" "}
          <Link
            href="/privacy-policy"
            onClick={onSuccess}
            className="font-semibold text-brand-accent underline"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full cursor-pointer rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-surface transition hover:bg-brand-primary-hover disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Let's Talk"}
      </button>

      <p className="text-center text-xs text-slate-500">
        We usually respond within one business day.
      </p>
    </form>
  );
}