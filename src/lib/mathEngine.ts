import { create, all } from 'mathjs';
import { AngleUnit } from '../types';

// Create a custom mathjs instance
const math = create(all, {
  number: 'BigNumber',
  precision: 64,
});

export interface EvalResult {
  success: boolean;
  result: string;
  numericValue: number | null;
  error?: string;
}

/**
 * Preprocess expression into valid mathjs syntax
 */
export function preprocessExpression(expr: string, angleUnit: AngleUnit): string {
  if (!expr || !expr.trim()) return '';

  let cleaned = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/e/g, 'e');

  // Handle implicit multiplication like 2pi -> 2*pi, 5(2+3) -> 5*(2+3), (2+1)(3+4) -> (2+1)*(3+4), 3sin(x) -> 3*sin(x)
  cleaned = cleaned.replace(/(\d+)\s*(pi|e|[a-zA-Z]+|\()/g, '$1 * $2');
  cleaned = cleaned.replace(/(\))(\()/g, '$1 * $2');
  cleaned = cleaned.replace(/(\))([0-9a-zA-Z]+)/g, '$1 * $2');

  // Handle square root √(...) or √number -> sqrt(...)
  cleaned = cleaned.replace(/√\(([^)]+)\)/g, 'sqrt($1)');
  cleaned = cleaned.replace(/√(\d+(\.\d+)?)/g, 'sqrt($1)');

  // Handle cube root ∛(...) or ∛number -> cbrt(...)
  cleaned = cleaned.replace(/∛\(([^)]+)\)/g, 'cbrt($1)');
  cleaned = cleaned.replace(/∛(\d+(\.\d+)?)/g, 'cbrt($1)');

  // Handle nPr and nCr notation e.g., 5P2 -> nPr(5, 2) or 5 P 2
  cleaned = cleaned.replace(/(\d+(\.\d+)?)\s*P\s*(\d+(\.\d+)?)/g, 'nPr($1, $3)');
  cleaned = cleaned.replace(/(\d+(\.\d+)?)\s*C\s*(\d+(\.\d+)?)/g, 'nCr($1, $3)');

  // Handle modulo notation e.g., 10 mod 3 -> 10 % 3 or mod(10, 3)
  cleaned = cleaned.replace(/(\d+(\.\d+)?)\s*mod\s*(\d+(\.\d+)?)/gi, 'mod($1, $3)');

  return cleaned;
}

/**
 * Custom scope builder with DEG/RAD trig function wrappers
 */
function createScope(angleUnit: AngleUnit) {
  const isDeg = angleUnit === 'DEG';
  const degToRad = (val: number) => (val * Math.PI) / 180;
  const radToDeg = (val: number) => (val * 180) / Math.PI;

  // Custom trig functions handling DEG/RAD
  const sin = (x: any) => {
    const val = typeof x === 'object' && x?.toNumber ? x.toNumber() : Number(x);
    const rad = isDeg ? degToRad(val) : val;
    const res = Math.sin(rad);
    // Fix precision floating point near zero (e.g. sin(180 deg) = 0)
    return Math.abs(res) < 1e-14 ? 0 : res;
  };

  const cos = (x: any) => {
    const val = typeof x === 'object' && x?.toNumber ? x.toNumber() : Number(x);
    const rad = isDeg ? degToRad(val) : val;
    const res = Math.cos(rad);
    return Math.abs(res) < 1e-14 ? 0 : res;
  };

  const tan = (x: any) => {
    const val = typeof x === 'object' && x?.toNumber ? x.toNumber() : Number(x);
    const rad = isDeg ? degToRad(val) : val;
    // Check for undefined tan (e.g., cos = 0 at 90 deg)
    const cosVal = Math.cos(rad);
    if (Math.abs(cosVal) < 1e-14) {
      throw new Error('Tangent undefined (division by zero)');
    }
    const res = Math.tan(rad);
    return Math.abs(res) < 1e-14 ? 0 : res;
  };

  const asin = (x: any) => {
    const val = typeof x === 'object' && x?.toNumber ? x.toNumber() : Number(x);
    if (val < -1 || val > 1) throw new Error('Domain error: asin argument must be between -1 and 1');
    const res = Math.asin(val);
    return isDeg ? radToDeg(res) : res;
  };

  const acos = (x: any) => {
    const val = typeof x === 'object' && x?.toNumber ? x.toNumber() : Number(x);
    if (val < -1 || val > 1) throw new Error('Domain error: acos argument must be between -1 and 1');
    const res = Math.acos(val);
    return isDeg ? radToDeg(res) : res;
  };

  const atan = (x: any) => {
    const val = typeof x === 'object' && x?.toNumber ? x.toNumber() : Number(x);
    const res = Math.atan(val);
    return isDeg ? radToDeg(res) : res;
  };

  const cot = (x: any) => {
    const tanVal = tan(x);
    if (tanVal === 0) throw new Error('Cotangent undefined (division by zero)');
    return 1 / tanVal;
  };

  const sec = (x: any) => {
    const cosVal = cos(x);
    if (cosVal === 0) throw new Error('Secant undefined (division by zero)');
    return 1 / cosVal;
  };

  const csc = (x: any) => {
    const sinVal = sin(x);
    if (sinVal === 0) throw new Error('Cosecant undefined (division by zero)');
    return 1 / sinVal;
  };

  // Permutations & Combinations
  const nPr = (n: number, r: number) => {
    if (r < 0 || n < 0 || r > n || !Number.isInteger(n) || !Number.isInteger(r)) {
      throw new Error('Invalid permutations parameters (must be integers, 0 <= r <= n)');
    }
    let result = 1;
    for (let i = 0; i < r; i++) {
      result *= n - i;
    }
    return result;
  };

  const nCr = (n: number, r: number) => {
    if (r < 0 || n < 0 || r > n || !Number.isInteger(n) || !Number.isInteger(r)) {
      throw new Error('Invalid combinations parameters (must be integers, 0 <= r <= n)');
    }
    return nPr(n, r) / factorial(r);
  };

  const factorial = (n: number) => {
    if (n < 0 || !Number.isInteger(n)) {
      throw new Error('Factorial only defined for non-negative integers');
    }
    if (n === 0 || n === 1) return 1;
    if (n > 170) throw new Error('Factorial overflow (value too large)');
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  };

  return {
    sin,
    cos,
    tan,
    asin,
    acos,
    atan,
    cot,
    sec,
    csc,
    sinh: Math.sinh,
    cosh: Math.cosh,
    tanh: Math.tanh,
    ln: Math.log,
    log: (x: number, base?: number) => {
      if (x <= 0) throw new Error('Logarithm domain error (must be > 0)');
      if (base) return Math.log(x) / Math.log(base);
      return Math.log10(x);
    },
    nPr,
    nCr,
    fact: factorial,
    mod: (a: number, b: number) => {
      if (b === 0) throw new Error('Cannot divide by zero in modulo');
      return a % b;
    },
  };
}

