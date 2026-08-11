import React, { useEffect, useCallback } from 'react';
import { useCalculator } from '../context/CalculatorContext';
import { KeyButtonDef } from '../types';
import { RotateCcw, Delete } from 'lucide-react';

export const Keypad: React.FC = () => {
  const {
    inputChar,
    calculate,
    clear,
    backspace,
    mode,
    memoryClear,
    memoryRecall,
    memoryAdd,
    memorySubtract,
    toggleAngleUnit,
    angleUnit,
  } = useCalculator();

  // Handle global keyboard inputs
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't intercept if focus is inside an input/textarea element (e.g. search box or unit converter)
      const targetTag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select') {
        if ((e.target as HTMLElement)?.id !== 'calc-expression-input') {
          return;
        }
      }

      const key = e.key;

      if (key >= '0' && key <= '9') {
        inputChar(key);
      } else if (key === '.') {
        inputChar('.');
      } else if (key === '+') {
        e.preventDefault();
        inputChar('+');
      } else if (key === '-') {
        e.preventDefault();
        inputChar('−');
      } else if (key === '*') {
        e.preventDefault();
        inputChar('×');
      } else if (key === '/') {
        e.preventDefault();
        inputChar('÷');
      } else if (key === '%') {
        e.preventDefault();
        inputChar('%');
      } else if (key === '(' || key === ')') {
        inputChar(key);
      } else if (key === '^') {
        inputChar('^');
      } else if (key === '!') {
        inputChar('!');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
      } else if (key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (key === 'Escape') {
        e.preventDefault();
        clear();
      } else if (key === 'p' || key === 'P') {
        inputChar('π');
      } else if (key === 'e' || key === 'E') {
        inputChar('e');
      } else if (key === 's' || key === 'S') {
        inputChar('sin(');
      } else if (key === 'c' || key === 'C') {
        inputChar('cos(');
      } else if (key === 't' || key === 'T') {
        inputChar('tan(');
      } else if (key === 'l' || key === 'L') {
        inputChar('log(');
      }
    },
    [inputChar, calculate, backspace, clear]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Scientific Extra Keys
  const scientificKeys: KeyButtonDef[] = [
    { label: angleUnit, value: 'ANGLE', type: 'action', ariaLabel: `Toggle angle unit. Current is ${angleUnit}` },
    { label: 'sin', value: 'sin(', type: 'function', ariaLabel: 'Sine function' },
    { label: 'cos', value: 'cos(', type: 'function', ariaLabel: 'Cosine function' },
    { label: 'tan', value: 'tan(', type: 'function', ariaLabel: 'Tangent function' },
    
    { label: 'asin', value: 'asin(', type: 'function', ariaLabel: 'Inverse sine' },
    { label: 'acos', value: 'acos(', type: 'function', ariaLabel: 'Inverse cosine' },
    { label: 'atan', value: 'atan(', type: 'function', ariaLabel: 'Inverse tangent' },
    { label: 'ln', value: 'ln(', type: 'function', ariaLabel: 'Natural logarithm' },

    { label: 'log', value: 'log(', type: 'function', ariaLabel: 'Base 10 logarithm' },
    { label: 'x²', value: '^2', type: 'function', ariaLabel: 'Square' },
    { label: 'x³', value: '^3', type: 'function', ariaLabel: 'Cube' },
    { label: 'xʸ', value: '^', type: 'function', ariaLabel: 'Power exponent' },

    { label: '√', value: 'sqrt(', type: 'function', ariaLabel: 'Square root' },
    { label: '∛', value: 'cbrt(', type: 'function', ariaLabel: 'Cube root' },
    { label: '1/x', value: '^(-1)', type: 'function', ariaLabel: 'Reciprocal' },
    { label: 'x!', value: '!', type: 'function', ariaLabel: 'Factorial' },

    { label: 'π', value: 'π', type: 'constant', ariaLabel: 'Pi constant' },
    { label: 'e', value: 'e', type: 'constant', ariaLabel: 'Euler number' },
    { label: 'abs', value: 'abs(', type: 'function', ariaLabel: 'Absolute value' },
    { label: 'mod', value: ' mod ', type: 'function', ariaLabel: 'Modulo remainder' },

    { label: 'nPr', value: ' P ', type: 'function', ariaLabel: 'Permutations' },
    { label: 'nCr', value: ' C ', type: 'function', ariaLabel: 'Combinations' },
    { label: 'sinh', value: 'sinh(', type: 'function', ariaLabel: 'Hyperbolic sine' },
    { label: 'cosh', value: 'cosh(', type: 'function', ariaLabel: 'Hyperbolic cosine' },
  ];

  // Standard Keypad Rows
  return (
    <div className="flex flex-col gap-3">
      {/* Memory Bar */}
      <div className="grid grid-cols-4 gap-2">
        <button
          id="btn-mc"
          onClick={memoryClear}
          className="py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition shadow-xs active:scale-95 cursor-pointer"
          aria-label="Memory Clear"
        >
          MC
        </button>
        <button
          id="btn-mr"
          onClick={memoryRecall}
          className="py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition shadow-xs active:scale-95 cursor-pointer"
          aria-label="Memory Recall"
        >
          MR
        </button>
        <button
          id="btn-mplus"
          onClick={memoryAdd}
          className="py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-950 hover:bg-slate-800 text-orange-400 border border-slate-800 transition shadow-xs active:scale-95 cursor-pointer"
          aria-label="Memory Add"
        >
          M+
        </button>
        <button
          id="btn-mminus"
          onClick={memorySubtract}
          className="py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-950 hover:bg-slate-800 text-orange-400 border border-slate-800 transition shadow-xs active:scale-95 cursor-pointer"
          aria-label="Memory Subtract"
        >
          M−
        </button>
      </div>

      {/* Scientific Functions Grid (Visible in Scientific mode) */}
      {mode === 'scientific' && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-2 border-t border-slate-800">
          {scientificKeys.map((key, idx) => (
            <button
              key={`sci-key-${idx}`}
              id={`btn-sci-${key.label.replace(/[^a-zA-Z0-9]/g, '')}`}
              onClick={() => {
                if (key.value === 'ANGLE') {
                  toggleAngleUnit();
                } else {
                  inputChar(key.value);
                }
              }}
              className="py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-orange-400 border border-slate-800 transition shadow-xs active:scale-95 cursor-pointer"
              aria-label={key.ariaLabel}
            >
              {key.label}
            </button>
          ))}
        </div>
      )}

      {/* Basic Calculator Buttons Grid - Bento Aesthetic */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {/* Row 1 */}
        <button
          id="btn-clear"
          onClick={clear}
          className="py-3.5 sm:py-4 rounded-2xl text-lg sm:text-xl font-bold bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Clear All"
        >
          AC
        </button>
        <button
          id="btn-bracket-left"
          onClick={() => inputChar('(')}
          className="py-3.5 sm:py-4 rounded-2xl text-lg font-mono font-medium bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Open parenthesis"
        >
          (
        </button>
        <button
          id="btn-bracket-right"
          onClick={() => inputChar(')')}
          className="py-3.5 sm:py-4 rounded-2xl text-lg font-mono font-medium bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Close parenthesis"
        >
          )
        </button>
        <button
          id="btn-op-divide"
          onClick={() => inputChar('÷')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl font-bold bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Divide operator"
        >
          ÷
        </button>

        {/* Row 2 */}
        <button
          id="btn-num-7"
          onClick={() => inputChar('7')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="7"
        >
          7
        </button>
        <button
          id="btn-num-8"
          onClick={() => inputChar('8')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="8"
        >
          8
        </button>
        <button
          id="btn-num-9"
          onClick={() => inputChar('9')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="9"
        >
          9
        </button>
        <button
          id="btn-op-multiply"
          onClick={() => inputChar('×')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl font-bold bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Multiply operator"
        >
          ×
        </button>

        {/* Row 3 */}
        <button
          id="btn-num-4"
          onClick={() => inputChar('4')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="4"
        >
          4
        </button>
        <button
          id="btn-num-5"
          onClick={() => inputChar('5')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="5"
        >
          5
        </button>
        <button
          id="btn-num-6"
          onClick={() => inputChar('6')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="6"
        >
          6
        </button>
        <button
          id="btn-op-minus"
          onClick={() => inputChar('−')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl font-bold bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Subtract operator"
        >
          −
        </button>

        {/* Row 4 */}
        <button
          id="btn-num-1"
          onClick={() => inputChar('1')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="1"
        >
          1
        </button>
        <button
          id="btn-num-2"
          onClick={() => inputChar('2')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="2"
        >
          2
        </button>
        <button
          id="btn-num-3"
          onClick={() => inputChar('3')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="3"
        >
          3
        </button>
        <button
          id="btn-op-plus"
          onClick={() => inputChar('+')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl font-bold bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Add operator"
        >
          +
        </button>

        {/* Row 5 */}
        <button
          id="btn-num-0"
          onClick={() => inputChar('0')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="0"
        >
          0
        </button>
        <button
          id="btn-num-dot"
          onClick={() => inputChar('.')}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-light font-mono bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Decimal point"
        >
          .
        </button>
        <button
          id="btn-op-percent"
          onClick={() => inputChar('%')}
          className="py-3.5 sm:py-4 rounded-2xl text-xl font-medium bg-slate-800/50 hover:bg-slate-800 text-orange-500 border border-slate-800/60 transition shadow-sm active:scale-95 cursor-pointer"
          aria-label="Percent"
        >
          %
        </button>
        <button
          id="btn-equals"
          onClick={calculate}
          className="py-3.5 sm:py-4 rounded-2xl text-2xl sm:text-3xl font-bold bg-orange-500 hover:bg-orange-600 text-slate-950 transition shadow-lg shadow-orange-500/20 active:scale-95 cursor-pointer"
          aria-label="Calculate equals"
        >
          =
        </button>
      </div>
    </div>
  );
};
