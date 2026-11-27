import React from "react";
import { HERO_HIGHLIGHTS } from "@/data/insuracore";
import { ArrowUpRightIcon, CheckCircleIcon } from "@/components/icons/Icons";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="mx-auto w-full max-w-[1600px] overflow-hidden md:w-[98%] md:rounded-t-[24px]"
      style={{
        backgroundImage:
          'linear-gradient(70deg, #E2580C 0%, rgba(227, 166, 11, 0) 39%), url("/images/GettyImages-2253937495.jpg")',
        backgroundRepeat: "repeat, no-repeat",
        backgroundSize: "auto auto, cover",
        backgroundPosition: "0% 0%, top center",
      }}
    >
      <div className="mx-auto flex min-h-[540px] max-w-[1380px] flex-col justify-end gap-6 px-5 pb-7 pt-24 md:min-h-[600px] md:flex-row md:items-end md:justify-between md:gap-8 md:py-9 lg:min-h-[700px] lg:gap-10 lg:px-[30px] lg:py-10">
        {/* Left Headline */}
        <div className="max-w-3xl pb-1 md:pb-8 lg:pb-10">
          <h1 className="text-[32px] font-medium leading-[1.12] tracking-[-1px] text-white sm:text-[40px] md:text-[46px] lg:text-[68px] xl:text-[74px] lg:tracking-[-2.5px]">
            Local and Affordable Insurance for{" "}
            <br className="hidden md:inline" />
            All of Life&apos;s Needs
          </h1>
        </div>

        {/* Right Glassmorphic Card */}
        <div className="w-full shrink-0 rounded-[24px] border border-white/30 bg-white/30 p-4 backdrop-blur-[20px] md:max-w-[350px] lg:max-w-[400px] lg:p-5">
          <div className="flex flex-col items-start gap-4 rounded-[24px] bg-[#F7F6F4] p-5 lg:gap-5 lg:p-6">
            <h6 className="text-base font-medium leading-[1.4] text-black">
              Get cover for your home, auto, and business with our
              straightforward insurance.
            </h6>

            <div className="flex flex-col gap-2.5">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircleIcon className="h-5 w-5 shrink-0 text-[#36CE5D]" />
                  <p className="text-base font-medium text-black">{item}</p>
                </div>
              ))}
            </div>

            <a href="#free-quote" className="btn-primary w-full justify-center">
              Get a Quick Quote
            </a>

            <a href="#independent-agent" className="btn-tertiary">
              <span>Learn more</span>
              <ArrowUpRightIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
