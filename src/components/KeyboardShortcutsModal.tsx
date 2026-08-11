import React from 'react';
import { useCalculator } from '../context/CalculatorContext';
import { X, Keyboard } from 'lucide-react';

export const KeyboardShortcutsModal: React.FC = () => {
  const { isShortcutsOpen, setIsShortcutsOpen } = useCalculator();

  if (!isShortcutsOpen) return null;

  const shortcutsList = [
    { key: '0 – 9', desc: 'Input digits' },
    { key: '.', desc: 'Decimal point' },
    { key: '+  −  *  /', desc: 'Basic arithmetic operators' },
    { key: 'Enter  or  =', desc: 'Calculate result' },
    { key: 'Backspace', desc: 'Delete last character' },
    { key: 'Escape', desc: 'Clear expression (AC)' },
    { key: '(  )', desc: 'Parentheses' },
    { key: '^', desc: 'Exponent / Power' },
    { key: '!', desc: 'Factorial' },
    { key: '%', desc: 'Percentage' },
    { key: 'p', desc: 'Pi (π)' },
    { key: 'e', desc: 'Euler\'s number (e)' },
    { key: 's / c / t', desc: 'sin( ) / cos( ) / tan( )' },
    { key: 'l', desc: 'log( )' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
      onClick={() => setIsShortcutsOpen(false)}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 space-y-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Keyboard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Keyboard Shortcuts
            </h3>
          </div>
          <button
            onClick={() => setIsShortcutsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg transition"
            aria-label="Close shortcuts modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800 max-h-[350px] overflow-y-auto pr-1">
          {shortcutsList.map((sc, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 text-sm">
              <span className="font-mono font-bold text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-indigo-600 dark:text-indigo-300 border border-slate-200/80 dark:border-slate-700">
                {sc.key}
              </span>
              <span className="text-slate-600 dark:text-slate-400 text-xs">
                {sc.desc}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center text-xs text-slate-400">
          Press <kbd className="px-1.5 py-0.5 font-mono bg-slate-100 dark:bg-slate-800 rounded">Esc</kbd> anytime to close
        </div>
      </div>
    </div>
  );
};
