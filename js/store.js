/**
 * Persistencia del progreso.
 *
 * Todo vive en localStorage del navegador del usuario: no hay servidor,
 * no se envía nada a ningún lado. Cada lectura y escritura va envuelta en
 * try/catch porque en modo privado, o con las cookies bloqueadas, el
 * acceso puede lanzar excepción en vez de devolver null.
 */

const KEY = 'matelab:v1';

const EMPTY = {
  tipos: {},       // { [tipoId]: { ok: n, total: n, ultimos: [1,0,1,...] } }
  modulos: {},     // { [moduloId]: { visto: true } }
  racha: [],       // últimos 12 resultados globales (1 acierto / 0 error)
  total: 0,
  ok: 0,
  tema: null       // "light" | "dark" | null (seguir el sistema)
};

let cache = null;

function read() {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...structuredClone(EMPTY), ...JSON.parse(raw) } : structuredClone(EMPTY);
  } catch {
    cache = structuredClone(EMPTY);
  }
  return cache;
}

function write() {
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Sin espacio o storage bloqueado: la app sigue funcionando en memoria.
  }
  document.dispatchEvent(new CustomEvent('matelab:progress'));
}

export const store = {
  /** Estado completo (sólo lectura por convención). */
  get all() { return read(); },

  /** Registra el resultado de un ejercicio. */
  registrar(tipoId, acierto) {
    const s = read();
    const t = s.tipos[tipoId] || (s.tipos[tipoId] = { ok: 0, total: 0, ultimos: [] });
    t.total++;
    if (acierto) t.ok++;
    t.ultimos.push(acierto ? 1 : 0);
    if (t.ultimos.length > 10) t.ultimos.shift();

    s.total++;
    if (acierto) s.ok++;
    s.racha.push(acierto ? 1 : 0);
    if (s.racha.length > 12) s.racha.shift();

    write();
  },

  /** Estadística de un tipo de ejercicio. */
  tipo(tipoId) {
    return read().tipos[tipoId] || { ok: 0, total: 0, ultimos: [] };
  },

  /**
   * Nivel de dominio de un tipo, entre 0 y 1.
   * Pondera los últimos intentos: importa más cómo te está yendo ahora
   * que cuántos hiciste al principio.
   */
  dominio(tipoId) {
    const t = this.tipo(tipoId);
    if (!t.total) return 0;
    const recientes = t.ultimos;
    if (recientes.length >= 4) {
      return recientes.reduce((a, b) => a + b, 0) / recientes.length;
    }
    return t.ok / t.total;
  },

  /** Dominio promedio de un conjunto de tipos (para la tarjeta de módulo). */
  dominioDe(tipoIds) {
    const conDatos = tipoIds.filter(id => this.tipo(id).total > 0);
    if (!conDatos.length) return null;
    const suma = conDatos.reduce((a, id) => a + this.dominio(id), 0);
    return suma / conDatos.length;
  },

  marcarVisto(moduloId) {
    const s = read();
    if (s.modulos[moduloId]?.visto) return;
    s.modulos[moduloId] = { visto: true, ts: Date.now() };
    write();
  },

  visto(moduloId) {
    return Boolean(read().modulos[moduloId]?.visto);
  },

  /** Tema elegido explícitamente, o null si sigue al sistema. */
  get tema() { return read().tema; },
  set tema(v) { read().tema = v; write(); },

  borrar() {
    cache = structuredClone(EMPTY);
    try { localStorage.removeItem(KEY); } catch { /* nada que hacer */ }
    document.dispatchEvent(new CustomEvent('matelab:progress'));
  }
};

/** Aplica el tema guardado al documento. */
export function aplicarTema() {
  const t = store.tema;
  if (t) document.documentElement.setAttribute('data-theme', t);
  else document.documentElement.removeAttribute('data-theme');
}

/** Alterna claro → oscuro → sistema. */
export function alternarTema() {
  const actual = store.tema;
  const prefiereOscuro = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  if (actual === null) store.tema = prefiereOscuro ? 'light' : 'dark';
  else if (actual === (prefiereOscuro ? 'light' : 'dark')) store.tema = null;
  else store.tema = null;
  aplicarTema();
  document.dispatchEvent(new CustomEvent('matelab:themechange'));
}
