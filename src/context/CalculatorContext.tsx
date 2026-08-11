import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CalcMode,
  AngleUnit,
  ToolType,
  ThemeMode,
  HistoryItem,
  MemoryState,
} from '../types';
import { evaluateExpression, formatResult } from '../lib/mathEngine';
import {
  loadHistory,
  saveHistory,
  clearHistoryStorage,
  loadMemory,
  saveMemory,
  loadTheme,
  saveTheme,
  loadAngleUnit,
  saveAngleUnit,
  loadLastMode,
  saveLastMode,
} from '../lib/storage';

interface CalculatorContextType {
  expression: string;
  result: string;
  livePreview: string;
  error: string | null;
  mode: CalcMode;
  angleUnit: AngleUnit;
  activeTool: ToolType;
  memory: MemoryState;
  history: HistoryItem[];
  theme: ThemeMode;
  isShortcutsOpen: boolean;
  
  // Actions
  inputChar: (char: string) => void;
  setExpressionDirect: (expr: string) => void;
  clear: () => void;
  backspace: () => void;
  calculate: () => void;
  setAngleUnit: (unit: AngleUnit) => void;
  toggleAngleUnit: () => void;
  setMode: (mode: CalcMode) => void;
  setActiveTool: (tool: ToolType) => void;
  
  // Memory
  memoryClear: () => void;
  memoryRecall: () => void;
  memoryAdd: () => void;
  memorySubtract: () => void;
  
  // History
  reuseHistoryExpression: (item: HistoryItem) => void;
  reuseHistoryResult: (item: HistoryItem) => void;
  deleteHistoryItem: (id: string) => void;
  clearHistory: () => void;
  
  // Settings & Theme
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setIsShortcutsOpen: (open: boolean) => void;
}

const CalculatorContext = createContext<CalculatorContextType | undefined>(undefined);

