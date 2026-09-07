/**
 * Helpers mínimos de DOM.
 * No es un framework: son cuatro funciones para no escribir
 * document.createElement veinte veces por vista.
 */

/**
 * Crea un elemento.
 * @param {string} tag - "div", "button.btn.btn-primary", "a#inicio"
 * @param {Object} [attrs] - atributos. `html` inyecta innerHTML, `text` textContent,
 *                           `on` un objeto de listeners, `dataset` data-*.
 * @param {Array|Node|string} [children]
 * @returns {HTMLElement}
 */
export function el(tag, attrs = {}, children = []) {
  const parts = tag.split(/(?=[.#])/);
  const node = document.createElement(parts[0] || 'div');

  for (const p of parts.slice(1)) {
    if (p[0] === '.') node.classList.add(p.slice(1));
    else if (p[0] === '#') node.id = p.slice(1);
  }

  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'html') node.innerHTML = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'on') for (const [ev, fn] of Object.entries(v)) node.addEventListener(ev, fn);
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
    else if (k === 'class') node.className += (node.className ? ' ' : '') + v;
    else node.setAttribute(k, v === true ? '' : v);
  }

  append(node, children);
  return node;
}

/** Agrega hijos aceptando strings, nodos, arrays anidados y nulls. */
export function append(parent, children) {
  const list = Array.isArray(children) ? children : [children];
  for (const c of list) {
    if (c === null || c === undefined || c === false) continue;
    if (Array.isArray(c)) append(parent, c);
    else parent.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return parent;
}

/** Vacía un nodo. */
export function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
  return node;
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/**
 * Lee el valor actual de una custom property del tema.
 * Se consulta en cada dibujado para que los gráficos respondan
 * al cambio de tema sin recargar.
 */
export function token(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
