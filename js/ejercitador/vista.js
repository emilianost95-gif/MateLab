/**
 * La tarjeta de práctica: enunciado, entrada de respuesta, corrección
 * y resolución paso a paso.
 *
 * El estado de la sesión (qué tipos están activos, cuántos van, la racha)
 * vive acá adentro; lo único que sale al store es el resultado del primer
 * intento de cada ejercicio.
 */

import { el, clear, append } from '../lib/dom.js';
import { store } from '../store.js';
import { TIPOS, GRUPOS, generar, elegirTipo } from './generadores.js';
import { evaluar, respuestaTexto } from './evaluador.js';

const CLAVES = 'ABCD';

export function crearEjercitador({ tiposIniciales = null } = {}) {
  const estado = {
    activos: new Set(tiposIniciales?.length ? tiposIniciales : TIPOS.map(t => t.id)),
    ejercicio: null,
    intentos: 0,
    resuelto: false,
    registrado: false,
    hechos: 0,
    aciertos: 0,
    racha: [],
    ultimoTipo: null
  };

  const cardBody = el('div.card-ex-body');
  const cardFoot = el('div.card-ex-foot');
  const cardHead = el('div.card-ex-head');
  const card = el('div.card-ex', {}, [cardHead, cardBody, cardFoot]);
  const picker = el('div.picker');

  /* ------------------------------------------------ selector de tipos */
  function pintarPicker() {
    clear(picker);
    for (const g of GRUPOS) {
      const delGrupo = TIPOS.filter(t => t.grupo === g.id);
      const opts = el('div.picker-opts');

      for (const t of delGrupo) {
        const stat = store.tipo(t.id);
        const input = el('input', {
          type: 'checkbox',
          id: `t-${t.id}`,
          checked: estado.activos.has(t.id),
          on: {
            change: (e) => {
              if (e.target.checked) estado.activos.add(t.id);
              else estado.activos.delete(t.id);
              if (estado.activos.size === 0) {
                estado.activos.add(t.id);
                e.target.checked = true;
              }
            }
          }
        });
        opts.appendChild(el('label', { for: `t-${t.id}` }, [
          input,
          el('span', {}, [
            t.nombre,
            el('span.lbl-sub', {
              text: stat.total ? `${stat.ok}/${stat.total} · ${Math.round(store.dominio(t.id) * 100)}%` : 'sin datos'
            })
          ])
        ]));
      }

      picker.appendChild(el('div.picker-group', {}, [
        el('h5', { text: g.nombre }),
        opts
      ]));
    }

    picker.appendChild(el('div.picker-group', {}, [
      el('h5', { text: 'Atajos' }),
      el('div.chips', {}, [
        el('button.chip', { type: 'button', text: 'Todos', on: { click: () => { estado.activos = new Set(TIPOS.map(t => t.id)); pintarPicker(); } } }),
        el('button.chip', { type: 'button', text: 'Lo más flojo', on: { click: () => seleccionarFlojos() } })
      ])
    ]));
  }

  /** Activa los tipos con peor dominio (y los que nunca se practicaron). */
  function seleccionarFlojos() {
    const conNota = TIPOS.map(t => ({ id: t.id, d: store.tipo(t.id).total ? store.dominio(t.id) : -1 }));
    conNota.sort((a, b) => a.d - b.d);
    estado.activos = new Set(conNota.slice(0, 4).map(t => t.id));
    pintarPicker();
  }

  /* ------------------------------------------------ tarjeta */
  function siguiente() {
    const tipoId = elegirTipo([...estado.activos], estado.ultimoTipo);
    estado.ultimoTipo = tipoId;
    estado.ejercicio = generar(tipoId);
    estado.intentos = 0;
    estado.resuelto = false;
    estado.registrado = false;
    pintar();
  }

  function pintar() {
    const ej = estado.ejercicio;
    if (!ej) return;

    /* --- encabezado --- */
    clear(cardHead);
    append(cardHead, [
      el('span.badge', { text: ej.tipoNombre }),
      estado.racha.length
        ? el('span.streak', {}, [
            el('span', { text: 'racha' }),
            el('span.dots', {}, estado.racha.slice(-8).map(r =>
              el('span.dot' + (r ? '.hit' : '.miss'))
            ))
          ])
        : null,
      el('span.counter', {
        text: estado.hechos ? `${estado.aciertos}/${estado.hechos} en esta sesión` : 'primera de la sesión'
      })
    ]);

    /* --- cuerpo --- */
    clear(cardBody);
    append(cardBody, [
      el('p.prompt', { html: ej.prompt }),
      el('div.statement', { html: ej.enunciado })
    ]);

    if (ej.formato === 'opcion') pintarOpciones();
    else pintarEntrada();

    /* --- pie --- */
    clear(cardFoot);
    append(cardFoot, [
      el('button.btn.btn-ghost.btn-sm', {
        type: 'button', text: 'Ver resolución',
        on: { click: mostrarResolucion }
      }),
      el('span.spacer'),
      el('button.btn.btn-sm', {
        type: 'button', text: 'Saltear',
        on: { click: siguiente }
      }),
      el('button.btn.btn-primary#btn-siguiente', {
        type: 'button', text: 'Siguiente →',
        on: { click: siguiente }
      })
    ]);
  }

  function pintarEntrada() {
    const input = el('input.answer', {
      type: 'text', inputmode: 'text', autocomplete: 'off',
      spellcheck: 'false',
      'aria-label': 'Tu respuesta',
      placeholder: estado.ejercicio.decimales ? '2 decimales' : 'nº o fracción',
      on: {
        keydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); responder(input.value, input); } }
      }
    });

    const fila = el('div.answer-row', {}, [
      el('div.field', {}, [
        estado.ejercicio.incognita
          ? el('span.eq', { html: `${estado.ejercicio.incognita} =` })
          : null,
        input
      ]),
      el('button.btn.btn-primary', {
        type: 'button', text: 'Corregir',
        on: { click: () => responder(input.value, input) }
      })
    ]);

    cardBody.appendChild(fila);
    setTimeout(() => input.focus(), 30);
  }

  function pintarOpciones() {
    const cont = el('div.choices');
    estado.ejercicio.opciones.forEach((op, i) => {
      cont.appendChild(el('button.choice', {
        type: 'button',
        on: { click: (e) => responderOpcion(i, e.currentTarget, cont) }
      }, [
        el('span.k', { text: CLAVES[i] }),
        el('span', { html: op.html })
      ]));
    });
    cardBody.appendChild(cont);
  }

  /* ------------------------------------------------ corrección */
  function registrarSiHaceFalta(acierto) {
    if (estado.registrado) return;
    estado.registrado = true;
    estado.hechos++;
    if (acierto) estado.aciertos++;
    estado.racha.push(acierto ? 1 : 0);
    store.registrar(estado.ejercicio.tipo, acierto);
  }

  function responder(valor, input) {
    if (estado.resuelto) return;
    const v = evaluar(estado.ejercicio, valor);

    if (v.estado === 'ilegible') {
      mostrarFeedback(v, 'fb-hint');
      return;
    }

    estado.intentos++;
    // La estadística toma el primer intento; los siguientes son para aprender.
    registrarSiHaceFalta(v.estado === 'ok');

    input.classList.remove('is-ok', 'is-bad');
    input.classList.add(v.estado === 'ok' ? 'is-ok' : 'is-bad');

    if (v.estado === 'ok') {
      estado.resuelto = true;
      mostrarFeedback(v, 'fb-ok');
      input.setAttribute('readonly', '');
      document.getElementById('btn-siguiente')?.focus();
    } else {
      mostrarFeedback(v, v.estado === 'trampa' ? 'fb-hint' : 'fb-bad');
      if (estado.intentos >= 2) mostrarResolucion();
      else input.select();
    }
    pintarPicker();
  }

  function responderOpcion(i, boton, cont) {
    if (estado.resuelto) return;
    const v = evaluar(estado.ejercicio, i);
    estado.intentos++;
    registrarSiHaceFalta(v.estado === 'ok');

    boton.classList.add(v.estado === 'ok' ? 'is-ok' : 'is-bad');
    if (v.estado === 'ok') {
      estado.resuelto = true;
      cont.querySelectorAll('button').forEach(b => b.setAttribute('disabled', ''));
      mostrarFeedback(v, 'fb-ok');
      document.getElementById('btn-siguiente')?.focus();
    } else {
      boton.setAttribute('disabled', '');
      mostrarFeedback(v, 'fb-bad');
      if (estado.intentos >= 2) {
        cont.querySelectorAll('button').forEach((b, idx) => {
          if (estado.ejercicio.opciones[idx].ok) b.classList.add('is-ok');
          b.setAttribute('disabled', '');
        });
        estado.resuelto = true;
        mostrarResolucion();
      }
    }
    pintarPicker();
  }

  function mostrarFeedback(v, clase) {
    cardBody.querySelector('.feedback')?.remove();
    const nodo = el(`div.feedback.${clase}`, {}, [
      el('div.head', { text: v.titulo }),
      v.mensaje ? el('p', { html: v.mensaje }) : null
    ]);
    cardBody.appendChild(nodo);
  }

  function mostrarResolucion() {
    if (cardBody.querySelector('.ex')) return;
    const ej = estado.ejercicio;
    estado.resuelto = true;
    registrarSiHaceFalta(false);

    const esLog = ej.tipo.startsWith('log');
    const bloque = el(`div.ex${esLog ? '.ex-logtone' : ''}`, { style: { marginTop: 'var(--s5)' } }, [
      el('div.ex-head', {}, [
        el('span.kind', { text: 'Resolución' }),
        el('span.st', { html: `Respuesta: <strong>${respuestaTexto(ej)}</strong>` })
      ]),
      el('ol.steps', {}, ej.pasos.map(p =>
        el(`li${p.clase ? '.' + p.clase : ''}`, {}, [
          el('span.op', { html: p.op }),
          el('span.why', { html: p.why })
        ])
      ))
    ]);
    cardBody.appendChild(bloque);
    pintarPicker();
  }

  /* ------------------------------------------------ montaje */
  pintarPicker();
  siguiente();

  const node = el('div.prac-layout', {}, [card, picker]);

  return { node, siguiente };
}
