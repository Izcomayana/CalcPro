import React from 'react';
import { useCalculator } from '../context/CalculatorContext';
import { CalcMode } from '../types';
import {
  Calculator,
  FlaskConical,
  Wrench,
  Sun,
  Moon,
  Monitor,
  Keyboard,
  Settings,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    mode,
    setMode,
    angleUnit,
    toggleAngleUnit,
    memory,
    theme,
    toggleTheme,
    setIsShortcutsOpen,
  } = useCalculator();

  const navItems: { id: CalcMode; label: string; icon: React.ReactNode }[] = [
    { id: 'basic', label: 'Calculator', icon: <Calculator className="w-4 h-4" /> },
    { id: 'scientific', label: 'Scientific', icon: <FlaskConical className="w-4 h-4" /> },
    { id: 'tools', label: 'Math Tools', icon: <Wrench className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Bento Brand Header */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-black text-slate-950 text-sm shadow-md shadow-orange-500/20">
              C+
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                CALC<span className="text-orange-500 underline decoration-2 underline-offset-4">+</span>
              </span>
              <span className="text-xs font-mono font-semibold tracking-wider text-orange-400 uppercase">
                PRO
              </span>
            </div>
          </div>

          {/* Navigation Modes - Center Bento Pill */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {navItems.map((item) => {
              const isActive = mode === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setMode(item.id)}
                  className={`flex items-center space-x-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-slate-800 text-white shadow-sm font-semibold'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                  aria-label={`Switch to ${item.label} mode`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utility Bar */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Angle Unit Indicator */}
            <button
              id="btn-angle-toggle"
              onClick={toggleAngleUnit}
              className="flex items-center space-x-2 text-xs font-mono text-slate-300 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 hover:border-slate-700 transition cursor-pointer"
              title={`Angle Mode: ${angleUnit}. Click to toggle.`}
              aria-label={`Current angle unit is ${angleUnit}. Click to toggle.`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{angleUnit} MODE</span>
            </button>

            {/* Memory State Badge */}
            {memory.hasValue && (
              <span
                className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-orange-500/10 text-orange-400 border border-orange-500/30"
                title={`Memory Stored: ${memory.value}`}
              >
                M = {memory.value}
              </span>
            )}

            {/* Shortcuts Modal Trigger */}
            <button
              id="btn-shortcuts"
              onClick={() => setIsShortcutsOpen(true)}
              className="w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition"
              title="Keyboard Shortcuts"
              aria-label="Open keyboard shortcuts reference"
            >
              <Keyboard className="w-4 h-4" />
            </button>

            {/* Theme Toggle Button */}
            <button
              id="btn-theme-toggle"
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition"
              title={`Theme mode: ${theme}`}
              aria-label={`Current theme is ${theme}. Click to change.`}
            >
              {theme === 'light' && <Sun className="w-4 h-4 text-orange-400" />}
              {theme === 'dark' && <Moon className="w-4 h-4 text-slate-300" />}
              {theme === 'system' && <Monitor className="w-4 h-4 text-slate-400" />}
            </button>
          </div>
        </div>

        {/* Navigation Modes - Mobile Sub-bar */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-slate-800">
          {navItems.map((item) => {
            const isActive = mode === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => setMode(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  isActive
                    ? 'bg-slate-800 text-orange-400 font-semibold border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
