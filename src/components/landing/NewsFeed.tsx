import { useEffect, useState } from "react";
import { Radio } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  author: string;
}

const GOOGLE_NEWS_URL =
  'https://news.google.com/rss/search?q=' +
  encodeURIComponent(
    '("Polícia Militar" OR "STJ" OR "Jurisprudência" OR "STF" OR "Rotam" OR "BOPE") AND ("Confronto" OR "Decisão" OR "Absolvição" OR "Tática" OR "Procedimento" OR "Abordagem" OR "Flagrante") -concurso -edital -inscrição -vagas -enem -vestibular -salário'
  ) +
  '&hl=pt-BR&gl=BR&ceid=BR:pt-419';

const RSS_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(GOOGLE_NEWS_URL)}`;

export const NewsFeed = () => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(RSS_URL)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "ok" && data.items?.length) {
          setItems(data.items.slice(0, 10));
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
          QAP NEWS — Inteligência & Ocorrências
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 p-4 transition-all duration-200 active:scale-[0.99]"
          >
            <p className="text-sm font-semibold text-white leading-snug mb-2 line-clamp-2">
              {item.title}
            </p>
            <div className="flex items-center gap-2 text-[10px] font-mono">
              {item.author && (
                <span className="text-cyan-400 uppercase tracking-wider">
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
          </a>
        ))}
      </div>
    </section>
  );
};
