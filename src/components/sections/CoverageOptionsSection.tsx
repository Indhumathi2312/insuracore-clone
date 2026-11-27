import React from "react";
import Image from "next/image";
import { COVERAGE_OPTIONS } from "@/data/insuracore";
import {
  ArrowUpRightIcon,
  BusinessTeamIcon,
  CarIcon,
  HomeShieldIcon,
  LifeHeartIcon,
} from "@/components/icons/Icons";

function CoverageBadgeIcon({
  icon,
}: {
  icon: "home" | "car" | "business" | "life";
}) {
  switch (icon) {
    case "home":
      return <HomeShieldIcon className="h-9 w-9 text-black" />;
    case "car":
      return <CarIcon className="h-9 w-9 text-black" />;
    case "business":
      return <BusinessTeamIcon className="h-9 w-9 text-black" />;
    case "life":
      return <LifeHeartIcon className="h-9 w-9 text-black" />;
  }
}

export function CoverageOptionsSection() {
  return (
    <section
      id="coverage"
      className="mx-auto flex max-w-[1380px] flex-col gap-10 px-5 py-16 lg:px-[30px] lg:py-24"
    >
      {/* Header Row */}
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <h2 className="text-[28px] font-medium leading-[1.2] text-black md:text-[34px] lg:text-[46px]">
          Comprehensive <br className="hidden md:inline" />
          Coverage Options
        </h2>

        <div className="flex items-center gap-7">
          <a href="#free-quote" className="btn-tertiary">
            <span>Personal</span>
            <ArrowUpRightIcon className="h-5 w-5" />
          </a>
          <a href="#free-quote" className="btn-tertiary">
            <span>Business</span>
            <ArrowUpRightIcon className="h-5 w-5" />
          </a>
        </div>
      </div>

      {/* 4-Column Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {COVERAGE_OPTIONS.map((option) => (
          <div
            key={option.id}
            className="coverage-card flex flex-col overflow-hidden rounded-[24px] bg-[#F7F6F4]"
          >
            <a href={option.href} className="block overflow-hidden">
              <Image
                src={option.image}
                alt={option.title}
                width={800}
                height={600}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>

            <div className="coverage-card-body relative flex flex-1 flex-col justify-between gap-4 rounded-[24px] bg-[#F7F6F4] p-6">
              <div>
                <div className="-mt-[68px] mb-4 inline-flex items-center justify-center rounded-[12px] bg-[#36CE5D] p-3 shadow-sm">
                  <CoverageBadgeIcon icon={option.icon} />
                </div>

                <h4 className="mb-2 text-2xl font-medium leading-[1.3] text-black">
                  <a href={option.href} className="hover:underline">
                    {option.title}
                  </a>
                </h4>

                <p className="text-base leading-[1.45] text-black/80">
                  {option.description}
                </p>
              </div>

              <div>
                <a href={option.href} className="btn-tertiary">
                  <span>Learn more</span>
                  <ArrowUpRightIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
