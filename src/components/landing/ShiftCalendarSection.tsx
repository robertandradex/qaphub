import { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Calendar } from 'lucide-react';
import { 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  format, 
  getDay, 
  isSameDay,
  addMonths,
  subMonths,
  differenceInDays
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

type ShiftPreset = '12x36' | '24x72' | '8x40' | 'adm' | null;

interface ShiftConfig {
  preset: ShiftPreset;
  startDate: string;
  hasFolgaExtra: boolean;
  folgaEveryN: number;
}

const defaultConfig: ShiftConfig = {
  preset: null,
  startDate: format(new Date(), 'yyyy-MM-dd'),
  hasFolgaExtra: false,
  folgaEveryN: 3,
};

const STORAGE_KEY = 'qap_shift_config';

// Generate cycle pattern based on preset and folga extra
const generateCyclePattern = (preset: ShiftPreset, hasFolgaExtra: boolean, folgaEveryN: number): number[] => {
  if (!preset) return [];

  if (preset === 'adm') {
    // ADM is handled separately by weekday
    return [];
  }

  let baseCycle: number[] = [];
  
  if (preset === '12x36' || preset === '8x40') {
    // 1 work, 1 off
    baseCycle = [1, 0];
  } else if (preset === '24x72') {
    // 1 work, 3 off
    baseCycle = [1, 0, 0, 0];
  }

  if (!hasFolgaExtra || folgaEveryN < 2) {
    return baseCycle;
  }

  // With "Folga Extra": repeat base cycle N times, then add extra off days
  const fullCycle: number[] = [];
  for (let i = 0; i < folgaEveryN; i++) {
    fullCycle.push(...baseCycle);
  }
  // Add extra off day(s) - skip one work cycle
  fullCycle.push(0, 0);
  
  return fullCycle;
};

// Check if a given date is a work day
const isWorkDay = (date: Date, config: ShiftConfig): boolean => {
  if (!config.preset) return false;

  if (config.preset === 'adm') {
    const weekday = getDay(date);
    // 0 = Sunday, 6 = Saturday
    return weekday >= 1 && weekday <= 5;
  }

  const startDate = new Date(config.startDate);
  const daysDiff = differenceInDays(date, startDate);
  
  if (daysDiff < 0) {
    // Date is before start date, calculate backwards
    const cycle = generateCyclePattern(config.preset, config.hasFolgaExtra, config.folgaEveryN);
    if (cycle.length === 0) return false;
    const cycleIndex = ((daysDiff % cycle.length) + cycle.length) % cycle.length;
    return cycle[cycleIndex] === 1;
  }

  const cycle = generateCyclePattern(config.preset, config.hasFolgaExtra, config.folgaEveryN);
  if (cycle.length === 0) return false;
  
  const cycleIndex = daysDiff % cycle.length;
  return cycle[cycleIndex] === 1;
};

export const ShiftCalendarSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<ShiftConfig>(defaultConfig);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setConfig(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load shift config:', e);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      console.error('Failed to save shift config:', e);
    }
  }, [config]);

  const updateConfig = (updates: Partial<ShiftConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  // Generate calendar days for current month
  const calendarDays = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  // Get the starting weekday (0-6) of the month
  const startingWeekday = getDay(startOfMonth(currentMonth));

  const presets: { id: ShiftPreset; label: string }[] = [
    { id: '12x36', label: '12x36' },
    { id: '24x72', label: '24x72' },
    { id: '8x40', label: '8x40' },
    { id: 'adm', label: 'ADM' },
  ];

  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
      <CollapsibleTrigger asChild>
        <Button 
          variant="ghost" 
          className={`
            w-full justify-between h-12 px-6
            bg-[#0a0a0a] hover:bg-[#111]
            border border-white/5 rounded-2xl
            group transition-all duration-300
            ${isOpen ? 'border-white/10 bg-[#111]' : ''}
          `}
        >
          <div className="flex items-center gap-3">
            <Calendar className="w-4 h-4 text-cyan-500/70" />
            <span className="text-sm font-bold tracking-widest text-slate-300 group-hover:text-white">
              MINHA ESCALA
            </span>
          </div>
          <ChevronDown 
            className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-white' : ''}`} 
          />
        </Button>
      </CollapsibleTrigger>
      
      <CollapsibleContent className="pt-3 animate-accordion-down">
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-4 space-y-4">
          
          {/* Presets */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
              Tipo de Escala
            </span>
            <div className="grid grid-cols-4 gap-2">
              {presets.map((preset) => (
                <Button
                  key={preset.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => updateConfig({ preset: preset.id })}
                  className={`
                    h-9 text-xs font-bold tracking-wide
                    border transition-all
                    ${config.preset === preset.id 
                      ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300' 
                      : 'bg-[#111] border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                    }
                  `}
                >
                  {preset.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Start Date */}
          {config.preset && config.preset !== 'adm' && (
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
                Primeiro dia de Trabalho
              </span>
              <input
                type="date"
                value={config.startDate}
                onChange={(e) => updateConfig({ startDate: e.target.value })}
                className="w-full h-10 px-3 bg-[#111] border border-white/10 rounded-lg text-sm text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
              />
            </div>
          )}

          {/* Folga Extra Option - Only for 12x36 and 24x72 */}
          {(config.preset === '12x36' || config.preset === '8x40') && (
            <div className="space-y-3 p-3 bg-[#080808] rounded-xl border border-white/5">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.hasFolgaExtra}
                  onChange={(e) => updateConfig({ hasFolgaExtra: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-[#111] accent-cyan-500"
                />
                <span className="text-xs text-slate-300">Tem Folga Extra (Folgão)?</span>
              </label>
              
              {config.hasFolgaExtra && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">A cada</span>
                  <input
                    type="number"
                    min={2}
                    max={10}
                    value={config.folgaEveryN}
                    onChange={(e) => updateConfig({ folgaEveryN: parseInt(e.target.value) || 3 })}
                    className="w-14 h-8 px-2 bg-[#111] border border-white/10 rounded text-center text-sm text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
                  />
                  <span className="text-[10px] text-slate-500">plantões</span>
                </div>
              )}
            </div>
          )}

          {/* Calendar */}
          {config.preset && (
            <div className="space-y-3">
              {/* Month Navigation */}
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                  className="h-8 w-8 p-0 text-slate-400 hover:text-white"
                >
                  ‹
                </Button>
                <span className="text-sm font-bold text-slate-200 capitalize">
                  {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                  className="h-8 w-8 p-0 text-slate-400 hover:text-white"
                >
                  ›
                </Button>
              </div>

              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map((day, i) => (
                  <div key={i} className="h-6 flex items-center justify-center">
                    <span className="text-[10px] text-slate-600 font-mono">{day}</span>
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1">
                {/* Empty cells for days before month starts */}
                {Array.from({ length: startingWeekday }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-9" />
                ))}
                
                {/* Actual days */}
                {calendarDays.map((day) => {
                  const isWork = isWorkDay(day, config);
                  const isToday = isSameDay(day, new Date());
                  
                  return (
                    <div
                      key={day.toISOString()}
                      className={`
                        h-9 flex items-center justify-center rounded-lg
                        text-xs font-mono transition-colors
                        ${isWork 
                          ? 'bg-rose-600/30 text-rose-300' 
                          : 'bg-emerald-600/20 text-emerald-400'
                        }
                        ${isToday ? 'ring-1 ring-white/40' : ''}
                      `}
                    >
                      {format(day, 'd')}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-600/50" />
                  <span className="text-[10px] text-slate-500">Trabalho</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-600/40" />
                  <span className="text-[10px] text-slate-500">Folga</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