export const CalculatorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [expression, setExpression] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [livePreview, setLivePreview] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const [mode, setModeState] = useState<CalcMode>(() => loadLastMode());
  const [angleUnit, setAngleUnitState] = useState<AngleUnit>(() => loadAngleUnit());
  const [activeTool, setActiveTool] = useState<ToolType>('percentage');

  const [memory, setMemory] = useState<MemoryState>(() => loadMemory());
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());
  const [theme, setThemeState] = useState<ThemeMode>(() => loadTheme());
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);

  // Apply theme to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      // System mode
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
    saveTheme(theme);
  }, [theme]);

  // Handle system theme preference changes if system mode is active
  useEffect(() => {
    if (theme !== 'system') return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  // Live preview evaluation as expression changes
  useEffect(() => {
    if (!expression.trim()) {
      setLivePreview('');
      setError(null);
      return;
    }

    const evalRes = evaluateExpression(expression, angleUnit);
    if (evalRes.success && evalRes.result) {
      setLivePreview(evalRes.result);
      setError(null);
    } else {
      setLivePreview('');
      // We don't set full block error on partial typing, only keep error null until calculation triggers
    }
  }, [expression, angleUnit]);

  // Persist history and memory
  useEffect(() => {
    saveHistory(history);
  }, [history]);

  useEffect(() => {
    saveMemory(memory);
  }, [memory]);

  // Setters wrapper with storage
  const setMode = useCallback((m: CalcMode) => {
    setModeState(m);
    saveLastMode(m);
  }, []);

  const setAngleUnit = useCallback((unit: AngleUnit) => {
    setAngleUnitState(unit);
    saveAngleUnit(unit);
  }, []);

  const toggleAngleUnit = useCallback(() => {
    const next = angleUnit === 'DEG' ? 'RAD' : 'DEG';
    setAngleUnit(next);
  }, [angleUnit, setAngleUnit]);

  const setTheme = useCallback((t: ThemeMode) => {
    setThemeState(t);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'system';
      return 'light';
    });
  }, []);

  // Smart input handler
  const inputChar = useCallback((char: string) => {
    setError(null);

    setExpression((prev) => {
      // If we previously had a calculated result and start typing a number, start fresh
      if (result && !['+', '−', '×', '÷', '^', '%', 'mod'].includes(char)) {
        setResult('');
      }

      // Operators
      const isOperator = ['+', '−', '×', '÷', '^', '%'].includes(char);
      const lastChar = prev.slice(-1);

      if (isOperator && ['+', '−', '×', '÷', '^', '%'].includes(lastChar)) {
        // Replace last operator with new one
        return prev.slice(0, -1) + char;
      }

      // If user inputs a function like "sin(", "cos(", "log(", "sqrt("
      if (['sin(', 'cos(', 'tan(', 'asin(', 'acos(', 'atan(', 'sinh(', 'cosh(', 'tanh(', 'log(', 'ln(', 'sqrt(', 'cbrt(', 'abs('].includes(char)) {
        return prev + char;
      }

      return prev + char;
    });
  }, [result]);

  const setExpressionDirect = useCallback((expr: string) => {
    setExpression(expr);
    setResult('');
    setError(null);
  }, []);

  const clear = useCallback(() => {
    setExpression('');
    setResult('');
    setLivePreview('');
    setError(null);
  }, []);

  const backspace = useCallback(() => {
    setError(null);
    setResult('');
    setExpression((prev) => {
      if (!prev) return '';

      // Check for multi-char function strings at the end e.g. "sin(", "asin(", "sqrt(", "cbrt("
      const funcTokens = ['asin(', 'acos(', 'atan(', 'sinh(', 'cosh(', 'tanh(', 'cbrt(', 'sqrt(', 'abs(', 'sin(', 'cos(', 'tan(', 'log(', 'ln('];
      for (const tok of funcTokens) {
        if (prev.endsWith(tok)) {
          return prev.slice(0, -tok.length);
        }
      }
      return prev.slice(0, -1);
    });
  }, []);

  const calculate = useCallback(() => {
    if (!expression.trim()) return;

    const evalRes = evaluateExpression(expression, angleUnit);

    if (evalRes.success && evalRes.result) {
      const finalResult = evalRes.result;
      setResult(finalResult);
      setError(null);

      // Add item to history
      const newItem: HistoryItem = {
        id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
        expression,
        formattedExpression: expression,
        result: finalResult,
        timestamp: Date.now(),
        angleUnit,
        mode,
      };

      setHistory((prev) => [newItem, ...prev]);
    } else {
      setError(evalRes.error || 'Calculation error');
    }
  }, [expression, angleUnit, mode]);

  // Memory functions
  const memoryClear = useCallback(() => {
    setMemory({ value: 0, hasValue: false, lastUpdated: Date.now() });
  }, []);

  const memoryRecall = useCallback(() => {
    if (!memory.hasValue) return;
    inputChar(memory.value.toString());
  }, [memory, inputChar]);

  const memoryAdd = useCallback(() => {
    let targetVal = 0;
    if (result && !isNaN(Number(result))) {
      targetVal = Number(result);
    } else if (livePreview && !isNaN(Number(livePreview))) {
      targetVal = Number(livePreview);
    } else if (expression) {
      const evalRes = evaluateExpression(expression, angleUnit);
      if (evalRes.success && evalRes.numericValue !== null) {
        targetVal = evalRes.numericValue;
      }
    }

    setMemory((prev) => {
      const newVal = (prev.value || 0) + targetVal;
      return { value: newVal, hasValue: true, lastUpdated: Date.now() };
    });
  }, [result, livePreview, expression, angleUnit]);

  const memorySubtract = useCallback(() => {
    let targetVal = 0;
    if (result && !isNaN(Number(result))) {
      targetVal = Number(result);
    } else if (livePreview && !isNaN(Number(livePreview))) {
      targetVal = Number(livePreview);
    } else if (expression) {
      const evalRes = evaluateExpression(expression, angleUnit);
      if (evalRes.success && evalRes.numericValue !== null) {
        targetVal = evalRes.numericValue;
      }
    }

    setMemory((prev) => {
      const newVal = (prev.value || 0) - targetVal;
      return { value: newVal, hasValue: true, lastUpdated: Date.now() };
    });
  }, [result, livePreview, expression, angleUnit]);

  // History reuse
  const reuseHistoryExpression = useCallback((item: HistoryItem) => {
    setExpression(item.expression);
    setResult('');
    setError(null);
  }, []);

  const reuseHistoryResult = useCallback((item: HistoryItem) => {
    setExpression(item.result);
    setResult('');
    setError(null);
  }, []);

  const deleteHistoryItem = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    clearHistoryStorage();
  }, []);

  return (
    <CalculatorContext.Provider
      value={{
        expression,
        result,
        livePreview,
        error,
        mode,
        angleUnit,
        activeTool,
        memory,
        history,
        theme,
        isShortcutsOpen,
        inputChar,
        setExpressionDirect,
        clear,
        backspace,
        calculate,
        setAngleUnit,
        toggleAngleUnit,
        setMode,
        setActiveTool,
        memoryClear,
        memoryRecall,
        memoryAdd,
        memorySubtract,
        reuseHistoryExpression,
        reuseHistoryResult,
        deleteHistoryItem,
        clearHistory,
        setTheme,
        toggleTheme,
        setIsShortcutsOpen,
      }}
    >
      {children}
    </CalculatorContext.Provider>
  );
};

export function useCalculator(): CalculatorContextType {
  const context = useContext(CalculatorContext);
  if (!context) {
    throw new Error('useCalculator must be used within a CalculatorProvider');
  }
  return context;
}
