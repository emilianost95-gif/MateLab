/**
 * El "círculo" del logaritmo, la idea visual de la Cartilla 4:
 * la base elevada al resultado tiene que devolver el argumento.
 *
 * Se mueven base y exponente, y las dos escrituras equivalentes
 * (logarítmica y exponencial) se actualizan juntas para que quede
 * claro que son la misma frase dicha al revés.
 */

import { el } from '../lib/dom.js';
import { niceHTML, minus } from '../lib/mathfmt.js';

export function crearLabCirculo() {
  const slots = {
    base: el('span.slot.b', { text: '2' }),
    arg: el('span.slot', { html: '8' }),
    res: el('span.slot', { text: '3' }),
    base2: el('span.slot.b', { text: '2' }),
    arg2: el('span.slot', { html: '8' }),
    res2: el('span.slot', { text: '3' })
  };

  const lectura = el('span', {
    text: 'logaritmo en base 2 de 8',
    style: { fontSize: '11px', textTransform: 'none', letterSpacing: '0' }
  });

  const sBase = slider('cb', 'base b', 2, 10, 1, 2);
  const sExp = slider('cx', 'exponente x', -3, 4, 1, 3);

  function actualizar() {
    const b = parseInt(sBase.input.value, 10);
    const x = parseInt(sExp.input.value, 10);
    const arg = b ** x;
    const argHTML = niceHTML(arg);
    const argTexto = x < 0 ? `1/${b ** -x}` : String(arg);

    sBase.out.textContent = b;
    sExp.out.textContent = minus(String(x));

    slots.base.textContent = b;
    slots.base2.textContent = b;
    slots.res.textContent = minus(String(x));
    slots.res2.textContent = minus(String(x));
    slots.arg.innerHTML = argHTML;
    slots.arg2.innerHTML = argHTML;

    lectura.textContent = `logaritmo en base ${b} de ${argTexto}`;
  }

  sBase.input.addEventListener('input', actualizar);
  sExp.input.addEventListener('input', actualizar);
  actualizar();

  const node = el('div.panel.logtone', {}, [
    el('div.panel-head', {}, [
      el('h4', { text: 'El círculo: leelo siempre en el mismo orden' }),
      el('span.hint', { text: 'cambiá base y exponente' })
    ]),
    el('div.circle-demo', {}, [
      el('div.circle-stage', {}, [
        el('div.circ-eq', {}, [
          el('span.m', {}, ['log', el('sub', {}, slots.base)]),
          el('span.m', {}, [slots.arg, ' =']),
          el('span.m', {}, slots.res)
        ]),
        el('div.circ-eq', { style: { fontSize: '1.3rem', color: 'var(--ink-2)' } }, [
          el('span.m', {}, [
            'porque  ', slots.base2, el('sup', {}, slots.res2), ' = ', slots.arg2
          ])
        ]),
        el('p.arrow-note', {
          html: 'Agarrás la <b>base</b> (la de abajo del log), la elevás al <b>resultado</b>, y te tiene que dar el <b>argumento</b>.'
        })
      ]),
      el('div.controls', {}, [
        sBase.node,
        sExp.node,
        el('div.readout', {}, [
          el('div.r', {}, [el('span', { text: 'se lee' }), lectura])
        ])
      ])
    ])
  ]);

  return { node, cleanup: null };
}

function slider(id, etiqueta, min, max, step, valor) {
  const out = el('output', { for: id, text: String(valor) });
  const input = el('input', { type: 'range', id, min, max, step, value: valor });
  const node = el('div.ctl', {}, [
    el('div.ctl-top', {}, [el('label', { for: id, text: etiqueta }), out]),
    input
  ]);
  return { node, input, out };
}
