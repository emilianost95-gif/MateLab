/**
 * Vista de un módulo: teoría, laboratorios y ejercicios resueltos,
 * con índice lateral y salida directa a la práctica del tema.
 */

import { el, append } from '../lib/dom.js';
import { MODULOS, MODULOS_POR_ID } from '../content/modulos.js';
import { store } from '../store.js';
import { crearLabExponencial } from '../labs/exponencial.js';
import { crearLabCirculo } from '../labs/circulo.js';
import { crearLabEspejo } from '../labs/espejo.js';

const LABS = {
  exponencial: crearLabExponencial,
  circulo: crearLabCirculo,
  espejo: crearLabEspejo
};

export function vistaModulo({ id }) {
  const mod = MODULOS_POR_ID[id];
  if (!mod) return { node: el('div.page', {}, el('p', { text: 'Ese módulo no existe.' })) };

  store.marcarVisto(mod.id);

  const limpiezas = [];
  const cuerpo = el('div.mod-section', { id: `sec-${mod.id}` });

  cuerpo.appendChild(el('h2', { text: mod.titulo }));

  for (const bloque of mod.bloques) {
    if (bloque.tipo === 'html') {
      const wrap = el('div');
      wrap.innerHTML = bloque.html;
      append(cuerpo, Array.from(wrap.childNodes));
    } else if (bloque.tipo === 'lab') {
      const crear = LABS[bloque.lab];
      if (!crear) continue;
      const { node, cleanup } = crear();
      if (cleanup) limpiezas.push(cleanup);
      cuerpo.appendChild(node);
    } else if (bloque.tipo === 'ex') {
      cuerpo.appendChild(ejercicioResuelto(bloque));
    }
  }

  cuerpo.appendChild(pie(mod));

  const node = el('div.page', {}, [
    el('header.page-head', {}, [
      el('p.eyebrow', {}, [
        el('a', { href: '#/', text: '← Todos los módulos' }),
        el('span', { text: '·' }),
        el('span', { text: `Paso ${mod.n} de 08` })
      ])
    ]),
    el('div.mod-layout', {}, [indice(mod.id), cuerpo])
  ]);

  return { node, cleanup: () => limpiezas.forEach(fn => fn()) };
}

function indice(actual) {
  return el('nav.toc', { 'aria-label': 'Módulos' }, [
    el('h5', { text: 'Los 8 pasos' }),
    el('ol', {}, MODULOS.map(m => el('li', {}, [
      el(`a${m.id === actual ? '.on' : ''}`, { href: `#/modulo/${m.id}` }, [
        el('span.n', { text: m.n }),
        el('span', { text: m.titulo })
      ])
    ])))
  ]);
}

function ejercicioResuelto({ kind, titulo, src, log, pasos }) {
  return el(`div.ex${log ? '.ex-logtone' : ''}`, {}, [
    el('div.ex-head', {}, [
      el('span.kind', { text: kind }),
      el('span.st', { text: titulo }),
      src ? el('span.src', { text: src }) : null
    ]),
    el('ol.steps', {}, pasos.map(p => el(`li${p.clase ? '.' + p.clase : ''}`, {}, [
      el('span.op', { html: p.op }),
      el('span.why', { html: p.why })
    ])))
  ]);
}

function pie(mod) {
  const i = MODULOS.findIndex(m => m.id === mod.id);
  const prev = MODULOS[i - 1];
  const next = MODULOS[i + 1];

  return el('div.mod-foot', {}, [
    prev ? el('a.btn.btn-sm', { href: `#/modulo/${prev.id}`, text: `← ${prev.titulo}` }) : null,
    el('span.spacer'),
    mod.practica.length
      ? el('a.btn.btn-primary.btn-sm', {
          href: `#/practica?tipos=${mod.practica.join(',')}`,
          text: 'Practicar este tema →'
        })
      : null,
    next ? el('a.btn.btn-sm', { href: `#/modulo/${next.id}`, text: `${next.titulo} →` }) : null
  ]);
}
