/**
 * Corrección de respuestas.
 *
 * La gracia no es decir "bien" o "mal", sino reconocer *qué* error se
 * cometió. Cada ejercicio trae una lista de "trampas": los valores que
 * salen de cada equivocación típica. Si la respuesta coincide con una,
 * la devolución explica el paso que falló en vez de dar el resultado.
 */

import { parseAnswer, matches, nice } from '../lib/mathfmt.js';

const ACIERTOS = [
  'Correcto.',
  'Bien resuelto.',
  'Exacto.',
  'Así es.',
  'Perfecto.'
];

/**
 * @typedef {Object} Veredicto
 * @property {'ok'|'trampa'|'mal'|'ilegible'} estado
 * @property {string} titulo
 * @property {string} mensaje  HTML
 * @property {number|null} valor  lo que se interpretó de la entrada
 */

/**
 * @param {Object} ejercicio
 * @param {string|number} entrada - texto escrito, o índice de opción elegida
 * @returns {Veredicto}
 */
export function evaluar(ejercicio, entrada) {
  if (ejercicio.formato === 'opcion') {
    const op = ejercicio.opciones[entrada];
    if (!op) return { estado: 'ilegible', titulo: 'Elegí una opción', mensaje: '', valor: null };
    if (op.ok) {
      return {
        estado: 'ok',
        titulo: elegir(ACIERTOS),
        mensaje: 'La imagen arranca en la asíntota, y el signo del coeficiente decide para qué lado se abre.',
        valor: entrada
      };
    }
    return {
      estado: 'mal',
      titulo: 'No es esa',
      mensaje: 'Fijate primero en el signo del coeficiente <var>k</var>: decide si la curva vive por arriba o por debajo de la asíntota.',
      valor: entrada
    };
  }

  const v = parseAnswer(entrada);

  if (v === null) {
    return {
      estado: 'ilegible',
      titulo: 'No pude leer esa respuesta',
      mensaje: 'Escribí un número entero, un decimal (<span class="mono">0,75</span> o <span class="mono">0.75</span>) o una fracción (<span class="mono">9/16</span>).',
      valor: null
    };
  }

  if (matches(v, ejercicio.respuesta, { decimals: ejercicio.decimales })) {
    return {
      estado: 'ok',
      titulo: elegir(ACIERTOS),
      mensaje: '',
      valor: v
    };
  }

  // Las trampas que coinciden con la respuesta correcta no sirven como
  // diagnóstico: se descartan antes de comparar.
  const trampas = (ejercicio.trampas || [])
    .filter(t => Number.isFinite(t.v) && Math.abs(t.v - ejercicio.respuesta) > 1e-9);

  const tol = ejercicio.decimales !== null ? 0.5 * 10 ** -ejercicio.decimales : 1e-6;
  const caida = trampas.find(t => Math.abs(t.v - v) <= tol);

  if (caida) {
    return {
      estado: 'trampa',
      titulo: 'Casi: el método está, el paso no',
      mensaje: caida.msg,
      valor: v
    };
  }

  return {
    estado: 'mal',
    titulo: 'No es el valor',
    mensaje: pistaGenerica(ejercicio, v),
    valor: v
  };
}

/** Pista de orientación cuando el error no encaja con ningún patrón conocido. */
function pistaGenerica(ejercicio, v) {
  const r = ejercicio.respuesta;
  if (Math.abs(v) > Math.abs(r) * 8 && Math.abs(r) > 0) {
    return 'El valor que diste es mucho más grande de lo que debería. Revisá si no estás operando con el número entero en vez de con su exponente.';
  }
  if (v * r < 0) {
    return `El signo no da: el resultado es ${r > 0 ? 'positivo' : 'negativo'}. Volvé a mirar el sentido de la desigualdad o del corrimiento.`;
  }
  if (Number.isInteger(r) && !Number.isInteger(v)) {
    return 'La respuesta de este ejercicio es un número entero. Si te dio con decimales, revisá alguna cuenta.';
  }
  if (!Number.isInteger(r) && Number.isInteger(v)) {
    return 'Acá la respuesta no es entera: puede ser una fracción. Podés escribirla como <span class="mono">3/4</span>.';
  }
  return 'Probá de nuevo siguiendo los pasos de a uno. Si querés, mirá la resolución completa.';
}

/** Texto para mostrar la respuesta correcta cuando el usuario se rinde. */
export function respuestaTexto(ejercicio) {
  if (ejercicio.formato === 'opcion') return ejercicio.respuesta;
  if (ejercicio.decimales !== null) return nice(Math.round(ejercicio.respuesta * 10 ** ejercicio.decimales) / 10 ** ejercicio.decimales);
  return nice(ejercicio.respuesta);
}

function elegir(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
