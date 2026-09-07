/**
 * Verificación de los generadores.
 *
 * Genera miles de ejercicios de cada tipo y comprueba que la respuesta
 * declarada realmente satisfaga la ecuación original. Si un generador
 * produce un ejercicio con respuesta equivocada, esto lo caza.
 *
 *   node test/verificar.mjs
 */

import { TIPOS, generar } from '../js/ejercitador/generadores.js';
import { evaluar } from '../js/ejercitador/evaluador.js';
import { nice } from '../js/lib/mathfmt.js';

const N = 3000;
const EPS = 1e-9;
const cerca = (a, b, eps = EPS) => Math.abs(a - b) < eps;

const checks = {
  'exp-bases': (e) => {
    const { b, m, p, q, N: n, x } = e.params;
    return cerca(b ** (m * x + p), n) && cerca(b ** q, n) && e.respuesta === x;
  },
  'exp-coef': (e) => {
    const { b, x, k, N: n } = e.params;
    return cerca(k * b ** x, n) && e.respuesta === x;
  },
  'exp-factor': (e) => {
    const { b, p, x, R } = e.params;
    return cerca(b ** x + b ** (x + p), R, 1e-9 * Math.max(1, R)) && e.respuesta === x;
  },
  'exp-cambio': (e) => {
    const { b, m, r, A, C } = e.params;
    const x = e.respuesta;
    const vale = cerca(b ** (2 * x) + A * b ** x + C, 0, 1e-6);
    const otraRaizNegativa = -r < 0;               // la que se descarta
    return vale && x === m && otraRaizNegativa;
  },
  'exp-log': (e) => {
    const { b, N: n } = e.params;
    return cerca(b ** e.respuesta, n, 1e-6 * n) && e.decimales === 2;
  },
  'log-def': (e) => {
    const { baseVal, argVal } = e.params;
    return cerca(baseVal ** e.respuesta, argVal, 1e-9 * Math.max(1, argVal));
  },
  'log-prop': (e) => {
    const { X, Y, m, n, forma, resp } = e.params;
    if (forma === 'prod') return cerca(resp, m * X + n * Y, 1e-9) && e.respuesta === resp;
    if (forma === 'coc') return cerca(resp, m * X - n * Y, 1e-9) && e.respuesta === resp;
    return e.respuesta === resp; // raíz: el índice queda dentro del cálculo
  },
  'log-ec': (e) => {
    const { r, s, a, c } = e.params;
    // la raíz válida satisface la ecuación y deja los tres argumentos positivos
    const satisface = cerca((r + a) * r, r + c);
    const valida = r > 0 && r + a > 0 && r + c > 0;
    // la otra raíz debe romper algún dominio (por eso se descarta)
    const otraRompe = !(s > 0 && s + a > 0 && s + c > 0);
    return satisface && valida && otraRompe && e.respuesta === r;
  },
  'log-ec-def': (e) => {
    const { b, e: exp, m, n, x } = e.params;
    return cerca(b ** exp, m * x + n) && m * x + n > 0 && e.respuesta === x;
  },
  'graf-asintota': (e) => e.respuesta === e.params.c,
  'graf-ordenada': (e) => {
    const { a, k, b, c } = e.params;
    return cerca(e.respuesta, k * a ** (-b) + c, 1e-9);
  },
  'graf-imagen': (e) => {
    const ok = e.opciones.filter(o => o.ok);
    return ok.length === 1 && e.opciones.length === 4;
  }
};

let fallos = 0;
let colisiones = 0;
const filas = [];

for (const t of TIPOS) {
  let mal = 0, colision = 0, sucio = 0;
  let ejemploMalo = null;

  for (let i = 0; i < N; i++) {
    const e = generar(t.id);

    // 1. la respuesta declarada resuelve la ecuación original
    if (!checks[t.id](e)) { mal++; ejemploMalo ??= e; }

    // 2. ninguna "trampa" coincide con la respuesta correcta
    for (const tr of (e.trampas || [])) {
      if (Number.isFinite(tr.v) && Math.abs(tr.v - e.respuesta) < 1e-9) colision++;
    }

    // 3. el HTML no tiene agujeros
    const blob = [e.enunciado, e.prompt, ...(e.pasos || []).map(p => p.op + p.why)].join(' ');
    if (/undefined|NaN|Infinity|\[object/.test(blob)) { sucio++; ejemploMalo ??= e; }
  }

  fallos += mal + sucio;
  colisiones += colision;
  filas.push({
    tipo: t.id,
    nombre: t.nombre,
    'resp. mal': mal,
    'html sucio': sucio,
    'trampa = resp.': colision
  });
  if (ejemploMalo) console.log('\n  ejemplo problemático', t.id, JSON.stringify(ejemploMalo.params), ejemploMalo.enunciado);
}

console.table(filas);
console.log(`\n${N} ejercicios por tipo · ${TIPOS.length} tipos = ${N * TIPOS.length} verificados`);
console.log(fallos === 0 ? '✔ todas las respuestas resuelven su ecuación' : `✘ ${fallos} fallos`);
console.log(colisiones === 0
  ? '✔ ninguna trampa coincide con la respuesta correcta'
  : `· ${colisiones} colisiones trampa/respuesta (las filtra el evaluador)`);

/* ------------------------------------------------------------------
   Segunda tanda: el evaluador.
   La respuesta correcta tiene que dar 'ok' escrita de cualquiera de las
   formas que acepta el parser, y cada trampa tiene que caer en 'trampa'.
   ------------------------------------------------------------------ */

let malEval = 0, malTrampa = 0, trampasProbadas = 0;

for (const t of TIPOS) {
  for (let i = 0; i < 800; i++) {
    const e = generar(t.id);

    if (e.formato === 'opcion') {
      const idx = e.opciones.findIndex(o => o.ok);
      if (evaluar(e, idx).estado !== 'ok') malEval++;
      const otra = e.opciones.findIndex(o => !o.ok);
      if (evaluar(e, otra).estado === 'ok') malEval++;
      continue;
    }

    // la respuesta correcta, escrita como la escribiría una persona
    const exacta = e.decimales !== null
      ? String(Math.round(e.respuesta * 10 ** e.decimales) / 10 ** e.decimales)
      : nice(e.respuesta);

    for (const variante of [exacta, exacta.replace('.', ','), exacta.replace('−', '-')]) {
      if (evaluar(e, variante).estado !== 'ok') {
        malEval++;
        if (malEval < 4) console.log('  no reconoció', t.id, JSON.stringify(variante), 'esperaba', e.respuesta);
        break;
      }
    }

    // cada trampa distinta de la respuesta tiene que diagnosticarse
    for (const tr of (e.trampas || [])) {
      if (!Number.isFinite(tr.v) || Math.abs(tr.v - e.respuesta) < 1e-9) continue;
      trampasProbadas++;
      const v = evaluar(e, String(tr.v));
      if (v.estado !== 'trampa') {
        malTrampa++;
        if (malTrampa < 4) console.log('  trampa no detectada', t.id, tr.v, '→', v.estado);
      }
    }
  }
}

console.log(`\nEvaluador: ${800 * TIPOS.length} respuestas correctas y ${trampasProbadas} trampas probadas`);
console.log(malEval === 0 ? '✔ toda respuesta correcta se acepta (entero, coma, punto y fracción)' : `✘ ${malEval} respuestas correctas rechazadas`);
console.log(malTrampa === 0 ? '✔ toda trampa se diagnostica con su explicación' : `✘ ${malTrampa} trampas sin diagnosticar`);

process.exit(fallos === 0 && malEval === 0 && malTrampa === 0 ? 0 : 1);
