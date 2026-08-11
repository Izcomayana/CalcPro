import React from 'react';
import { useCalculator } from '../context/CalculatorContext';
import { ToolType } from '../types';
import { PercentageTool } from './tools/PercentageTool';
import { FractionTool } from './tools/FractionTool';
import { RatioTool } from './tools/RatioTool';
import { UnitConverterTool } from './tools/UnitConverterTool';
import { DateCalcTool } from './tools/DateCalcTool';
import { TimeCalcTool } from './tools/TimeCalcTool';
import { EquationSolverTool } from './tools/EquationSolverTool';
import {
  Percent,
  Divide,
  Scale,
  ArrowLeftRight,
  Calendar,
  Clock,
  Variable,
} from 'lucide-react';

export const ToolsPanel: React.FC = () => {
  const { activeTool, setActiveTool } = useCalculator();

  const toolTabs: { id: ToolType; label: string; icon: React.ReactNode }[] = [
    { id: 'percentage', label: 'Percentage', icon: <Percent className="w-4 h-4" /> },
    { id: 'fraction', label: 'Fraction', icon: <Divide className="w-4 h-4" /> },
    { id: 'ratio', label: 'Ratio', icon: <Scale className="w-4 h-4" /> },
    { id: 'unit-converter', label: 'Unit Converter', icon: <ArrowLeftRight className="w-4 h-4" /> },
    { id: 'date-calc', label: 'Date Calc', icon: <Calendar className="w-4 h-4" /> },
    { id: 'time-calc', label: 'Time Calc', icon: <Clock className="w-4 h-4" /> },
    { id: 'equation-solver', label: 'Equation Solver', icon: <Variable className="w-4 h-4" /> },
  ];

  return (
    <div
      id="tools-panel"
      className="bg-slate-900 rounded-3xl border border-slate-800 p-5 sm:p-6 shadow-2xl transition-all"
    >
      {/* Tools Selector Tabs - Bento Style */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-6 border-b border-slate-800 scrollbar-none">
        {toolTabs.map((t) => {
          const isActive = activeTool === t.id;
          return (
            <button
              key={t.id}
              id={`tool-tab-${t.id}`}
              onClick={() => setActiveTool(t.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-orange-500 text-slate-950 shadow-md shadow-orange-500/20 font-bold'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Render Active Tool */}
      <div className="min-h-[350px]">
        {activeTool === 'percentage' && <PercentageTool />}
        {activeTool === 'fraction' && <FractionTool />}
        {activeTool === 'ratio' && <RatioTool />}
        {activeTool === 'unit-converter' && <UnitConverterTool />}
        {activeTool === 'date-calc' && <DateCalcTool />}
        {activeTool === 'time-calc' && <TimeCalcTool />}
        {activeTool === 'equation-solver' && <EquationSolverTool />}
      </div>
    </div>
  );
};
