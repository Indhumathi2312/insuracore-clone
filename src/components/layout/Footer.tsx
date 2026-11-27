import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FOOTER_COLUMNS,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/data/insuracore";
import {
  AboutHeartShieldIcon,
  ArrowUpRightIcon,
  BusinessTeamIcon,
  DocumentIcon,
  HomeShieldIcon,
  PhoneIcon,
} from "@/components/icons/Icons";

function FooterCategoryIcon({
  icon,
}: {
  icon: "personal" | "business" | "claims" | "about";
}) {
  switch (icon) {
    case "personal":
      return <HomeShieldIcon className="h-8 w-8 text-black" />;
    case "business":
      return <BusinessTeamIcon className="h-8 w-8 text-black" />;
    case "claims":
      return <DocumentIcon className="h-8 w-8 text-black" />;
    case "about":
      return <AboutHeartShieldIcon className="h-8 w-8 text-black" />;
  }
}

export function Footer() {
  return (
    <footer id="footer" className="mx-auto w-full max-w-[1600px] overflow-x-clip md:w-[98%]">
      {/* Top Green Category Strip (hidden on mobile; icons shown inside dark columns below) */}
      <div className="rounded-t-[24px] bg-[#36CE5D]">
        <div className="mx-auto hidden max-w-[1380px] grid-cols-2 gap-4 px-5 py-3 md:grid md:grid-cols-4 lg:gap-[30px] lg:px-[30px]">
          {FOOTER_COLUMNS.map((col) => (
            <a
              key={col.title}
              href={col.links[0]?.href || "#coverage"}
              className="group inline-flex flex-col items-start gap-2.5 self-start rounded-xl px-3.5 py-4 transition-colors duration-200 hover:bg-white/30"
            >
              <FooterCategoryIcon icon={col.icon} />
              <span className="text-xl font-medium leading-[1.4] text-black">
                {col.title}
              </span>
            </a>
          ))}
        </div>

        {/* Deep Dark Green / Charcoal Band */}
        <div className="rounded-t-[24px] bg-black/60 pt-4 text-white">
          {/* 4-column Links Grid */}
          <div className="mx-auto grid max-w-[1380px] grid-cols-2 gap-8 px-5 py-8 md:grid-cols-4 lg:px-[30px]">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <a
                  href={col.links[0]?.href || "#coverage"}
                  className="inline-flex flex-col items-start gap-2 self-start md:hidden"
                >
                  <span className="text-[#36CE5D]">
                    <FooterCategoryIcon icon={col.icon} />
                  </span>
                </a>
                <h5 className="text-xl font-medium text-[#36CE5D]">
                  {col.title}
                </h5>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block py-0.5 text-[15px] font-semibold text-white transition-colors hover:text-[#36CE5D]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Logo + Phone + CTA Row */}
          <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-5 py-6 md:flex-row md:items-center lg:px-[30px]">
            <Link href="#hero" aria-label="InsuraCore Home">
              <Image
                src="/images/logo-white.svg"
                alt="InsuraCore"
                width={160}
                height={32}
                className="h-8 w-auto"
              />
            </Link>

            <div className="flex w-full flex-col items-stretch gap-3 md:w-auto md:flex-row md:items-center md:gap-4">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 px-7 py-3.5 text-base font-medium text-white transition-colors hover:border-black hover:bg-black"
              >
                <PhoneIcon className="h-6 w-6 text-[#36CE5D]" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a href="#free-quote" className="btn-primary justify-center">
                Get a Free Quote
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="mx-auto max-w-[1380px] px-5 lg:px-[30px]">
            <hr className="border-t border-white/30" />
          </div>

          {/* Location + Social Row */}
          <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-5 px-5 py-6 md:flex-row md:items-center lg:px-[30px]">
            <div className="flex flex-col items-start gap-2.5 text-sm text-[#F7F6F4] md:flex-row md:flex-wrap md:items-center md:gap-4">
              <span>New York City</span>
              <span className="hidden text-white/30 md:inline">●</span>
              <a
                href="#free-quote"
                className="inline-flex items-center gap-1.5 border-b border-[#36CE5D] pb-0.5 text-sm font-medium text-white transition-all hover:gap-3 hover:text-[#36CE5D]"
              >
                <span>32 Broadway, Suite 1400, New York, NY 10004</span>
                <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-[#36CE5D]" />
              </a>
            </div>

            <div className="flex items-center gap-1">
              {[
                {
                  name: "Instagram",
                  href: "#footer",
                  svg: (
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                  ),
                  viewBox: "0 0 448 512",
                },
                {
                  name: "X",
                  href: "#footer",
                  svg: (
                    <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                  ),
                  viewBox: "0 0 512 512",
                },
                {
                  name: "Facebook",
                  href: "#footer",
                  svg: (
                    <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                  ),
                  viewBox: "0 0 320 512",
                },
                {
                  name: "LinkedIn",
                  href: "#footer",
                  svg: (
                    <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
                  ),
                  viewBox: "0 0 448 512",
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#36CE5D] transition-colors hover:bg-black/20 hover:text-white"
                >
                  <svg
                    className="h-[18px] w-[18px]"
                    viewBox={social.viewBox}
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {social.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Bottom White Legal Band */}
          <div className="rounded-t-[24px] bg-white text-black">
            <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-5 py-5 lg:px-[30px]">
              <p className="text-sm text-black/60">
                © 2026 InsuraCore. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm font-medium text-black/60">
                <a href="#footer" className="transition-colors hover:text-black">
                  Terms of Service
                </a>
                <a href="#footer" className="transition-colors hover:text-black">
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
