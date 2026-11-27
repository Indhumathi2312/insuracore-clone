import React from "react";
import Image from "next/image";
import { ADVISOR_BADGES, PHONE_HREF } from "@/data/insuracore";
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  PhoneIcon,
} from "@/components/icons/Icons";

export function AdvisorSection() {
  return (
    <section
      id="advisor"
      className="mx-auto flex max-w-[1380px] flex-col items-stretch gap-8 px-5 py-12 md:flex-row md:gap-6 lg:gap-8 lg:px-[30px] lg:py-24"
    >
      {/* Left Portrait + Overlapping Certified Frosted Card */}
      <div
        className="relative flex min-h-[460px] w-full flex-col items-center justify-end rounded-[24px] bg-cover bg-top bg-no-repeat p-5 md:w-[48%] md:min-h-[540px] lg:w-[45%] lg:min-h-[600px] lg:items-end"
        style={{
          backgroundImage:
            'url("/images/GettyImages-2260900159-746x1024.jpg")',
        }}
      >
        <div className="w-full max-w-[300px] rounded-[24px] border border-white/30 bg-white/30 p-4 backdrop-blur-[20px] lg:my-6 lg:-mr-[90px] xl:-mr-[120px]">
          <h6 className="mb-2.5 ml-4 text-xs font-medium uppercase tracking-[0.1em] text-white">
            Certified
          </h6>

          <div className="flex flex-col gap-5 rounded-[24px] bg-[#F7F6F4] p-5 lg:p-6">
            <div className="flex flex-col gap-2.5">
              {ADVISOR_BADGES.map((badge) => (
                <div key={badge} className="flex items-center gap-2.5">
                  <CheckCircleIcon className="h-5 w-5 shrink-0 text-[#36CE5D]" />
                  <p className="text-base font-medium text-black">{badge}</p>
                </div>
              ))}
            </div>

            <div>
              <a href="#free-quote" className="btn-tertiary">
                <span>Learn more</span>
                <ArrowUpRightIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex w-full flex-col justify-center gap-6 py-2 md:w-[52%] md:p-6 lg:w-[55%] lg:py-12 lg:pl-[110px] lg:pr-8 xl:pl-[140px] xl:pr-10">
        <h2 className="text-[26px] font-medium leading-[1.2] text-black md:text-[32px] lg:text-[46px]">
          Talk directly with a local advisor.
        </h2>

        <div className="flex flex-col gap-6 lg:pl-8 xl:pl-10">
          <h5 className="text-lg font-medium leading-[1.45] text-black lg:text-xl">
            &ldquo;Insurance shouldn&apos;t be a faceless transaction. My team
            and I are dedicated to knowing your name, understanding your
            specific risks, and being there immediately when things go
            wrong.&rdquo;
          </h5>

          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
            <Image
              src="/images/sign.svg"
              alt="Michael signature"
              width={160}
              height={48}
              className="h-12 w-auto"
            />
            <a href={PHONE_HREF} className="btn-primary">
              <PhoneIcon className="h-6 w-6" />
              <span>Call Michael</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
