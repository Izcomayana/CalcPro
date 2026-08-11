import React, { useState } from 'react';
import { Divide } from 'lucide-react';

export const FractionTool: React.FC = () => {
  const [num1, setNum1] = useState<string>('3');
  const [den1, setDen1] = useState<string>('4');
  const [num2, setNum2] = useState<string>('1');
  const [den2, setDen2] = useState<string>('2');
  const [op, setOp] = useState<'+' | '-' | '*' | '/'>('+');

  // Greatest Common Divisor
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

  const n1 = parseInt(num1, 10) || 0;
  const d1 = parseInt(den1, 10) || 1;
  const n2 = parseInt(num2, 10) || 0;
  const d2 = parseInt(den2, 10) || 1;

  let resNum = 0;
  let resDen = 1;
  let isZeroDen = d1 === 0 || d2 === 0;

  if (!isZeroDen) {
    if (op === '+') {
      resNum = n1 * d2 + n2 * d1;
      resDen = d1 * d2;
    } else if (op === '-') {
      resNum = n1 * d2 - n2 * d1;
      resDen = d1 * d2;
    } else if (op === '*') {
      resNum = n1 * n2;
      resDen = d1 * d2;
    } else if (op === '/') {
      if (n2 === 0) {
        isZeroDen = true;
      } else {
        resNum = n1 * d2;
        resDen = d1 * n2;
      }
    }
  }

  let simpleNum = resNum;
  let simpleDen = resDen;
  if (!isZeroDen && resDen !== 0) {
    const divisor = gcd(resNum, resDen);
    simpleNum = resNum / divisor;
    simpleDen = resDen / divisor;
    if (simpleDen < 0) {
      simpleNum = -simpleNum;
      simpleDen = -simpleDen;
    }
  }

  // Mixed Fraction Form
  let mixedWhole = 0;
  let mixedRemNum = 0;
  if (!isZeroDen && simpleDen !== 0) {
    mixedWhole = Math.trunc(simpleNum / simpleDen);
    mixedRemNum = Math.abs(simpleNum % simpleDen);
  }

  const decimalVal = !isZeroDen && simpleDen !== 0 ? simpleNum / simpleDen : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <Divide className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Fraction Calculator
        </h3>
      </div>

      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-4">
          {/* Fraction 1 */}
          <div className="flex flex-col items-center space-y-1">
            <input
              type="number"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              className="w-16 sm:w-20 px-2 py-1.5 text-center font-mono font-bold text-sm sm:text-base bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Numerator"
            />
            <div className="w-16 sm:w-20 h-0.5 bg-slate-400 dark:bg-slate-500 rounded" />
            <input
              type="number"
              value={den1}
              onChange={(e) => setDen1(e.target.value)}
              className="w-16 sm:w-20 px-2 py-1.5 text-center font-mono font-bold text-sm sm:text-base bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Denominator"
            />
          </div>

          {/* Operator Selector */}
          <select
            value={op}
            onChange={(e) => setOp(e.target.value as any)}
            className="px-3 py-2 text-base font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200 dark:border-indigo-800 outline-none"
          >
            <option value="+">+</option>
            <option value="-">−</option>
            <option value="*">×</option>
            <option value="/">÷</option>
          </select>

          {/* Fraction 2 */}
          <div className="flex flex-col items-center space-y-1">
            <input
              type="number"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              className="w-16 sm:w-20 px-2 py-1.5 text-center font-mono font-bold text-sm sm:text-base bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Numerator"
            />
            <div className="w-16 sm:w-20 h-0.5 bg-slate-400 dark:bg-slate-500 rounded" />
            <input
              type="number"
              value={den2}
              onChange={(e) => setDen2(e.target.value)}
              className="w-16 sm:w-20 px-2 py-1.5 text-center font-mono font-bold text-sm sm:text-base bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Denominator"
            />
          </div>

          <span className="text-2xl font-bold text-slate-400">=</span>

          {/* Result Section */}
          {isZeroDen ? (
            <div className="text-rose-500 text-sm font-semibold">
              Cannot divide by zero
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <div className="flex flex-col items-center space-y-1">
                <span className="font-mono font-bold text-xl text-indigo-600 dark:text-indigo-400">
                  {simpleNum}
                </span>
                {simpleDen !== 1 && (
                  <>
                    <div className="w-12 h-0.5 bg-indigo-500 rounded" />
                    <span className="font-mono font-bold text-xl text-indigo-600 dark:text-indigo-400">
                      {simpleDen}
                    </span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Output Formats */}
        {!isZeroDen && (
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700/60 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500">Simplified Fraction</div>
              <div className="text-lg font-mono font-bold text-slate-900 dark:text-white mt-1">
                {simpleNum}
                {simpleDen !== 1 ? ` / ${simpleDen}` : ''}
              </div>
            </div>

            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500">Mixed Number</div>
              <div className="text-lg font-mono font-bold text-slate-900 dark:text-white mt-1">
                {mixedWhole !== 0 ? `${mixedWhole} ` : ''}
                {mixedRemNum !== 0
                  ? `${mixedRemNum}/${simpleDen}`
                  : mixedWhole === 0
                  ? '0'
                  : ''}
              </div>
            </div>

            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-xs text-slate-500">Decimal Value</div>
              <div className="text-lg font-mono font-bold text-slate-900 dark:text-white mt-1">
                {decimalVal.toLocaleString(undefined, { maximumFractionDigits: 6 })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
