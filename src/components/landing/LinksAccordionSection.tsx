import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { operationalLinks, administrativeLinks, trafficLinks, SiteLink } from "@/config/links";
import { ChevronDown } from "lucide-react";
import { RadioContactsModal } from "@/components/landing/RadioContactsModal";

interface LinksAccordionSectionProps {
  openAccordion: string | null;
  toggleAccordion: (id: string) => void;
}

const trackClick = (linkName: string) => {
  try {
    const currentData = JSON.parse(localStorage.getItem('axys_link_clicks') || '{}');
    currentData[linkName] = (currentData[linkName] || 0) + 1;
    localStorage.setItem('axys_link_clicks', JSON.stringify(currentData));
  } catch (e) { console.error(e); }
};

const getLinkUrl = (link: SiteLink) => {
  if (typeof window === 'undefined' || !navigator) return link.url;

  const userAgent = navigator.userAgent || (navigator as any).vendor || (window as any).opera;
  const isAndroid = /android/i.test(userAgent);
  const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream;

  if (isAndroid && link.androidUrl) return link.androidUrl;
  if (isIOS && link.iosUrl) return link.iosUrl;

  return link.url;
};

// Componente de Botão com Visual "Tech"
const LinkButton = ({ link, className }: { link: SiteLink; className: string }) => {
  return (
    <Button
      className={`
        relative group overflow-hidden
        h-auto min-h-[72px] w-full
        flex flex-col items-start justify-center 
        px-5 py-3
        bg-[#0f0f0f] hover:bg-[#1a1a1a]
        border border-white/5 hover:border-white/20
        rounded-xl transition-all duration-300
        active:scale-[0.98]
        ${className}
      `}
      asChild
      onClick={() => trackClick(link.name)}
    >
      <a href={getLinkUrl(link)} target="_blank" rel="noopener noreferrer">
        {/* Efeito de brilho lateral */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        <span className="font-bold text-sm text-slate-100 mb-1 tracking-wide group-hover:text-white transition-colors">
          {link.name}
        </span>
        <span className="text-[10px] text-slate-500 font-mono leading-tight group-hover:text-slate-400">
          {link.description}
        </span>
      </a>
    </Button>
  );
};

export const LinksAccordionSection = ({ openAccordion, toggleAccordion }: LinksAccordionSectionProps) => {
  const [linksData, setLinksData] = useState({
    operacional: operationalLinks,
    administrativo: administrativeLinks,
    transito: trafficLinks
  });

  useEffect(() => {
    const loadLinks = () => {
      const storedLinks = localStorage.getItem('qaphub_custom_links');
      if (storedLinks) {
        try {
          const parsed = JSON.parse(storedLinks);
          setLinksData({
            operacional: parsed.operacional || operationalLinks,
            administrativo: parsed.administrativo || administrativeLinks,
            transito: parsed.transito || trafficLinks
          });
        } catch (e) {
          console.error('Error parsing custom links', e);
        }
      }
    };

    loadLinks();
    window.addEventListener('storage', loadLinks);
    return () => window.removeEventListener('storage', loadLinks);
  }, []);

  // Função para renderizar cada categoria com estilo unificado
  const renderCategory = (id: string, title: string, colorClass: string, links: SiteLink[]) => (
    <Collapsible key={id} open={openAccordion === id} onOpenChange={() => toggleAccordion(id)} className="w-full">
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className={`
            w-full justify-between h-16 px-6
            bg-[#0a0a0a] hover:bg-[#111]
            border border-white/5 rounded-2xl
            group transition-all duration-300
            ${openAccordion === id ? 'border-white/10 bg-[#111]' : ''}
          `}
        >
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${colorClass} shadow-[0_0_10px_currentColor]`} />
            <span className="text-sm font-bold tracking-widest text-slate-200 group-hover:text-white">
              {title}
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${openAccordion === id ? 'rotate-180 text-white' : ''}`}
          />
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="pt-2 px-1 pb-4 animate-accordion-down">
        <div className="grid grid-cols-1 gap-2 mt-2">
          {links.map((link) => (
            <React.Fragment key={link.name}>
              <LinkButton link={link} className="" />
              {id === 'administrativo' && link.name === 'SVG' && (
                <RadioContactsModal />
              )}
            </React.Fragment>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );

  return (
    <div className="w-full flex flex-col gap-3">
      {renderCategory('operacional', 'OPERACIONAL', 'bg-blue-500 text-blue-500', linksData.operacional)}
      {renderCategory('administrativo', 'ADMINISTRATIVO', 'bg-emerald-500 text-emerald-500', linksData.administrativo)}
      {renderCategory('transito', 'TRÂNSITO', 'bg-orange-500 text-orange-500', linksData.transito)}
    </div>
  );
};
