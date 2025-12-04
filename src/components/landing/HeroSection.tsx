import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void;
}

export const HeroSection = ({ scrollToSection }: HeroSectionProps) => {
  return (
    <section id="hero" className="py-20 md:py-32 px-4 scroll-mt-20">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight balanced-title">
          Axys: De Policial para Policial.
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Plataforma desenvolvida para as necessidades da linha de frente, feita para centralizar 
          seus acessos e agilizar seus registros. Tudo o que você precisa para o serviço, na palma 
          da sua mão.
        </p>
        <Button 
          size="lg" 
          className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-700 text-white px-8 py-6 rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl text-lg group"
          onClick={() => scrollToSection('links-accordion')}
        >
          Ver Ferramentas 
          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </section>
  );
};
