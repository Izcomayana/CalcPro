import React, { useState } from 'react';
import { UNIT_CATEGORIES, convertUnits } from '../../lib/unitConverter';
import { ArrowLeftRight, ArrowRight } from 'lucide-react';

export const UnitConverterTool: React.FC = () => {
  const [selectedCatId, setSelectedCatId] = useState<string>('length');
  const [val, setVal] = useState<string>('10');

  const currentCategory =
    UNIT_CATEGORIES.find((c) => c.id === selectedCatId) || UNIT_CATEGORIES[0];

  const [fromUnitId, setFromUnitId] = useState<string>(currentCategory.units[0].id);
  const [toUnitId, setToUnitId] = useState<string>(
    currentCategory.units[1]?.id || currentCategory.units[0].id
  );

  const handleCategoryChange = (catId: string) => {
    setSelectedCatId(catId);
    const cat = UNIT_CATEGORIES.find((c) => c.id === catId);
    if (cat) {
      setFromUnitId(cat.units[0].id);
      setToUnitId(cat.units[1]?.id || cat.units[0].id);
    }
  };

  const handleSwap = () => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
  };

  const numVal = parseFloat(val) || 0;
  const convertedVal = convertUnits(selectedCatId, fromUnitId, toUnitId, numVal);

  const fromUnitObj = currentCategory.units.find((u) => u.id === fromUnitId);
  const toUnitObj = currentCategory.units.find((u) => u.id === toUnitId);

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {UNIT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
              selectedCatId === cat.id
                ? 'bg-orange-500 text-slate-950 font-bold'
                : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Main Conversion Control Card */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
          {/* From Column */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              From
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                value={val}
                onChange={(e) => setVal(e.target.value)}
                className="w-full px-3 py-2 text-base font-mono font-bold bg-slate-900 rounded-xl border border-slate-800 text-white outline-none focus:border-orange-500"
              />
              <select
                value={fromUnitId}
                onChange={(e) => setFromUnitId(e.target.value)}
                className="px-3 py-2 text-sm font-semibold bg-slate-900 text-white rounded-xl border border-slate-800 outline-none focus:border-orange-500"
              >
                {currentCategory.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center md:pt-6">
            <button
              onClick={handleSwap}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-orange-400 border border-slate-800 transition cursor-pointer"
              title="Swap units"
              aria-label="Swap from and to units"
            >
              <ArrowLeftRight className="w-5 h-5" />
            </button>
          </div>

          {/* To Column */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              To
            </label>
            <div className="flex space-x-2">
              <div className="w-full px-3 py-2 text-base font-mono font-bold bg-slate-900 rounded-xl border border-slate-800 text-orange-400 overflow-x-auto">
                {convertedVal.toLocaleString(undefined, { maximumFractionDigits: 8 })}
              </div>
              <select
                value={toUnitId}
                onChange={(e) => setToUnitId(e.target.value)}
                className="px-3 py-2 text-sm font-semibold bg-slate-900 text-white rounded-xl border border-slate-800 outline-none focus:border-orange-500"
              >
                {currentCategory.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Formatted Output Line */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-center space-x-2 text-sm sm:text-base font-semibold text-slate-300">
          <span>
            {numVal} {fromUnitObj?.symbol}
          </span>
          <ArrowRight className="w-4 h-4 text-orange-500" />
          <span className="text-orange-400 font-bold font-mono">
            {convertedVal.toLocaleString(undefined, { maximumFractionDigits: 8 })}{' '}
            {toUnitObj?.symbol}
          </span>
        </div>
      </div>

      {/* Full Category Conversion Matrix */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
          All {currentCategory.name} Conversions
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {currentCategory.units.map((u) => {
            const res = convertUnits(selectedCatId, fromUnitId, u.id, numVal);
            return (
              <div
                key={u.id}
                className={`p-3 rounded-2xl border transition ${
                  u.id === toUnitId
                    ? 'bg-orange-500/10 border-orange-500/40 text-orange-400'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500 truncate">
                  {u.name}
                </div>
                <div className="text-sm font-bold font-mono text-white mt-0.5 truncate">
                  {res.toLocaleString(undefined, { maximumFractionDigits: 6 })}{' '}
                  <span className="text-xs font-normal text-slate-500">{u.symbol}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
