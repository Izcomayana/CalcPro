import React from 'react';
import { useCalculator } from '../context/CalculatorContext';
import { ShieldCheck, Keyboard, Calculator } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setIsShortcutsOpen, setMode } = useCalculator();

  return (
    <footer className="mt-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors py-8 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Brand & Privacy */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="p-1.5 bg-indigo-600 text-white rounded-lg">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white text-sm">
                OmniCalc Advanced
              </div>
              <div className="flex items-center space-x-1 mt-0.5 text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>100% Private & Client-Side Local Evaluation</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMode('basic')}
              className="hover:text-slate-900 dark:hover:text-white transition"
            >
              Basic
            </button>
            <span>•</span>
            <button
              onClick={() => setMode('scientific')}
              className="hover:text-slate-900 dark:hover:text-white transition"
            >
              Scientific
            </button>
            <span>•</span>
            <button
              onClick={() => setMode('tools')}
              className="hover:text-slate-900 dark:hover:text-white transition"
            >
              Math Tools
            </button>
            <span>•</span>
            <button
              onClick={() => setIsShortcutsOpen(true)}
              className="inline-flex items-center space-x-1 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>Shortcuts</span>
            </button>
          </div>

          {/* Copyright */}
          <div className="text-slate-400">
            © {new Date().getFullYear()} OmniCalc. All calculations processed locally.
          </div>
        </div>
      </div>
    </footer>
  );
};
