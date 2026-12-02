/**
 * MateLab · arranque.
 *
 * Arma el chrome de la aplicación (barra superior, navegación inferior
 * en móvil, pie), registra las rutas y monta el router.
 */

import { el, $$ } from './lib/dom.js';
import { ruta, iniciarRouter, pathActual } from './router.js';
import { aplicarTema, alternarTema, store } from './store.js';
import { vistaInicio } from './views/inicio.js';
import { vistaModulo } from './views/modulo.js';
import { vistaPractica } from './views/practica.js';
import { vistaProgreso } from './views/progreso.js';
import { vistaChuletario } from './views/chuletario.js';

aplicarTema();

/* ---------------- iconos (inline, para no pedir archivos) ---------------- */
const ICONOS = {
  inicio: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/>',
  practica: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h9"/>',
  progreso: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  chuleta: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  tema: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
};

const svg = (d, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor"
        stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

const NAV = [
  { href: '#/', label: 'Inicio', icono: 'inicio', exact: true },
  { href: '#/practica', label: 'Práctica', icono: 'practica' },
  { href: '#/progreso', label: 'Progreso', icono: 'progreso' },
  { href: '#/chuletario', label: 'Chuletario', icono: 'chuleta' }
];

/* ---------------- chrome ---------------- */
function construirChrome() {
  const topnav = el('nav.topnav', { 'aria-label': 'Principal' },
    NAV.map(n => el('a', { href: n.href, text: n.label, dataset: { href: n.href } })));

  const topbar = el('header.topbar', {}, [
    el('a.brand', { href: '#/' }, [
      el('span.glyph', { html: `<svg viewBox="0 0 64 64" width="22" height="22" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="var(--ink)"/>
        <path d="M12 50 C26 50 34 45 40 34 C44 26 46 18 47 13" stroke="var(--exp)" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M13 51 C13 37 18 29 26 24 C34 19 42 17 51 16" stroke="var(--log)" stroke-width="6" fill="none" stroke-linecap="round"/>
      </svg>` }),
      'MateLab',
      el('span.tag', { text: 'exp · log' })
    ]),
    topnav,
    el('div.topbar-right', {}, [
      el('button.icon-btn', {
        type: 'button', title: 'Cambiar tema', 'aria-label': 'Cambiar entre tema claro y oscuro',
        html: svg(ICONOS.tema, 17),
        on: { click: alternarTema }
      })
    ])
  ]);

  const tabbar = el('nav.tabbar', { 'aria-label': 'Principal (móvil)' },
    NAV.map(n => el('a', { href: n.href, dataset: { href: n.href } }, [
      el('span', { html: svg(ICONOS[n.icono], 19) }),
      el('span', { text: n.label })
    ])));

  const main = el('main#vista');

  const pie = el('footer.site-foot', {}, [
    el('div.inner', {}, [
      el('span', { html: 'MateLab · funciones exponenciales y logarítmicas' }),
      el('span', { html: 'Material: Cartillas 3, 4 y 5 de Matemática III (2026)' }),
      el('span', { html: 'Tu progreso se guarda sólo en este navegador' }),
      el('span.firma-autor', { text: '© 2026 Emiliano Santo Tomás' })
    ])
  ]);

  document.body.append(topbar, main, pie, tabbar);
  return { main, topnav, tabbar };
}

const { main, topnav, tabbar } = construirChrome();

/* ---------------- rutas ---------------- */
ruta('/', vistaInicio);
ruta('/modulo/:id', vistaModulo);
ruta('/practica', vistaPractica);
ruta('/progreso', vistaProgreso);
ruta('/chuletario', vistaChuletario);

/* ---------------- estado activo de la navegación ---------------- */
function marcarNav() {
  const path = pathActual();
  for (const a of [...$$('a', topnav), ...$$('a', tabbar)]) {
    const destino = a.dataset.href.replace('#', '') || '/';
    const activo = destino === '/'
      ? (path === '/' || path.startsWith('/modulo'))
      : path.startsWith(destino);
    a.classList.toggle('on', activo);
  }
}
document.addEventListener('matelab:navigate', marcarNav);

iniciarRouter(main);
marcarNav();

/* ---------------- PWA ---------------- */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Sin service worker la app funciona igual, sólo que sin modo offline.
    });
  });
}

let promptInstalacion = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  promptInstalacion = e;
  mostrarBarraInstalacion();
});

function mostrarBarraInstalacion() {
  if (document.querySelector('.install-bar')) return;
  const barra = el('div.install-bar', {}, [
    el('span', { text: 'Instalala para estudiar sin conexión' }),
    el('button.btn.btn-primary.btn-sm', {
      type: 'button', text: 'Instalar',
      on: {
        click: async () => {
          barra.remove();
          promptInstalacion?.prompt();
          promptInstalacion = null;
        }
      }
    }),
    el('button.icon-btn', {
      type: 'button', 'aria-label': 'Cerrar', text: '✕',
      on: { click: () => barra.remove() }
    })
  ]);
  document.body.appendChild(barra);
  setTimeout(() => barra.remove(), 15000);
}

// Expuesto para depuración desde la consola del navegador.
window.MateLab = { store };
