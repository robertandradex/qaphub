import { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Calendar, Plus, Trash2, Settings } from 'lucide-react';
import { 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  format, 
  getDay, 
  isSameDay,
  addMonths,
  subMonths,
  differenceInDays,
  isBefore,
  parseISO
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

// 0 = Folga, 1 = Trabalho, 2 = Sobreaviso, null = Neutro (antes da data inicial)
type ShiftStatus = 0 | 1 | 2;
type ShiftPreset = '12x36' | '12x60' | '24x72' | '8x40' | 'adm' | null;
type ConfigTab = 'rapida' | 'personalizar';

interface CycleStep {
  days: number;
  status: ShiftStatus;
}

interface ShiftConfig {
  preset: ShiftPreset;
  startDate: string;
  customCycle: CycleStep[];
  fixedOffDays: number[]; // 0=Dom, 1=Seg, ..., 6=Sab
  useCustomCycle: boolean;
  hasFolgao: boolean;
  folgaoInterval: number; // A cada X plantões
}

const defaultConfig: ShiftConfig = {
  preset: null,
  startDate: format(new Date(), 'yyyy-MM-dd'),
  customCycle: [],
  fixedOffDays: [],
  useCustomCycle: false,
  hasFolgao: false,
  folgaoInterval: 3,
};

const STORAGE_KEY = 'qap_shift_config_v3';

// Generate cycle array from preset
const getPresetCycle = (preset: ShiftPreset): ShiftStatus[] => {
  switch (preset) {
    case '12x36':
    case '8x40':
      return [1, 0]; // 1 trabalho, 1 folga
    case '12x60':
      return [1, 0, 0]; // 1 trabalho, 2 folgas
    case '24x72':
      return [1, 0, 0, 0]; // 1 trabalho, 3 folgas
    default:
      return [];
  }
};

// Convert custom cycle steps to flat array
const customCycleToArray = (steps: CycleStep[]): ShiftStatus[] => {
  const result: ShiftStatus[] = [];
  steps.forEach(step => {
    for (let i = 0; i < step.days; i++) {
      result.push(step.status);
    }
  });
  return result;
};

// Get shift status for a given date with hierarchy:
// 1. Date < StartDate? -> null (neutral)
// 2. Fixed Off Day? -> 0 (folga)
// 3. Folgão day? -> 0 (folga)
// 4. Normal cycle calculation
const getShiftStatus = (date: Date, config: ShiftConfig): ShiftStatus | null => {
  const startDate = parseISO(config.startDate);
  
  // 1. Before start date -> neutral
  if (isBefore(date, startDate)) {
    return null;
  }
  
  const weekday = getDay(date); // 0=Dom, 6=Sab
  
  // 2. Fixed off days override everything
  if (config.fixedOffDays.includes(weekday)) {
    return 0; // Folga
  }

  // ADM preset: Mon-Fri work, Sat-Sun off
  if (config.preset === 'adm' && !config.useCustomCycle) {
    return weekday >= 1 && weekday <= 5 ? 1 : 0;
  }

  // Get the cycle array
  let cycle: ShiftStatus[] = [];
  if (config.useCustomCycle && config.customCycle.length > 0) {
    cycle = customCycleToArray(config.customCycle);
  } else if (config.preset) {
    cycle = getPresetCycle(config.preset);
  }

  if (cycle.length === 0) return 0;

  const daysDiff = differenceInDays(date, startDate);
  
  // Calculate cycle index
  const cycleIndex = daysDiff % cycle.length;
  const baseStatus = cycle[cycleIndex];
  
  // 3. Folgão logic - only applies if hasFolgao is enabled and this would be a work day
  if (config.hasFolgao && config.folgaoInterval > 0 && baseStatus === 1) {
    // Count how many work days have occurred from start date to this date (inclusive)
    let workDayCount = 0;
    
    for (let d = 0; d <= daysDiff; d++) {
      const checkIndex = d % cycle.length;
      if (cycle[checkIndex] === 1) {
        workDayCount++;
      }
    }
    
    // If this work day hits the folgão interval, it becomes a folga
    if (workDayCount > 0 && workDayCount % (config.folgaoInterval + 1) === 0) {
      return 0; // Folga (Folgão)
    }
  }

  return baseStatus;
};

const weekDayLabels = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const weekDayShort = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

export const ShiftCalendarSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [configTab, setConfigTab] = useState<ConfigTab>('rapida');
  const [config, setConfig] = useState<ShiftConfig>(defaultConfig);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setConfig({ ...defaultConfig, ...parsed });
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

  // Calendar days for current month
  const calendarDays = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const startingWeekday = getDay(startOfMonth(currentMonth));

  const presets: { id: ShiftPreset; label: string }[] = [
    { id: '12x36', label: '12x36' },
    { id: '12x60', label: '12x60' },
    { id: '24x72', label: '24x72' },
    { id: '8x40', label: '8x40' },
    { id: 'adm', label: 'ADM' },
  ];

  const handlePresetSelect = (preset: ShiftPreset) => {
    updateConfig({ 
      preset, 
      useCustomCycle: false,
      customCycle: []
    });
  };

  const addCycleStep = () => {
    updateConfig({
      customCycle: [...config.customCycle, { days: 1, status: 1 }]
    });
  };

  const updateCycleStep = (index: number, updates: Partial<CycleStep>) => {
    const newCycle = [...config.customCycle];
    newCycle[index] = { ...newCycle[index], ...updates };
    updateConfig({ customCycle: newCycle, useCustomCycle: true, preset: null });
  };

  const removeCycleStep = (index: number) => {
    const newCycle = config.customCycle.filter((_, i) => i !== index);
    updateConfig({ customCycle: newCycle });
  };

  const toggleFixedOffDay = (day: number) => {
    const current = config.fixedOffDays;
    const newDays = current.includes(day)
      ? current.filter(d => d !== day)
      : [...current, day];
    updateConfig({ fixedOffDays: newDays });
  };

  const hasConfig = config.preset || (config.useCustomCycle && config.customCycle.length > 0);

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
          
          {/* Config Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
              {hasConfig ? (config.useCustomCycle ? 'Ciclo Personalizado' : config.preset?.toUpperCase()) : 'Configurar Escala'}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowConfig(!showConfig)}
              className="h-7 px-2 text-slate-400 hover:text-white"
            >
              <Settings className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Configuration Panel */}
          {showConfig && (
            <div className="space-y-4 p-3 bg-[#080808] rounded-xl border border-white/5">
              
              {/* Tabs */}
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfigTab('rapida')}
                  className={`flex-1 h-8 text-xs font-bold ${
                    configTab === 'rapida' 
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                      : 'bg-[#111] text-slate-400 border border-white/5'
                  }`}
                >
                  Rápida
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setConfigTab('personalizar')}
                  className={`flex-1 h-8 text-xs font-bold ${
                    configTab === 'personalizar' 
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                      : 'bg-[#111] text-slate-400 border border-white/5'
                  }`}
                >
                  Personalizar
                </Button>
              </div>

              {/* Tab: Rápida (Presets) */}
              {configTab === 'rapida' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-5 gap-1.5">
                    {presets.map((preset) => (
                      <Button
                        key={preset.id}
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePresetSelect(preset.id)}
                        className={`
                          h-9 text-[11px] font-bold tracking-wide px-1
                          border transition-all
                          ${config.preset === preset.id && !config.useCustomCycle
                            ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300' 
                            : 'bg-[#111] border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                          }
                        `}
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </div>
                  
                  {/* Start Date - only for cycle presets */}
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
                </div>
              )}

              {/* Tab: Personalizar (Cycle Builder) */}
              {configTab === 'personalizar' && (
                <div className="space-y-3">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
                      Construir Ciclo
                    </span>
                    
                    {config.customCycle.length === 0 && (
                      <p className="text-[11px] text-slate-500">
                        Adicione passos para criar seu ciclo personalizado.
                      </p>
                    )}

                    {/* Cycle Steps */}
                    <div className="space-y-2">
                      {config.customCycle.map((step, index) => (
                        <div key={index} className="flex items-center gap-2 bg-[#111] p-2 rounded-lg border border-white/5">
                          <input
                            type="number"
                            min={1}
                            max={30}
                            value={step.days}
                            onChange={(e) => updateCycleStep(index, { days: parseInt(e.target.value) || 1 })}
                            className="w-12 h-8 px-2 bg-[#0a0a0a] border border-white/10 rounded text-center text-sm text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
                          />
                          <span className="text-[10px] text-slate-500">dia(s) de</span>
                          <select
                            value={step.status}
                            onChange={(e) => updateCycleStep(index, { status: parseInt(e.target.value) as ShiftStatus })}
                            className="flex-1 h-8 px-2 bg-[#0a0a0a] border border-white/10 rounded text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50"
                          >
                            <option value={1}>🔴 Trabalho</option>
                            <option value={0}>🟢 Folga</option>
                            <option value={2}>🟡 Sobreaviso</option>
                          </select>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeCycleStep(index)}
                            className="h-8 w-8 p-0 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      ))}
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={addCycleStep}
                      className="w-full h-9 text-xs text-slate-400 hover:text-white border border-dashed border-white/10 hover:border-white/30"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      Adicionar Passo
                    </Button>
                  </div>

                  {/* Start Date for custom cycle */}
                  {config.customCycle.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
                        Data Inicial do Ciclo
                      </span>
                      <input
                        type="date"
                        value={config.startDate}
                        onChange={(e) => updateConfig({ startDate: e.target.value })}
                        className="w-full h-10 px-3 bg-[#111] border border-white/10 rounded-lg text-sm text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Folgão Configuration - UNIVERSAL (always visible when there's a cycle) */}
              {(config.preset && config.preset !== 'adm') || (config.useCustomCycle && config.customCycle.length > 0) ? (
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.hasFolgao}
                        onChange={(e) => updateConfig({ hasFolgao: e.target.checked })}
                        className="w-4 h-4 rounded bg-[#111] border-white/20 text-cyan-500 focus:ring-cyan-500/30"
                      />
                      <span className="text-[10px] uppercase tracking-widest text-slate-400 font-mono">
                        Tem Folga Extra (Folgão)?
                      </span>
                    </label>
                  </div>
                  
                  {config.hasFolgao && (
                    <div className="flex items-center gap-2 pl-6">
                      <span className="text-[10px] text-slate-500">A cada</span>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={config.folgaoInterval}
                        onChange={(e) => updateConfig({ folgaoInterval: parseInt(e.target.value) || 3 })}
                        className="w-14 h-8 px-2 bg-[#111] border border-white/10 rounded text-center text-sm text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
                      />
                      <span className="text-[10px] text-slate-500">plantões</span>
                    </div>
                  )}
                </div>
              ) : null}

              {/* Fixed Off Days - Always visible */}
              <div className="space-y-2 pt-2 border-t border-white/5">
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
                  Folgas Fixas (Ignora Ciclo)
                </span>
                <div className="flex gap-1.5">
                  {weekDayLabels.map((label, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFixedOffDay(index)}
                      className={`
                        flex-1 h-9 text-[10px] font-bold px-0
                        border transition-all
                        ${config.fixedOffDays.includes(index)
                          ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' 
                          : 'bg-[#111] border-white/5 text-slate-500 hover:text-white hover:border-white/20'
                        }
                      `}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Calendar */}
          {hasConfig && (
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
                {weekDayShort.map((day, i) => (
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
                  const status = getShiftStatus(day, config);
                  const isToday = isSameDay(day, new Date());
                  
                  // Neutral style for dates before startDate
                  const neutralStyle = 'bg-transparent text-slate-600';
                  
                  const statusStyles: Record<ShiftStatus, string> = {
                    0: 'bg-emerald-600/20 text-emerald-400', // Folga
                    1: 'bg-rose-600/30 text-rose-300',       // Trabalho
                    2: 'bg-amber-500/25 text-amber-400',     // Sobreaviso
                  };
                  
                  return (
                    <div
                      key={day.toISOString()}
                      className={`
                        h-9 flex items-center justify-center rounded-lg
                        text-xs font-mono transition-colors
                        ${status === null ? neutralStyle : statusStyles[status]}
                        ${isToday ? 'ring-1 ring-white/40' : ''}
                      `}
                    >
                      {format(day, 'd')}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-600" />
                  <span className="text-[10px] text-slate-500">Plantão</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="text-[10px] text-slate-500">Sobreaviso</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  <span className="text-[10px] text-slate-500">Folga</span>
                </div>
              </div>
            </div>
          )}

          {/* No config message */}
          {!hasConfig && !showConfig && (
            <div className="text-center py-4">
              <p className="text-xs text-slate-500">
                Clique em <Settings className="w-3 h-3 inline mx-1" /> para configurar sua escala.
              </p>
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
