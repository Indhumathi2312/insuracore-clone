import React from "react";
import Image from "next/image";
import { NEWS_ARTICLES } from "@/data/insuracore";
import { ArrowUpRightIcon } from "@/components/icons/Icons";

export function NewsSection() {
  return (
    <section
      id="news"
      className="mx-auto flex max-w-[1380px] flex-col gap-10 px-5 pt-16 lg:px-[30px] lg:pt-24"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[28px] font-medium leading-[1.2] text-black lg:text-[46px]">
          News &amp; Resources
        </h2>

        <a href="#free-quote" className="btn-tertiary">
          <span>Read All</span>
          <ArrowUpRightIcon className="h-5 w-5" />
        </a>
      </div>

      {/* 3-Column Articles Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {NEWS_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] border border-black/10 border-b-4 border-b-[#F7F6F4] bg-[#F7F6F4] p-6 transition-colors duration-200 hover:border-b-[#36CE5D]"
          >
            <div className="flex flex-col gap-5">
              <a href={article.href} className="block overflow-hidden rounded-[12px]">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full rounded-[12px] object-cover transition-transform duration-500 hover:scale-105"
                />
              </a>

              <div className="flex flex-col gap-2.5">
                <h5 className="text-xl font-medium leading-[1.4] text-black">
                  <a href={article.href} className="hover:underline">
                    {article.title}
                  </a>
                </h5>
                <p className="text-base leading-[1.45] text-black/80">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div>
              <a href={article.href} className="btn-tertiary">
                <span>Read Story</span>
                <ArrowUpRightIcon className="h-5 w-5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
