import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { operationalLinks, administrativeLinks, trafficLinks, certidoesLinks, SiteLink } from "@/config/links";
import { ChevronDown } from "lucide-react";
import { RadioContactsModal } from "@/components/landing/RadioContactsModal";
import { ChecklistOperacional } from "@/components/landing/ChecklistOperacional";
import { hasLocalAnalyticsConsent } from "@/lib/consent";

interface LinksAccordionSectionProps {
  openAccordion: string | null;
  toggleAccordion: (id: string) => void;
}

const trackClick = (linkName: string) => {
  if (!hasLocalAnalyticsConsent()) return;

  try {
    const currentData = JSON.parse(localStorage.getItem('axys_link_clicks') || '{}');
    currentData[linkName] = (currentData[linkName] || 0) + 1;
    localStorage.setItem('axys_link_clicks', JSON.stringify(currentData));
    window.dispatchEvent(new Event("storage"));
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

// ─── LinkButton ────────────────────────────────────────────────────────────────
const LinkButton = ({ link, className }: { link: SiteLink; className?: string }) => {
  const href = getLinkUrl(link);
  const isInternal = href.startsWith("/");

  const content = (
    <>
      {/* Efeito de brilho lateral */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <span className="font-bold text-sm text-slate-100 mb-1 tracking-wide group-hover:text-white transition-colors uppercase">
        {link.name}
      </span>
      <span className="text-[10px] text-slate-400 font-mono leading-tight group-hover:text-slate-300 normal-case">
        {link.description}
      </span>
    </>
  );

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
        ${className ?? ""}
      `}
      asChild
      onClick={() => trackClick(link.name)}
    >
      {isInternal ? (
        <Link to={href}>{content}</Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      )}
    </Button>
  );
};

// ─── CertidoesAccordion ────────────────────────────────────────────────────────
const CertidoesAccordion = ({ links }: { links: SiteLink[] }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`
          w-full flex items-start justify-between gap-3
          px-5 py-4 rounded-xl
          bg-[#111] hover:bg-[#181818]
          border border-white/8 hover:border-white/15
          transition-all duration-300 text-left
          ${open ? "border-emerald-500/20 bg-[#0e1a14]" : ""}
        `}
        aria-expanded={open}
      >
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <span className="font-bold text-xs text-slate-100 tracking-widest uppercase">
            CERTIDÕES/NADA CONSTA PARA PROMOÇÃO
          </span>
          <span className="text-[10px] text-slate-400 font-mono leading-snug normal-case">
            Certidões e Nada Consta para: Aquisição de Arma de Fogo, Cursos/Agregações/Promoções na Carreira, Força Nacional/Missão de Paz da ONU, Licença Especial, Licença para Tratar de Interesse Particular, Pronasci, PTTC e Contratação por Tempo Determinado (CTD).
          </span>
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-slate-400 flex-shrink-0 mt-1 transition-transform duration-300 ${open ? "rotate-180 text-emerald-400" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-2 flex flex-col gap-2 pl-2 animate-accordion-down">
          {links.map((link) => (
            <LinkButton key={link.name} link={link} />
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Links list renderer (shared between mobile and desktop) ───────────────────
const CategoryLinks = ({ id, links }: { id: string; links: SiteLink[] }) => (
  <div className="grid grid-cols-1 gap-2">
    {id === 'operacional' && <ChecklistOperacional />}

    {links.map((link) => (
      <React.Fragment key={link.name}>
        <LinkButton link={link} />
        {id === 'administrativo' && link.name === 'SVG' && (
          <RadioContactsModal />
        )}
        {id === 'administrativo' && link.name === 'REDEFINIÇÃO DE SENHA' && (
          <CertidoesAccordion links={certidoesLinks} />
        )}
      </React.Fragment>
    ))}
  </div>
);

// ─── Main component ────────────────────────────────────────────────────────────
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

  // ── Mobile: accordion (hidden on lg+) ──────────────────────────────────────
  const renderMobileCategory = (id: string, title: string, colorClass: string, links: SiteLink[]) => (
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
            <div className={`w-2 h-2 rounded-full ${colorClass} shadow-[0_0_10px_currentColor]`} aria-hidden="true" />
            <span className="text-sm font-bold tracking-widest text-slate-200 group-hover:text-white">
              {title}
            </span>
          </div>
          <ChevronDown
            aria-hidden="true"
            className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${openAccordion === id ? 'rotate-180 text-white' : ''}`}
          />
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="pt-2 px-1 pb-4 animate-accordion-down">
        <CategoryLinks id={id} links={links} />
      </CollapsibleContent>
    </Collapsible>
  );

  // ── Desktop: bento card (hidden below lg) ──────────────────────────────────
  const renderDesktopCategory = (id: string, title: string, colorClass: string, accentClass: string, links: SiteLink[]) => (
    <div key={id} className="bg-[#080808] border border-white/5 rounded-2xl flex flex-col overflow-hidden">
      {/* Category header */}
      <div className={`flex items-center gap-3 px-5 py-4 border-b border-white/5 bg-gradient-to-r from-[#0d0d0d] to-transparent`}>
        <div className={`w-2 h-2 rounded-full ${colorClass} shadow-[0_0_10px_currentColor] flex-shrink-0`} aria-hidden="true" />
        <h2 className="text-xs font-bold tracking-widest text-slate-200 uppercase flex-1">
          {title}
        </h2>
        <span className={`text-[9px] font-mono ${accentClass} bg-white/5 px-2 py-0.5 rounded-full`}>
          {links.length} links
        </span>
      </div>

      {/* Links list — scrollable if very long */}
      <div className="flex-1 overflow-y-auto p-3 max-h-[70vh]">
        <CategoryLinks id={id} links={links} />
      </div>
    </div>
  );

  const categories: Array<{ id: string; title: string; colorClass: string; accentClass: string; links: SiteLink[] }> = [
    { id: 'operacional',    title: 'OPERACIONAL',    colorClass: 'bg-blue-500 text-blue-500',    accentClass: 'text-blue-400',    links: linksData.operacional    },
    { id: 'administrativo', title: 'ADMINISTRATIVO', colorClass: 'bg-emerald-500 text-emerald-500', accentClass: 'text-emerald-400', links: linksData.administrativo },
    { id: 'transito',       title: 'TRÂNSITO',       colorClass: 'bg-orange-500 text-orange-500', accentClass: 'text-orange-400', links: linksData.transito       },
  ];

  return (
    <>
      {/* ── Mobile & tablet: accordion (hidden on lg+) ──────────────────── */}
      <div className="lg:hidden w-full flex flex-col gap-3">
        {categories.map(c => renderMobileCategory(c.id, c.title, c.colorClass, c.links))}
      </div>

      {/* ── Desktop: bento box dashboard (shown from lg+) ───────────────── */}
      <div className="hidden lg:grid lg:grid-cols-2 lg:gap-4 w-full">
        {/* Operacional (col 1, row 1-2) */}
        {renderDesktopCategory('operacional', 'OPERACIONAL', 'bg-blue-500 text-blue-500', 'text-blue-400', linksData.operacional)}

        {/* Administrativo (col 2, row 1) */}
        {renderDesktopCategory('administrativo', 'ADMINISTRATIVO', 'bg-emerald-500 text-emerald-500', 'text-emerald-400', linksData.administrativo)}

        {/* Trânsito (col 1, row 3 — spans 2 cols for visual balance) */}
        <div className="lg:col-span-2">
          {renderDesktopCategory('transito', 'TRÂNSITO', 'bg-orange-500 text-orange-500', 'text-orange-400', linksData.transito)}
        </div>
      </div>
    </>
  );
};
