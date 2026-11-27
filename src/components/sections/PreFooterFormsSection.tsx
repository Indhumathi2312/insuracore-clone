import React from "react";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { TabbedQuoteForm } from "@/components/forms/TabbedQuoteForm";

export function PreFooterFormsSection() {
  return (
    <section aria-label="Additional Forms" className="w-full min-w-0 overflow-x-clip bg-white">
      <CareerApplicationForm />
      <CareerApplicationForm />
      <TabbedQuoteForm />
    </section>
  );
}
