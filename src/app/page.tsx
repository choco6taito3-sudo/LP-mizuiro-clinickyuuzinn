import { AppealSection } from "@/components/AppealSection";
import { ConditionsSection } from "@/components/ConditionsSection";
import { ContactSection } from "@/components/ContactSection";
import { DailyFlowSection } from "@/components/DailyFlowSection";
import { Hero } from "@/components/Hero";
import { JobTypesSection } from "@/components/JobTypesSection";

export default function HomePage() {
  return (
    <div className="space-y-12 md:space-y-16">
      <Hero />
      <div className="section-divider" />
      <JobTypesSection />
      <div className="section-divider" />
      <AppealSection />
      <div className="section-divider" />
      <DailyFlowSection />
      <div className="section-divider" />
      <ConditionsSection />
      <div className="section-divider" />
      <ContactSection />
    </div>
  );
}
