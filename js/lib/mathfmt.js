/**
 * Formato y parseo de números y expresiones matemáticas.
 *
 * Todo lo que se muestra usa coma decimal y el signo menos tipográfico (−),
 * pero al leer la respuesta del usuario se acepta cualquier variante:
 * "-1", "−1", "0,5", "0.5", "9/16", "1 / 3".
 */

const MINUS = '−'; // −

/** Formatea un número para mostrar: coma decimal, menos tipográfico, sin ceros de más. */
export function num(n, decimals = 4) {
  if (!isFinite(n)) return '—';
  const r = Math.round(n * 10 ** decimals) / 10 ** decimals;
  return String(r).replace('.', ',').replace('-', MINUS);
}

/** Reemplaza el guion ASCII por el menos tipográfico en cualquier texto. */
export function minus(s) {
  return String(s).replace(/-/g, MINUS);
}

/** Máximo común divisor, para simplificar fracciones. */
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}

/**
 * Convierte un número a fracción simplificada si es "razonable"
 * (denominador chico). Si no, devuelve null.
 * @returns {{n:number, d:number}|null}
 */
export function toFraction(x, maxDen = 64, tol = 1e-9) {
  if (!isFinite(x)) return null;
  if (Number.isInteger(x)) return { n: x, d: 1 };
  for (let d = 2; d <= maxDen; d++) {
    const n = x * d;
    if (Math.abs(n - Math.round(n)) < tol) {
      const g = gcd(Math.round(n), d);
      return { n: Math.round(n) / g, d: d / g };
    }
  }
  return null;
}

/** Devuelve la mejor representación textual: entero, fracción o decimal. */
export function nice(x, decimals = 4) {
  const f = toFraction(x);
  if (f && f.d === 1) return minus(String(f.n));
  if (f) return `${minus(String(f.n))}/${f.d}`;
  return num(x, decimals);
}

/** Fracción como HTML apilado (usa el componente .frac del CSS). */
export function fracHTML(n, d) {
  return `<span class="frac"><span>${minus(String(n))}</span><span>${minus(String(d))}</span></span>`;
}

/** La mejor representación en HTML: fracción apilada si corresponde. */
export function niceHTML(x, decimals = 4) {
  const f = toFraction(x);
  if (f && f.d === 1) return minus(String(f.n));
  if (f) return fracHTML(f.n, f.d);
  return num(x, decimals);
}

/**
 * Parsea la respuesta escrita por el usuario.
 * Acepta enteros, decimales con coma o punto, fracciones ("9/16", "-3 / 4")
 * y el signo menos en cualquiera de sus formas.
 * @returns {number|null} null si no se pudo interpretar
 */
export function parseAnswer(raw) {
  if (raw === null || raw === undefined) return null;
  let s = String(raw).trim();
  if (!s) return null;

  // normalizar signos y separadores
  s = s.replace(/[−–—]/g, '-')  // − – — → -
       .replace(/\s+/g, '')
       .replace(/^\+/, '');

  // fracción
  const frac = s.match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/);
  if (frac) {
    const a = parseFloat(frac[1].replace(',', '.'));
    const b = parseFloat(frac[2].replace(',', '.'));
    if (!isFinite(a) || !isFinite(b) || b === 0) return null;
    return a / b;
  }

  // decimal o entero
  if (!/^-?\d*(?:[.,]\d+)?$/.test(s) || s === '-' || s === '') return null;
  const v = parseFloat(s.replace(',', '.'));
  return isFinite(v) ? v : null;
}

/**
 * Compara la respuesta del usuario con la esperada.
 * La tolerancia es relativa para que "3,32" valga por log2(10) ≈ 3,3219
 * cuando el ejercicio pide 2 decimales.
 */
export function matches(user, expected, { decimals = null } = {}) {
  if (user === null) return false;
  if (decimals !== null) {
    const f = 10 ** decimals;
    return Math.round(user * f) === Math.round(expected * f);
  }
  return Math.abs(user - expected) < 1e-6;
}

/** Potencia como HTML: 2<sup>x</sup> */
export function pow(base, exp) {
  return `${base}<sup>${exp}</sup>`;
}

/** Logaritmo como HTML: log<sub>2</sub> 8 */
export function log(base, arg) {
  return base === 10 || base === null
    ? `log ${arg}`
    : `log<sub>${base}</sub> ${arg}`;
}

/** Coeficiente delante de un término: omite el 1, usa "−" para el −1. */
export function coef(k) {
  if (k === 1) return '';
  if (k === -1) return MINUS;
  return `${minus(String(k))}·`;
}

/** Término independiente con su signo: " + 3" / " − 3" / "" */
export function addend(c) {
  if (c === 0) return '';
  return c > 0 ? ` + ${c}` : ` ${MINUS} ${Math.abs(c)}`;
}

/**
 * Escribe el exponente de a^(x−b) según el signo de b.
 * b = 0 → "x" · b = 1 → "x−1" · b = −1 → "x+1"
 */
export function shiftExp(b) {
  if (b === 0) return 'x';
  return b < 0 ? `x+${Math.abs(b)}` : `x${MINUS}${b}`;
}

/** Base bonita: fracciones unitarias comunes con su glifo. */
export function baseLabel(a) {
  const map = { 0.5: '½', 0.25: '¼', 0.75: '¾' };
  if (map[a]) return map[a];
  if (Math.abs(a - 1 / 3) < 1e-9) return '⅓';
  if (Math.abs(a - 2 / 3) < 1e-9) return '⅔';
  const f = toFraction(a, 12);
  if (f && f.d !== 1 && f.d <= 12) return `${f.n}/${f.d}`;
  return num(a, 2);
}
