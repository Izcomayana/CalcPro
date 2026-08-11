import React, { useState } from 'react';
import { Scale } from 'lucide-react';

export const RatioTool: React.FC = () => {
  // Mode 1: Simplify Ratio A:B
  const [r1A, setR1A] = useState<string>('12');
  const [r1B, setR1B] = useState<string>('16');

  // Mode 2: Solve A:B = C:X
  const [r2A, setR2A] = useState<string>('3');
  const [r2B, setR2B] = useState<string>('4');
  const [r2C, setR2C] = useState<string>('15');

  const gcd = (a: number, b: number): number => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  };

  const a1 = parseFloat(r1A) || 0;
  const b1 = parseFloat(r1B) || 0;
  const div1 = gcd(a1, b1);
  const simpA = div1 !== 0 ? a1 / div1 : 0;
  const simpB = div1 !== 0 ? b1 / div1 : 0;

  const a2 = parseFloat(r2A) || 0;
  const b2 = parseFloat(r2B) || 0;
  const c2 = parseFloat(r2C) || 0;
  const solvedX = a2 !== 0 ? (b2 * c2) / a2 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Ratio Calculator
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Simplify Ratio */}
        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Simplify Ratio A : B
            </h4>
            <div className="flex items-center space-x-3 py-2">
              <input
                type="number"
                value={r1A}
                onChange={(e) => setR1A(e.target.value)}
                className="w-24 px-3 py-2 font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="A"
              />
              <span className="text-xl font-bold text-slate-400">:</span>
              <input
                type="number"
                value={r1B}
                onChange={(e) => setR1B(e.target.value)}
                className="w-24 px-3 py-2 font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="B"
              />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/50 flex justify-between items-baseline">
            <span className="text-xs text-slate-500">Simplified Ratio:</span>
            <span className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
              {simpA} : {simpB}
            </span>
          </div>
        </div>

        {/* Card 2: Solve Ratio Proportion A:B = C:X */}
        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Solve Proportion A : B = C : X
            </h4>
            <div className="flex flex-wrap items-center space-x-2 py-2">
              <input
                type="number"
                value={r2A}
                onChange={(e) => setR2A(e.target.value)}
                className="w-16 px-2 py-1.5 font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="A"
              />
              <span className="font-bold text-slate-400">:</span>
              <input
                type="number"
                value={r2B}
                onChange={(e) => setR2B(e.target.value)}
                className="w-16 px-2 py-1.5 font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="B"
              />
              <span className="font-bold text-slate-400">=</span>
              <input
                type="number"
                value={r2C}
                onChange={(e) => setR2C(e.target.value)}
                className="w-16 px-2 py-1.5 font-mono font-bold text-sm bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="C"
              />
              <span className="font-bold text-slate-400">:</span>
              <span className="font-mono font-bold text-lg text-indigo-600 dark:text-indigo-400 px-2">
                X
              </span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/50 flex justify-between items-baseline">
            <span className="text-xs text-slate-500">Solved Value (X):</span>
            <span className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
              {solvedX.toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
