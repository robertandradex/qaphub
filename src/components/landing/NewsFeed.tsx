import { useEffect, useState } from "react";
import { Radio } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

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

// ─── Filtragem e curadoria ────────────────────────────────────────────────────

const BLOCK_TERMS = [
  "lote", "licitação", "licitacao", "aviso de edital",
  "aniversário da cidade", "aniversario da cidade",
  "pensão", "pensao", "concurso", "inscrição", "inscricao",
  "vagas", "enem", "vestibular", "salário", "salario",
  "assédio", "assedio", "certame", "gabarito", "convocação", "convocacao",
];

/** Grandes portais que agregam credibilidade e alcance à notícia. */
const TRUSTED_SOURCES = [
  "g1.globo.com",
  "metropoles.com",
  "r7.com",
  "uol.com.br",
  "cnnbrasil.com.br",
  "correiobraziliense.com.br",
  "agenciabrasil.ebc.com.br",
  "terra.com.br",
  "folha.uol.com.br",
  "estadao.com.br",
];

const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

// ─── RSS URL ──────────────────────────────────────────────────────────────────

const buildRssUrl = (query: string) => {
  const googleUrl =
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent(query + " when:14d") +
    "&hl=pt-BR&gl=BR&ceid=BR:pt-419";
  return `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(googleUrl)}`;
};

const QUERY_TACTICAL =
  '"PMDF" -concurso -edital -vagas -certame -gabarito -convocação';

const RSS_TACTICAL = buildRssUrl(QUERY_TACTICAL);

// ─── Algoritmo de Relevância ──────────────────────────────────────────────────

/**
 * Pontua cada notícia por sinais de relevância operacional.
 * Score mais alto = aparece primeiro no feed.
 *
 * +30 — termos táticos de alta prioridade no título (PMDF, Gtop, Rotam, Bope)
 * +20 — fonte está na lista VIP de grandes portais
 * +15 — palavras de alto impacto no título (Prisão, Confronto, Operação…)
 * -50 — ruído administrativo (Licitação, Pensão, Edital…)
 */
const calculateRelevance = (item: FeedItem): number => {
  const t = item.title.toLowerCase();
  const link = (item.link || "").toLowerCase();
  let score = 0;

  // +30: termos táticos
  if (/pmdf|gtop|rotam|bope|pmgo/.test(t)) score += 30;

  // +20: fonte VIP
  if (TRUSTED_SOURCES.some((domain) => link.includes(domain))) score += 20;

  // +15: palavras de alto impacto
  if (/prisão|prisao|apreensão|apreensao|confronto|operação|operacao|flagrante|capturad/.test(t))
    score += 15;

  // −50: ruído administrativo (safety net além do filtro de bloqueio)
  if (/licitação|licitacao|pensão|pensao|edital/.test(t)) score -= 50;

  return score;
};

// ─── Curation helpers ─────────────────────────────────────────────────────────

const isBlockedItem = (item: FeedItem): boolean => {
  const haystack = (item.title + " " + (item.description || "")).toLowerCase();
  return BLOCK_TERMS.some((term) => haystack.includes(term));
};

const jaccardSimilarity = (a: string, b: string): number => {
  const setA = new Set(a.toLowerCase().split(/\s+/));
  const setB = new Set(b.toLowerCase().split(/\s+/));
  const intersection = new Set([...setA].filter((w) => setB.has(w)));
  const union = new Set([...setA, ...setB]);
  return union.size === 0 ? 1 : intersection.size / union.size;
};

const deduplicateFuzzy = (items: FeedItem[]): FeedItem[] => {
  const kept: FeedItem[] = [];
  for (const item of items) {
    const isDuplicate = kept.some((k) => jaccardSimilarity(k.title, item.title) >= 0.8);
    if (!isDuplicate) kept.push(item);
  }
  return kept;
};

// ─── Helper ───────────────────────────────────────────────────────────────────

const formatTimeAgo = (pubDate: string) =>
  formatDistanceToNow(new Date(pubDate), { addSuffix: true, locale: ptBR });

// ─── Componente principal ─────────────────────────────────────────────────────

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

    fetchFeed(RSS_TACTICAL)
      .then((feedItems) => {
        const now = Date.now();

        const relevant = feedItems.filter((item) => {
          if (isBlockedItem(item)) return false;
          const pubTime = new Date(item.pubDate).getTime();
          return now - pubTime <= TEN_DAYS_MS;
        });

        const unique = deduplicateFuzzy(relevant);

        // Ordena por score de relevância (desc); data como desempate
        unique.sort((a, b) => {
          const scoreDiff = calculateRelevance(b) - calculateRelevance(a);
          if (scoreDiff !== 0) return scoreDiff;
          return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
        });

        setItems(unique.slice(0, 10));
      })
      .catch(() => { })
      .finally(() => setLoaded(true));
  }, []);

  if (!loaded || items.length === 0) return null;

  return (
    <section className="w-full animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 px-2">
        <Radio className="w-3.5 h-3.5 text-cyan-500" />
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
          QAP NEWS
        </h3>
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
            <div className="text-xs text-neutral-500 uppercase font-semibold mb-1">
              {item.author || "Portal"} • {formatTimeAgo(item.pubDate)}
            </div>
            <h3 className="text-sm md:text-base text-neutral-200 font-bold leading-snug">
              {item.title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
};
