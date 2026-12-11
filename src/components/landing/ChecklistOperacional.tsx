import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  LucideIcon,
  ArrowLeft, X, Copy, Trash2, ClipboardList, Check,
  AlertTriangle,
  // Procedure icons
  Siren,
  ShieldAlert,
  Zap,
  HeartPulse,
  Volume2,
  Car,
  Ambulance,
  Gauge,
  Package,
  Shield,
  Hammer,
  Pill,
  Leaf,
  Crosshair,
  AlertOctagon,
  Lock,
  Truck,
} from 'lucide-react';
import { procedimentos, Procedure, ProcedureItem, ItemState } from '@/data/procedimentos';

// ─────────────────────────────────────────────────────────────────────────────
// Types & Constants
// ─────────────────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'qaphub_procedimentos_v1';
const USAGE_KEY   = 'qaphub_proc_usage_v1';

type ChecklistState = Record<string, Record<string, ItemState>>;

/** Per-procedure usage record */
type UsageEntry = {
  count: number;        // total number of accesses (for display badge)
  lastAccessed: number; // ms timestamp of the most recent access (always updated)
  sortScore: number;    // ms timestamp used for ordering — only advances after SORT_COOLDOWN_MS
};
type UsageCount = Record<string, UsageEntry>;

/** 1 hour in ms — card position is frozen for this long after each access */
const SORT_COOLDOWN_MS = 3_600_000;

// ─────────────────────────────────────────────────────────────────────────────
// Icon map — one Lucide icon per procedure ID
// ─────────────────────────────────────────────────────────────────────────────

const PROCEDURE_ICONS: Record<string, LucideIcon> = {
  'maria-da-penha':     Siren,
  'ameaca':             ShieldAlert,
  'vias-de-fato':       Zap,
  'lesao-corporal':     HeartPulse,
  'perturbacao-sossego':Volume2,
  'acidente-sem-vitima':Car,
  'acidente-com-vitima':Ambulance,
  'embriaguez-volante': Gauge,
  'furto':              Package,
  'roubo':              Shield,
  'dano':               Hammer,
  'trafico-drogas':     Pill,
  'posse-drogas':       Leaf,
  'porte-ilegal-arma':  Crosshair,
  'homicidio':          AlertOctagon,
  'mandado-prisao':     Lock,
  'apreensao-veiculo':  Truck,
};

// ─────────────────────────────────────────────────────────────────────────────
// Persistence helpers
// ─────────────────────────────────────────────────────────────────────────────

const loadJSON = <T extends object>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; }
  catch { return fallback; }
};

const saveJSON = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota */ }
};

/**
 * Migrate old format (plain number) to new UsageEntry format.
 * Safe to call on first load or after the schema change.
 */
const migrateUsageData = (raw: Record<string, unknown>): UsageCount => {
  const result: UsageCount = {};
  for (const [id, val] of Object.entries(raw)) {
    if (typeof val === 'number') {
      // Old format: just a count — preserve count, no timestamps
      result[id] = { count: val, lastAccessed: 0, sortScore: 0 };
    } else if (val && typeof val === 'object') {
      const v = val as Partial<UsageEntry>;
      result[id] = {
        count:        v.count        ?? 0,
        lastAccessed: v.lastAccessed ?? 0,
        sortScore:    v.sortScore    ?? 0,
      };
    }
  }
  return result;
};

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

const stateSymbol = (s: ItemState) =>
  s === 'done' ? '✅' : s === 'na' ? '❌' : '☐';

/** Render *bold* markers as <strong> */
const parseBold = (text: string): React.ReactNode[] =>
  text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') && part.length > 2
      ? <strong key={i} className="font-bold">{part.slice(1, -1)}</strong>
      : <React.Fragment key={i}>{part}</React.Fragment>
  );

const formatProcedureText = (
  procedure: Procedure,
  stateMap: Record<string, ItemState>,
  useCurrentState: boolean
): string => {
  const lines: string[] = [
    `🚨 *${procedure.title}* 🚨`,
    '➖➖➖➖➖➖➖➖➖➖➖➖',
  ];
  for (const item of procedure.items) {
    if (item.type === 'static') {
      lines.push(item.text);
    } else {
      const s = useCurrentState ? (stateMap[item.id] || 'pending') : 'pending';
      lines.push(`${stateSymbol(s)} ${item.text}`);
    }
  }
  return lines.join('\n');
};

