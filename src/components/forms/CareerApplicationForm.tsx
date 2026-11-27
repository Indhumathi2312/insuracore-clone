"use client";

import React, { useId, useState } from "react";

export function CareerApplicationForm() {
  const uid = useId();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    coverLetter: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const labelClass =
    "mb-2 block text-[12px] font-medium uppercase tracking-[0.1em] text-black";
  const inputClass =
    "w-full min-w-0 max-w-full rounded-[6px] border border-black/10 bg-white px-4 py-3 text-[16px] text-black placeholder:text-black/60 transition-colors hover:border-black focus:border-black focus:bg-[#F7F6F4] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full min-w-0 max-w-full flex-col gap-5 overflow-hidden bg-white p-5 lg:p-[30px]"
    >
      {/* Row 1: First Name & Last Name */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${uid}-first`} className={labelClass}>
            First Name
          </label>
          <input
            id={`${uid}-first`}
            type="text"
            required
            value={formData.firstName}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, firstName: e.target.value }));
              if (submitted) setSubmitted(false);
            }}
            className={inputClass}
          />
        </div>

        <div className="min-w-0">
          <label htmlFor={`${uid}-last`} className={labelClass}>
            Last Name
          </label>
          <input
            id={`${uid}-last`}
            type="text"
            required
            value={formData.lastName}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, lastName: e.target.value }));
              if (submitted) setSubmitted(false);
            }}
            className={inputClass}
          />
        </div>
      </div>

      {/* Row 2: Email Address & Phone */}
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
            value={formData.email}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, email: e.target.value }));
              if (submitted) setSubmitted(false);
            }}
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
            value={formData.phone}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, phone: e.target.value }));
              if (submitted) setSubmitted(false);
            }}
            className={inputClass}
          />
        </div>
      </div>

      {/* Row 3: Attach Resume */}
      <div className="min-w-0">
        <label htmlFor={`${uid}-resume`} className={labelClass}>
          Attach Resume
        </label>
        <input
          id={`${uid}-resume`}
          type="file"
          accept=".jpg,.png,.pdf,.zip"
          required
          className={`${inputClass} overflow-hidden text-ellipsis file:mr-2.5 file:rounded-[3px] file:border file:border-[#767676] file:bg-[#EFEFEF] file:px-2 file:py-0.5 file:text-[13px] file:font-normal file:text-black hover:file:bg-[#E5E5E5]`}
        />
      </div>

      {/* Row 4: Cover Letter */}
      <div className="min-w-0">
        <label htmlFor={`${uid}-cover`} className={labelClass}>
          Cover letter
        </label>
        <textarea
          id={`${uid}-cover`}
          rows={4}
          placeholder="Type here"
          value={formData.coverLetter}
          onChange={(e) => {
            setFormData((prev) => ({ ...prev, coverLetter: e.target.value }));
            if (submitted) setSubmitted(false);
          }}
          className={`${inputClass} resize-y placeholder:text-black/45`}
        />
      </div>

      {/* Submit Button */}
      <div>
        <button type="submit" className="btn-primary">
          Submit
        </button>
      </div>

      {submitted && (
        <div className="rounded-[6px] border border-[#36CE5D] bg-[#36CE5D]/15 px-4 py-3 text-sm font-medium text-black">
          Great! We&apos;ve received your information.
        </div>
      )}
    </form>
  );
}
