import { useState } from "react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { LinksAccordionSection } from "@/components/landing/LinksAccordionSection";
import { FavoritesSection } from "@/components/landing/FavoritesSection";
import { ShiftCalendarSection } from "@/components/landing/ShiftCalendarSection";
import { WeeklyScaleWidget } from "@/components/landing/WeeklyScaleWidget";
import { NewsFeed } from "@/components/landing/NewsFeed";

import { AnnouncementPopup } from "@/components/AnnouncementPopup";
import { FeedbackModal } from "@/components/landing/FeedbackModal";
import { hasLocalAnalyticsConsent } from "@/lib/consent";

const Index = () => {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const handleLinkClick = (linkName: string) => {
    if (!hasLocalAnalyticsConsent()) return;

    try {
      const currentData = JSON.parse(localStorage.getItem('axys_link_clicks') || '{}');
      currentData[linkName] = (currentData[linkName] || 0) + 1;
      localStorage.setItem('axys_link_clicks', JSON.stringify(currentData));
      window.dispatchEvent(new Event("storage"));
    } catch (e) {
      console.error('Failed to track click:', e);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/40 via-[#050505] to-[#050505] pointer-events-none" />
      <AnnouncementPopup />
      <FeedbackModal />

      <Navigation />

      <main id="conteudo-principal" className="relative pt-24 px-4 pb-12 max-w-xl lg:max-w-5xl mx-auto w-full flex flex-col gap-6">

        <div className="flex flex-col items-center mb-4">
          <div className="h-1 w-12 bg-cyan-500/50 rounded-full mb-4" aria-hidden="true"></div>
          <h1 className="text-2xl font-bold text-white tracking-widest uppercase glow-text">
            Painel Tático
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-mono mt-1">
            Sistema Integrado v2.0
          </p>
        </div>

        <WeeklyScaleWidget />

        <FavoritesSection onLinkClick={handleLinkClick} />

        <LinksAccordionSection
          openAccordion={openAccordion}
          toggleAccordion={toggleAccordion}
        />

        <ShiftCalendarSection />


        <NewsFeed />

      </main>

      <Footer />
    </div>
  );
};

export default Index;