/**
 * Format a numeric result into clean string representation
 */
export function formatResult(num: number): string {
  if (isNaN(num)) return 'Undefined';
  if (!isFinite(num)) return num > 0 ? 'Infinity' : '-Infinity';

  // Fix floating point inaccuracies e.g. 0.1 + 0.2 = 0.30000000000000004
  const rounded = Number(Math.round(Number(num + 'e12')) + 'e-12');

  // Handle scientific notation for extremely large or small numbers
  if (Math.abs(rounded) >= 1e12 || (Math.abs(rounded) < 1e-7 && rounded !== 0)) {
    return rounded.toExponential(8).replace(/\.?0+e/, 'e');
  }

  // Trim trailing decimal zeroes
  const str = rounded.toString();
  if (str.includes('.')) {
    return str.replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
  }
  return str;
}

/**
 * Safely evaluate a math expression string
 */
export function evaluateExpression(expr: string, angleUnit: AngleUnit): EvalResult {
  if (!expr || !expr.trim()) {
    return { success: true, result: '', numericValue: null };
  }

  try {
    const processed = preprocessExpression(expr, angleUnit);
    const scope = createScope(angleUnit);

    // Evaluate expression with scope
    const rawResult = math.evaluate(processed, scope);

    if (rawResult === undefined || rawResult === null) {
      return { success: false, result: '', numericValue: null, error: 'Invalid expression' };
    }

    let numVal: number;
    if (typeof rawResult === 'number') {
      numVal = rawResult;
    } else if (typeof rawResult === 'object' && typeof rawResult.toNumber === 'function') {
      numVal = rawResult.toNumber();
    } else if (typeof rawResult === 'boolean') {
      numVal = rawResult ? 1 : 0;
    } else if (typeof rawResult?.entries !== 'undefined') {
      // Matrix or complex result
      return { success: false, result: '', numericValue: null, error: 'Complex or matrix output not supported' };
    } else {
      numVal = Number(rawResult);
    }

    if (isNaN(numVal)) {
      return { success: false, result: '', numericValue: null, error: 'Undefined result' };
    }

    if (!isFinite(numVal)) {
      return { success: false, result: '', numericValue: null, error: 'Cannot divide by zero / Infinite result' };
    }

    const formatted = formatResult(numVal);
    return { success: true, result: formatted, numericValue: numVal };
  } catch (err: any) {
    let errorMsg = 'Invalid expression';
    if (err?.message) {
      if (err.message.includes('division by zero') || err.message.includes('Divide by zero')) {
        errorMsg = 'Cannot divide by zero';
      } else if (err.message.includes('Domain error') || err.message.includes('domain')) {
        errorMsg = err.message;
      } else if (err.message.includes('Factorial') || err.message.includes('overflow')) {
        errorMsg = err.message;
      } else if (err.message.includes('Unexpected') || err.message.includes('Parenthesis') || err.message.includes('syntax')) {
        errorMsg = 'Syntax error in expression';
      } else {
        errorMsg = err.message;
      }
    }
    return { success: false, result: '', numericValue: null, error: errorMsg };
  }
}
