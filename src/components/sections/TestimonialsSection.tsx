"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/insuracore";
import { GoogleLogoIcon, StarIcon } from "@/components/icons/Icons";

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(startIndex + offset) % TESTIMONIALS.length]
  );

  return (
    <section className="mx-auto flex max-w-[1380px] flex-col gap-8 px-5 py-16 lg:flex-row lg:items-center lg:px-[30px] lg:py-24">
      {/* Left 24% Google Rating Summary */}
      <div className="flex w-full shrink-0 flex-col gap-4 lg:w-[24%]">
        <h3 className="text-[24px] font-medium leading-[1.3] text-black lg:text-[34px]">
          Trusted by Locals
        </h3>

        <div className="flex items-center gap-3.5">
          <GoogleLogoIcon className="h-11 w-11 shrink-0" />
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-3.5 w-3.5 text-black" />
              ))}
            </div>
            <h6 className="text-[15px] font-semibold text-black">
              4.9 out of 5
            </h6>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black/70 transition-colors hover:border-black hover:bg-[#F7F6F4] hover:text-black cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black/70 transition-colors hover:border-black hover:bg-[#F7F6F4] hover:text-black cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="ml-2 flex items-center gap-1.5">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  startIndex === idx
                    ? "w-6 bg-[#36CE5D]"
                    : "w-2 bg-black/20 hover:bg-black/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Responsive Carousel (1-up mobile, 2-up tablet, 3-up desktop) */}
      <div className="grid flex-1 grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleTestimonials.map((item, idx) => (
          <div
            key={`${item.author}-${idx}`}
            className={`${
              idx === 1 ? "hidden md:flex" : idx === 2 ? "hidden lg:flex" : "flex"
            } flex-col justify-between gap-8 rounded-[24px] bg-[#F7F6F4] p-6 lg:p-8`}
          >
            <p className="text-lg font-medium leading-[1.45] text-black lg:text-xl">
              {item.quote}
            </p>

            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <h6 className="text-xs font-medium uppercase tracking-[0.1em] text-black">
                  {item.author}
                </h6>
                <div className="flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <StarIcon
                      key={starIdx}
                      className="h-3.5 w-3.5 text-[#36CE5D]"
                    />
                  ))}
                </div>
              </div>

              <Image
                src={item.avatar}
                alt={item.author}
                width={50}
                height={50}
                className="h-[50px] w-[50px] rounded-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