// ─────────────────────────────────────────────────────────────────────────────
// Color map
// ─────────────────────────────────────────────────────────────────────────────

const colorMap: Record<string, {
  border: string; bg: string; text: string;
  bar: string; iconBg: string;
}> = {
  rose:   { border: 'border-rose-500/30',   bg: 'bg-rose-500/10',   text: 'text-rose-400',   bar: 'from-rose-500 to-pink-400',     iconBg: 'bg-rose-500/15'   },
  amber:  { border: 'border-amber-500/30',  bg: 'bg-amber-500/10',  text: 'text-amber-400',  bar: 'from-amber-500 to-yellow-400',  iconBg: 'bg-amber-500/15'  },
  orange: { border: 'border-orange-500/30', bg: 'bg-orange-500/10', text: 'text-orange-400', bar: 'from-orange-500 to-amber-400',  iconBg: 'bg-orange-500/15' },
  red:    { border: 'border-red-500/30',    bg: 'bg-red-500/10',    text: 'text-red-400',    bar: 'from-red-500 to-rose-400',      iconBg: 'bg-red-500/15'    },
  yellow: { border: 'border-yellow-500/30', bg: 'bg-yellow-500/10', text: 'text-yellow-400', bar: 'from-yellow-500 to-amber-400',  iconBg: 'bg-yellow-500/15' },
  sky:    { border: 'border-sky-500/30',    bg: 'bg-sky-500/10',    text: 'text-sky-400',    bar: 'from-sky-500 to-cyan-400',      iconBg: 'bg-sky-500/15'    },
  purple: { border: 'border-purple-500/30', bg: 'bg-purple-500/10', text: 'text-purple-400', bar: 'from-purple-500 to-violet-400', iconBg: 'bg-purple-500/15' },
  violet: { border: 'border-violet-500/30', bg: 'bg-violet-500/10', text: 'text-violet-400', bar: 'from-violet-500 to-purple-400', iconBg: 'bg-violet-500/15' },
  green:  { border: 'border-green-500/30',  bg: 'bg-green-500/10',  text: 'text-green-400',  bar: 'from-green-500 to-emerald-400', iconBg: 'bg-green-500/15'  },
  blue:   { border: 'border-blue-500/30',   bg: 'bg-blue-500/10',   text: 'text-blue-400',   bar: 'from-blue-500 to-cyan-400',     iconBg: 'bg-blue-500/15'   },
  cyan:   { border: 'border-cyan-500/30',   bg: 'bg-cyan-500/10',   text: 'text-cyan-400',   bar: 'from-cyan-500 to-sky-400',      iconBg: 'bg-cyan-500/15'   },
  slate:  { border: 'border-slate-500/30',  bg: 'bg-slate-500/10',  text: 'text-slate-400',  bar: 'from-slate-500 to-zinc-400',    iconBg: 'bg-slate-500/15'  },
  zinc:   { border: 'border-zinc-500/30',   bg: 'bg-zinc-500/10',   text: 'text-zinc-400',   bar: 'from-zinc-500 to-slate-400',    iconBg: 'bg-zinc-500/15'   },
};

const getColor = (c: string) => colorMap[c] ?? colorMap['blue'];

// ─────────────────────────────────────────────────────────────────────────────
// Sub-component: Procedure Grid
// ─────────────────────────────────────────────────────────────────────────────

interface ProcedureGridProps {
  sorted: Procedure[];
  usageCount: UsageCount;
  checklistState: ChecklistState;
  onSelect: (p: Procedure) => void;
  onCopyAll: () => void;
  copyAllDone: boolean;
}

