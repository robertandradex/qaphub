import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Star } from 'lucide-react';
import { operationalLinks, administrativeLinks, trafficLinks, SiteLink } from "@/config/links";

const getLinkUrl = (link: SiteLink) => {
  if (typeof window === 'undefined' || !navigator) return link.url;

  const userAgent = navigator.userAgent || (navigator as any).vendor || (window as any).opera;
  const isAndroid = /android/i.test(userAgent);
  const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream;

  if (isAndroid && link.androidUrl) return link.androidUrl;
  if (isIOS && link.iosUrl) return link.iosUrl;

  return link.url;
};

interface FavoritesSectionProps {
  onLinkClick?: (name: string) => void;
}

export const FavoritesSection = ({ onLinkClick }: FavoritesSectionProps) => {
  const [topLinks, setTopLinks] = useState<SiteLink[]>([]);

  useEffect(() => {
    const updateFavorites = () => {
      let customOperacional = operationalLinks;
      let customAdmin = administrativeLinks;
      let customTraffic = trafficLinks;

      try {
        const storedLinks = localStorage.getItem('qaphub_custom_links');
        if (storedLinks) {
          const parsed = JSON.parse(storedLinks);
          customOperacional = parsed.operacional || operationalLinks;
          customAdmin = parsed.administrativo || administrativeLinks;
          customTraffic = parsed.transito || trafficLinks;
        }
      } catch (e) {
        console.error(e);
      }

      const allLinks = [...customOperacional, ...customAdmin, ...customTraffic];

      try {
        const clicks = JSON.parse(localStorage.getItem('axys_link_clicks') || '{}');
        const sortedLinks = Object.entries(clicks)
          .sort(([, a], [, b]) => (b as number) - (a as number))
          .slice(0, 6)
          .map(([name]) => name);

        const favorites = sortedLinks
          .map(name => allLinks.find(link => link.name === name))
          .filter(Boolean) as SiteLink[];

        setTopLinks(favorites);
      } catch (e) {
        console.error('Error loading favorites:', e);
      }
    };

    updateFavorites();
    window.addEventListener('storage', updateFavorites);
    return () => window.removeEventListener('storage', updateFavorites);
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

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {topLinks.map((link) => {
          const href = getLinkUrl(link);
          const isInternal = href.startsWith("/");
          const content = (
            <>
              <span className="font-bold text-xs text-cyan-100 mb-1 block w-full">
                {link.name}
              </span>
              <span className="text-[10px] text-slate-500 font-mono line-clamp-2 w-full">
                {link.description}
              </span>
            </>
          );

          return (
            <Button
              key={link.name}
              className="h-auto min-h-[80px] bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/5 hover:border-white/20 text-white p-4 flex flex-col items-start justify-center whitespace-normal rounded-xl shadow-lg transition-all active:scale-[0.98]"
              asChild
            >
              {isInternal ? (
                <Link to={href} className="w-full" onClick={() => onLinkClick?.(link.name)}>
                  {content}
                </Link>
              ) : (
                <a href={href} target="_blank" rel="noopener noreferrer" className="w-full" onClick={() => onLinkClick?.(link.name)}>
                  {content}
                </a>
              )}
            </Button>
          );
        })}
      </div>
    </section>
  );
};
