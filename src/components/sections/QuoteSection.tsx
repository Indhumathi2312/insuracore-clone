import React from "react";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  QUOTE_CALL_BENEFITS,
} from "@/data/insuracore";
import { ArrowUpRightIcon, CheckCircleIcon } from "@/components/icons/Icons";
import { TabbedQuoteForm } from "@/components/forms/TabbedQuoteForm";

export function QuoteSection() {
  return (
    <section
      id="free-quote"
      className="mx-auto w-full max-w-[1600px] overflow-hidden bg-cover bg-top bg-no-repeat md:w-[98%] md:rounded-t-[24px] lg:rounded-[24px]"
      style={{
        backgroundImage: 'url("/images/GettyImages-1339068358.jpg")',
      }}
    >
      <div className="mx-auto flex max-w-[1380px] flex-col items-stretch gap-6 px-0 pt-10 lg:flex-row lg:items-end lg:gap-0 lg:px-[30px] lg:pt-16">
        {/* Left Column: Title + Prefer to call card */}
        <div className="flex w-full flex-col justify-between gap-6 px-5 pb-2 lg:w-[40%] lg:gap-10 lg:px-0 lg:pb-12">
          <h2 className="text-[28px] font-medium leading-[1.2] text-white md:text-[34px] lg:text-[46px]">
            Start Your Free Quote
          </h2>

          <div className="w-full rounded-[24px] border border-white/30 bg-white/30 p-4 backdrop-blur-[20px] lg:max-w-[420px] lg:-mr-[100px] xl:-mr-[120px]">
            <div className="flex flex-col gap-5 rounded-[24px] bg-[#F7F6F4] p-6">
              <div>
                <h5 className="mb-2 text-xl font-medium text-black">
                  Prefer to call?
                </h5>
                <p className="text-base leading-[1.45] text-black/80">
                  Speak directly with a local advisor who will scan 20+
                  top-rated carriers to find your best rate in real-time. No
                  automated robots, just real help.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                {QUOTE_CALL_BENEFITS.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2.5">
                    <CheckCircleIcon className="h-5 w-5 shrink-0 text-[#36CE5D]" />
                    <p className="text-base font-medium text-black">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <a href={PHONE_HREF} className="btn-tertiary">
                  <span>{PHONE_DISPLAY}</span>
                  <ArrowUpRightIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: White Cutout Tabbed Quote Form */}
        <div className="vamtam-clip-mask-top w-full bg-white pb-6 pt-0 lg:mx-8 lg:mt-12 lg:w-[60%] lg:px-[25px]">
          <TabbedQuoteForm compact />
        </div>
      </div>
    </section>
  );
}
