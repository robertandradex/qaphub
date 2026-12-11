import { useEffect, useState } from "react";
import { Radio } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CONSENT_UPDATED_EVENT, hasExternalNewsConsent } from "@/lib/consent";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  author: string;
  description: string;
  content: string;
  thumbnail: string;
  enclosure?: { link?: string };
}

// ─── Filtragem ────────────────────────────────────────────────────────────────

const BLOCK_TERMS = [
  "lote", "licitação", "licitacao", "aviso de edital",
  "aniversário da cidade", "aniversario da cidade",
  "pensão", "pensao", "concurso", "inscrição", "inscricao",
  "vagas", "enem", "vestibular", "salário", "salario",
  "assédio", "assedio", "certame", "gabarito", "convocação", "convocacao",
];

const isBlockedItem = (item: FeedItem): boolean => {
  const haystack = (item.title + " " + (item.description || "")).toLowerCase();
  return BLOCK_TERMS.some((term) => haystack.includes(term));
};

// ─── RSS URL ──────────────────────────────────────────────────────────────────

const buildRssUrl = (query: string) => {
  const googleUrl =
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent(query + " when:14d") +
    "&hl=pt-BR&gl=BR&ceid=BR:pt-419";
  return `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(googleUrl)}`;
};

const QUERY_TACTICAL =
  '(intext:"PMDF" OR intext:"Polícia Militar do DF" OR intext:"Polícia Militar do Distrito Federal") -concurso -edital -vagas -certame -gabarito -convocação';

const RSS_TACTICAL = buildRssUrl(QUERY_TACTICAL);

// ─── Helper ───────────────────────────────────────────────────────────────────

const formatTimeAgo = (pubDate: string) =>
  formatDistanceToNow(new Date(pubDate), { addSuffix: true, locale: ptBR });

// ─── Componente principal ─────────────────────────────────────────────────────

export const NewsFeed = () => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [allowed, setAllowed] = useState<boolean>(() => hasExternalNewsConsent());

  useEffect(() => {
    const syncConsent = () => {
      const nextAllowed = hasExternalNewsConsent();
      setAllowed(nextAllowed);
      if (!nextAllowed) {
        setItems([]);
        setLoaded(false);
      }
    };

    window.addEventListener(CONSENT_UPDATED_EVENT, syncConsent);
    window.addEventListener("storage", syncConsent);
    return () => {
      window.removeEventListener(CONSENT_UPDATED_EVENT, syncConsent);
      window.removeEventListener("storage", syncConsent);
    };
  }, []);

  useEffect(() => {
    if (!allowed) return;

    let cancelled = false;

    const fetchFeed = async (url: string): Promise<FeedItem[]> => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.status === "ok" && data.items?.length) return data.items;
      } catch {
        // Falha silenciosa na consulta RSS opcional
      }
      return [];
    };

    fetchFeed(RSS_TACTICAL)
      .then((feedItems) => {
        if (cancelled) return;
        const relevant = feedItems.filter((item) => !isBlockedItem(item));

        // Ordenação cronológica decrescente (mais recentes primeiro)
        relevant.sort(
          (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
        );

        setItems(relevant.slice(0, 10));
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [allowed]);

  if (!allowed || !loaded || items.length === 0) return null;

  return (
    <section className="w-full animate-fade-in" aria-label="Notícias QAP News">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 px-2">
        <Radio className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
        <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
          QAP NEWS
        </h2>
      </div>

      <div className="flex flex-col">
        {items.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b border-neutral-800 pb-3 mb-3 hover:opacity-80 transition-opacity"
          >
            <div className="text-xs text-neutral-400 uppercase font-semibold mb-1">
              {item.author || "Portal"} • {formatTimeAgo(item.pubDate)}
            </div>
            <h3 className="text-sm md:text-base text-neutral-100 font-bold leading-snug">
              {item.title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
};
