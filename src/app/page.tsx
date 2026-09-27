import { BlogSection } from "@/components/sections/Blog";
import { CarShowcase } from "@/components/sections/CarShowcase";
import { CASSection, ImpactStats } from "@/components/sections/CAS";
import { ContactSection } from "@/components/sections/Contact";
import { EngineeringSection } from "@/components/sections/Engineering";
import { GoalsSection } from "@/components/sections/Goals";
import { Hero } from "@/components/sections/Hero";
import { JourneyTimeline } from "@/components/sections/Journey";
import { MissionSection, WhySection } from "@/components/sections/Mission";
import { SponsorsSection } from "@/components/sections/Sponsors";
import { TeamSection } from "@/components/sections/Team";
import { VietnamSection } from "@/components/sections/Vietnam";

export default function Home() {
  return (
    <>
      <Hero />
      <MissionSection />
      <WhySection />
      <VietnamSection />
      <JourneyTimeline />
      <CarShowcase />
      <EngineeringSection />
      <TeamSection />
      <CASSection />
      <ImpactStats />
      <BlogSection />
      <SponsorsSection />
      <GoalsSection />
      <ContactSection />
    </>
  );
}
