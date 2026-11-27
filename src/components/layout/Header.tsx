"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import {
  HEADER_NAV,
  PHONE_DISPLAY,
  PHONE_HREF,
  COVERAGE_OPTIONS,
  FAQ_ITEMS,
  NEWS_ARTICLES,
} from "@/data/insuracore";
import {
  ChevronDownIcon,
  PhoneIcon,
  SearchIcon,
} from "@/components/icons/Icons";

export function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchResults = searchQuery.trim()
    ? [
        ...COVERAGE_OPTIONS.filter(
          (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase())
        ).map((item) => ({
          title: item.title,
          category: "Coverage",
          href: item.href,
        })),
        ...NEWS_ARTICLES.filter(
          (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
        ).map((item) => ({
          title: item.title,
          category: "News & Resources",
          href: item.href,
        })),
        ...FAQ_ITEMS.filter(
          (item) =>
            item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.answer.toLowerCase().includes(searchQuery.toLowerCase())
        ).map((item) => ({
          title: item.question,
          category: "FAQ",
          href: "#faq",
        })),
      ]
    : [];

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full max-w-full overflow-x-clip transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
            : "bg-white"
        }`}
      >
        <div
          ref={navRef}
          className="mx-auto flex w-full max-w-[1380px] min-w-0 items-center justify-between gap-2 px-4 py-2.5 sm:px-5 lg:px-[30px]"
        >
          {/* Logo */}
          <Link
            href="#hero"
            className="flex shrink-0 items-center"
            aria-label="InsuraCore Home"
          >
            <Image
              src="/images/Logo.svg"
              alt="InsuraCore"
              width={160}
              height={32}
              priority
              className="h-7 w-auto sm:h-8"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {HEADER_NAV.map((item) => {
              const hasDropdown = Boolean(item.items?.length);
              const isOpen = openDropdown === item.label;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <a
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-2.5 text-[14px] font-semibold leading-[1.2] transition-colors xl:px-3.5 xl:py-3 xl:text-[15px] ${
                        isOpen
                          ? "bg-[#F7F6F4] text-black"
                          : "text-black hover:bg-[#F7F6F4]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDownIcon
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </a>
                  </div>

                  {hasDropdown && isOpen && (
                    <div className="absolute left-0 top-full z-50 min-w-[230px] pt-1.5">
                      <div className="rounded-2xl border border-black/10 bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
                        {item.items?.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-xl px-3.5 py-2.5 text-[15px] font-semibold leading-[1.2] text-black transition-colors hover:bg-[#F7F6F4]"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="flex h-9 w-9 items-center justify-center rounded-full text-black transition-colors hover:bg-[#F7F6F4] xl:h-10 xl:w-10 cursor-pointer"
            >
              <SearchIcon className="h-[19px] w-[19px]" />
            </button>

            <a
              href={PHONE_HREF}
              className="btn-pill-ice hidden whitespace-nowrap md:inline-flex !px-3.5 !py-2.5 !text-[13px] lg:!text-[14px] xl:!px-5 xl:!py-3 xl:!text-[15px]"
            >
              <PhoneIcon className="h-4 w-4 text-[#36CE5D] xl:h-5 xl:w-5" />
              <span>{PHONE_DISPLAY}</span>
            </a>

            <a
              href="#free-quote"
              className="btn-primary hidden whitespace-nowrap md:inline-flex !px-4 !py-2.5 !text-[13px] lg:!text-[14px] xl:!px-6 xl:!py-3.5 xl:!text-[15px]"
            >
              Get a Free Quote
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#F7F6F4] text-black lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-black/10 bg-white px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-3">
              {HEADER_NAV.map((item) => (
                <div key={item.label} className="border-b border-black/10 pb-3">
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-base font-semibold text-black"
                  >
                    {item.label}
                  </a>
                  {item.items && (
                    <div className="mt-1.5 flex flex-wrap gap-2 pl-2">
                      {item.items.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg bg-[#F7F6F4] px-3 py-1.5 text-sm font-medium text-black/80 hover:text-black"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={PHONE_HREF}
                  className="btn-pill-ice w-full justify-center"
                >
                  <PhoneIcon className="h-5 w-5 text-[#36CE5D]" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
                <a
                  href="#free-quote"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Get a Free Quote
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-black/10 pb-4">
              <SearchIcon className="h-5 w-5 text-black/60" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coverage, articles, or FAQs..."
                className="w-full bg-transparent text-base text-black placeholder:text-black/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1.5 text-black/60 hover:bg-[#F7F6F4] hover:text-black cursor-pointer"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 max-h-80 overflow-y-auto">
              {!searchQuery.trim() ? (
                <p className="py-4 text-sm text-black/60">
                  Try searching for &ldquo;Auto&rdquo;, &ldquo;Home&rdquo;,
                  &ldquo;Flood&rdquo;, &ldquo;Cyber&rdquo;, or &ldquo;Umbrella&rdquo;.
                </p>
              ) : searchResults.length > 0 ? (
                <ul className="space-y-2">
                  {searchResults.map((res, i) => (
                    <li key={`${res.title}-${i}`}>
                      <a
                        href={res.href}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#F7F6F4]"
                      >
                        <span className="font-medium text-black">{res.title}</span>
                        <span className="rounded-full bg-[#E9F1F4] px-3 py-1 text-xs font-medium text-black/70">
                          {res.category}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-4 text-sm text-black/60">
                  No matching results found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
