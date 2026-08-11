import React, { useState } from 'react';
import { Calendar } from 'lucide-react';

export const DateCalcTool: React.FC = () => {
  const today = new Date().toISOString().split('T')[0];

  // Mode 1: Difference
  const [dateA, setDateA] = useState<string>(today);
  const [dateB, setDateB] = useState<string>(
    new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0]
  );

  // Mode 2: Add/Subtract Days
  const [startDate, setStartDate] = useState<string>(today);
  const [op, setOp] = useState<'add' | 'sub'>('add');
  const [amount, setAmount] = useState<string>('14');
  const [unit, setUnit] = useState<'days' | 'weeks' | 'months' | 'years'>('days');

  // Mode 1 Calc
  const dA = new Date(dateA);
  const dB = new Date(dateB);
  const diffMs = Math.abs(dB.getTime() - dA.getTime());
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffWeeks = (diffDays / 7).toFixed(1);
  const diffMonths = (diffDays / 30.4375).toFixed(1);

  // Mode 2 Calc
  const baseD = new Date(startDate);
  const numAmt = parseInt(amount, 10) || 0;
  const targetD = new Date(baseD);

  if (!isNaN(baseD.getTime())) {
    const dir = op === 'add' ? 1 : -1;
    if (unit === 'days') {
      targetD.setDate(targetD.getDate() + dir * numAmt);
    } else if (unit === 'weeks') {
      targetD.setDate(targetD.getDate() + dir * numAmt * 7);
    } else if (unit === 'months') {
      targetD.setMonth(targetD.getMonth() + dir * numAmt);
    } else if (unit === 'years') {
      targetD.setFullYear(targetD.getFullYear() + dir * numAmt);
    }
  }

  const resultDateStr = !isNaN(targetD.getTime())
    ? targetD.toLocaleDateString(undefined, {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Invalid Date';

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Date Calculator
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Difference Between Dates */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Difference Between Dates
            </h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Start Date</label>
                <input
                  type="date"
                  value={dateA}
                  onChange={(e) => setDateA(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1 block">End Date</label>
                <input
                  type="date"
                  value={dateB}
                  onChange={(e) => setDateB(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/50 space-y-1">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-slate-500">Difference in Days:</span>
              <span className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
                {diffDays} days
              </span>
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Approx. {diffWeeks} weeks</span>
              <span>Approx. {diffMonths} months</span>
            </div>
          </div>
        </div>

        {/* Card 2: Add or Subtract Days */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Add / Subtract Days or Time
            </h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-500 mb-1 block">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
                />
              </div>

              <div className="flex items-center space-x-2">
                <select
                  value={op}
                  onChange={(e) => setOp(e.target.value as any)}
                  className="px-3 py-2 text-sm font-semibold bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
                >
                  <option value="add">+ Add</option>
                  <option value="sub">− Subtract</option>
                </select>

                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-20 px-3 py-2 text-sm font-mono font-bold bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
                />

                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as any)}
                  className="px-3 py-2 text-sm font-semibold bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
                >
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/50 flex justify-between items-baseline">
            <span className="text-xs text-slate-500">Target Date:</span>
            <span className="text-lg font-bold font-mono text-indigo-600 dark:text-indigo-400">
              {resultDateStr}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
