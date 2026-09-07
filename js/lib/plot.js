/**
 * Motor de gráficos cartesianos sobre canvas.
 *
 * Pensado para funciones, no para datos: dibuja ejes, grilla, curvas
 * continuas con detección de discontinuidades, asíntotas punteadas y
 * etiquetas directas sobre cada curva.
 *
 * Los colores se leen de los tokens CSS en cada dibujado, así el gráfico
 * responde al cambio de tema sin recrear nada.
 */

import { token } from './dom.js';

export class Plot {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{x0:number,x1:number,y0:number,y1:number,ratio?:number}} view
   */
  constructor(canvas, view) {
    this.canvas = canvas;
    this.view = { ratio: 0.78, ...view };
    this.ctx = canvas.getContext('2d');
  }

  /** Ajusta el tamaño del buffer al ancho real y a la densidad de pantalla. */
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = this.canvas.clientWidth || 600;
    const h = Math.round(w * this.view.ratio);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.height = `${h}px`;
    this.W = w; this.H = h; this.dpr = dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return this;
  }

  /** Coordenada del mundo → píxel. */
  px(x) { const v = this.view; return (x - v.x0) / (v.x1 - v.x0) * this.W; }
  py(y) { const v = this.view; return this.H - (y - v.y0) / (v.y1 - v.y0) * this.H; }

  /** Limpia el lienzo y dibuja grilla, ejes y marcas numéricas. */
  grid({ ticks = true } = {}) {
    const g = this.ctx, v = this.view;
    g.clearRect(0, 0, this.W, this.H);

    g.lineWidth = 1;
    g.strokeStyle = token('--grid');
    for (let i = Math.ceil(v.x0); i <= v.x1; i++) {
      const x = Math.round(this.px(i)) + 0.5;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, this.H); g.stroke();
    }
    for (let i = Math.ceil(v.y0); i <= v.y1; i++) {
      const y = Math.round(this.py(i)) + 0.5;
      g.beginPath(); g.moveTo(0, y); g.lineTo(this.W, y); g.stroke();
    }

    g.strokeStyle = token('--axis');
    g.lineWidth = 1.4;
    const ax = Math.round(this.py(0)) + 0.5;
    const ay = Math.round(this.px(0)) + 0.5;
    g.beginPath(); g.moveTo(0, ax); g.lineTo(this.W, ax); g.stroke();
    g.beginPath(); g.moveTo(ay, 0); g.lineTo(ay, this.H); g.stroke();

    if (!ticks) return this;

    g.fillStyle = token('--ink-3');
    g.font = "500 10px 'IBM Plex Mono', monospace";
    g.textAlign = 'center'; g.textBaseline = 'top';
    for (let i = Math.ceil(v.x0); i <= v.x1; i++) {
      if (i === 0) continue;
      const x = this.px(i);
      if (x < 12 || x > this.W - 12) continue;
      const y = Math.min(Math.max(this.py(0) + 4, 2), this.H - 13);
      g.fillText(String(i), x, y);
    }
    g.textAlign = 'right'; g.textBaseline = 'middle';
    for (let i = Math.ceil(v.y0); i <= v.y1; i++) {
      if (i === 0) continue;
      const y = this.py(i);
      if (y < 9 || y > this.H - 9) continue;
      const x = Math.min(Math.max(this.px(0) - 5, 20), this.W - 3);
      g.fillText(String(i), x, y);
    }
    g.textAlign = 'left'; g.textBaseline = 'top';
    return this;
  }

  /**
   * Dibuja una curva.
   * Corta el trazo cuando la función devuelve un valor no finito
   * (dominio) o cuando se dispara muy lejos del encuadre, para que
   * una asíntota vertical no aparezca como una recta atravesando todo.
   */
  curve(fn, color, { width = 2.4, dash = null, samples = 900 } = {}) {
    const g = this.ctx, v = this.view;
    g.save();
    g.lineWidth = width;
    g.strokeStyle = color;
    g.lineJoin = 'round';
    g.lineCap = 'round';
    if (dash) g.setLineDash(dash);
    g.beginPath();

    let drawing = false;
    for (let i = 0; i <= samples; i++) {
      const x = v.x0 + (v.x1 - v.x0) * i / samples;
      let y;
      try { y = fn(x); } catch { y = NaN; }
      if (y === null || !isFinite(y)) { drawing = false; continue; }
      const p = this.py(y);
      if (p < -this.H * 3 || p > this.H * 4) { drawing = false; continue; }
      if (drawing) g.lineTo(this.px(x), p);
      else { g.moveTo(this.px(x), p); drawing = true; }
    }
    g.stroke();
    g.restore();
    return this;
  }

  /** Asíntota horizontal punteada, con etiqueta opcional a la derecha. */
  hline(y, color, label = null) {
    if (y < this.view.y0 || y > this.view.y1) return this;
    const g = this.ctx;
    g.save();
    g.strokeStyle = color; g.lineWidth = 1.8; g.setLineDash([5, 5]);
    g.beginPath(); g.moveTo(0, this.py(y)); g.lineTo(this.W, this.py(y)); g.stroke();
    g.restore();
    if (label) this.label(label, this.W - 8, this.py(y) - 9, color, 'right');
    return this;
  }

  /** Asíntota vertical punteada. */
  vline(x, color) {
    if (x < this.view.x0 || x > this.view.x1) return this;
    const g = this.ctx;
    g.save();
    g.strokeStyle = color; g.lineWidth = 1.8; g.setLineDash([5, 5]);
    g.beginPath(); g.moveTo(this.px(x), 0); g.lineTo(this.px(x), this.H); g.stroke();
    g.restore();
    return this;
  }

  /** La diagonal y = x, que es el eje de simetría entre exponencial y logaritmo. */
  diagonal(color) {
    const v = this.view;
    const g = this.ctx;
    g.save();
    g.strokeStyle = color; g.lineWidth = 1.6; g.setLineDash([4, 5]);
    g.beginPath(); g.moveTo(this.px(v.x0), this.py(v.x0)); g.lineTo(this.px(v.x1), this.py(v.x1)); g.stroke();
    g.restore();
    return this;
  }

  /** Punto notable (ordenada al origen, corte con un eje…). */
  dot(x, y, color) {
    if (!isFinite(y)) return this;
    const v = this.view;
    if (x < v.x0 || x > v.x1 || y < v.y0 || y > v.y1) return this;
    const g = this.ctx;
    g.save();
    g.fillStyle = color;
    g.strokeStyle = token('--surface');
    g.lineWidth = 2.5;
    g.beginPath(); g.arc(this.px(x), this.py(y), 5, 0, Math.PI * 2);
    g.fill(); g.stroke();
    g.restore();
    return this;
  }

  /** Etiqueta con fondo, para que se lea sobre la grilla. */
  label(text, x, y, color, align = 'left') {
    const g = this.ctx;
    g.save();
    g.font = "600 12px 'IBM Plex Mono', monospace";
    g.textAlign = align; g.textBaseline = 'top';
    const w = g.measureText(text).width;
    const bx = align === 'right' ? x - w - 6 : x - 4;
    g.globalAlpha = 0.88;
    g.fillStyle = token('--surface');
    g.fillRect(bx, y - 2, w + 10, 16);
    g.globalAlpha = 1;
    g.fillStyle = color;
    g.fillText(text, align === 'right' ? x - 3 : x + 1, y);
    g.restore();
    return this;
  }
}

/**
 * Registra un dibujado para que se repita al redimensionar y al
 * cambiar el tema del sistema. Devuelve la función de limpieza,
 * que el router llama al desmontar la vista.
 */
export function autoRedraw(draw) {
  let raf = null;
  const run = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  };

  window.addEventListener('resize', run);
  const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
  mq?.addEventListener?.('change', run);
  document.addEventListener('matelab:themechange', run);
  document.fonts?.ready?.then(run);

  draw();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', run);
    mq?.removeEventListener?.('change', run);
    document.removeEventListener('matelab:themechange', run);
  };
}
