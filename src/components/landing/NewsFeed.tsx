import { useEffect, useState } from "react";
import {
  Radio,
  Shield,
  ShieldAlert,
  Siren,
  Scale,
  Pill,
  Crosshair,
  Car,
  Lock,
  UserMinus,
  Flame,
  AlertTriangle,
  Gavel,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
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

// ─── Filtragem, curadoria e relevância ───────────────────────────────────────

const HIGH_PRIORITY_TERMS = ["pmdf", "pmgo", "gtop", "rotam", "cpe"];

const BLOCK_TERMS = [
  "lote", "licitação", "licitacao", "aviso de edital",
  "aniversário da cidade", "aniversario da cidade",
  "pensão", "pensao", "concurso", "inscrição", "inscricao",
  "vagas", "enem", "vestibular", "salário", "salario",
  "assédio", "assedio",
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

// ─── RSS URLs ─────────────────────────────────────────────────────────────────

const buildRssUrl = (query: string) => {
  const googleUrl =
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent(query + " when:14d") +
    "&hl=pt-BR&gl=BR&ceid=BR:pt-419";
  return `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(googleUrl)}`;
};

const QUERY_TACTICAL =
  '("PMDF" OR "PMGO" OR "Polícia Militar") AND ("Operação" OR "Prisão" OR "Decisão" OR "Confronto") -concurso -edital -inscrição -vagas -enem -vestibular -salário -assédio -pensão';

const QUERY_OFFICIAL =
  'site:pm.df.gov.br OR site:pm.go.gov.br OR site:pcdf.df.gov.br OR "PMDF" OR "PMGO" -concurso -edital -inscrição -vagas';

const RSS_TACTICAL = buildRssUrl(QUERY_TACTICAL);
const RSS_OFFICIAL = buildRssUrl(QUERY_OFFICIAL);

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

// ─── Sistema de Ícones Contextuais ────────────────────────────────────────────

interface IconProfile {
  Icon: LucideIcon;
  iconColor: string;   // cor Tailwind do ícone
  ringColor: string;   // cor da borda/anel do tile
  gradient: string;    // gradiente do fundo do tile
}

/**
 * Analisa o título da notícia e retorna o perfil de ícone mais adequado.
 * Ordem das verificações = prioridade (mais específico primeiro).
 */
const getIconForNews = (title: string, link = "", author = ""): IconProfile => {
  const t = title.toLowerCase();
  const src = (link + " " + author).toLowerCase();

  // — PMDF (fonte oficial) ——————————————————————————————
  if (
    src.includes("pm.df.gov.br") ||
    src.includes("pmdf") ||
    src.includes("polícia militar do distrito federal")
  ) {
    return {
      Icon: Shield,
      iconColor: "text-blue-300",
      ringColor: "ring-blue-700/60",
      gradient: "from-blue-950 via-[#0a0f1e] to-slate-900",
    };
  }

  // — PMGO (fonte oficial) ——————————————————————————————
  if (
    src.includes("pm.go.gov.br") ||
    src.includes("pmgo") ||
    src.includes("polícia militar de goiás")
  ) {
    return {
      Icon: Shield,
      iconColor: "text-emerald-300",
      ringColor: "ring-emerald-700/60",
      gradient: "from-emerald-950 via-[#030f08] to-slate-900",
    };
  }

  // — Drogas / Entorpecentes ————————————————————————————
  if (/droga|tráfico|trafico|crack|cocaína|cocaina|entorpecente|maconha|pasta base/.test(t)) {
    return {
      Icon: Pill,
      iconColor: "text-purple-300",
      ringColor: "ring-purple-700/60",
      gradient: "from-purple-950 via-[#0d0515] to-slate-900",
    };
  }

  // — Armas / Confronto / Homicídio ————————————————————
  if (/arma|tiro|confronto|homicídio|homicidio|fuzil|revólver|revolver|bala|atirador|disparo/.test(t)) {
    return {
      Icon: Crosshair,
      iconColor: "text-red-300",
      ringColor: "ring-red-700/60",
      gradient: "from-red-950 via-[#1a0505] to-slate-900",
    };
  }

  // — Incêndio / Explosão ——————————————————————————————
  if (/incêndio|incendio|explosão|explosao|fogo|queimad/.test(t)) {
    return {
      Icon: Flame,
      iconColor: "text-orange-300",
      ringColor: "ring-orange-700/60",
      gradient: "from-orange-950 via-[#1a0c00] to-slate-900",
    };
  }

  // — Veículos / Roubo / Furto ——————————————————————————
  if (/carro|veículo|veiculo|roubo|furto|moto|caminhão|caminhao|placa|clone/.test(t)) {
    return {
      Icon: Car,
      iconColor: "text-amber-300",
      ringColor: "ring-amber-700/60",
      gradient: "from-amber-950 via-[#110c00] to-slate-900",
    };
  }

  // — Foragido / Mandado de Prisão —————————————————————
  if (/foragido|mandado|procurado|recaptur/.test(t)) {
    return {
      Icon: UserMinus,
      iconColor: "text-rose-300",
      ringColor: "ring-rose-700/60",
      gradient: "from-rose-950 via-[#1a040a] to-slate-900",
    };
  }

  // — Prisão / Flagrante / Detenção ————————————————————
  if (/prisão|prisao|preso|flagrante|detid|capturad|apreensão|apreensao/.test(t)) {
    return {
      Icon: Lock,
      iconColor: "text-cyan-300",
      ringColor: "ring-cyan-700/60",
      gradient: "from-cyan-950 via-[#010d10] to-slate-900",
    };
  }

  // — Decisão Judicial / STF / STJ ——————————————————————
  if (/stf|stj|decisão|decisao|justiça|justica|súmula|habeas|absolvição|absolvicao|condena|tribunal/.test(t)) {
    return {
      Icon: Gavel,
      iconColor: "text-yellow-300",
      ringColor: "ring-yellow-700/60",
      gradient: "from-yellow-950 via-[#130e00] to-slate-900",
    };
  }

  // — Operação / Ação Policial Genérica —————————————————
  if (/operação|operacao|sirene|ocorrência|ocorrencia|ação policial|acao policial/.test(t)) {
    return {
      Icon: Siren,
      iconColor: "text-red-300",
      ringColor: "ring-red-800/50",
      gradient: "from-red-950 via-[#1a0505] to-slate-900",
    };
  }

  // — Alerta / Aviso / Default —————————————————————————
  if (/alerta|aviso|atenção|atencao/.test(t)) {
    return {
      Icon: AlertTriangle,
      iconColor: "text-yellow-300",
      ringColor: "ring-yellow-800/50",
      gradient: "from-yellow-950 via-slate-900 to-slate-900",
    };
  }

  // — Padrão: Escudo policial ——————————————————————————
  return {
    Icon: ShieldAlert,
    iconColor: "text-cyan-400",
    ringColor: "ring-slate-600/50",
    gradient: "from-slate-800 via-slate-900 to-slate-950",
  };
};

// ─── Tile de ícone operacional ────────────────────────────────────────────────

/**
 * Quadrado 80×80 com degradê escuro e ícone centralizado.
 * Parece uma "tag" operacional de painel de inteligência.
 */
const OperationalTile = ({ item }: { item: FeedItem }) => {
  const { Icon, iconColor, ringColor, gradient } = getIconForNews(
    item.title,
    item.link,
    item.author
  );

  return (
    <div
      className={`
        w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden
        flex flex-col items-center justify-center gap-1
        bg-gradient-to-br ${gradient}
        ring-1 ${ringColor}
      `}
    >
      <Icon className={`w-7 h-7 ${iconColor}`} strokeWidth={1.5} />
    </div>
  );
};

// ─── Source badge ─────────────────────────────────────────────────────────────

type SourceBadge = { label: string; color: string } | null;

const getSourceBadge = (item: FeedItem): SourceBadge => {
  const link = item.link || "";
  const author = item.author?.toLowerCase() || "";
  if (
    link.includes("pm.df.gov.br") ||
    author.includes("pmdf") ||
    author.includes("polícia militar do distrito federal")
  ) {
    return { label: "PMDF", color: "bg-blue-600/90 text-blue-100 border border-blue-400/40" };
  }
  if (
    link.includes("pm.go.gov.br") ||
    author.includes("pmgo") ||
    author.includes("polícia militar de goiás")
  ) {
    return { label: "PMGO", color: "bg-emerald-700/90 text-emerald-100 border border-emerald-400/40" };
  }
  return null;
};

// ─── Curation helpers ─────────────────────────────────────────────────────────

const isBlockedItem = (item: FeedItem): boolean => {
  const haystack = (item.title + " " + (item.description || "")).toLowerCase();
  return BLOCK_TERMS.some((term) => haystack.includes(term));
};

const isHighPriority = (item: FeedItem): boolean =>
  HIGH_PRIORITY_TERMS.some((term) => item.title.toLowerCase().includes(term));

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

    Promise.all([fetchFeed(RSS_TACTICAL), fetchFeed(RSS_OFFICIAL)])
      .then(([tacticalItems, officialItems]) => {
        const combined = [...tacticalItems, ...officialItems];
        const now = Date.now();

        const relevant = combined.filter((item) => {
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

        setItems(unique.slice(0, 30));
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

      <div className="flex flex-col gap-3">
        {(() => {
          // Calcula scores uma vez para identificar o top-3
          const scored = items.map((item) => calculateRelevance(item));
          const top3Threshold = [...scored].sort((a, b) => b - a)[2] ?? -Infinity;

          return items.map((item, i) => {
            const badge = getSourceBadge(item);
            const priority = isHighPriority(item);
            const score = scored[i];
            const isTopRanked = score >= top3Threshold && i < 3;

            return (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                relative flex gap-3 rounded-xl p-3
                transition-all duration-200 active:scale-[0.99]
                ${isTopRanked
                    ? "bg-slate-900/90 border border-orange-600/50 hover:border-orange-400/60 shadow-[0_0_16px_rgba(249,115,22,0.10)]"
                    : priority
                      ? "bg-slate-900/80 border border-cyan-700/50 hover:border-cyan-400/60 shadow-[0_0_14px_rgba(34,211,238,0.07)]"
                      : "bg-slate-900/60 border border-slate-800/80 hover:border-slate-600/60"
                  }
              `}
              >
                {/* Tile operacional */}
                <OperationalTile item={item} />

                {/* Conteúdo textual */}
                <div className="flex flex-col justify-center min-w-0 flex-1">
                  {/* Badge de fonte */}
                  {badge && (
                    <span className={`self-start text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded mb-1.5 ${badge.color}`}>
                      {badge.label}
                    </span>
                  )}

                  <p className="text-sm font-semibold text-white leading-snug mb-1.5 line-clamp-2">
                    {item.title}
                  </p>

                  <div className="flex items-center gap-2 text-[10px] font-mono">
                    {item.author && (
                      <span className="text-cyan-300 uppercase tracking-wider truncate max-w-[120px]">
                        {item.author}
                      </span>
                    )}
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">
                      {formatDistanceToNow(new Date(item.pubDate), {
                        addSuffix: true,
                        locale: ptBR,
                      })}
                    </span>
                  </div>
                </div>

                {/* Badge "Em Alta" para top-3 */}
                {isTopRanked && (
                  <span className="absolute top-2.5 right-2.5 flex items-center gap-0.5 bg-orange-500/20 border border-orange-500/40 text-orange-300 text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full">
                    <TrendingUp className="w-2.5 h-2.5" />
                    Em Alta
                  </span>
                )}

                {/* Ponto de prioridade alta (apenas quando não é top-3) */}
                {priority && !isTopRanked && (
                  <span className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.9)]" />
                )}
              </a>
            );
          });
        })()}
      </div>
    </section>
  );
};
