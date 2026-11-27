import React from "react";
import { SERVICE_CENTER_ACTIONS } from "@/data/insuracore";
import {
  ArrowUpRightIcon,
  AutoIdIcon,
  CertificateIcon,
  ClientLoginIcon,
  PayBillIcon,
  PolicyChangeIcon,
  PolicyReviewIcon,
} from "@/components/icons/Icons";

function ActionIcon({
  icon,
}: {
  icon: "login" | "pay" | "id" | "cert" | "review" | "change";
}) {
  switch (icon) {
    case "login":
      return <ClientLoginIcon className="h-9 w-9 text-black" />;
    case "pay":
      return <PayBillIcon className="h-9 w-9 text-black" />;
    case "id":
      return <AutoIdIcon className="h-9 w-9 text-black" />;
    case "cert":
      return <CertificateIcon className="h-9 w-9 text-black" />;
    case "review":
      return <PolicyReviewIcon className="h-9 w-9 text-black" />;
    case "change":
      return <PolicyChangeIcon className="h-9 w-9 text-black" />;
  }
}

export function ServiceCenterSection() {
  return (
    <section
      id="service-center"
      className="mx-auto flex max-w-[1380px] flex-col gap-10 px-5 py-16 lg:px-[30px] lg:py-24"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-[700px] flex-col gap-3">
          <h2 className="text-[28px] font-medium leading-[1.2] text-black lg:text-[46px]">
            Manage Your Policies
          </h2>
          <p className="text-base leading-[1.45] text-black/80">
            Already a client of InsuraCore? Visit our Service Center to make
            requests and manage your insurance.
          </p>
        </div>

        <a href="#free-quote" className="btn-tertiary shrink-0">
          <span>Visit Service Center</span>
          <ArrowUpRightIcon className="h-5 w-5" />
        </a>
      </div>

      {/* 6-Card Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-6">
        {SERVICE_CENTER_ACTIONS.map((action) => (
          <a
            key={action.id}
            href={action.href}
            className="service-card flex flex-col items-start gap-4 rounded-[24px] bg-[#F7F6F4] p-5"
          >
            <div className="inline-flex items-center justify-center rounded-[12px] bg-[#36CE5D] p-3">
              <ActionIcon icon={action.icon} />
            </div>
            <h6 className="text-base font-medium leading-[1.3] text-black">
              {action.label}
            </h6>
          </a>
        ))}
      </div>
    </section>
  );
}
