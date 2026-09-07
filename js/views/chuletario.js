/**
 * Chuletario: todo el tema en una pantalla, para consultar en medio
 * de un ejercicio sin perder el hilo.
 */

import { el } from '../lib/dom.js';
import { CHULETARIO } from '../content/modulos.js';

export function vistaChuletario() {
  const node = el('div.page', {}, [
    el('header.page-head', {}, [
      el('p.eyebrow', {}, [
        el('a', { href: '#/', text: '← Inicio' }),
        el('span', { text: '·' }),
        el('span', { text: 'para tener al lado' })
      ]),
      el('h1', { text: 'Chuletario' }),
      el('p.lede', { text: 'Todo el tema en una pantalla. Si te trabás en un ejercicio, la respuesta está acá.' })
    ]),

    el('div.cheat', {}, CHULETARIO.map(bloque =>
      el('div', {}, [
        el('h5', { html: bloque.titulo }),
        el('ul', {}, bloque.items.map(([clave, texto]) =>
          el('li', {}, [
            el('span.b', { text: clave }),
            el('span', { html: texto })
          ])
        ))
      ])
    )),

    el('div.note.note-key', {}, [
      el('span.tag', { text: 'El resumen del resumen' }),
      el('p', { html: 'Exponencial: la <var>x</var> arriba, crece rápido, tiene asíntota horizontal en <span class="m"><i>y</i>=<i>c</i></span>. Logaritmo: la operación que baja la <var>x</var> de arriba. Todo lo demás son variaciones de esas dos frases.' })
    ])
  ]);

  return { node };
}
