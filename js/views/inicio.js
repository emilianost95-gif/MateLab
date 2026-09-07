/**
 * Portada: qué es esto, de dónde sale el material y por dónde entrar.
 * Cada tarjeta de módulo muestra el dominio alcanzado en su práctica.
 */

import { el } from '../lib/dom.js';
import { MODULOS } from '../content/modulos.js';
import { store } from '../store.js';

export function vistaInicio() {
  const node = el('div.page', {}, [
    el('header.page-head', {}, [
      el('p.eyebrow', {}, [
        el('b', { text: 'Matemática III' }), el('span', { text: '·' }),
        el('span', { text: 'Cartillas 3, 4 y 5' }), el('span', { text: '·' }),
        el('span', { text: 'exponenciales y logaritmos' })
      ]),
      el('h1.hero-h1', { html: 'Todo lo que hace <em>crecer</em> y todo lo que lo <i>desarma</i>' }),
      el('p.lede', {
        html: 'Las tres cartillas cuentan <strong>una sola historia</strong>, contada tres veces con distinta letra. Acá está una sola vez, en orden, con gráficos que se mueven y un ejercitador que te dice <strong>dónde</strong> te equivocaste, no sólo que te equivocaste.'
      }),
      el('div.hero-actions', {}, [
        el('a.btn.btn-primary', { href: '#/modulo/idea', text: 'Empezar por el principio' }),
        el('a.btn', { href: '#/practica', text: 'Ir a practicar' }),
        el('a.btn.btn-ghost', { href: '#/chuletario', text: 'Chuletario' })
      ])
    ]),

    el('div.map', {}, [
      el('div', {}, [
        el('h5', { text: 'Cartilla 3 · Prof. Soto' }),
        el('p', { html: '<b>La forma de la curva.</b> Qué le hace a la gráfica cada letra de la fórmula. Es puro "mirar y reconocer".' })
      ]),
      el('div', {}, [
        el('h5', { text: 'Cartilla 4 · Prof. López' }),
        el('p', { html: '<b>El logaritmo como herramienta.</b> Definición, las 6 propiedades y cambio de base. Es puro "operar".' })
      ]),
      el('div', {}, [
        el('h5', { text: 'Cartilla 5 · la larga' }),
        el('p', { html: '<b>Las dos cosas juntas + aplicaciones.</b> Repite lo de las otras dos y agrega ecuaciones, pH, población e interés compuesto.' })
      ])
    ]),

    el('div.note.note-key', { style: { marginTop: 'var(--s6)' } }, [
      el('span.tag', { text: 'Por qué está todo junto y no en tres' }),
      el('p', { html: 'Porque la 5 <em>contiene</em> a la 3 y a la 4. En tres materiales separados leerías la misma definición de logaritmo tres veces con tres notaciones distintas, y creerías que son tres temas. Son uno: <strong>el logaritmo es el botón de deshacer del exponente</strong>. Todo lo demás sale de ahí.' })
    ]),

    el('h2', { text: 'Los ocho pasos', style: { marginTop: 'var(--s8)' } }),
    el('div.modcards', {}, MODULOS.map(tarjeta))
  ]);

  return { node };
}

function tarjeta(mod) {
  const dominio = mod.practica.length ? store.dominioDe(mod.practica) : null;
  const visto = store.visto(mod.id);

  const pie = el('div.foot');
  if (dominio !== null) {
    pie.appendChild(el('div.meter', { role: 'presentation' }, [
      el('span', { style: { width: `${Math.round(dominio * 100)}%` } })
    ]));
    pie.appendChild(el('span.meter-label', { text: `${Math.round(dominio * 100)}%` }));
  } else if (mod.practica.length) {
    pie.appendChild(el('span.meter-label', { text: 'sin practicar' }));
  } else {
    pie.appendChild(el('span.meter-label', { text: visto ? 'leído' : 'sólo teoría' }));
  }

  return el('a.modcard', { href: `#/modulo/${mod.id}` }, [
    el('div.top', {}, [
      el('span.n', { text: mod.n }),
      el('h3', { text: mod.titulo })
    ]),
    el('p', { text: mod.resumen }),
    pie
  ]);
}
