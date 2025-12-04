import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ArrowRight } from "lucide-react";
import { operationalLinks, administrativeLinks, trafficLinks, SiteLink } from "@/config/links";

interface LinksAccordionSectionProps {
  openAccordion: string | null;
  toggleAccordion: (id: string) => void;
}

// 1. Rastreamento de cliques para os "Favoritos"
const trackClick = (linkName: string) => {
  try {
    const currentData = JSON.parse(localStorage.getItem('axys_link_clicks') || '{}');
    currentData[linkName] = (currentData[linkName] || 0) + 1;
    localStorage.setItem('axys_link_clicks', JSON.stringify(currentData));
  } catch (e) {
    console.error("Erro ao salvar favorito", e);
  }
};

// 2. Lógica de Link Inteligente (Android Intent vs iOS Universal Link)
const getLinkUrl = (link: SiteLink) => {
  // Verificação de segurança para rodar apenas no navegador
  if (typeof window === 'undefined' || !navigator) return link.url;

  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  const isAndroid = /android/i.test(userAgent);
  
  // --- CASO ANDROID ---
  if (isAndroid) {
    // Se for o link do Delta Azul, força o app do ChatGPT
    if (link.name === "DELTA AZUL" || link.name === "Delta Azul") {
      const originalUrl = link.url;
      // Remove o protocolo para montar o esquema do intent corretamente
      const urlParts = originalUrl.replace('https://', '');
      
      // Estrutura do Intent Android:
      // Tenta abrir o pacote 'com.openai.chatgpt'.
      // Se falhar, usa o 'browser_fallback_url' para abrir no Chrome.
      return `intent://${urlParts}#Intent;scheme=https;package=com.openai.chatgpt;S.browser_fallback_url=${originalUrl};end`;
    }
  }

  // --- CASO IPHONE (iOS) E DESKTOP ---
  // O iOS lida automaticamente com Universal Links. Se o app estiver instalado, ele abre.
  return link.url;
};

// 3. Componente de Botão Otimizado (Mobile + Link Inteligente)
const LinkButton = ({ link, className }: { link: SiteLink; className: string }) => {
  return (
    <Button 
      // Classes para garantir que o texto não quebre o layout no mobile
      className={`h-auto min-h-[84px] py-4 px-3 flex-col items-start justify-center text-left leading-tight whitespace-normal w-full ${className}`}
      asChild 
      onClick={() => trackClick(link.name)}
    >
      <a 
        href={getLinkUrl(link)} // Usa a URL inteligente
        target="_blank" 
        rel="noopener noreferrer" 
        className="w-full"
      >
        <span className="font-semibold text-sm w-full break-words block mb-1">
          {link.name}
        </span>
        <span className="text-xs opacity-90 w-full break-words whitespace-normal block leading-snug">
          {link.description}
        </span>
      </a>
    </Button>
  );
};

export const LinksAccordionSection = ({ openAccordion, toggleAccordion }: LinksAccordionSectionProps) => {
  // Estilo base dos botões (Dark Mode)
  const buttonBaseClasses = "text-white transition-all duration-300 transform hover:shadow-lg hover:-translate-y-0.5";

  return (
    <section id="links-accordion" className="py-8 px-4 bg-gray-950">
      <div className="container mx-auto max-w-4xl">
        
        {/* Acordeões de Categorias */}
        <div className="space-y-4">
          
          {/* OPERACIONAL */}
          <Collapsible open={openAccordion === 'operacional'} onOpenChange={() => toggleAccordion('operacional')}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="w-full justify-between p-6 text-lg font-semibold bg-slate-900 hover:bg-slate-800 border-blue-900/50 text-blue-400 transition-all duration-200">
                <span>[+] OPERACIONAL</span>
                <ArrowRight className={`h-5 w-5 transition-transform duration-200 ${openAccordion === 'operacional' ? 'rotate-90' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 p-4 bg-slate-900/50 rounded-lg border border-blue-900/30">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {operationalLinks.map((link) => (
                  <LinkButton 
                    key={link.name} 
                    link={link} 
                    className={`${buttonBaseClasses} bg-blue-600 hover:bg-blue-700`} 
                  />
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* ADMINISTRATIVO */}
          <Collapsible open={openAccordion === 'administrativo'} onOpenChange={() => toggleAccordion('administrativo')}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="w-full justify-between p-6 text-lg font-semibold bg-slate-900 hover:bg-slate-800 border-green-900/50 text-green-400 transition-all duration-200">
                <span>[+] ADMINISTRATIVO</span>
                <ArrowRight className={`h-5 w-5 transition-transform duration-200 ${openAccordion === 'administrativo' ? 'rotate-90' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 p-4 bg-slate-900/50 rounded-lg border border-green-900/30">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {administrativeLinks.map((link) => (
                  <LinkButton 
                    key={link.name} 
                    link={link} 
                    className={`${buttonBaseClasses} bg-green-600 hover:bg-green-700`} 
                  />
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* TRÂNSITO */}
          <Collapsible open={openAccordion === 'transito'} onOpenChange={() => toggleAccordion('transito')}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className="w-full justify-between p-6 text-lg font-semibold bg-slate-900 hover:bg-slate-800 border-orange-900/50 text-orange-400 transition-all duration-200">
                <span>[+] TRÂNSITO</span>
                <ArrowRight className={`h-5 w-5 transition-transform duration-200 ${openAccordion === 'transito' ? 'rotate-90' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 p-4 bg-slate-900/50 rounded-lg border border-orange-900/30">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trafficLinks.map((link) => (
                  <LinkButton 
                    key={link.name} 
                    link={link} 
                    className={`${buttonBaseClasses} bg-orange-600 hover:bg-orange-700`} 
                  />
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>

        </div>
      </div>
    </section>
  );
};
