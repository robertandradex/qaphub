import { differenceInDays, getDay, isBefore, parseISO } from 'date-fns';

export type ShiftStatus = 0 | 1 | 2;
export type ShiftPreset = '12x36' | '12x60' | '24x72' | '8x40' | 'adm' | null;

export interface CycleStep {
  days: number;
  status: ShiftStatus;
}

export interface ShiftConfig {
  preset: ShiftPreset;
  startDate: string;
  customCycle: CycleStep[];
  fixedOffDays: number[];
  useCustomCycle: boolean;
  hasFolgao: boolean;
  folgaoInterval: number;
}

export const SHIFT_STORAGE_KEY = 'qap_shift_config_v3';

export const defaultShiftConfig: ShiftConfig = {
  preset: null,
  startDate: new Date().toISOString().split('T')[0],
  customCycle: [],
  fixedOffDays: [],
  useCustomCycle: false,
  hasFolgao: false,
  folgaoInterval: 3,
};

const getPresetCycle = (preset: ShiftPreset): ShiftStatus[] => {
  switch (preset) {
    case '12x36':
    case '8x40':
      return [1, 0];
    case '12x60':
      return [1, 0, 0];
    case '24x72':
      return [1, 0, 0, 0];
    default:
      return [];
  }
};

const customCycleToArray = (steps: CycleStep[]): ShiftStatus[] => {
  const result: ShiftStatus[] = [];
  steps.forEach(step => {
    for (let i = 0; i < step.days; i++) {
      result.push(step.status);
    }
  });
  return result;
};

export const getShiftStatus = (date: Date, config: ShiftConfig): ShiftStatus | null => {
  const startDate = parseISO(config.startDate);

  if (isBefore(date, startDate)) {
    return null;
  }

  const weekday = getDay(date);

  if (config.fixedOffDays.includes(weekday)) {
    return 0;
  }

  if (config.preset === 'adm' && !config.useCustomCycle) {
    return weekday >= 1 && weekday <= 5 ? 1 : 0;
  }

  let cycle: ShiftStatus[] = [];
  if (config.useCustomCycle && config.customCycle.length > 0) {
    cycle = customCycleToArray(config.customCycle);
  } else if (config.preset) {
    cycle = getPresetCycle(config.preset);
  }

  if (cycle.length === 0) return 0;

  const daysDiff = differenceInDays(date, startDate);
  const cycleIndex = daysDiff % cycle.length;
  const baseStatus = cycle[cycleIndex];

  if (config.hasFolgao && config.folgaoInterval > 0 && baseStatus === 1) {
    let workDayCount = 0;
    for (let d = 0; d <= daysDiff; d++) {
      const checkIndex = d % cycle.length;
      if (cycle[checkIndex] === 1) {
        workDayCount++;
      }
    }
    if (workDayCount > 0 && workDayCount % (config.folgaoInterval + 1) === 0) {
      return 0;
    }
  }

  return baseStatus;
};

export const loadShiftConfig = (): ShiftConfig => {
  try {
    const saved = localStorage.getItem(SHIFT_STORAGE_KEY);
    if (saved) {
      return { ...defaultShiftConfig, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error('Failed to load shift config:', e);
  }
  return defaultShiftConfig;
};
