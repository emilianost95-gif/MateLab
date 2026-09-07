/**
 * Vista de práctica. Lee los tipos preseleccionados de la query
 * (#/practica?tipos=exp-bases,exp-coef) para que "Practicar este tema"
 * desde un módulo abra el ejercitador ya filtrado.
 */

import { el } from '../lib/dom.js';
import { crearEjercitador } from '../ejercitador/vista.js';
import { TIPOS } from '../ejercitador/generadores.js';

export function vistaPractica() {
  const query = location.hash.split('?')[1] || '';
  const pedidos = new URLSearchParams(query).get('tipos');
  const validos = new Set(TIPOS.map(t => t.id));
  const tiposIniciales = pedidos
    ? pedidos.split(',').filter(id => validos.has(id))
    : null;

  const { node: ejercitador } = crearEjercitador({ tiposIniciales });

  const node = el('div.page', {}, [
    el('header.page-head', {}, [
      el('p.eyebrow', {}, [
        el('a', { href: '#/', text: '← Inicio' }),
        el('span', { text: '·' }),
        el('span', { text: 'ejercitador' })
      ]),
      el('h1', { text: 'Práctica' }),
      el('p.lede', {
        html: 'Los ejercicios se generan con números nuevos cada vez, así que no hay lista que memorizar. Si te equivocás, la corrección busca <strong>cuál</strong> de los errores típicos cometiste y te explica ese paso.'
      })
    ]),
    ejercitador
  ]);

  return { node };
}
