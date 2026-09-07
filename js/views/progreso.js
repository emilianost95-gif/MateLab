/**
 * Progreso: cuánto se practicó y, sobre todo, dónde conviene insistir.
 * Los datos son locales al navegador; no se envían a ningún lado.
 */

import { el } from '../lib/dom.js';
import { store } from '../store.js';
import { TIPOS, GRUPOS } from '../ejercitador/generadores.js';

export function vistaProgreso() {
  const s = store.all;
  const practicados = TIPOS.filter(t => store.tipo(t.id).total > 0);

  const cabecera = el('header.page-head', {}, [
    el('p.eyebrow', {}, [
      el('a', { href: '#/', text: '← Inicio' }),
      el('span', { text: '·' }),
      el('span', { text: 'guardado en este navegador' })
    ]),
    el('h1', { text: 'Progreso' })
  ]);

  if (!practicados.length) {
    return {
      node: el('div.page.page-narrow', {}, [
        cabecera,
        el('div.empty', {}, [
          el('h3', { text: 'Todavía no hay nada que mostrar' }),
          el('p', { html: 'Hacé unos cuantos ejercicios en la <a href="#/practica">práctica</a> y acá vas a ver en qué tipos estás firme y en cuáles conviene insistir.' })
        ])
      ])
    };
  }

  const aciertoGlobal = s.total ? Math.round(s.ok / s.total * 100) : 0;
  const flojo = [...practicados].sort((a, b) => store.dominio(a.id) - store.dominio(b.id))[0];

  const node = el('div.page.page-narrow', {}, [
    cabecera,

    el('div.stats', {}, [
      tarjeta('ejercicios', String(s.total), ''),
      tarjeta('acierto', String(aciertoGlobal), '%'),
      tarjeta('tipos tocados', `${practicados.length}`, `/${TIPOS.length}`)
    ]),

    el('div.note.note-key', {}, [
      el('span.tag', { text: 'Dónde conviene insistir' }),
      el('p', {
        html: `Tu punto más flojo es <strong>${flojo.nombre}</strong>, con ${Math.round(store.dominio(flojo.id) * 100)}% de acierto reciente. <a href="#/practica?tipos=${flojo.id}">Practicar sólo eso →</a>`
      })
    ]),

    el('h2', { text: 'Por tipo de ejercicio', style: { marginTop: 'var(--s7)' } }),
    el('p.dim', { html: 'El porcentaje pondera los <strong>últimos diez intentos</strong>: importa más cómo te está yendo ahora que cuántos hiciste al principio.' }),

    ...GRUPOS.map(g => {
      const delGrupo = TIPOS.filter(t => t.grupo === g.id && store.tipo(t.id).total > 0);
      if (!delGrupo.length) return null;
      return el('div', { style: { marginTop: 'var(--s5)' } }, [
        el('h5', { text: g.nombre, style: { marginBottom: 'var(--s3)' } }),
        el('div.bars', {}, delGrupo.map(barra))
      ]);
    }).filter(Boolean),

    el('div.mod-foot', {}, [
      el('a.btn.btn-primary.btn-sm', { href: '#/practica', text: 'Seguir practicando' }),
      el('span.spacer'),
      el('button.btn.btn-ghost.btn-sm', {
        type: 'button', text: 'Borrar mi progreso',
        on: {
          click: (e) => {
            if (e.target.dataset.confirmar) {
              store.borrar();
              location.hash = '#/progreso';
              location.reload();
            } else {
              e.target.dataset.confirmar = '1';
              e.target.textContent = '¿Seguro? Tocá otra vez';
            }
          }
        }
      })
    ])
  ]);

  return { node };
}

function tarjeta(clave, valor, unidad) {
  return el('div.stat', {}, [
    el('span.k', { text: clave }),
    el('span.v', {}, [valor, unidad ? el('span.u', { text: unidad }) : null])
  ]);
}

function barra(tipo) {
  const t = store.tipo(tipo.id);
  const pct = Math.round(store.dominio(tipo.id) * 100);
  const okPct = t.total ? (t.ok / t.total) * 100 : 0;

  return el('div.bar-row', {}, [
    el('div.name', {}, [
      tipo.nombre,
      el('small', { text: `${t.ok} de ${t.total}` })
    ]),
    el('div.bar-track', { role: 'img', 'aria-label': `${pct}% de acierto` }, [
      el('span.hit', { style: { width: `${okPct}%` } }),
      el('span.miss', { style: { width: `${100 - okPct}%` } })
    ]),
    el('div.pct', { text: `${pct}%` })
  ]);
}
