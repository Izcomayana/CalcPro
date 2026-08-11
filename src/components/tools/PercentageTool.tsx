import React, { useState } from 'react';
import { Percent } from 'lucide-react';

export const PercentageTool: React.FC = () => {
  // Mode 1: What is X% of Y?
  const [p1Val, setP1Val] = useState<string>('15');
  const [p1Total, setP1Total] = useState<string>('200');

  // Mode 2: X is what % of Y?
  const [p2Part, setP2Part] = useState<string>('40');
  const [p2Total, setP2Total] = useState<string>('200');

  // Mode 3: % Increase/Decrease from X to Y
  const [p3From, setP3From] = useState<string>('100');
  const [p3To, setP3To] = useState<string>('125');

  // Calculation 1
  const v1 = parseFloat(p1Val) || 0;
  const t1 = parseFloat(p1Total) || 0;
  const res1 = (v1 / 100) * t1;

  // Calculation 2
  const part2 = parseFloat(p2Part) || 0;
  const tot2 = parseFloat(p2Total) || 0;
  const res2 = tot2 !== 0 ? (part2 / tot2) * 100 : 0;

  // Calculation 3
  const from3 = parseFloat(p3From) || 0;
  const to3 = parseFloat(p3To) || 0;
  const change3 = to3 - from3;
  const res3 = from3 !== 0 ? (change3 / Math.abs(from3)) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
        <Percent className="w-5 h-5 text-orange-500" />
        <h3 className="text-base font-bold text-white tracking-tight">
          Percentage Calculator
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: What is X% of Y? */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
              What is X% of Y?
            </h4>
            <div className="space-y-2 text-sm text-slate-300 font-mono">
              <div className="flex items-center space-x-2">
                <span className="text-slate-400">What is</span>
                <input
                  type="number"
                  value={p1Val}
                  onChange={(e) => setP1Val(e.target.value)}
                  className="w-20 px-2.5 py-1 text-sm bg-slate-900 rounded-xl border border-slate-800 text-white outline-none focus:border-orange-500 font-mono"
                />
                <span className="text-slate-400">%</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-slate-400">of</span>
                <input
                  type="number"
                  value={p1Total}
                  onChange={(e) => setP1Total(e.target.value)}
                  className="w-24 px-2.5 py-1 text-sm bg-slate-900 rounded-xl border border-slate-800 text-white outline-none focus:border-orange-500 font-mono"
                />
                <span className="text-slate-400">?</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-baseline">
            <span className="text-xs font-mono text-slate-500">Result:</span>
            <span className="text-xl font-bold font-mono text-orange-400">
              {res1.toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </span>
          </div>
        </div>

        {/* Card 2: X is what % of Y? */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
              X is what % of Y?
            </h4>
            <div className="space-y-2 text-sm text-slate-300 font-mono">
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={p2Part}
                  onChange={(e) => setP2Part(e.target.value)}
                  className="w-20 px-2.5 py-1 text-sm bg-slate-900 rounded-xl border border-slate-800 text-white outline-none focus:border-orange-500 font-mono"
                />
                <span className="text-slate-400">is what %</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-slate-400">of</span>
                <input
                  type="number"
                  value={p2Total}
                  onChange={(e) => setP2Total(e.target.value)}
                  className="w-24 px-2.5 py-1 text-sm bg-slate-900 rounded-xl border border-slate-800 text-white outline-none focus:border-orange-500 font-mono"
                />
                <span className="text-slate-400">?</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-baseline">
            <span className="text-xs font-mono text-slate-500">Result:</span>
            <span className="text-xl font-bold font-mono text-orange-400">
              {res2.toLocaleString(undefined, { maximumFractionDigits: 4 })}%
            </span>
          </div>
        </div>

        {/* Card 3: % Increase/Decrease */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
              Percentage Change
            </h4>
            <div className="space-y-2 text-sm text-slate-300 font-mono">
              <div className="flex items-center space-x-2">
                <span className="text-slate-400">From:</span>
                <input
                  type="number"
                  value={p3From}
                  onChange={(e) => setP3From(e.target.value)}
                  className="w-24 px-2.5 py-1 text-sm bg-slate-900 rounded-xl border border-slate-800 text-white outline-none focus:border-orange-500 font-mono"
                />
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-slate-400">To:</span>
                <input
                  type="number"
                  value={p3To}
                  onChange={(e) => setP3To(e.target.value)}
                  className="w-24 px-2.5 py-1 text-sm bg-slate-900 rounded-xl border border-slate-800 text-white outline-none focus:border-orange-500 font-mono"
                />
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-baseline">
            <span className="text-xs font-mono text-slate-500">
              {res3 >= 0 ? 'Increase:' : 'Decrease:'}
            </span>
            <span
              className={`text-xl font-bold font-mono ${
                res3 >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {res3 >= 0 ? '+' : ''}
              {res3.toLocaleString(undefined, { maximumFractionDigits: 4 })}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
