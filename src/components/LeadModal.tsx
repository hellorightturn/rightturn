"use client";

import React from "react";
import { X } from "lucide-react";
import { useLeadModal } from "../context/ModalContext";
import EnquiryForm from "./EnquiryForm";
import { ModalMotion } from "./MotionPrimitives";

export default function LeadModal() {
  const { isOpen, defaultService, closeModal } = useLeadModal();

  return (
    <ModalMotion isOpen={isOpen} onClose={closeModal}>
      <button
        type="button"
        onClick={closeModal}
        aria-label="Close form"
        className="absolute top-4 right-4 cursor-pointer rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
      >
        <X className="h-5 w-5" />
      </button>

      <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
        Right Turn
      </span>
      <h3 className="mt-2 text-2xl font-bold text-slate-900">
        Discuss Your Brand
      </h3>
      <p className="mt-1 mb-5 text-sm text-slate-600">
        Tell us what you're working towards and we'll help chart the
        next step.
      </p>

      <EnquiryForm defaultService={defaultService} onSuccess={closeModal} />
    </ModalMotion>
  );
}