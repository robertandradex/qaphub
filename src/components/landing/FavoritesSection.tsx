import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Star } from 'lucide-react';
import { operationalLinks, administrativeLinks, trafficLinks, SiteLink } from "@/config/links";

const getLinkUrl = (link: SiteLink) => {
  if (typeof window === 'undefined' || !navigator) return link.url;
  
  const userAgent = navigator.userAgent;
  const isAndroid = /android/i.test(userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
  
  // Regra 1: Android com androidUrl
  if (isAndroid && link.androidUrl) {
    return link.androidUrl;
  }
  
  // Regra 2: iOS com iosUrl
  if (isIOS && link.iosUrl) {
    return link.iosUrl;
  }
  
  // Fallback: URL padrão
  return link.url;
};

export const FavoritesSection = () => {
  const [topLinks, setTopLinks] = useState<SiteLink[]>([]);

  useEffect(() => {
    const clickHistory = JSON.parse(localStorage.getItem('axys_link_clicks') || '{}');
    const sortedLinkNames = Object.entries(clickHistory)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, 6)
      .map(([name]) => name);
    
    const allLinks = [...operationalLinks, ...administrativeLinks, ...trafficLinks];
    const favorites = sortedLinkNames
      .map(name => allLinks.find(link => link.name === name))
      .filter((link): link is SiteLink => link !== undefined);

    setTopLinks(favorites);
  }, []);

  if (topLinks.length === 0) return null;

  return (
    <section className="w-full animate-fade-in mb-2">
      <div className="flex items-center gap-2 mb-4 px-2">
        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Frequentes
        </h3>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {topLinks.map((link) => (
          <Button
            key={link.name}
            className="h-auto min-h-[80px] bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 hover:border-white/20 text-white p-4 flex flex-col items-start justify-center whitespace-normal rounded-xl shadow-lg transition-all active:scale-[0.98]"
            asChild
          >
            <a href={getLinkUrl(link)} target="_blank" rel="noopener noreferrer" className="w-full">
              <span className="font-bold text-xs text-cyan-100 mb-1 block w-full truncate">
                {link.name}
              </span>
              <span className="text-[10px] text-slate-500 font-mono line-clamp-2 w-full">
                {link.description}
              </span>
            </a>
          </Button>
        ))}
      </div>
    </section>
  );
};
