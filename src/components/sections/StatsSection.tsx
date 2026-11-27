import React from "react";
import { AGENCY_STATS } from "@/data/insuracore";

export function StatsSection() {
  return (
    <section className="mx-auto flex max-w-[1380px] flex-col gap-8 px-5 py-12 md:gap-10 lg:px-[30px] lg:py-20">
      <h2 className="max-w-[700px] text-[26px] font-medium leading-[1.2] text-black md:text-[34px] lg:text-[46px]">
        Local families and businesses using our agency report up to:
      </h2>

      <div className="grid grid-cols-1 gap-0 md:grid-cols-3 md:gap-6 lg:gap-8">
        {AGENCY_STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-3 border-b border-black/10 py-8 transition-colors duration-200 hover:border-[#36CE5D] md:gap-4 md:border-t md:py-10 lg:py-14 ${
              idx === 0 ? "border-t" : ""
            }`}
          >
            <div className="flex items-end gap-1">
              <span className="text-[44px] font-medium leading-[1.05] tracking-[-1.5px] text-black md:text-[52px] lg:text-[76px] lg:tracking-[-3px]">
                {stat.value}
              </span>
              <span className="pb-1 text-[26px] font-medium leading-[1.2] text-black md:text-[32px] lg:text-[46px]">
                {stat.suffix}
              </span>
            </div>
            <h5 className="text-lg font-medium leading-[1.4] text-black lg:text-xl">
              {stat.label}
            </h5>
          </div>
        ))}
      </div>
    </section>
  );
}
