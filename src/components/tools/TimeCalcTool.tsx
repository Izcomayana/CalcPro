import React, { useState } from 'react';
import { Clock } from 'lucide-react';

export const TimeCalcTool: React.FC = () => {
  const [h1, setH1] = useState<string>('2');
  const [m1, setM1] = useState<string>('45');
  const [s1, setS1] = useState<string>('30');

  const [op, setOp] = useState<'+' | '-'>('+');

  const [h2, setH2] = useState<string>('1');
  const [m2, setM2] = useState<string>('30');
  const [s2, setS2] = useState<string>('45');

  const sec1 = (parseInt(h1, 10) || 0) * 3600 + (parseInt(m1, 10) || 0) * 60 + (parseInt(s1, 10) || 0);
  const sec2 = (parseInt(h2, 10) || 0) * 3600 + (parseInt(m2, 10) || 0) * 60 + (parseInt(s2, 10) || 0);

  const totalSec = op === '+' ? sec1 + sec2 : sec1 - sec2;
  const isNegative = totalSec < 0;
  const absSec = Math.abs(totalSec);

  const resH = Math.floor(absSec / 3600);
  const resM = Math.floor((absSec % 3600) / 60);
  const resS = absSec % 60;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Time Duration Calculator
        </h3>
      </div>

      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-4 py-2">
          {/* Time 1 */}
          <div className="flex items-center space-x-1.5">
            <input
              type="number"
              value={h1}
              onChange={(e) => setH1(e.target.value)}
              className="w-16 px-2 py-1.5 text-center font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="h"
            />
            <span className="text-xs text-slate-400">h</span>
            <input
              type="number"
              value={m1}
              onChange={(e) => setM1(e.target.value)}
              className="w-16 px-2 py-1.5 text-center font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="m"
            />
            <span className="text-xs text-slate-400">m</span>
            <input
              type="number"
              value={s1}
              onChange={(e) => setS1(e.target.value)}
              className="w-16 px-2 py-1.5 text-center font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="s"
            />
            <span className="text-xs text-slate-400">s</span>
          </div>

          {/* Operator */}
          <select
            value={op}
            onChange={(e) => setOp(e.target.value as any)}
            className="px-3 py-1.5 text-base font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200 dark:border-indigo-800"
          >
            <option value="+">+</option>
            <option value="-">−</option>
          </select>

          {/* Time 2 */}
          <div className="flex items-center space-x-1.5">
            <input
              type="number"
              value={h2}
              onChange={(e) => setH2(e.target.value)}
              className="w-16 px-2 py-1.5 text-center font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="h"
            />
            <span className="text-xs text-slate-400">h</span>
            <input
              type="number"
              value={m2}
              onChange={(e) => setM2(e.target.value)}
              className="w-16 px-2 py-1.5 text-center font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="m"
            />
            <span className="text-xs text-slate-400">m</span>
            <input
              type="number"
              value={s2}
              onChange={(e) => setS2(e.target.value)}
              className="w-16 px-2 py-1.5 text-center font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="s"
            />
            <span className="text-xs text-slate-400">s</span>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200 dark:border-slate-700/60 flex justify-between items-baseline">
          <span className="text-xs text-slate-500">Calculated Time Duration:</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
            {isNegative ? '-' : ''}
            {resH}h {resM}m {resS}s
          </span>
        </div>
      </div>
    </div>
  );
};