const ProcedureGrid: React.FC<ProcedureGridProps> = ({
  sorted, usageCount, checklistState, onSelect, onCopyAll, copyAllDone
}) => {
  const getProgressSummary = (p: Procedure) => {
    const s = checklistState[p.id] || {};
    const checkItems = p.items.filter(i => i.type === 'check');
    const naCount   = checkItems.filter(i => (s[i.id] || 'pending') === 'na').length;
    const doneCount = checkItems.filter(i => (s[i.id] || 'pending') === 'done').length;
    const totalValid = checkItems.length - naCount;
    return {
      done: doneCount,
      total: checkItems.length,
      totalValid,
      percent: totalValid === 0 ? 0 : doneCount / totalValid,
    };
  };

  return (
    <div className="flex-1 overflow-y-auto overscroll-contain">
      {/* Copy All */}
      <div className="px-4 pt-4 pb-3">
        <button
          type="button"
          id="checklist-copy-all-btn"
          onClick={onCopyAll}
          className={`
            w-full flex items-center justify-center gap-2.5 px-4 py-3.5
            rounded-xl border transition-all duration-300 text-sm font-semibold tracking-wide
            ${copyAllDone
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
              : 'bg-blue-500/10 border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/40 text-blue-400'}
          `}
        >
          {copyAllDone
            ? <><Check className="w-4 h-4" aria-hidden="true" /> Copiado com sucesso!</>
            : <><Copy className="w-4 h-4" aria-hidden="true" /> Copiar Todos os Procedimentos</>}
        </button>
        <p className="text-[10px] text-slate-400 text-center mt-1.5 font-mono">
          Copia todos no formato padrão (pendente)
        </p>
      </div>

      {/* Cards */}
      <div className="px-4 pb-8 grid grid-cols-2 gap-2.5">
        {sorted.map(proc => {
          const { done, totalValid, percent } = getProgressSummary(proc);
          const c = getColor(proc.color);
          const hasProgress = done > 0;
          const isComplete  = totalValid > 0 && done === totalValid;
          const ProcIcon    = PROCEDURE_ICONS[proc.id] ?? ClipboardList;
          const uses = usageCount[proc.id]?.count ?? 0;

          return (
            <button
              type="button"
              key={proc.id}
              id={`checklist-card-${proc.id}`}
              onClick={() => onSelect(proc)}
              className={`
                group flex flex-col items-center justify-center gap-3 p-4 text-center
                bg-[#0d0d0d] hover:bg-[#161616]
                border ${hasProgress ? c.border : 'border-white/5 hover:border-white/12'}
                rounded-xl transition-all duration-200 active:scale-[0.96]
                ${isComplete ? 'shadow-[0_0_16px_rgba(34,197,94,0.07)]' : ''}
              `}
            >
              {/* Icon + badge overlay */}
              <div className="relative flex-shrink-0">
                <div className={`
                  flex items-center justify-center w-12 h-12 rounded-xl
                  ${hasProgress ? c.iconBg : 'bg-white/5 group-hover:bg-white/8'}
                  border ${hasProgress ? c.border : 'border-white/8'}
                  transition-all duration-200
                `}>
                  <ProcIcon
                    size={22}
                    aria-hidden="true"
                    className={`${hasProgress ? c.text : 'text-slate-400 group-hover:text-slate-300'} transition-colors`}
                  />
                </div>
                {isComplete && (
                  <span aria-label="Concluído" className="absolute -top-1.5 -right-1.5 text-[9px] text-emerald-400 font-mono bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.5 rounded-full leading-none">
                    ✓
                  </span>
                )}
                {uses > 1 && !isComplete && (
                  <span aria-label={`${uses} acessos`} className="absolute -top-1.5 -right-1.5 text-[9px] text-slate-300 font-mono bg-slate-800 border border-white/10 px-1 py-0.5 rounded-full leading-none">
                    {uses}×
                  </span>
                )}
              </div>

              {/* Title */}
              <span className={`
                text-[11px] font-bold uppercase leading-snug text-center
                ${hasProgress ? c.text : 'text-slate-300 group-hover:text-slate-100'}
                transition-colors
              `}>
                {proc.title}
              </span>

              {/* Progress bar */}
              {hasProgress && (
                <div className="w-full">
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${isComplete ? 'from-emerald-500 to-green-400' : c.bar} transition-all duration-500`}
                      style={{ width: `${percent * 100}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-slate-400 mt-0.5 block font-mono">
                    {done}/{totalValid} concluídos
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Sub-component: Static item renderers
// ─────────────────────────────────────────────────────────────────────────────

const StaticItem: React.FC<{ item: ProcedureItem }> = ({ item }) => {
  const text = item.text;

  // OBS block — tactical alert callout
  if (text.startsWith('OBS.:')) {
    return (
      <div className="mx-1 my-2.5 flex gap-3 px-4 py-3 rounded-xl bg-amber-900/20 border-l-4 border-amber-500">
        <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden />
        <p className="text-[12px] text-amber-200/90 leading-snug font-medium">
          <span className="font-bold text-amber-300">OBS.:</span>
          {text.replace(/^OBS\.:/, '')}
        </p>
      </div>
    );
  }

  // Bullet point note
  if (text.startsWith('•')) {
    return (
      <div className="mx-1 my-1 px-3 py-2 rounded-lg bg-slate-900/50 border-l-2 border-slate-600/50">
        <p className="text-[11px] text-slate-400 font-mono leading-snug">{text}</p>
      </div>
    );
  }

  // Sub-header (NO LOCAL:, NA DP:, EM CASO DE FLAGRANTE:, etc.)
  return (
    <div className="mx-1 my-2 px-3 py-2 rounded-lg bg-blue-500/5 border-l-2 border-blue-500/40">
      <p className="text-[11px] text-blue-300/80 font-bold font-mono leading-snug uppercase tracking-wide">
        {text}
      </p>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Sub-component: Checklist Item Row
// ─────────────────────────────────────────────────────────────────────────────

interface ItemRowProps {
  item: ProcedureItem;
  state: ItemState;
  onCheck: () => void;
  onNA: () => void;
}

const ItemRow: React.FC<ItemRowProps> = ({ item, state, onCheck, onNA }) => {
  const isDone = state === 'done';
  const isNA   = state === 'na';

  if (item.type === 'static') return <StaticItem item={item} />;

  return (
    <div
      className={`
        flex items-center gap-2.5 px-3 py-3 rounded-xl border
        transition-all duration-200
        ${isDone
          ? 'bg-emerald-500/5 border-emerald-500/15'
          : isNA
          ? 'bg-slate-900/40 border-slate-700/20'
          : 'bg-[#101010] border-white/5 hover:border-white/10'}
      `}
    >
      {/* Check button */}
      <button
        type="button"
        id={`item-check-${item.id}`}
        onClick={onCheck}
        disabled={isNA}
        aria-label={isDone ? 'Marcar como pendente' : 'Marcar como feito'}
        className={`
          flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
          text-base transition-all duration-200 active:scale-90
          ${isDone
            ? 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.15)]'
            : isNA
            ? 'opacity-20 cursor-not-allowed bg-white/5'
            : 'bg-white/5 hover:bg-emerald-500/10 hover:text-emerald-400 text-slate-400'}
        `}
      >
        {isDone ? '✅' : <span className="text-slate-400 text-sm" aria-hidden="true">☐</span>}
      </button>

      {/* Text */}
      <span
        className={`
          flex-1 text-[13px] leading-snug transition-all duration-200
          ${isNA ? 'line-through text-slate-400' : isDone ? 'text-slate-300' : 'text-slate-100'}
        `}
      >
        {parseBold(item.text)}
      </span>

      {/* N/A button */}
      <button
        type="button"
        id={`item-na-${item.id}`}
        onClick={onNA}
        disabled={isDone}
        aria-label={isNA ? 'Remover marcação N/A' : 'Marcar como não se aplica'}
        className={`
          flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
          text-sm transition-all duration-200 active:scale-90
          ${isNA
            ? 'bg-red-500/20 text-red-400 shadow-[0_0_8px_rgba(248,113,113,0.15)]'
            : isDone
            ? 'opacity-20 cursor-not-allowed bg-white/5'
            : 'bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-slate-400'}
        `}
      >
        {isNA ? '❌' : <X className="w-3.5 h-3.5" aria-hidden="true" />}
      </button>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Sub-component: Single Procedure Checklist View
// ─────────────────────────────────────────────────────────────────────────────

interface ProcedureViewProps {
  procedure: Procedure;
  stateMap: Record<string, ItemState>;
  onCheck: (itemId: string) => void;
  onNA: (itemId: string) => void;
  onClear: () => void;
  onCopy: () => void;
  copyDone: boolean;
}

const ProcedureView: React.FC<ProcedureViewProps> = ({
  procedure, stateMap, onCheck, onNA, onClear, onCopy, copyDone,
}) => {
  const checkItems = procedure.items.filter(i => i.type === 'check');
  const naCount    = checkItems.filter(i => (stateMap[i.id] || 'pending') === 'na').length;
  const doneCount  = checkItems.filter(i => (stateMap[i.id] || 'pending') === 'done').length;
  const totalValid = checkItems.length - naCount;
  const percent    = totalValid === 0 ? 0 : doneCount / totalValid;
  const isComplete = totalValid > 0 && doneCount === totalValid;
  const c          = getColor(procedure.color);
  const ProcIcon   = PROCEDURE_ICONS[procedure.id] ?? ClipboardList;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Progress section */}
      <div className="px-4 py-3 border-b border-white/5 flex-shrink-0">
        {/* Icon + progress label */}
          <div className="flex items-center gap-3 mb-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${c.iconBg} border ${c.border}`}>
            <ProcIcon size={16} className={c.text} aria-hidden="true" />
          </div>
          <div className="flex-1 flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Progresso</span>
            <span className={`text-[11px] font-mono font-semibold ${isComplete ? 'text-emerald-400' : 'text-slate-300'}`}>
              {isComplete
                ? '✅ Concluído!'
                : `${doneCount} / ${totalValid === 0 ? '–' : totalValid}`}
              {naCount > 0 && !isComplete &&
                <span className="text-slate-400 ml-1">({naCount} N/A)</span>}
            </span>
          </div>
        </div>

        {/* Bar */}
        <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${isComplete ? 'from-emerald-500 to-green-400' : c.bar} transition-all duration-500 ease-out`}
            style={{ width: `${Math.min(percent * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Items list */}
      <div className="flex-1 overflow-y-auto overscroll-contain px-3 py-3 space-y-1.5">
        {procedure.items.map(item => (
          <ItemRow
            key={item.id}
            item={item}
            state={stateMap[item.id] || 'pending'}
            onCheck={() => onCheck(item.id)}
            onNA={() => onNA(item.id)}
          />
        ))}
        <div className="h-4" />
      </div>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/5 flex gap-3 flex-shrink-0">
        <button
          type="button"
          id="checklist-clear-btn"
          onClick={onClear}
          className="
            flex items-center gap-2 px-4 py-3.5 rounded-xl
            bg-red-500/8 border border-red-500/15
            hover:bg-red-500/15 hover:border-red-500/30
            transition-all text-red-400 text-xs font-bold tracking-wide
            flex-1 justify-center active:scale-[0.97]
          "
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          Limpar
        </button>
        <button
          type="button"
          id="checklist-copy-proc-btn"
          onClick={onCopy}
          className={`
            flex items-center gap-2 px-4 py-3.5 rounded-xl
            border transition-all text-xs font-bold tracking-wide
            flex-[2] justify-center active:scale-[0.97]
            ${copyDone
              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
              : 'bg-blue-500/10 border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/40 text-blue-400'}
          `}
        >
          {copyDone
            ? <><Check className="w-3.5 h-3.5" aria-hidden="true" /> Copiado!</>
            : <><Copy className="w-3.5 h-3.5" aria-hidden="true" /> Copiar Procedimento</>}
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Main: ChecklistOperacional
// ─────────────────────────────────────────────────────────────────────────────

export const ChecklistOperacional: React.FC = () => {
  const [isOpen,             setIsOpen]             = useState(false);
  const [selectedProcedure,  setSelectedProcedure]  = useState<Procedure | null>(null);
  const [checklistState,     setChecklistState]     = useState<ChecklistState>({});
  const [usageCount,         setUsageCount]         = useState<UsageCount>({});
  const [copyFeedback,       setCopyFeedback]       = useState<'proc' | 'all' | null>(null);
  const initialized = useRef(false);

  // Load persisted data
  useEffect(() => {
    setChecklistState(loadJSON<ChecklistState>(STORAGE_KEY, {}));
    setUsageCount(migrateUsageData(loadJSON<Record<string, unknown>>(USAGE_KEY, {})));
    initialized.current = true;
  }, []);

  // Scroll lock & Escape key
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedProcedure) {
          setSelectedProcedure(null);
        } else {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, selectedProcedure]);

  // Sorted procedures — position is based on sortScore, which only advances
  // after SORT_COOLDOWN_MS (1 hour) has elapsed since the last access.
  // This keeps cards frozen in place during an active incident.
  const sortedProcedimentos = useMemo(() =>
    [...procedimentos].sort(
      (a, b) => (usageCount[b.id]?.sortScore ?? 0) - (usageCount[a.id]?.sortScore ?? 0)
    ),
    [usageCount]
  );

  // Active count (any progress)
  const activeCount = useMemo(() =>
    Object.keys(checklistState).filter(k =>
      Object.values(checklistState[k]).some(v => v !== 'pending')
    ).length,
    [checklistState]
  );

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleSelectProcedure = useCallback((proc: Procedure) => {
    setUsageCount(prev => {
      const now   = Date.now();
      const entry = prev[proc.id] ?? { count: 0, lastAccessed: 0, sortScore: 0 };

      // Only promote sortScore if ≥ 1 hour has passed since the last access.
      // This freezes the card's position during an ongoing incident.
      const isStale = now - entry.lastAccessed > SORT_COOLDOWN_MS;

      const next: UsageCount = {
        ...prev,
        [proc.id]: {
          count:        entry.count + 1,
          lastAccessed: now,
          sortScore:    isStale ? now : entry.sortScore,
        },
      };
      saveJSON(USAGE_KEY, next);
      return next;
    });
    setSelectedProcedure(proc);
  }, []);

  const handleCheck = useCallback((procedureId: string, itemId: string) => {
    setChecklistState(prev => {
      const ps  = prev[procedureId] || {};
      const cur = ps[itemId] || 'pending';
      if (cur === 'na') return prev;
      const next: ItemState = cur === 'done' ? 'pending' : 'done';
      const newState = { ...prev, [procedureId]: { ...ps, [itemId]: next } };
      saveJSON(STORAGE_KEY, newState);
      return newState;
    });
  }, []);

  const handleNA = useCallback((procedureId: string, itemId: string) => {
    setChecklistState(prev => {
      const ps  = prev[procedureId] || {};
      const cur = ps[itemId] || 'pending';
      if (cur === 'done') return prev;
      const next: ItemState = cur === 'na' ? 'pending' : 'na';
      const newState = { ...prev, [procedureId]: { ...ps, [itemId]: next } };
      saveJSON(STORAGE_KEY, newState);
      return newState;
    });
  }, []);

  const handleClear = useCallback((procedureId: string) => {
    setChecklistState(prev => {
      const newState = { ...prev };
      delete newState[procedureId];
      saveJSON(STORAGE_KEY, newState);
      return newState;
    });
  }, []);

  const showCopyFeedback = (type: 'proc' | 'all') => {
    setCopyFeedback(type);
    setTimeout(() => setCopyFeedback(null), 2500);
  };

  const handleCopyProcedure = useCallback(async (procedure: Procedure) => {
    const text = formatProcedureText(procedure, checklistState[procedure.id] || {}, true);
    try { await navigator.clipboard.writeText(text); showCopyFeedback('proc'); } catch { /* */ }
  }, [checklistState]);

  const handleCopyAll = useCallback(async () => {
    const text = procedimentos.map(p => formatProcedureText(p, {}, false)).join('\n\n');
    try { await navigator.clipboard.writeText(text); showCopyFeedback('all'); } catch { /* */ }
  }, []);

  const handleClose = () => { setIsOpen(false); setSelectedProcedure(null); };

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <>
      {/* ── Trigger Button ─────────────────────────────────────────────────── */}
      <button
        type="button"
        id="checklist-operacional-trigger"
        onClick={() => setIsOpen(true)}
        className="
          relative group overflow-hidden
          h-auto min-h-[72px] w-full
          flex items-center gap-4 px-5 py-4
          bg-[#0b0f17] hover:bg-[#111620]
          border border-blue-500/20 hover:border-blue-500/40
          rounded-xl transition-all duration-300 active:scale-[0.98]
        "
      >
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-blue-500/60 to-transparent" aria-hidden="true" />

        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex-shrink-0 group-hover:border-blue-500/40 transition-colors">
          <ClipboardList className="w-5 h-5 text-blue-400" aria-hidden="true" />
        </div>

        <div className="flex flex-col items-start gap-0.5 flex-1 min-w-0">
          <span className="font-bold text-sm text-slate-100 tracking-widest group-hover:text-white transition-colors uppercase">
            Procedimentos Operacionais
          </span>
          <span className="text-[10px] text-slate-400 font-mono leading-tight group-hover:text-slate-300">
            Checklists interativos · {procedimentos.length} ocorrências
          </span>
        </div>

        {activeCount > 0 && (
          <span className="flex-shrink-0 text-[10px] font-bold font-mono text-blue-300 bg-blue-500/15 border border-blue-500/25 px-2 py-1 rounded-full">
            {activeCount} ativo{activeCount > 1 ? 's' : ''}
          </span>
        )}
      </button>

      {/* ── Modal ──────────────────────────────────────────────────────────── */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checklist-modal-title"
          className="fixed inset-0 z-[60] flex flex-col"
          style={{ background: 'rgba(5, 5, 5, 0.97)', backdropFilter: 'blur(12px)' }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-4 py-4 border-b border-white/5 flex-shrink-0"
            style={{ paddingTop: `calc(env(safe-area-inset-top, 0px) + 1rem)` }}
          >
            {selectedProcedure
              ? (
                <button
                  type="button"
                  id="checklist-back-btn"
                  onClick={() => setSelectedProcedure(null)}
                  aria-label="Voltar"
                  className="flex items-center justify-center w-9 h-9 rounded-xl hover:bg-white/8 transition-colors active:scale-90"
                >
                  <ArrowLeft className="w-5 h-5 text-slate-300" aria-hidden="true" />
                </button>
              )
              : <div className="w-9 h-9 flex-shrink-0" />
            }

            <div className="flex-1 min-w-0">
              {selectedProcedure ? (
                <>
                  <p className="text-[9px] text-slate-400 font-mono uppercase tracking-widest">Procedimento Operacional</p>
                  <h2 id="checklist-modal-title" className="text-sm font-bold text-white uppercase leading-tight truncate">
                    {selectedProcedure.title}
                  </h2>
                </>
              ) : (
                <>
                  <p className="text-[9px] text-slate-400 font-mono uppercase tracking-widest">QAP Hub</p>
                  <h2 id="checklist-modal-title" className="text-sm font-bold text-white uppercase">Procedimentos Operacionais</h2>
                </>
              )}
            </div>

            <button
              type="button"
              id="checklist-close-btn"
              onClick={handleClose}
              aria-label="Fechar"
              className="flex items-center justify-center w-9 h-9 rounded-xl hover:bg-white/8 transition-colors active:scale-90"
            >
              <X className="w-5 h-5 text-slate-300" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          {selectedProcedure
            ? (
              <ProcedureView
                procedure={selectedProcedure}
                stateMap={checklistState[selectedProcedure.id] || {}}
                onCheck={(id) => handleCheck(selectedProcedure.id, id)}
                onNA={(id)    => handleNA(selectedProcedure.id, id)}
                onClear={()   => handleClear(selectedProcedure.id)}
                onCopy={()    => handleCopyProcedure(selectedProcedure)}
                copyDone={copyFeedback === 'proc'}
              />
            )
            : (
              <ProcedureGrid
                sorted={sortedProcedimentos}
                usageCount={usageCount}
                checklistState={checklistState}
                onSelect={handleSelectProcedure}
                onCopyAll={handleCopyAll}
                copyAllDone={copyFeedback === 'all'}
              />
            )
          }
        </div>
      )}
    </>
  );
};
