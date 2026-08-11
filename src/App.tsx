import React from 'react';
import { CalculatorProvider, useCalculator } from './context/CalculatorContext';
import { Navbar } from './components/Navbar';
import { Display } from './components/Display';
import { Keypad } from './components/Keypad';
import { HistoryPanel } from './components/HistoryPanel';
import { ToolsPanel } from './components/ToolsPanel';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { Footer } from './components/Footer';

const CalculatorApp: React.FC = () => {
  const { mode } = useCalculator();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col transition-colors selection:bg-orange-500 selection:text-slate-950">
      {/* Bento Top Navigation */}
      <Navbar />

      {/* Main Bento Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        {mode === 'tools' ? (
          /* Tools View Bento Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-8">
              <ToolsPanel />
            </div>
            <div className="lg:col-span-4">
              <HistoryPanel />
            </div>
          </div>
        ) : (
          /* Bento Calculator Grid Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-7 xl:col-span-8 space-y-4">
              <div className="bg-slate-900 rounded-3xl p-4 sm:p-6 border border-slate-800 shadow-2xl space-y-4">
                <Display />
                <Keypad />
              </div>
            </div>

            <div className="lg:col-span-5 xl:col-span-4 h-full">
              <HistoryPanel />
            </div>
          </div>
        )}
      </main>

      {/* Shortcuts Modal */}
      <KeyboardShortcutsModal />

      {/* Bento Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <CalculatorProvider>
      <CalculatorApp />
    </CalculatorProvider>
  );
}
