import { HistoryItem, MemoryState, AngleUnit, CalcMode, ThemeMode } from '../types';

const STORAGE_KEYS = {
  HISTORY: 'omni_calc_history',
  MEMORY: 'omni_calc_memory',
  THEME: 'omni_calc_theme',
  ANGLE_UNIT: 'omni_calc_angle_unit',
  LAST_MODE: 'omni_calc_last_mode',
};

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Failed to load calculation history from localStorage:', err);
    return [];
  }
}

export function saveHistory(history: HistoryItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history.slice(0, 100))); // Keep up to 100 entries
  } catch (err) {
    console.warn('Failed to save calculation history to localStorage:', err);
  }
}

export function clearHistoryStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (err) {
    console.warn('Failed to clear history from localStorage:', err);
  }
}

export function loadMemory(): MemoryState {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MEMORY);
    if (!raw) return { value: 0, hasValue: false };
    const parsed = JSON.parse(raw);
    return typeof parsed?.value === 'number' ? parsed : { value: 0, hasValue: false };
  } catch {
    return { value: 0, hasValue: false };
  }
}

export function saveMemory(memory: MemoryState): void {
  try {
    localStorage.setItem(STORAGE_KEYS.MEMORY, JSON.stringify(memory));
  } catch (err) {
    console.warn('Failed to save memory state:', err);
  }
}

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeMode;
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  } catch {}
  return 'system';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {}
}

export function loadAngleUnit(): AngleUnit {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.ANGLE_UNIT) as AngleUnit;
    if (saved === 'DEG' || saved === 'RAD') return saved;
  } catch {}
  return 'DEG';
}

export function saveAngleUnit(unit: AngleUnit): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ANGLE_UNIT, unit);
  } catch {}
}

export function loadLastMode(): CalcMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.LAST_MODE) as CalcMode;
    if (saved === 'basic' || saved === 'scientific' || saved === 'tools') return saved;
  } catch {}
  return 'basic';
}

export function saveLastMode(mode: CalcMode): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_MODE, mode);
  } catch {}
}
