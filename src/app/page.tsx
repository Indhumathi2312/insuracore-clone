import { HeroSection } from "@/components/sections/HeroSection";
import { CarrierTrustSection } from "@/components/sections/CarrierTrustSection";
import { CoverageOptionsSection } from "@/components/sections/CoverageOptionsSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { AdvisorSection } from "@/components/sections/AdvisorSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { RiskHotspotsSection } from "@/components/sections/RiskHotspotsSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { ServiceCenterSection } from "@/components/sections/ServiceCenterSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { PreFooterFormsSection } from "@/components/sections/PreFooterFormsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CarrierTrustSection />
      <CoverageOptionsSection />
      <StatsSection />
      <AdvisorSection />
      <ProcessSection />
      <QuoteSection />
      <TestimonialsSection />
      <RiskHotspotsSection />
      <NewsSection />
      <ServiceCenterSection />
      <FaqSection />
      <PreFooterFormsSection />
    </>
  );
}
