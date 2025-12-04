import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Star } from 'lucide-react';
import { operationalLinks, administrativeLinks, trafficLinks, SiteLink } from "@/config/links";

export const FavoritesSection = () => {
  const [topLinks, setTopLinks] = useState<SiteLink[]>([]);

  useEffect(() => {
    // 1. Ler o histórico de cliques do LocalStorage
    const clickHistory = JSON.parse(localStorage.getItem('axys_link_clicks') || '{}');

    // 2. Converter para array, ordenar por cliques (decrescente) e pegar os top 5
    const sortedLinkNames = Object.entries(clickHistory)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, 5)
      .map(([name]) => name);

    // 3. Consolidar todas as listas de links para busca
    const allLinks = [...operationalLinks, ...administrativeLinks, ...trafficLinks];

    // 4. Recuperar os objetos completos dos links
    const favorites = sortedLinkNames
      .map(name => allLinks.find(link => link.name === name))
      .filter((link): link is SiteLink => link !== undefined);

    setTopLinks(favorites);
  }, []);

  // Se não houver histórico, a seção fica invisível
  if (topLinks.length === 0) return null; 

  return (
    <section className="pt-2 pb-6 px-4 max-w-4xl mx-auto animate-fade-in">
      <div className="flex items-center gap-2 mb-3 px-1">
        <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
        <h3 className="text-white font-bold text-lg">Mais Acessados</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {topLinks.map((link) => (
          <Button
            key={link.name}
            className="h-auto min-h-[64px] bg-slate-800 hover:bg-slate-700 border border-slate-700/50 text-white p-4 flex flex-col items-start justify-center text-left whitespace-normal break-words w-full shadow-lg transition-all active:scale-95"
            asChild
          >
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <span className="font-bold text-sm text-blue-200 mb-1 block leading-tight w-full">
                {link.name}
              </span>
              <span className="text-xs text-slate-400 line-clamp-1 w-full block opacity-80">
                {link.description}
              </span>
            </a>
          </Button>
        ))}
      </div>
    </section>
  );
};
