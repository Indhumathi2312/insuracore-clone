"use client";

import React, { useState } from "react";
import { PROCESS_STEPS } from "@/data/insuracore";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  DocumentIcon,
  SearchIcon,
  ShieldCheckIcon,
  VerticalFlowArrow,
} from "@/components/icons/Icons";

function StepIcon({ icon }: { icon: "needs" | "scan" | "shield" }) {
  switch (icon) {
    case "needs":
      return <DocumentIcon className="h-5 w-5 shrink-0 text-black" />;
    case "scan":
      return <SearchIcon className="h-5 w-5 shrink-0 text-black" />;
    case "shield":
      return <ShieldCheckIcon className="h-5 w-5 shrink-0 text-black" />;
  }
}

export function ProcessSection() {
  const [openStep, setOpenStep] = useState<string>("needs");

  return (
    <section className="mx-auto flex max-w-[1100px] flex-col items-center gap-7 px-5 py-14 lg:px-[30px] lg:py-20">
      <h2 className="text-balance text-center text-[30px] font-medium leading-[1.12] tracking-[-1px] text-black sm:text-[40px] md:text-[50px] lg:text-[74px] lg:tracking-[-2.5px]">
        Getting Covered Has <br className="hidden md:inline" />
        Never Been So Easy
      </h2>

      <h5 className="max-w-2xl text-balance text-center text-lg font-medium leading-[1.4] text-black lg:text-xl">
        When your local agent and modern tech work together, protecting your
        assets takes care of itself.
      </h5>

      {/* 3 Oval Accordion Steps */}
      <div className="mt-2 flex w-full max-w-[700px] flex-col gap-4">
        {PROCESS_STEPS.map((step) => {
          const isOpen = openStep === step.id;
          return (
            <div
              key={step.id}
              className={`rounded-[24px] border p-2.5 transition-all duration-200 hover:border-[#36CE5D] hover:bg-[#F7F6F4] ${
                isOpen
                  ? "border-[#36CE5D] border-b-[6px] bg-[#F7F6F4]"
                  : "border-black/10 bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenStep(isOpen ? "" : step.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-3 py-2.5 text-left cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <StepIcon icon={step.icon} />
                  <span className="text-lg font-medium text-black lg:text-xl">
                    {step.title}
                  </span>
                </span>
                <ChevronDownIcon
                  className={`h-5 w-5 shrink-0 text-black transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="flex flex-col items-start gap-4 px-3 pb-3 pt-2">
                  <p className="text-base leading-[1.55] text-black/80">
                    {step.description}
                  </p>
                  <a href={step.href} className="btn-tertiary">
                    <span>Learn more</span>
                    <ArrowUpRightIcon className="h-5 w-5" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Vertical Connector Arrow */}
      <div className="pt-2">
        <VerticalFlowArrow className="h-[140px] lg:h-[188px]" />
      </div>
    </section>
  );
}
