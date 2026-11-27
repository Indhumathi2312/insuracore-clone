"use client";

import React, { useId, useState } from "react";
import {
  INDUSTRY_TYPES,
  PROPERTY_TYPES,
  QUOTE_CARRIERS,
  VEHICLE_COUNTS,
} from "@/data/insuracore";
import {
  BusinessTeamIcon,
  CarIcon,
  HomeShieldIcon,
} from "@/components/icons/Icons";

type QuoteTab = "auto" | "home" | "biz";

interface TabbedQuoteFormProps {
  compact?: boolean;
}

export function TabbedQuoteForm({ compact = false }: TabbedQuoteFormProps) {
  const uid = useId();
  const [activeTab, setActiveTab] = useState<QuoteTab>("auto");
  const [submittedTab, setSubmittedTab] = useState<QuoteTab | null>(null);
  const [formState, setFormState] = useState({
    fullName: "",
    phone: "",
    email: "",
    zipCode: "",
    vehicles: "",
    propertyType: "",
    companyName: "",
    industry: "",
    currentInsurer: "",
  });

  const handleChange = (field: keyof typeof formState, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (submittedTab) setSubmittedTab(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedTab(activeTab);
  };

  const tabs: { id: QuoteTab; label: string; icon: React.ReactNode }[] = [
    { id: "auto", label: "Auto", icon: <CarIcon className="h-6 w-6" /> },
    { id: "home", label: "Home", icon: <HomeShieldIcon className="h-6 w-6" /> },
    { id: "biz", label: "Biz", icon: <BusinessTeamIcon className="h-6 w-6" /> },
  ];

  const inputClass =
    "w-full min-w-0 max-w-full rounded-[6px] border border-black/10 bg-white px-4 py-3 text-[16px] text-black placeholder:text-black/60 transition-colors hover:border-black focus:border-black focus:bg-[#F7F6F4] focus:outline-none";

  const labelClass =
    "mb-2 block text-[12px] font-medium uppercase tracking-[0.1em] text-black";

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden bg-white">
      {/* 3 Equal Tabs */}
      <div role="tablist" className="grid grid-cols-3">
        {tabs.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveTab(tab.id);
                setSubmittedTab(null);
              }}
              className={`flex flex-col items-center justify-center gap-1.5 py-4 text-sm font-medium transition-colors md:flex-row md:gap-2 md:py-6 md:text-base cursor-pointer ${
                selected
                  ? "bg-white text-black"
                  : "bg-[#E9F1F4] text-black/60 hover:bg-[#dce7eb] hover:text-black"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Body */}
      <form
        onSubmit={handleSubmit}
        className={`flex min-w-0 flex-col gap-5 ${
          compact ? "p-6 lg:p-8" : "p-5 lg:p-[30px]"
        }`}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${uid}-name`} className={labelClass}>
              Full Name
            </label>
            <input
              id={`${uid}-name`}
              type="text"
              required
              value={formState.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${uid}-phone`} className={labelClass}>
              Phone
            </label>
            <input
              id={`${uid}-phone`}
              type="tel"
              required
              value={formState.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${uid}-email`} className={labelClass}>
              Email Address
            </label>
            <input
              id={`${uid}-email`}
              type="email"
              required
              placeholder="your@mail.com"
              value={formState.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${uid}-zip`} className={labelClass}>
              Zip Code
            </label>
            <input
              id={`${uid}-zip`}
              type="text"
              required
              value={formState.zipCode}
              onChange={(e) => handleChange("zipCode", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {activeTab === "auto" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor={`${uid}-vehicles`} className={labelClass}>
                Vehicles to Insure
              </label>
              <select
                id={`${uid}-vehicles`}
                value={formState.vehicles}
                onChange={(e) => handleChange("vehicles", e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {VEHICLE_COUNTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor={`${uid}-insurer-auto`} className={labelClass}>
                Current Insurer
              </label>
              <select
                id={`${uid}-insurer-auto`}
                value={formState.currentInsurer}
                onChange={(e) => handleChange("currentInsurer", e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {QUOTE_CARRIERS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {activeTab === "home" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor={`${uid}-property`} className={labelClass}>
                Property Type
              </label>
              <select
                id={`${uid}-property`}
                value={formState.propertyType}
                onChange={(e) => handleChange("propertyType", e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {PROPERTY_TYPES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor={`${uid}-insurer-home`} className={labelClass}>
                Current Insurer
              </label>
              <select
                id={`${uid}-insurer-home`}
                value={formState.currentInsurer}
                onChange={(e) => handleChange("currentInsurer", e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {QUOTE_CARRIERS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {activeTab === "biz" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor={`${uid}-company`} className={labelClass}>
                Company Name
              </label>
              <input
                id={`${uid}-company`}
                type="text"
                value={formState.companyName}
                onChange={(e) => handleChange("companyName", e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor={`${uid}-industry`} className={labelClass}>
                Industry / Business Type
              </label>
              <select
                id={`${uid}-industry`}
                value={formState.industry}
                onChange={(e) => handleChange("industry", e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {INDUSTRY_TYPES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div>
          <button type="submit" className="btn-primary">
            Get a Free Quote
          </button>
        </div>

        {submittedTab === activeTab && (
          <div className="rounded-[6px] border border-[#36CE5D] bg-[#36CE5D]/15 px-4 py-3 text-sm font-medium text-black">
            Great! We&apos;ve received your information.
          </div>
        )}
      </form>
    </div>
  );
}
