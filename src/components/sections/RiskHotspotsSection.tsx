"use client";

import React, { useState } from "react";
import Image from "next/image";
import { RISK_ASSET_TABS, type HotspotPoint } from "@/data/insuracore";

const INSTRUCTIONS = [
  { step: "1", text: "Tap any hotspot" },
  { step: "2", text: "Discover hidden risks" },
  { step: "3", text: "Protect your assets" },
];

export function RiskHotspotsSection() {
  const [activeTabId, setActiveTabId] = useState<"home" | "auto" | "life" | "business">("home");
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const currentTab =
    RISK_ASSET_TABS.find((t) => t.id === activeTabId) ?? RISK_ASSET_TABS[0];

  const activeHotspot: HotspotPoint | undefined = currentTab.hotspots.find(
    (h) => h.id === activeHotspotId
  );

  const handleTabChange = (id: "home" | "auto" | "life" | "business") => {
    setActiveTabId(id);
    setActiveHotspotId(null);
  };

  const getTooltipPositionClasses = (spot: HotspotPoint) => {
    if (spot.tooltipPosition === "left") {
      return "right-[calc(100%+12px)] top-1/2 -translate-y-1/2";
    }
    if (spot.tooltipPosition === "right") {
      return "left-[calc(100%+12px)] top-1/2 -translate-y-1/2";
    }
    return "bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2";
  };

  return (
    <section
      id="risks"
      className="mx-auto w-full max-w-[1600px] overflow-x-clip bg-[#36CE5D] md:w-[98%] md:rounded-[24px]"
    >
      <div className="relative mx-auto max-w-[1380px] px-0 lg:px-[30px]">
        {/* Top-Right Instructions Card (white cutout on desktop) */}
        <div className="vamtam-clip-mask-bottom z-20 flex flex-col gap-4 bg-white px-5 py-6 md:flex-row md:flex-wrap md:items-center md:justify-between md:rounded-t-[24px] lg:absolute lg:right-[30px] lg:top-0 lg:w-[25.5%] lg:flex-col lg:items-stretch lg:rounded-none lg:px-9 lg:py-6 xl:px-11">
          <h3 className="text-[24px] font-medium leading-[1.25] text-black lg:text-[32px] xl:text-[34px]">
            Know <br className="hidden lg:inline" />
            Your Risks
          </h3>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5 lg:flex-col lg:items-start lg:gap-3">
            {INSTRUCTIONS.map((inst) => (
              <div key={inst.step} className="flex items-center gap-2.5">
                <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#36CE5D] text-sm font-medium text-black">
                  {inst.step}
                </span>
                <span className="text-sm font-medium text-black xl:text-base">
                  {inst.text}
                </span>
              </div>
            ))}
          </div>

          <p className="w-full border-t border-black/10 pt-3.5 text-center text-xs font-medium uppercase tracking-[0.1em] text-black">
            Select Asset Type ⤵
          </p>
        </div>

        {/* Main Interactive Layout */}
        <div className="flex min-h-[320px] flex-col-reverse gap-4 px-5 py-6 md:min-h-[420px] lg:min-h-[620px] lg:flex-row-reverse lg:items-end lg:justify-between lg:px-0 lg:py-0">
          {/* Bottom-Left Asset Type Switcher (2x2 mobile, 4x1 tablet, 2x2 desktop) */}
          <div
            role="tablist"
            aria-label="Select Asset Type"
            className="vamtam-clip-mask-top z-20 grid w-full grid-cols-2 gap-2.5 rounded-[24px] bg-white p-4 md:grid-cols-4 md:p-5 lg:w-[33%] lg:grid-cols-2 lg:rounded-none lg:px-9 lg:py-7 xl:px-11"
          >
            {RISK_ASSET_TABS.map((tab) => {
              const selected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleTabChange(tab.id)}
                  className={`rounded-[24px] px-3 py-3 text-center text-sm font-medium transition-colors sm:text-base cursor-pointer ${
                    selected
                      ? "bg-black text-white"
                      : "bg-[#E9F1F4] text-black hover:bg-black hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Hotspot Image Area */}
          <div className="relative w-full py-1 lg:w-[66%] lg:py-8">
            <div
              className="relative overflow-visible rounded-[24px]"
              onClick={() => setActiveHotspotId(null)}
            >
              <Image
                src={currentTab.image}
                alt={currentTab.alt}
                width={2000}
                height={1116}
                className="aspect-[16/9] w-full rounded-[24px] object-cover shadow-lg"
              />

              {/* Hotspot Dots */}
              {currentTab.hotspots.map((spot) => {
                const isActive = activeHotspotId === spot.id;
                const posStyle: React.CSSProperties = {
                  ...(spot.horizontal === "right"
                    ? { right: `${spot.xPercent}%` }
                    : { left: `${spot.xPercent}%` }),
                  ...(spot.vertical === "bottom"
                    ? { bottom: `${spot.yPercent}%` }
                    : { top: `${spot.yPercent}%` }),
                };

                return (
                  <div
                    key={spot.id}
                    style={posStyle}
                    className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveHotspotId(isActive ? null : spot.id);
                    }}
                  >
                    <button
                      type="button"
                      aria-label={`Inspect ${spot.title}`}
                      aria-expanded={isActive}
                      className={`hotspot-pulse relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#36CE5D] shadow-md transition-transform duration-200 hover:scale-115 cursor-pointer ${
                        isActive ? "scale-125 ring-4 ring-black/20" : ""
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-white" />
                    </button>

                    {/* Desktop Tooltip Popover */}
                    {isActive && (
                      <div
                        className={`hidden lg:block absolute z-40 w-[280px] xl:w-[340px] rounded-[20px] bg-white p-5 xl:p-6 text-left text-black shadow-[0_6px_20px_rgba(0,0,0,0.4)] ${getTooltipPositionClasses(
                          spot
                        )}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <h4 className="mb-2 text-xl font-medium leading-[1.3] text-black xl:text-2xl">
                          {spot.title}
                        </h4>
                        <p className="mb-4 text-sm leading-[1.5] text-black/80">
                          {spot.description}
                        </p>
                        <a href={spot.href} className="btn-primary !px-6 !py-3 !text-sm">
                          Learn More
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile/Tablet Active Hotspot Card */}
            {activeHotspot && (
              <div className="mt-4 rounded-[20px] bg-white p-5 text-black shadow-[0_6px_20px_rgba(0,0,0,0.2)] lg:hidden">
                <h4 className="mb-1.5 text-xl font-medium text-black">
                  {activeHotspot.title}
                </h4>
                <p className="mb-4 text-sm leading-[1.5] text-black/80">
                  {activeHotspot.description}
                </p>
                <a
                  href={activeHotspot.href}
                  className="btn-primary !px-6 !py-3 !text-sm"
                >
                  Learn More
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
