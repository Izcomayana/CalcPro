import React, { useState, useRef } from 'react';
import { useCalculator } from '../context/CalculatorContext';
import { Copy, Check, Delete, RotateCcw, AlertCircle } from 'lucide-react';

export const Display: React.FC = () => {
  const {
    expression,
    result,
    livePreview,
    error,
    angleUnit,
    memory,
    mode,
    backspace,
    clear,
    setExpressionDirect,
  } = useCalculator();

  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCopy = () => {
    const textToCopy = result || livePreview || expression;
    if (!textToCopy) return;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExpressionDirect(e.target.value);
  };

  return (
    <div
      id="calc-display-container"
      className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-800 flex flex-col justify-between min-h-[180px] sm:min-h-[210px] relative overflow-hidden transition-all"
    >
      {/* Bento Card Indicator Dots in Top Left */}
      <div className="absolute top-4 left-5 sm:left-6 flex space-x-1.5 z-10">
        <div className="w-2 h-2 rounded-full bg-slate-700"></div>
        <div className="w-2 h-2 rounded-full bg-slate-700"></div>
        <div className="w-2 h-2 rounded-full bg-slate-700"></div>
      </div>

      {/* Display Top Bar / Status & Actions */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-800/80 pb-2.5 mb-2 pl-12">
        <div className="flex items-center space-x-2">
          <span className="uppercase tracking-widest text-slate-400 font-semibold">
            {mode}
          </span>
          <span className="text-slate-700">•</span>
          <span className="px-2 py-0.5 rounded-full text-[11px] bg-slate-950 text-orange-400 border border-slate-800 font-bold">
            {angleUnit}
          </span>
          {memory.hasValue && (
            <span className="px-2 py-0.5 rounded-full text-[11px] bg-orange-500/10 text-orange-400 border border-orange-500/30 font-bold">
              M: {memory.value}
            </span>
          )}
        </div>

        {/* Display Quick Actions */}
        <div className="flex items-center space-x-1">
          <button
            id="btn-display-copy"
            onClick={handleCopy}
            className="p-1.5 text-slate-400 hover:text-orange-400 hover:bg-slate-800 rounded-lg transition cursor-pointer"
            title="Copy Result"
            aria-label="Copy output result"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
          <button
            id="btn-display-backspace"
            onClick={backspace}
            className="p-1.5 text-slate-400 hover:text-orange-400 hover:bg-slate-800 rounded-lg transition cursor-pointer"
            title="Backspace"
            aria-label="Backspace last character"
          >
            <Delete className="w-4 h-4" />
          </button>
          <button
            id="btn-display-clear"
            onClick={clear}
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition cursor-pointer"
            title="Clear All"
            aria-label="Clear expression and result"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Expression Input / Formula Line */}
      <div className="my-auto overflow-x-auto py-1 text-right">
        <input
          ref={inputRef}
          id="calc-expression-input"
          type="text"
          value={expression}
          onChange={handleInputChange}
          placeholder="0"
          className="w-full bg-transparent text-right text-xl sm:text-2xl font-mono text-slate-400 placeholder:text-slate-600 outline-none tracking-tight"
          aria-label="Calculator mathematical expression input"
        />
      </div>

      {/* Error Message or Live Preview & Final Result */}
      <div className="mt-2 text-right">
        {error ? (
          <div
            id="calc-error-banner"
            className="inline-flex items-center space-x-1.5 text-rose-400 text-xs sm:text-sm font-mono font-medium bg-rose-950/60 px-3 py-1 rounded-xl border border-rose-900/80 animate-shake"
            role="alert"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : result ? (
          <div
            id="calc-final-result"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-mono text-white tracking-tighter break-all transition-all"
          >
            {result}
          </div>
        ) : livePreview ? (
          <div
            id="calc-live-preview"
            className="text-2xl sm:text-3xl lg:text-4xl font-mono font-semibold text-orange-400/90 tracking-tight"
          >
            = {livePreview}
          </div>
        ) : (
          <div className="text-3xl sm:text-4xl font-mono text-slate-700 font-light">
            0
          </div>
        )}
      </div>
    </div>
  );
};
