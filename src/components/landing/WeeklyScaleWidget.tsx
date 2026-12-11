import { useState, useEffect, useMemo } from 'react';
import { addDays, format, isToday } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CalendarDays } from 'lucide-react';
import { getShiftStatus, loadShiftConfig, ShiftConfig, SHIFT_STORAGE_KEY } from '@/hooks/useShiftStatus';

const statusColors: Record<number, { bg: string; border: string; label: string }> = {
  0: { bg: 'bg-emerald-600/20', border: 'border-emerald-500/50', label: 'Folga' },
  1: { bg: 'bg-rose-600/20', border: 'border-rose-500/50', label: 'Plantão' },
  2: { bg: 'bg-amber-500/20', border: 'border-amber-500/50', label: 'Sobreaviso' },
};

const neutralStyle = { bg: 'bg-slate-800/30', border: 'border-white/5', label: '—' };

export const WeeklyScaleWidget = () => {
  const [config, setConfig] = useState<ShiftConfig>(loadShiftConfig);

  useEffect(() => {
    const handler = () => setConfig(loadShiftConfig());
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const hasConfig = config.preset || (config.useCustomCycle && config.customCycle.length > 0);

  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const date = addDays(today, i);
      const status = hasConfig ? getShiftStatus(date, config) : null;
      return { date, status };
    });
  }, [config, hasConfig]);

  if (!hasConfig) return null;

  return (
    <section className="w-full animate-fade-in mb-2" aria-label="Previsão dos próximos 7 dias">
      <div className="flex items-center gap-2 mb-3 px-2">
        <CalendarDays className="w-3 h-3 text-cyan-400" aria-hidden="true" />
        <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
          Próximos 7 dias
        </h2>
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {days.map(({ date, status }) => {
          const today = isToday(date);
          const style = status !== null ? statusColors[status] : neutralStyle;
          const dayLabel = format(date, "d 'de' MMMM", { locale: ptBR });

          return (
            <div
              key={date.toISOString()}
              aria-label={`${today ? 'Hoje, ' : ''}${dayLabel} — ${style.label}`}
              className={`
                flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all
                ${style.bg} ${style.border}
                ${today ? 'ring-2 ring-cyan-500/60 scale-105' : ''}
              `}
            >
              <span className={`text-[9px] uppercase font-bold tracking-wider ${today ? 'text-cyan-400' : 'text-slate-400'}`}>
                {today ? 'HOJE' : format(date, 'EEE', { locale: ptBR }).toUpperCase().slice(0, 3)}
              </span>
              <span className={`text-sm font-bold ${today ? 'text-white' : 'text-slate-200'}`}>
                {format(date, 'd')}
              </span>
              {status !== null && (
                <div
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full mt-1 ${
                    status === 1 ? 'bg-rose-500' : status === 0 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
