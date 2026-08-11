export type CalcMode = 'basic' | 'scientific' | 'tools';

export type AngleUnit = 'DEG' | 'RAD';

export type ToolType = 
  | 'percentage' 
  | 'fraction' 
  | 'ratio' 
  | 'unit-converter' 
  | 'date-calc' 
  | 'time-calc' 
  | 'equation-solver';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface HistoryItem {
  id: string;
  expression: string;
  formattedExpression: string;
  result: string;
  timestamp: number;
  angleUnit: AngleUnit;
  mode: CalcMode;
}

export interface MemoryState {
  value: number;
  hasValue: boolean;
  lastUpdated?: number;
}

export interface UnitCategory {
  id: string;
  name: string;
  units: {
    id: string;
    name: string;
    symbol: string;
    ratio: number; // relative to base unit
    offset?: number; // for temperature (e.g. Celsius to Kelvin)
  }[];
}

export interface KeyButtonDef {
  label: string;
  value: string;
  type: 'number' | 'operator' | 'function' | 'constant' | 'action' | 'equals' | 'memory';
  shortcut?: string;
  ariaLabel: string;
  className?: string;
  tooltip?: string;
}
