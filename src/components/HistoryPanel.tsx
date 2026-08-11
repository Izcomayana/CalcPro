import React, { useState } from 'react';
import { useCalculator } from '../context/CalculatorContext';
import {
  History,
  Search,
  Trash2,
  Copy,
  Check,
  ArrowUpLeft,
  CornerDownLeft,
  Clock,
} from 'lucide-react';

export const HistoryPanel: React.FC = () => {
  const {
    history,
    reuseHistoryExpression,
    reuseHistoryResult,
    deleteHistoryItem,
    clearHistory,
    memory,
    memoryRecall,
    memoryClear,
  } = useCalculator();

  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredHistory = history.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.expression.toLowerCase().includes(q) ||
      item.result.toLowerCase().includes(q)
    );
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const formatTime = (timestamp: number) => {
    const diffSec = Math.floor((Date.now() - timestamp) / 1000);
    if (diffSec < 10) return 'Just now';
    if (diffSec < 60) return `${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return new Date(timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div
      id="history-panel"
      className="bg-slate-900 rounded-3xl border border-slate-800 p-5 shadow-2xl flex flex-col h-full min-h-[460px] transition-all"
    >
      {/* Bento Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            History
          </h2>
          {history.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-orange-500/10 text-orange-400 border border-orange-500/30">
              {history.length}
            </span>
          )}
        </div>

        {history.length > 0 && (
          <button
            id="btn-clear-history"
            onClick={clearHistory}
            className="text-xs text-orange-500 font-medium hover:underline transition"
            title="Clear all calculation history"
            aria-label="Clear all calculation history"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Search Input */}
      {history.length > 0 && (
        <div className="relative mb-3">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
          <input
            id="history-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search calculations..."
            className="w-full pl-9 pr-3 py-1.5 text-xs font-mono bg-slate-950 text-white placeholder:text-slate-600 rounded-xl border border-slate-800 outline-none focus:border-orange-500/60"
          />
        </div>
      )}

      {/* History Items List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[380px] scrollbar-thin">
        {filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-12 text-slate-500">
            <Clock className="w-9 h-9 mb-2 stroke-[1.5] text-slate-700" />
            <p className="text-sm font-medium text-slate-400">
              {searchQuery ? 'No matching calculations' : 'No calculations yet'}
            </p>
            <p className="text-xs text-slate-600 mt-1 max-w-[200px]">
              {searchQuery
                ? 'Try a different search query.'
                : 'Your recent calculations will appear here.'}
            </p>
          </div>
        ) : (
          filteredHistory.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer p-3.5 rounded-2xl bg-slate-950/60 hover:bg-slate-950 border border-slate-800/80 transition"
            >
              <div className="flex items-start justify-between">
                <p className="text-xs text-slate-500 font-mono mb-1 break-all pr-2">
                  {item.expression}
                </p>
                <span className="text-[10px] font-mono text-slate-600 shrink-0">
                  {formatTime(item.timestamp)}
                </span>
              </div>

              <p className="text-lg font-semibold text-white group-hover:text-orange-400 transition-colors font-mono break-all">
                = {item.result}
              </p>

              {/* Action Toolbar */}
              <div className="flex items-center justify-end space-x-1.5 mt-2.5 pt-2 border-t border-slate-800/80 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => reuseHistoryExpression(item)}
                  className="flex items-center space-x-1 text-[11px] font-mono font-medium px-2 py-1 rounded-lg bg-slate-900 text-orange-400 border border-slate-800 hover:bg-slate-800 transition"
                  title="Use expression in calculator"
                >
                  <ArrowUpLeft className="w-3 h-3" />
                  <span>Use Expr</span>
                </button>
                <button
                  onClick={() => reuseHistoryResult(item)}
                  className="flex items-center space-x-1 text-[11px] font-mono font-medium px-2 py-1 rounded-lg bg-slate-900 text-orange-400 border border-slate-800 hover:bg-slate-800 transition"
                  title="Use result in calculator"
                >
                  <CornerDownLeft className="w-3 h-3" />
                  <span>Use Result</span>
                </button>
                <button
                  onClick={() => handleCopy(item.id, item.result)}
                  className="p-1 text-slate-500 hover:text-slate-200 rounded hover:bg-slate-800 transition"
                  title="Copy result"
                >
                  {copiedId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={() => deleteHistoryItem(item.id)}
                  className="p-1 text-slate-500 hover:text-rose-400 rounded hover:bg-rose-950/40 transition"
                  title="Delete item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Memory State Widget Panel at Bottom */}
      <div className="mt-4 p-4 bg-slate-950 rounded-2xl border border-slate-800">
        <div className="flex items-center justify-between text-xs mb-3 font-mono">
          <span className="text-slate-500 uppercase tracking-wider font-semibold">Memory State</span>
          <span className={memory.hasValue ? 'text-orange-500 font-bold' : 'text-slate-600 font-bold'}>
            {memory.hasValue ? `ACTIVE (${memory.value})` : 'EMPTY'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={memoryRecall}
            className="py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-orange-400 rounded-xl text-[11px] font-mono font-bold border border-slate-800 transition cursor-pointer"
          >
            MR: {memory.hasValue ? memory.value : '0'}
          </button>
          <button
            onClick={memoryClear}
            className="py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-rose-400 rounded-xl text-[11px] font-mono font-bold border border-slate-800 transition cursor-pointer"
          >
            MC
          </button>
        </div>
      </div>
    </div>
  );
};
