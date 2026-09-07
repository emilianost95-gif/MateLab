/**
 * Router por hash.
 *
 * Se usa hash y no History API a propósito: GitHub Pages sirve archivos
 * estáticos y no puede reescribir rutas, así que /practica daría 404 si
 * alguien recarga. Con #/practica funciona siempre, sin configuración.
 *
 * Cada vista devuelve opcionalmente una función de limpieza, que se llama
 * al salir para desconectar listeners de resize y de tema.
 */

const rutas = [];
let vistaActual = null;
let contenedor = null;

/**
 * @param {string} patron - "/", "/modulo/:id", "/practica"
 * @param {(params:Object) => {node:Node, cleanup?:Function}} vista
 */
export function ruta(patron, vista) {
  const nombres = [];
  const regex = new RegExp(
    '^' + patron.replace(/:([\w]+)/g, (_, n) => { nombres.push(n); return '([^/]+)'; }) + '$'
  );
  rutas.push({ regex, nombres, vista });
}

function resolver(path) {
  for (const r of rutas) {
    const m = path.match(r.regex);
    if (m) {
      const params = {};
      r.nombres.forEach((n, i) => { params[n] = decodeURIComponent(m[i + 1]); });
      return { vista: r.vista, params };
    }
  }
  return null;
}

/** Camino actual, sin el "#" y sin el fragmento de ancla interno. */
function pathActual() {
  const h = location.hash.replace(/^#/, '') || '/';
  return h.split('?')[0] || '/';
}

function render() {
  const path = pathActual();
  const encontrada = resolver(path) || resolver('/');
  if (!encontrada) return;

  if (typeof vistaActual?.cleanup === 'function') {
    try { vistaActual.cleanup(); } catch (e) { console.warn('cleanup falló', e); }
  }

  const resultado = encontrada.vista(encontrada.params) || {};
  vistaActual = resultado;

  contenedor.replaceChildren(resultado.node || document.createTextNode(''));
  document.dispatchEvent(new CustomEvent('matelab:navigate', { detail: { path } }));

  // El ancla dentro de la vista se resuelve después de montar el DOM.
  const anchor = location.hash.split('#')[2];
  if (anchor) {
    const target = document.getElementById(anchor);
    if (target) { target.scrollIntoView({ behavior: 'auto', block: 'start' }); return; }
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function iniciarRouter(nodo) {
  contenedor = nodo;
  window.addEventListener('hashchange', render);
  render();
}

export function navegar(path) {
  location.hash = path;
}

export { pathActual };
