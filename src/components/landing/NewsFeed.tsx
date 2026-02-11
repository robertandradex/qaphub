import { useEffect, useState } from "react";
import { Radio, ShieldAlert } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  author: string;
  description: string;
  thumbnail: string;
  enclosure?: { link?: string };
}

const GOOGLE_NEWS_URL =
  'https://news.google.com/rss/search?q=' +
  encodeURIComponent(
    '("Polícia Militar" OR "Policia Militar" OR "PMDF" OR "Rota" OR "BOPE" OR "Força Tática") AND ("Fundada suspeita" OR "Busca pessoal" OR "Invasão de domicílio" OR "Nulidade das provas" OR "Reconhecimento fotográfico" OR "Audiência de custódia" OR "Excludente de ilicitude" OR "Abuso de Autoridade" OR "Prisão em flagrante" OR "Decisão STJ" OR "Decisão STF" OR "Súmula Vinculante" OR "Confronto armado" OR "Intervenção policial" OR "Legítima defesa" OR "Câmeras corporais" OR "Tráfico privilegiado") -concurso -edital -inscrição -vagas -enem -vestibular -salário when:7d'
  ) +
  '&hl=pt-BR&gl=BR&ceid=BR:pt-419';

const RSS_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(GOOGLE_NEWS_URL)}`;

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const getImageUrl = (item: FeedItem): string | null => {
  if (item.enclosure && item.enclosure.link) return item.enclosure.link;
  if (item.thumbnail) return item.thumbnail;
  const imgMatch = item.description?.match(/<img[^>]+src="([^">]+)"/);
  if (imgMatch && imgMatch[1]) return imgMatch[1];
  return null;
};

export const NewsFeed = () => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(RSS_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "ok" && data.items?.length) {
          const now = Date.now();
          const recent = data.items.filter((item: FeedItem) => {
            const pubTime = new Date(item.pubDate).getTime();
            return now - pubTime <= SEVEN_DAYS_MS;
          });
          setItems(recent.slice(0, 10));
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  if (!loaded || items.length === 0) return null;

  return (
    <section className="w-full animate-fade-in">
      <div className="flex items-center gap-2 mb-4 px-2">
        <Radio className="w-3.5 h-3.5 text-cyan-500" />
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          QAP NEWS
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item, i) => {
          const imgSrc = getImageUrl(item);

          return (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 p-3 transition-all duration-200 active:scale-[0.99]"
            >
              <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-800 flex items-center justify-center">
                {imgSrc ? (
                  <img
                    src={imgSrc}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                      (e.currentTarget.parentElement as HTMLElement).innerHTML =
                        '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-slate-600"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>';
                    }}
                  />
                ) : (
                  <ShieldAlert className="w-8 h-8 text-slate-600" />
                )}
              </div>

              <div className="flex flex-col justify-center min-w-0 flex-1">
                <p className="text-sm font-semibold text-white leading-snug mb-1.5 line-clamp-2">
                  {item.title}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-mono">
                  {item.author && (
                    <span className="text-cyan-400 uppercase tracking-wider truncate max-w-[120px]">
                      {item.author}
                    </span>
                  )}
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-500">
                    {formatDistanceToNow(new Date(item.pubDate), {
                      addSuffix: true,
                      locale: ptBR,
                    })}
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
