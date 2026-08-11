import React, { useState } from 'react';
import { Variable } from 'lucide-react';

export const EquationSolverTool: React.FC = () => {
  const [solverType, setSolverType] = useState<'quadratic' | 'linear'>('quadratic');

  // Quadratic parameters: ax^2 + bx + c = 0
  const [qa, setQa] = useState<string>('1');
  const [qb, setQb] = useState<string>('-5');
  const [qc, setQc] = useState<string>('6');

  // Linear parameters: a1 x + b1 y = c1, a2 x + b2 y = c2
  const [a1, setA1] = useState<string>('2');
  const [b1, setB1] = useState<string>('3');
  const [c1, setC1] = useState<string>('8');

  const [a2, setA2] = useState<string>('1');
  const [b2, setB2] = useState<string>('-1');
  const [c2, setC2] = useState<string>('1');

  // Quadratic Calculation
  const a = parseFloat(qa) || 0;
  const b = parseFloat(qb) || 0;
  const c = parseFloat(qc) || 0;

  let quadRes = {
    isLinear: a === 0,
    disc: 0,
    rootsStr: '',
    vertexStr: '',
  };

  if (a === 0) {
    if (b === 0) {
      quadRes.rootsStr = c === 0 ? 'Infinite solutions (0 = 0)' : 'No solution';
    } else {
      const x = -c / b;
      quadRes.rootsStr = `x = ${x.toLocaleString(undefined, { maximumFractionDigits: 6 })}`;
    }
  } else {
    const disc = b * b - 4 * a * c;
    quadRes.disc = disc;
    const vertexX = -b / (2 * a);
    const vertexY = a * vertexX * vertexX + b * vertexX + c;
    quadRes.vertexStr = `(${vertexX.toFixed(4)}, ${vertexY.toFixed(4)})`;

    if (disc > 0) {
      const x1 = (-b + Math.sqrt(disc)) / (2 * a);
      const x2 = (-b - Math.sqrt(disc)) / (2 * a);
      quadRes.rootsStr = `x₁ = ${x1.toLocaleString(undefined, {
        maximumFractionDigits: 6,
      })},  x₂ = ${x2.toLocaleString(undefined, { maximumFractionDigits: 6 })}`;
    } else if (disc === 0) {
      const x = -b / (2 * a);
      quadRes.rootsStr = `x = ${x.toLocaleString(undefined, { maximumFractionDigits: 6 })} (Double root)`;
    } else {
      const real = (-b / (2 * a)).toFixed(4);
      const imag = (Math.sqrt(-disc) / (2 * a)).toFixed(4);
      quadRes.rootsStr = `x₁ = ${real} + ${imag}i,  x₂ = ${real} - ${imag}i (Complex)`;
    }
  }

  // Linear System Calculation (Cramer's Rule)
  const lA1 = parseFloat(a1) || 0;
  const lB1 = parseFloat(b1) || 0;
  const lC1 = parseFloat(c1) || 0;
  const lA2 = parseFloat(a2) || 0;
  const lB2 = parseFloat(b2) || 0;
  const lC2 = parseFloat(c2) || 0;

  const det = lA1 * lB2 - lA2 * lB1;
  let linResStr = '';

  if (det === 0) {
    linResStr = 'No unique solution (Parallel or dependent lines)';
  } else {
    const detX = lC1 * lB2 - lC2 * lB1;
    const detY = lA1 * lC2 - lA2 * lC1;
    const xVal = detX / det;
    const yVal = detY / det;
    linResStr = `x = ${xVal.toLocaleString(undefined, {
      maximumFractionDigits: 6,
    })},  y = ${yVal.toLocaleString(undefined, { maximumFractionDigits: 6 })}`;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Variable className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Equation Solver
          </h3>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setSolverType('quadratic')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
              solverType === 'quadratic'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            Quadratic
          </button>
          <button
            onClick={() => setSolverType('linear')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
              solverType === 'linear'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            2-Var Linear
          </button>
        </div>
      </div>

      {solverType === 'quadratic' ? (
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Quadratic Equation: ax² + bx + c = 0
          </h4>

          <div className="flex flex-wrap items-center gap-2 font-mono font-bold text-sm text-slate-800 dark:text-slate-200">
            <input
              type="number"
              value={qa}
              onChange={(e) => setQa(e.target.value)}
              className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="a"
            />
            <span>x² +</span>
            <input
              type="number"
              value={qb}
              onChange={(e) => setQb(e.target.value)}
              className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="b"
            />
            <span>x +</span>
            <input
              type="number"
              value={qc}
              onChange={(e) => setQc(e.target.value)}
              className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              placeholder="c"
            />
            <span>= 0</span>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-700/60 space-y-2">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-slate-500">Discriminant (Δ):</span>
              <span className="text-sm font-bold font-mono text-slate-700 dark:text-slate-300">
                {quadRes.disc}
              </span>
            </div>
            {!quadRes.isLinear && (
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-slate-500">Parabola Vertex (h, k):</span>
                <span className="text-sm font-bold font-mono text-slate-700 dark:text-slate-300">
                  {quadRes.vertexStr}
                </span>
              </div>
            )}
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-xs text-slate-500 font-semibold">Roots / Solution:</span>
              <span className="text-base font-bold font-mono text-indigo-600 dark:text-indigo-400">
                {quadRes.rootsStr}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            System of 2 Linear Equations: a₁x + b₁y = c₁, a₂x + b₂y = c₂
          </h4>

          <div className="space-y-3 font-mono font-bold text-sm text-slate-800 dark:text-slate-200">
            {/* Eq 1 */}
            <div className="flex items-center space-x-2">
              <input
                type="number"
                value={a1}
                onChange={(e) => setA1(e.target.value)}
                className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              />
              <span>x +</span>
              <input
                type="number"
                value={b1}
                onChange={(e) => setB1(e.target.value)}
                className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              />
              <span>y =</span>
              <input
                type="number"
                value={c1}
                onChange={(e) => setC1(e.target.value)}
                className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              />
            </div>

            {/* Eq 2 */}
            <div className="flex items-center space-x-2">
              <input
                type="number"
                value={a2}
                onChange={(e) => setA2(e.target.value)}
                className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              />
              <span>x +</span>
              <input
                type="number"
                value={b2}
                onChange={(e) => setB2(e.target.value)}
                className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              />
              <span>y =</span>
              <input
                type="number"
                value={c2}
                onChange={(e) => setC2(e.target.value)}
                className="w-16 px-2.5 py-1.5 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-600 outline-none"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-700/60 flex justify-between items-baseline">
            <span className="text-xs text-slate-500 font-semibold">Solution (x, y):</span>
            <span className="text-base font-bold font-mono text-indigo-600 dark:text-indigo-400">
              {linResStr}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
