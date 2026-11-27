import React from "react";
import Image from "next/image";
import { CARRIER_LOGOS } from "@/data/insuracore";
import { ShieldCheckIcon } from "@/components/icons/Icons";

export function CarrierTrustSection() {
  return (
    <section id="independent-agent" className="mx-auto w-full max-w-[1600px] md:w-[98%]">
      <div className="flex flex-col items-center bg-[#F7F6F4] md:rounded-b-[24px]">
        {/* Carrier Logos Row */}
        <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-evenly gap-6 px-5 py-6 md:gap-8 md:py-7 lg:py-8">
          {CARRIER_LOGOS.map((carrier) => (
            <Image
              key={carrier.name}
              src={carrier.src}
              alt={carrier.name}
              width={carrier.width}
              height={carrier.height}
              className="h-6 w-auto opacity-85 transition-opacity hover:opacity-100 md:h-7"
            />
          ))}
        </div>

        {/* Centered White Cutout Card */}
        <div className="vamtam-clip-mask-bottom mx-auto flex w-full max-w-[1100px] flex-col items-center gap-4 bg-white px-5 py-8 text-center md:gap-5 md:px-10 md:py-10 lg:px-[60px] lg:py-14">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-[12px] bg-[#36CE5D] p-3 text-black">
            <ShieldCheckIcon className="h-9 w-9" />
          </div>

          <h3 className="max-w-[700px] text-[24px] font-medium leading-[1.3] text-black lg:text-[34px]">
            Why Choose an Independent Agent?
          </h3>

          <p className="max-w-[700px] text-[18px] font-normal leading-[1.45] text-black lg:text-[20px]">
            We work for you, not the insurance company. If your rate goes up, we
            move you to another top-rated carrier without you having to change
            your agent. It&apos;s the smart way to shop for insurance.
          </p>
        </div>
      </div>
    </section>
  );
}
