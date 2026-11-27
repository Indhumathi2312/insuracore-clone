"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/insuracore";
import { ChevronDownIcon } from "@/components/icons/Icons";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      style={{
        backgroundImage: "linear-gradient(180deg, #F7F6F4 71%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1380px] flex-col gap-10 px-5 py-16 lg:flex-row lg:gap-12 lg:px-[30px] lg:py-24">
        {/* Left Intro */}
        <div className="flex w-full flex-col gap-5 lg:w-[40%]">
          <h2 className="max-w-[500px] text-[28px] font-medium leading-[1.2] text-black lg:text-[46px]">
            Frequently Asked Questions
          </h2>
          <p className="max-w-[500px] text-base leading-[1.5] text-black/80">
            Understanding insurance can be complicated. Browse our frequently
            asked questions, or{" "}
            <a
              href="#free-quote"
              className="font-semibold text-black underline decoration-black/40 underline-offset-4 hover:decoration-black"
            >
              contact
            </a>{" "}
            us directly if you don&apos;t see what you&apos;re looking for.
          </p>
        </div>

        {/* Right Accordion */}
        <div className="w-full border-b border-black/10 lg:w-[60%]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="border-t border-black/10"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="text-lg font-medium leading-[1.4] text-black lg:text-xl">
                    {item.question}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-black transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 pr-6 text-base leading-[1.55] text-black/80">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
