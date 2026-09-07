/**
 * Laboratorio de la función exponencial.
 *
 * Cuatro sliders sobre f(x) = k·a^(x−b) + c y la lectura en vivo de todo
 * lo que las cartillas piden calcular: asíntota, ordenada al origen,
 * conjunto imagen y si crece o decrece.
 *
 * Los presets son ejercicios textuales de la Cartilla 3.
 */

import { el, token } from '../lib/dom.js';
import { Plot, autoRedraw } from '../lib/plot.js';
import { nice, niceHTML, minus, baseLabel, shiftExp } from '../lib/mathfmt.js';

const PRESETS = [
  { n: '3ˣ',        a: 3,   k: 1,  b: 0,  c: 0 },
  { n: '2·3ˣ',      a: 3,   k: 2,  b: 0,  c: 0 },
  { n: '5·3ˣ',      a: 3,   k: 5,  b: 0,  c: 0 },
  { n: '3ˣ⁺¹',      a: 3,   k: 1,  b: -1, c: 0 },
  { n: '3ˣ⁻¹',      a: 3,   k: 1,  b: 1,  c: 0 },
  { n: '3ˣ+1',      a: 3,   k: 1,  b: 0,  c: 1 },
  { n: '3ˣ−1',      a: 3,   k: 1,  b: 0,  c: -1 },
  { n: '(⅓)ˣ',      a: 0.3, k: 1,  b: 0,  c: 0 },
  { n: '−3·2ˣ',     a: 2,   k: -3, b: 0,  c: 0 },
  { n: '2ˣ⁻¹−3',    a: 2,   k: 1,  b: 1,  c: -3 },
  { n: '−(¼)ˣ+4',   a: 0.2, k: -1, b: 0,  c: 4 }
];

export function crearLabExponencial() {
  const canvas = el('canvas', { width: 640, height: 500, role: 'img',
    'aria-label': 'Gráfico de una función exponencial con parámetros ajustables' });

  const sliders = {
    a: slider('sA', 'base a', 0.2, 5, 0.1, 3),
    k: slider('sK', 'coef. k', -5, 5, 0.5, 1),
    b: slider('sB', 'corrim. b', -3, 3, 0.5, 0),
    c: slider('sC', 'corrim. c', -4, 4, 0.5, 0)
  };

  const out = {
    formula: el('span.bd', { html: 'f(x) = 3<sup>x</sup>' }),
    asintota: el('span', { text: 'y = 0' }),
    ordenada: el('span', { text: 'f(0) = 1' }),
    imagen: el('span', { text: '(0 ; +∞)' }),
    comport: el('span', { text: 'creciente' })
  };

  const chips = el('div.chips');
  PRESETS.forEach((p, i) => {
    const b = el('button.chip', {
      type: 'button', text: p.n, 'aria-pressed': i === 0 ? 'true' : 'false',
      on: {
        click: () => {
          sliders.a.input.value = p.a;
          sliders.k.input.value = p.k;
          sliders.b.input.value = p.b;
          sliders.c.input.value = p.c;
          marcar(b);
          dibujar();
        }
      }
    });
    chips.appendChild(b);
  });

  function marcar(activo) {
    chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === activo)));
  }

  Object.values(sliders).forEach(s => {
    s.input.addEventListener('input', () => { marcar(null); dibujar(); });
  });

  const plot = new Plot(canvas, { x0: -4.2, x1: 4.2, y0: -5.2, y1: 7.2, ratio: 0.78 });

  function dibujar() {
    let a = parseFloat(sliders.a.input.value);
    const k = parseFloat(sliders.k.input.value);
    const b = parseFloat(sliders.b.input.value);
    const c = parseFloat(sliders.c.input.value);

    // La base 1 no define una exponencial: se salta la zona.
    if (Math.abs(a - 1) < 0.15) a = a < 1 ? 0.85 : 1.15;

    sliders.a.out.textContent = baseLabel(a);
    sliders.k.out.textContent = nice(k);
    sliders.b.out.textContent = nice(b);
    sliders.c.out.textContent = nice(c);

    const f = (x) => k * a ** (x - b) + c;

    plot.resize().grid();
    plot.hline(c, token('--ink-3'), `y = ${nice(c)}`);
    plot.curve(f, token('--exp'));
    plot.dot(0, f(0), token('--exp'));

    // lecturas
    let formula = 'f(x) = ';
    if (k === 0) {
      formula += nice(c);
    } else {
      formula += (k === 1 ? '' : k === -1 ? minus('-') : `${nice(k)}·`);
      formula += `${baseLabel(a)}<sup>${shiftExp(b)}</sup>`;
      if (c > 0) formula += ` + ${nice(c)}`;
      if (c < 0) formula += ` ${minus('-')} ${nice(Math.abs(c))}`;
    }
    out.formula.innerHTML = formula;
    out.asintota.textContent = `y = ${nice(c)}`;
    out.ordenada.innerHTML = `f(0) = ${niceHTML(f(0))}`;
    out.imagen.textContent = k === 0 ? `{${nice(c)}}`
      : k > 0 ? `(${nice(c)} ; +∞)` : `(${minus('-')}∞ ; ${nice(c)})`;
    const crece = (k > 0 && a > 1) || (k < 0 && a < 1);
    out.comport.textContent = k === 0 ? 'constante' : crece ? 'creciente' : 'decreciente';
  }

  const node = el('div.panel', {}, [
    el('div.panel-head', {}, [
      el('h4', { text: 'Laboratorio: movele las perillas' }),
      el('span.hint', { text: 'los presets son ejercicios de la Cartilla 3' })
    ]),
    el('div.panel-body', {}, [
      el('div.canvas-wrap', {}, canvas),
      el('div.controls', {}, [
        chips,
        sliders.a.node, sliders.k.node, sliders.b.node, sliders.c.node,
        el('div.readout', {}, [
          fila('fórmula', out.formula),
          fila('asíntota', out.asintota),
          fila('ordenada al origen', out.ordenada),
          fila('conjunto imagen', out.imagen),
          fila('comportamiento', out.comport)
        ])
      ])
    ]),
    el('div.legend', {}, [
      el('span.k', {}, [el('span.sw', { style: { background: 'var(--exp)' } }), 'f(x)']),
      el('span.k', {}, [el('span.sw.sw-dash'), 'asíntota y = c'])
    ])
  ]);

  const cleanup = autoRedraw(dibujar);
  return { node, cleanup };
}

/* ---------------- helpers ---------------- */

function slider(id, etiqueta, min, max, step, valor) {
  const out = el('output', { for: id, text: String(valor) });
  const input = el('input', { type: 'range', id, min, max, step, value: valor });
  const node = el('div.ctl', {}, [
    el('div.ctl-top', {}, [el('label', { for: id, text: etiqueta }), out]),
    input
  ]);
  return { node, input, out };
}

function fila(clave, valorNode) {
  return el('div.r', {}, [el('span', { text: clave }), valorNode]);
}
