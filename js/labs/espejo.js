/**
 * El espejo: la exponencial y su logaritmo reflejados contra y = x.
 *
 * Es la forma más rápida de ver por qué el dominio y la imagen de una
 * son la imagen y el dominio de la otra, y por qué la asíntota
 * horizontal se convierte en vertical.
 */

import { el, token } from '../lib/dom.js';
import { Plot, autoRedraw } from '../lib/plot.js';
import { baseLabel } from '../lib/mathfmt.js';

const BASES = [
  { n: 'base 2', v: 2 },
  { n: 'base 3', v: 3 },
  { n: 'base ½', v: 0.5 },
  { n: 'base ⅓', v: 0.3 }
];

export function crearLabEspejo() {
  const canvas = el('canvas', { width: 640, height: 620, role: 'img',
    'aria-label': 'Exponencial y logaritmo reflejados en la recta y igual a x' });

  const input = el('input', { type: 'range', id: 'sM', min: 0.2, max: 5, step: 0.1, value: 2 });
  const out = el('output', { for: 'sM', text: '2' });

  const chips = el('div.chips');
  BASES.forEach((p, i) => {
    const b = el('button.chip', {
      type: 'button', text: p.n, 'aria-pressed': i === 0 ? 'true' : 'false',
      on: { click: () => { input.value = p.v; marcar(b); dibujar(); } }
    });
    chips.appendChild(b);
  });
  function marcar(activo) {
    chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === activo)));
  }
  input.addEventListener('input', () => { marcar(null); dibujar(); });

  const oExp = el('span.bd', { html: 'y = 2<sup>x</sup>' });
  const oLog = el('span.bd', { html: 'y = log<sub>2</sub> x' });
  const oCom = el('span', { text: 'creciente' });

  const plot = new Plot(canvas, { x0: -5, x1: 5, y0: -5, y1: 5, ratio: 0.94 });

  function dibujar() {
    let a = parseFloat(input.value);
    if (Math.abs(a - 1) < 0.15) a = a < 1 ? 0.85 : 1.15;
    out.textContent = baseLabel(a);

    const ln = Math.log(a);
    plot.resize().grid();
    plot.diagonal(token('--ink-3'));
    plot.curve((x) => a ** x, token('--exp'));
    plot.curve((x) => (x > 0 ? Math.log(x) / ln : NaN), token('--log'));
    plot.dot(0, 1, token('--exp'));
    plot.dot(1, 0, token('--log'));
    plot.label('exponencial', plot.px(a > 1 ? 0.4 : -3.4), plot.py(3.7), token('--exp'));
    plot.label('logarítmica', plot.px(1.9), plot.py(a > 1 ? -1.4 : 1.7), token('--log'));

    oExp.innerHTML = `y = ${baseLabel(a)}<sup>x</sup>`;
    oLog.innerHTML = `y = log<sub>${baseLabel(a)}</sub> x`;
    oCom.textContent = a > 1 ? 'creciente' : 'decreciente';
  }

  const node = el('div.panel.logtone', {}, [
    el('div.panel-head', {}, [
      el('h4', { text: 'El espejo' }),
      el('span.hint', { text: 'mirá qué pasa cuando la base cruza el 1' })
    ]),
    el('div.panel-body', {}, [
      el('div.canvas-wrap', {}, canvas),
      el('div.controls', {}, [
        el('div.ctl', {}, [
          el('div.ctl-top', {}, [el('label', { for: 'sM', text: 'base a' }), out]),
          input
        ]),
        chips,
        el('div.readout', {}, [
          fila('exponencial', oExp),
          fila('dominio', el('span.bd', { text: 'ℝ' })),
          fila('imagen', el('span', { text: '(0 ; +∞)' })),
          el('div.r.sep', {}, [el('span', { text: 'logarítmica' }), oLog]),
          fila('dominio', el('span', { text: '(0 ; +∞)' })),
          fila('imagen', el('span.bd', { text: 'ℝ' })),
          fila('asíntota', el('span', { text: 'x = 0 (vertical)' })),
          fila('corta eje x en', el('span', { text: '(1 ; 0)' })),
          fila('comportamiento', oCom)
        ])
      ])
    ]),
    el('div.legend', {}, [
      el('span.k', {}, [el('span.sw', { style: { background: 'var(--exp)' } }),
        el('span', { html: 'y = a<sup>x</sup>' })]),
      el('span.k', {}, [el('span.sw', { style: { background: 'var(--log)' } }),
        el('span', { html: 'y = log<sub>a</sub> x' })]),
      el('span.k', {}, [el('span.sw.sw-dash'), 'y = x (el espejo)'])
    ])
  ]);

  const cleanup = autoRedraw(dibujar);
  return { node, cleanup };
}

function fila(clave, valorNode) {
  return el('div.r', {}, [el('span', { text: clave }), valorNode]);
}
