"use client";

import React, { createContext, useContext, useState } from "react";

export type ServiceOption =
  | "Social Media"
  | "Paid Ads"
  | "Content"
  | "Multiple Services"
  | "Not Sure Yet";

interface ModalContextType {
  isOpen: boolean;
  defaultService: ServiceOption;
  openModal: (service?: ServiceOption) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] =
    useState<ServiceOption>("Not Sure Yet");

  const openModal = (service: ServiceOption = "Not Sure Yet") => {
    setDefaultService(service);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  return (
    <ModalContext.Provider
      value={{ isOpen, defaultService, openModal, closeModal }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useLeadModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useLeadModal must be used within a ModalProvider");
  }
  return context;
}