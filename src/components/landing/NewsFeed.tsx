import { useEffect, useState } from "react";
import { Radio, ShieldAlert, Scale, Siren } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  author: string;
  description: string;
  content: string; // Added to interface
  thumbnail: string;
  enclosure?: { link?: string };
}

const buildRssUrl = (query: string) => {
  const googleUrl =
    'https://news.google.com/rss/search?q=' +
    encodeURIComponent(query + ' when:14d') +
    '&hl=pt-BR&gl=BR&ceid=BR:pt-419';
  return `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(googleUrl)}`;
};

const QUERY_TACTICAL =
  '("PMDF" OR "PMGO" OR "Polícia Militar") AND ("Operação" OR "Prisão" OR "Decisão" OR "Confronto") -concurso -edital -inscrição -vagas -enem -vestibular -salário -assédio -pensão';

const QUERY_OFFICIAL =
  'site:pm.df.gov.br OR site:pm.go.gov.br OR site:pcdf.df.gov.br OR "PMDF" OR "PMGO" -concurso -edital -inscrição -vagas';

const RSS_TACTICAL = buildRssUrl(QUERY_TACTICAL);
const RSS_OFFICIAL = buildRssUrl(QUERY_OFFICIAL);

const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

const getImageUrl = (item: FeedItem): string | null => {
  if (item.enclosure?.link) return item.enclosure.link;
  if (item.thumbnail) return item.thumbnail;

  // Try to find image in description or content
  const imgMatch = (item.description || item.content || '').match(/src=["']([^"']+)["']/);
  if (imgMatch && imgMatch[1]) return imgMatch[1];

  return null;
};

const getFallbackIcon = (item: FeedItem) => {
  const { title, link, author } = item;
  const t = title.toLowerCase();
  const a = author?.toLowerCase() || '';

  // Official PMDF/PMGO portal
  // Check link match or author name match
  if (
    (link && /(pm\.df\.gov\.br|pm\.go\.gov\.br|pcdf\.df\.gov\.br)/.test(link)) ||
    /polícia militar do distrito federal|pmdf|pmgo|polícia militar de goiás/.test(a)
  ) {
    return <ShieldAlert className="w-8 h-8 text-blue-500" />;
  }
  if (/stf|stj|decisão|justiça|súmula|habeas|absolvição/.test(t)) {
    return <Scale className="w-8 h-8 text-yellow-500" />;
  }
  if (/tiro|confronto|operação|rota|tiroteio|flagrante/.test(t)) {
    return <Siren className="w-8 h-8 text-red-500" />;
  }
  return <ShieldAlert className="w-8 h-8 text-cyan-500" />;
};

export const NewsFeed = () => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const fetchFeed = async (url: string): Promise<FeedItem[]> => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.status === "ok" && data.items?.length) return data.items;
      } catch { }
      return [];
    };

    Promise.all([fetchFeed(RSS_TACTICAL), fetchFeed(RSS_OFFICIAL)])
      .then(([tacticalItems, officialItems]) => {
        const combined = [...tacticalItems, ...officialItems];

        // Deduplicate by title
        const seen = new Map<string, FeedItem>();
        combined.forEach((item) => {
          const key = item.title.toLowerCase().trim();
          if (!seen.has(key)) seen.set(key, item);
        });

        const now = Date.now();
        const recent = Array.from(seen.values())
          .filter((item) => {
            const pubTime = new Date(item.pubDate).getTime();
            return now - pubTime <= TEN_DAYS_MS;
          })
          .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

        setItems(recent.slice(0, 30));
      })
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
                      (e.currentTarget.parentElement as HTMLElement).querySelector('.fallback-icon')!.classList.remove('hidden');
                    }}
                  />
                ) : null}
                <span className={`fallback-icon ${imgSrc ? 'hidden' : ''}`}>
                  {getFallbackIcon(item)}
                </span>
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
