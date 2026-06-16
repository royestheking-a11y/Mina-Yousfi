import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CareerJourney } from "@/components/sections/CareerJourney";
import { GrowthStories } from "@/components/sections/GrowthStories";
import { BrandGallery } from "@/components/sections/BrandGallery";
import { CampaignShowcase } from "@/components/sections/CampaignShowcase";
import { Skills } from "@/components/sections/Skills";
import { LuxuryNumbers } from "@/components/sections/LuxuryNumbers";
import { BrandsWall } from "@/components/sections/BrandsWall";
import { Education } from "@/components/sections/Education";
import { Vision } from "@/components/sections/Vision";
import { Contact } from "@/components/sections/Contact";
import { MIAAssistant } from "@/components/MIAAssistant";

export default function Home() {
  return (
    <main className="relative bg-luxury-black text-primary overflow-hidden min-h-screen">
      <HeroSection />
      <AboutSection />
      <BrandsWall />
      <CareerJourney />
      <GrowthStories />
      <BrandGallery />
      <CampaignShowcase />
      <Skills />
      <LuxuryNumbers />
      <Education />
      <Vision />
      <Contact />
      <MIAAssistant />

      {/* Footer */}
      <footer className="py-8 text-center border-t border-gold/10 bg-[#0a0a0a] px-4">
        <p className="text-[#F8F6F2]/40 text-[10px] md:text-sm uppercase tracking-widest">
          © {new Date().getFullYear()} Mina Yousfi<span className="hidden sm:inline">. All Rights Reserved.</span>
        </p>
      </footer>
    </main>
  );
}
