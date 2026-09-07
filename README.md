# MateLab · Exponenciales y Logaritmos

Guía interactiva y ejercitador de funciones exponenciales y logarítmicas.
Gráficos que se mueven, ejercicios generados al azar y una corrección que
explica **dónde** estuvo el error, no sólo que hubo uno.

Hecho en **JavaScript vanilla con módulos ES**: sin framework, sin bundler,
sin paso de build. Se sirve tal cual.

**→ [Ver la app](https://emilianost95-gif.github.io/matelab/)**

---

## Qué hace

**Ocho módulos de teoría** que reordenan el material de las Cartillas 3, 4 y 5
de Matemática III en el orden en que las ideas se necesitan: de "qué es crecer
exponencialmente" hasta "por qué el pH usa logaritmos", pasando por la bisagra
del tema — el momento en que una ecuación exponencial no se puede resolver
igualando bases y hace falta inventar el logaritmo.

**Tres laboratorios interactivos** sobre canvas:

| Laboratorio | Qué se manipula |
|---|---|
| Las cuatro perillas | `f(x) = k·aˣ⁻ᵇ + c` con sliders; la asíntota, la imagen y la ordenada al origen se recalculan en vivo |
| El círculo del logaritmo | Base y exponente; las escrituras logarítmica y exponencial se mueven juntas |
| El espejo | La exponencial y su logaritmo reflejados contra `y = x` |

**Un ejercitador con corrección diagnóstica.** Doce tipos de ejercicio, cada
uno generado con números nuevos, así que no hay lista que memorizar. Lo que lo
diferencia de un cuestionario: cada ejercicio se genera junto con sus
**trampas**, los valores que salen de cada error típico. Si tu respuesta cae en
una, la app no dice "incorrecto" — dice qué paso fallaste:

> Tomaste la raíz `u = −2`. Esa hay que descartarla: `2ˣ` es siempre positivo,
> así que nunca puede valer un número negativo.

**Progreso local.** Aciertos por tipo, ponderando los últimos diez intentos, y
un atajo a "lo más flojo". Todo en `localStorage`: no hay servidor ni cuenta.

**Instalable.** Service worker con cache-first, así que una vez abierta funciona
sin conexión.

---

## Cómo correrlo

Los módulos ES necesitan servirse por HTTP (`file://` los bloquea por CORS).
Cualquier servidor estático sirve:

```bash
python3 -m http.server 8000
# o
npx serve .
```

Y abrir `http://localhost:8000`.

## Tests

```bash
node test/verificar.mjs
```

Genera 3.000 ejercicios de cada tipo y comprueba que la respuesta declarada
**resuelva la ecuación original**, que el HTML no tenga agujeros, que toda
respuesta correcta se acepte escrita como entero, con coma, con punto o como
fracción, y que cada trampa se diagnostique con su explicación. Son unas
66.000 verificaciones y corre en el CI antes de cada deploy.

---

## Estructura

```
index.html              punto de entrada; el chrome lo arma main.js
manifest.webmanifest    metadatos PWA
sw.js                   service worker (cache-first + fuentes revalidadas)

css/
  tokens.css            custom properties: color, tipografía, espaciado
  base.css              reset, tipografía y notación matemática
  components.css        botones, tablas, paneles, ejercicios resueltos
  app.css               shell, navegación y vistas

js/
  main.js               arranque: chrome, rutas, PWA
  router.js             router por hash
  store.js              progreso en localStorage + tema

  lib/
    dom.js              helpers de DOM (el, append, clear, token)
    mathfmt.js          formato y parseo de números y expresiones
    plot.js             motor de gráficos cartesianos sobre canvas

  content/
    modulos.js          el contenido de los 8 módulos, como datos

  labs/
    exponencial.js      las cuatro perillas
    circulo.js          el círculo del logaritmo
    espejo.js           exponencial ↔ logaritmo

  ejercitador/
    generadores.js      12 generadores paramétricos con pasos y trampas
    evaluador.js        corrección con diagnóstico del error
    vista.js            la tarjeta de práctica

  views/
    inicio.js  modulo.js  practica.js  progreso.js  chuletario.js

test/
  verificar.mjs         verificación matemática de los generadores
```

## Decisiones que vale la pena explicar

**Router por hash y no History API.** GitHub Pages sirve archivos estáticos y
no puede reescribir rutas: con `/practica`, recargar la página daría 404. Con
`#/practica` funciona siempre y sin configuración.

**Sin librería de matemática.** KaTeX y MathJax traen sus propias tipografías,
que son varios cientos de kilobytes para lo que acá se necesita: potencias,
subíndices, fracciones apiladas y raíces. Todo eso sale con `<sup>`, `<sub>` y
un componente de fracción en flexbox — unas veinte líneas de CSS en `base.css`.

**Los colores de los gráficos están validados.** La paleta categórica
(`--exp`, `--log`, `--warn`) pasa las comprobaciones de separación bajo
daltonismo (ΔE ≥ 8 en protanopía, deuteranopía y tritanopía) y de contraste
contra la superficie, en tema claro y en oscuro por separado. El tema oscuro no
es una inversión automática: son valores elegidos y verificados aparte.

**Los ejercicios traen su propia resolución.** Cada generador devuelve los pasos
con su justificación, así que la resolución que se muestra corresponde
exactamente a los números que salieron, no a un ejemplo genérico.

**Los gráficos leen los tokens del tema en cada dibujado.** Por eso el canvas
responde al cambio de tema sin recargar y sin duplicar la paleta en JavaScript.

## Accesibilidad

Navegación por teclado con foco visible, `aria-pressed` en los toggles,
`aria-label` en los canvas y en los controles de icono, contraste AA en texto,
y `prefers-reduced-motion` respetado. La información nunca se transmite sólo
por color: las curvas llevan etiqueta directa además de su tono.

---

## Sobre el material

El contenido sale de las cartillas de Matemática III (2026): la N° 3 de la
Prof. Alejandra Soto (CENS A-501), la N° 4 del Prof. Jorge López (CENS 3-466)
y la N° 5. Está reorganizado y reescrito, no copiado: las tres cubren el mismo
tema con distinta notación, y la idea acá fue contarlo una sola vez y en orden.

## Licencia

MIT — ver [LICENSE](LICENSE).
