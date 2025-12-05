import { useState } from "react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";
import { LinksAccordionSection } from "@/components/landing/LinksAccordionSection";
import { FavoritesSection } from "@/components/landing/FavoritesSection";

const Index = () => {
  // Mantém o estado para controlar os acordeões
  const [openAccordion, setOpenAccordion] = useState<string | null>("operacional");

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Cabeçalho Fixo Minimalista */}
      <Navigation />
      
      <main className="flex-grow pt-20 px-4 pb-8 max-w-lg mx-auto w-full animate-fade-in">
        
        {/* Título Discreto do Painel */}
        <div className="mb-6 mt-2 pl-1">
          <h1 className="text-xl font-bold text-white tracking-wide">
            Painel Tático
          </h1>
          <p className="text-xs text-slate-400">Acesso rápido aos sistemas.</p>
        </div>

        {/* 1. Seção de Favoritos (Aparece automaticamente com o uso) */}
        <FavoritesSection />
        
        {/* 2. Listas de Links (Principal) */}
        <div className="mt-4">
          <LinksAccordionSection 
            openAccordion={openAccordion}
            toggleAccordion={toggleAccordion}
          />
        </div>

      </main>

      {/* Rodapé Minimalista */}
      <Footer />
    </div>
  );
};

export default Index;
