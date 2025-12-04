import { useState } from "react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { LinksAccordionSection } from "@/components/landing/LinksAccordionSection";
import { DeltaAzulSection } from "@/components/landing/DeltaAzulSection";
import { InstallPrompt } from "@/components/landing/InstallPrompt";
import DemoAnimation from "@/components/landing/DemoAnimation";
import { FavoritesSection } from "@/components/landing/FavoritesSection";

const Index = () => {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-gray-900">
      <Navigation />
      <InstallPrompt />
      
      <main className="pt-16">
        <HeroSection scrollToSection={scrollToSection} />
        <FavoritesSection />
        <LinksAccordionSection 
          openAccordion={openAccordion}
          toggleAccordion={toggleAccordion}
        />
        <DemoAnimation />
        <DeltaAzulSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
