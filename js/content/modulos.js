/**
 * Contenido de los módulos.
 *
 * Cada módulo es una lista de bloques. Un bloque puede ser HTML suelto,
 * un laboratorio interactivo o un ejercicio resuelto paso a paso. La vista
 * los recorre y los monta; acá no hay nada de DOM.
 *
 * El material sale de las Cartillas 3, 4 y 5 de Matemática III, reordenado
 * en el orden en que las ideas se necesitan y no en el que aparecen.
 */

/* Atajos para no pelear con las comillas en cada fórmula. */
const m = (s) => `<span class="m">${s}</span>`;
const f = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

export const MODULOS = [

/* ============================================================ 01 */
{
  id: 'idea',
  n: '01',
  titulo: 'La idea que hay debajo',
  resumen: 'Qué distingue a lo exponencial de lo que simplemente crece: el tiempo está en el exponente.',
  practica: [],
  bloques: [
    { tipo: 'html', html: `
      <p>Hay dos formas de crecer. <strong>Sumando siempre lo mismo</strong> (hoy 5, mañana 10, pasado 15) es una recta: ${m('<i>y</i> = 5<i>x</i>')}. <strong>Multiplicando siempre por lo mismo</strong> (hoy 1, mañana 2, pasado 4, luego 8) es una exponencial: ${m('<i>y</i> = 2<sup><i>x</i></sup>')}.</p>
      <p>Esa diferencia parece chica al principio y es brutal después. La Actividad 1 de la Cartilla 5 la usa: una mancha de petróleo que <em>duplica su área todos los días</em>, arrancando en 1 m².</p>
      <div class="tw">
        <table>
          <caption>Área de la mancha de petróleo</caption>
          <thead><tr><th>Día</th><th class="num">0</th><th class="num">1</th><th class="num">2</th><th class="num">3</th><th class="num">4</th><th class="num">5</th><th class="num">6</th><th class="num">7</th><th class="num">…</th><th class="num">12</th></tr></thead>
          <tbody><tr><th>Área (m²)</th><td class="num">1</td><td class="num">2</td><td class="num">4</td><td class="num">8</td><td class="num">16</td><td class="num">32</td><td class="num">64</td><td class="num">128</td><td class="num">…</td><td class="num">4096</td></tr></tbody>
        </table>
      </div>
      <p>La fórmula es ${m('<i>A</i>(<i>t</i>) = 2<sup><i>t</i></sup>')}, y al día 12 son <strong>4096 m²</strong>. Fijate el mecanismo: <em>el tiempo está en el exponente</em>. Ese es el sello de lo exponencial. Si el tiempo está en la base (${m('<i>t</i><sup>2</sup>')}) es otra cosa, una parábola.</p>
      <div class="note note-key">
        <span class="tag">El test de una sola línea</span>
        <p>¿La <var>x</var> está arriba, en el exponente? Es exponencial. ¿Está abajo, en la base? No lo es. Por eso, del ejercicio 2 de la Cartilla 5: ${m('<i>y</i> = 3·0,8<sup><i>x</i></sup>')} ✔ y ${m('<i>y</i> = 0,186·<i>e</i><sup><i>x</i></sup>')} ✔ son exponenciales; ${m('<i>y</i> = 0,7<i>x</i><sup>2</sup> + 3<i>x</i>')} ✘, ${m('<i>y</i> + 2 = <i>x</i>')} ✘ y ${m('<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 16')} ✘ no.</p>
      </div>` }
  ]
},

/* ============================================================ 02 */
{
  id: 'anatomia',
  n: '02',
  titulo: 'Anatomía de la fórmula',
  resumen: 'Una sola fórmula con cuatro perillas. Cada letra mueve la curva de una manera fija.',
  practica: ['graf-asintota', 'graf-ordenada', 'graf-imagen'],
  bloques: [
    { tipo: 'html', html: `
      <p>Toda la Cartilla 3 y la mitad de la 5 son <em>una sola fórmula</em> con cuatro perillas. Ninguna te obliga a calcular nada: cada letra mueve la curva de una manera fija.</p>
      <div class="big-m">${m('<i>f</i>(<i>x</i>) = <i>k</i> · <i>a</i><sup><i>x</i>−<i>b</i></sup> + <i>c</i>')}</div>
      <div class="tw">
        <table>
          <thead><tr><th>Perilla</th><th>Qué hace</th><th>Cómo lo ves en el gráfico</th></tr></thead>
          <tbody>
            <tr><th>${m('<i>a</i>')}</th><td class="wrap">La base. Cuánto multiplica por cada paso.</td><td class="wrap">${m('<i>a</i> &gt; 1')} → sube (crece). ${m('0 &lt; <i>a</i> &lt; 1')} → baja (decrece). Nunca puede ser 1 ni negativa.</td></tr>
            <tr><th>${m('<i>k</i>')}</th><td class="wrap">Estira vertical y decide para qué lado abre.</td><td class="wrap">Es el valor por donde pasa cuando ${m('<i>x</i>=0')} (si ${m('<i>b</i>=0, <i>c</i>=0')}). ${m('<i>k</i>')} negativo <strong>espeja la curva</strong> contra el eje <var>x</var>.</td></tr>
            <tr><th>${m('<i>b</i>')}</th><td class="wrap">Corrimiento horizontal.</td><td class="wrap">Mueve todo ${m('<i>b</i>')} lugares a la <strong>derecha</strong>. Ojo: ${m('<i>x</i>+1')} es ${m('<i>b</i> = −1')} → va a la <em>izquierda</em>.</td></tr>
            <tr><th>${m('<i>c</i>')}</th><td class="wrap">Corrimiento vertical.</td><td class="wrap">Sube todo ${m('<i>c</i>')} lugares <strong>y se lleva la asíntota con él</strong>: la asíntota horizontal queda en ${m('<i>y</i> = <i>c</i>')}.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="note">
        <span class="tag">Asíntota horizontal, en criollo</span>
        <p>Es la línea a la que la curva se arrima infinitamente y nunca toca. En ${m('<i>y</i> = 2<sup><i>x</i></sup>')}, cuando <var>x</var> se va a −∞, el valor se hace 0,5 → 0,25 → 0,125… se acerca a cero pero jamás llega. Por eso el eje <var>x</var> es la asíntota. Y si sumás ${m('<i>c</i>')}, esa línea también sube: <strong>la asíntota siempre está en ${m('<i>y</i> = <i>c</i>')}</strong>. Nada más.</p>
      </div>` },

    { tipo: 'lab', lab: 'exponencial' },

    { tipo: 'html', html: `
      <h3>Cómo se contesta el ejercicio 8 de la Cartilla 5 sin pensar</h3>
      <p>Te pide dominio, imagen, asíntota, intersecciones y si crece o decrece. Con la tabla de arriba salen de memoria:</p>
      <div class="tw">
        <table>
          <thead><tr><th>Función</th><th>Dominio</th><th>Asíntota</th><th>Imagen</th><th>Corta eje y en</th><th>Crece/decrece</th></tr></thead>
          <tbody>
            <tr><th>${m('<i>f</i> = 2<sup><i>x</i></sup> + 2')}</th><td>ℝ</td><td>${m('<i>y</i> = 2')}</td><td>(2 ; +∞)</td><td class="num">3</td><td>crece</td></tr>
            <tr><th>${m('<i>f</i> = 2·(¼)<sup><i>x</i></sup>')}</th><td>ℝ</td><td>${m('<i>y</i> = 0')}</td><td>(0 ; +∞)</td><td class="num">2</td><td>decrece</td></tr>
            <tr><th>${m('<i>f</i> = 2<sup><i>x</i>−1</sup> − 3')}</th><td>ℝ</td><td>${m('<i>y</i> = −3')}</td><td>(−3 ; +∞)</td><td class="num">−2,5</td><td>crece</td></tr>
            <tr><th>${m('<i>f</i> = −(¼)<sup><i>x</i></sup> + 4')}</th><td>ℝ</td><td>${m('<i>y</i> = 4')}</td><td>(−∞ ; 4)</td><td class="num">3</td><td>crece</td></tr>
          </tbody>
        </table>
      </div>
      <div class="note note-warn">
        <span class="tag">La única trampa</span>
        <p>La imagen se da vuelta cuando ${m('<i>k</i>')} es negativo. Con ${m('<i>k</i> &gt; 0')} la curva vive <em>arriba</em> de la asíntota → ${m('(<i>c</i> ; +∞)')}. Con ${m('<i>k</i> &lt; 0')} vive <em>abajo</em> → ${m('(−∞ ; <i>c</i>)')}. Movele el slider de ${m('<i>k</i>')} a negativo y miralo.</p>
      </div>
      <h3>Y el ejercicio 7: asociar cada función con su asíntota</h3>
      <p>Es literalmente leer el ${m('<i>c</i>')}. Nada más:</p>
      <ul>
        <li>${m('<i>f</i>(<i>x</i>) = 4<sup><i>x</i>+3</sup>')} → no hay ${m('<i>c</i>')}, entonces ${m('<i>c</i> = 0')} → <strong>${m('<i>y</i> = 0')}</strong></li>
        <li>${m('<i>f</i>(<i>x</i>) = 2<sup><i>x</i></sup> − 4')} → <strong>${m('<i>y</i> = −4')}</strong></li>
        <li>${m('<i>f</i>(<i>x</i>) = (⅔)<sup><i>x</i></sup> + 3')} → <strong>${m('<i>y</i> = 3')}</strong></li>
        <li>${m('<i>f</i>(<i>x</i>) = −3 − 2<sup><i>x</i>−3</sup>')} → el término suelto es ${m('−3')} → <strong>${m('<i>y</i> = −3')}</strong></li>
        <li>${m('<i>f</i>(<i>x</i>) = 5·2<sup><i>x</i></sup> + 4')} → <strong>${m('<i>y</i> = 4')}</strong></li>
      </ul>` }
  ]
},

/* ============================================================ 03 */
{
  id: 'ecuaciones-exp',
  n: '03',
  titulo: 'Ecuaciones exponenciales',
  resumen: 'Cinco tipos, una sola estrategia: dejar la misma base de los dos lados.',
  practica: ['exp-bases', 'exp-coef', 'exp-factor', 'exp-cambio', 'exp-log'],
  bloques: [
    { tipo: 'html', html: `
      <p>Ahora la <var>x</var> está en el exponente y hay que despejarla. Hay <strong>una sola estrategia</strong> y cinco maneras de llegar a ella:</p>
      <div class="note note-key">
        <span class="tag">La estrategia</span>
        <p>Dejar ${m('<i>base</i><sup>algo</sup> = <i>base</i><sup>otra cosa</sup>')} con la <em>misma</em> base. Cuando las bases son iguales, <strong>los exponentes tienen que ser iguales</strong>, y ahí ya es una ecuación de primer grado normal.</p>
      </div>` },

    { tipo: 'ex', kind: 'Tipo 1', titulo: 'Escribir todo como potencia de la misma base', src: 'C5 · Ej 1', pasos: [
      { op: m('1024 = 8 · 2<sup><i>x</i></sup>'), why: '1024 y 8 son potencias de 2. Ahí está la base común.' },
      { op: m('2<sup>10</sup> = 2<sup>3</sup> · 2<sup><i>x</i></sup>'), why: '1024 = 2¹⁰ y 8 = 2³.' },
      { op: m('2<sup>10</sup> = 2<sup>3+<i>x</i></sup>'), why: 'Multiplicar potencias de igual base = sumar exponentes.' },
      { op: m('10 = 3 + <i>x</i>'), why: 'Mismas bases ⇒ mismos exponentes. Se caen los 2.' },
      { op: m('<i>x</i> = 7'), clase: 'final', why: 'Verificación: 8·2⁷ = 8·128 = 1024 ✔' }
    ]},

    { tipo: 'ex', kind: 'Tipo 2', titulo: 'Sacar factor común cuando la x se repite', src: 'C5 · Ej 2', pasos: [
      { op: m(`3<sup><i>x</i></sup> + 3<sup><i>x</i>+2</sup> = ${f(10, 3)}`), why: 'No podés sumar potencias así nomás. Hay que factorizar.' },
      { op: m(`3<sup><i>x</i></sup> + 3<sup><i>x</i></sup>·3<sup>2</sup> = ${f(10, 3)}`), why: `Separás ${m('3<sup><i>x</i>+2</sup>')} en ${m('3<sup><i>x</i></sup>·3<sup>2</sup>')}. Ahora 3ˣ aparece en los dos.` },
      { op: m(`3<sup><i>x</i></sup>·(1 + 9) = ${f(10, 3)}`), why: 'Factor común 3ˣ. Ese es el truco de todo el tipo 2.' },
      { op: m(`3<sup><i>x</i></sup> · 10 = ${f(10, 3)}`), why: 'Ya es una ecuación normal con 3ˣ como si fuera una sola cosa.' },
      { op: m(`3<sup><i>x</i></sup> = ${f(1, 3)} = 3<sup>−1</sup>`), why: 'Pasás el 10 dividiendo. Y ⅓ es 3⁻¹.' },
      { op: m('<i>x</i> = −1'), clase: 'final', why: 'Mismas bases ⇒ mismos exponentes.' }
    ]},

    { tipo: 'ex', kind: 'Tipo 3', titulo: 'Con raíces y bases recíprocas', src: 'C5 · Ej 3', pasos: [
      { op: m(`<span class="rad">√5</span> · (${f(1, 5)})<sup>2<i>x</i>−4</sup> = 25<sup>3<i>x</i></sup>`), why: 'Todo se puede escribir en base 5. Ese es el objetivo.' },
      { op: m('5<sup>1/2</sup> · (5<sup>−1</sup>)<sup>2<i>x</i>−4</sup> = (5<sup>2</sup>)<sup>3<i>x</i></sup>'), why: 'Raíz = exponente fraccionario. ⅕ = 5⁻¹. 25 = 5².' },
      { op: m('5<sup>1/2</sup> · 5<sup>−2<i>x</i>+4</sup> = 5<sup>6<i>x</i></sup>'), why: 'Potencia de potencia = multiplicar exponentes.' },
      { op: m('5<sup>½ − 2<i>x</i> + 4</sup> = 5<sup>6<i>x</i></sup>'), why: 'Producto de igual base = sumar exponentes.' },
      { op: m('½ + 4 = 6<i>x</i> + 2<i>x</i>'), why: 'Se caen las bases. Junto las x de un lado.' },
      { op: m(`${f(9, 2)} = 8<i>x</i>`), why: '½ + 4 = 9/2.' },
      { op: m(`<i>x</i> = ${f(9, 16)}`), clase: 'final', why: 'Los dos lados dan ≈ 228,57 ✔' }
    ]},

    { tipo: 'ex', kind: 'Tipo 4', titulo: 'Cambio de variable (cuando parece cuadrática)', src: 'C5 · Ej 7', pasos: [
      { op: m('(½)<sup><i>x</i></sup> − 5·(½)<sup><i>x</i>+1</sup> + 24 = 0'), why: 'Aparece (½)ˣ más de una vez ⇒ llamalo <var>u</var>.' },
      { op: m(`<i>u</i> = (½)<sup><i>x</i></sup> ⇒ (½)<sup><i>x</i>+1</sup> = ${f('<i>u</i>', 2)}`), why: 'Porque (½)ˣ⁺¹ = (½)ˣ·(½).' },
      { op: m(`<i>u</i> − 5·${f('<i>u</i>', 2)} + 24 = 0`), why: 'Reemplazás. Ya no hay exponentes: es álgebra de primaria.' },
      { op: m(`−${f('3<i>u</i>', 2)} = −24 ⇒ <i>u</i> = 16`), why: 'u − 2,5u = −1,5u.' },
      { op: m('(½)<sup><i>x</i></sup> = 16 = 2<sup>4</sup> = (½)<sup>−4</sup>'), why: 'Volvés a la variable original. 16 = 2⁴, y 2 = (½)⁻¹.' },
      { op: m('<i>x</i> = −4'), clase: 'final', why: 'Coincide con la respuesta de la cartilla ✔' }
    ]},

    { tipo: 'ex', kind: 'Tipo 5', titulo: 'Cuando NO se pueden igualar las bases', src: 'C5 · Ej 22', pasos: [
      { op: m('2<sup><i>x</i></sup> = 10'), why: '10 no es potencia de 2. No hay truco algebraico posible.' },
      { op: m('<i>x</i> = log<sub>2</sub> 10'), why: 'Acá es donde <em>nace</em> el logaritmo: es la única forma de bajar la x.' },
      { op: m(`<i>x</i> = ${f('log 10', 'log 2')} = ${f(1, '0,301')}`), why: 'Cambio de base, para poder usar la calculadora.' },
      { op: m('<i>x</i> ≈ 3,3219'), clase: 'final', why: 'Comprobás: 2^3,3219 ≈ 10 ✔' }
    ]},

    { tipo: 'html', html: `
      <div class="note note-key">
        <span class="tag">Esta es la bisagra de toda la materia</span>
        <p>El Tipo 5 es <strong>la razón de existir del logaritmo</strong>. Las cartillas te lo presentan como un tema nuevo y suelto; en realidad es la herramienta que te falta para terminar las ecuaciones exponenciales que no cierran a mano. De acá en adelante, todo es aprender a manejar esa herramienta.</p>
      </div>` }
  ]
},

/* ============================================================ 04 */
{
  id: 'logaritmo',
  n: '04',
  titulo: 'Qué es un logaritmo',
  resumen: 'La operación que despeja el exponente. Definición, casos raros y las dos teclas de la calculadora.',
  practica: ['log-def'],
  bloques: [
    { tipo: 'html', html: `
      <p>Una potencia tiene tres números: <strong>base</strong>, <strong>exponente</strong> y <strong>resultado</strong>. ${m('2<sup>3</sup> = 8')}. Según cuál te falte, tenés una operación distinta:</p>
      <div class="tw">
        <table>
          <thead><tr><th>Qué te falta</th><th>Operación</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><th>el resultado</th><td>potenciación</td><td>${m('2<sup>3</sup> = <strong>8</strong>')}</td></tr>
            <tr><th>la base</th><td>radicación</td><td>${m('<sup>3</sup><span class="rad">√8</span> = <strong>2</strong>')}</td></tr>
            <tr><th>el exponente</th><td><strong style="color:var(--log)">logaritmación</strong></td><td>${m('log<sub>2</sub> 8 = <strong>3</strong>')}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="big-m">${m('log<sub><i>b</i></sub> <i>n</i> = <i>x</i>')} &nbsp;&nbsp;⟺&nbsp;&nbsp; ${m('<i>b</i><sup><i>x</i></sup> = <i>n</i>')}</div>
      <p>La Cartilla 4 lo dibuja como un círculo, y está bien pensado: <em>«la base elevada al resultado del logaritmo me tiene que dar el argumento»</em>. Movelo acá abajo hasta que te salga solo.</p>` },

    { tipo: 'lab', lab: 'circulo' },

    { tipo: 'html', html: `
      <h3>Los casos que siempre confunden</h3>
      <div class="tw">
        <table>
          <thead><tr><th>Ejercicio</th><th>Te preguntás…</th><th>Resultado</th></tr></thead>
          <tbody>
            <tr><th>${m('log<sub>4</sub> 64')}</th><td class="wrap">¿4 a la cuánto da 64? 4·4·4</td><td class="num" style="color:var(--log);font-weight:600">3</td></tr>
            <tr><th>${m('log<sub>81</sub> 3')}</th><td class="wrap">¿81 a la cuánto da 3? Hay que <em>achicar</em> ⇒ raíz cuarta ⇒ exponente ¼</td><td class="num" style="color:var(--log);font-weight:600">¼</td></tr>
            <tr><th>${m('log<sub>½</sub> 128')}</th><td class="wrap">Base menor que 1: para <em>crecer</em> hay que ir al exponente negativo. (½)⁻⁷ = 2⁷ = 128</td><td class="num" style="color:var(--log);font-weight:600">−7</td></tr>
            <tr><th>${m('log<sub>7</sub> 1')}</th><td class="wrap">Cualquier cosa a la 0 da 1. Siempre.</td><td class="num" style="color:var(--log);font-weight:600">0</td></tr>
            <tr><th>${m(`log<sub>7</sub> ${f(1, 49)}`)}</th><td class="wrap">1/49 = 7⁻²</td><td class="num" style="color:var(--log);font-weight:600">−2</td></tr>
          </tbody>
        </table>
      </div>
      <div class="note note-warn">
        <span class="tag">Tres cosas que NO existen</span>
        <p>${m('log')} de un número <strong>negativo</strong> no existe: ninguna base positiva elevada a algo da un negativo. ${m('log 0')} tampoco. Y la <strong>base</strong> nunca puede ser 1 ni negativa. Con esto sale entero el ejercicio 4 de la Cartilla 5 (Verdadero/Falso).</p>
      </div>
      <h3>Los dos logaritmos que tiene la calculadora</h3>
      <ul>
        <li><strong>${m('log')}</strong> sin nada abajo = <strong>base 10</strong> (logaritmo decimal). Si no ves base escrita, es 10.</li>
        <li><strong>${m('ln')}</strong> = <strong>base <var>e</var></strong> ≈ 2,71828 (logaritmo natural o neperiano). <var>e</var> aparece en todo lo que crece de forma continua: poblaciones, interés, decaimiento.</li>
      </ul>
      <p>Para cualquier otra base usás <strong>cambio de base</strong>, y podés elegir cualquiera de las dos teclas — <em>da lo mismo</em>:</p>
      <div class="big-m">${m(`log<sub><i>b</i></sub> <i>n</i> = ${f('log <i>n</i>', 'log <i>b</i>')} = ${f('ln <i>n</i>', 'ln <i>b</i>')}`)}</div>` },

    { tipo: 'ex', kind: 'Cambio de base', titulo: 'El mismo resultado por dos caminos', src: 'C4 · pág. 3', log: true, pasos: [
      { op: m(`log<sub>7</sub> 4 = ${f('log 4', 'log 7')} = ${f('0,602', '0,845')}`), why: 'Con la tecla <b>log</b> (base 10).' },
      { op: m(`log<sub>7</sub> 4 = ${f('ln 4', 'ln 7')} = ${f('1,386', '1,946')}`), why: 'Con la tecla <b>ln</b> (base e). Números distintos…' },
      { op: m('≈ 0,712'), clase: 'final', why: '…y el mismo resultado. Lo que importa es que arriba y abajo sean de la misma tecla.' }
    ]}
  ]
},

/* ============================================================ 05 */
{
  id: 'propiedades',
  n: '05',
  titulo: 'Las 6 propiedades',
  resumen: 'El logaritmo baja un escalón cada operación: multiplicar se vuelve sumar, elevar se vuelve multiplicar.',
  practica: ['log-prop'],
  bloques: [
    { tipo: 'html', html: `
      <p>Todas dicen lo mismo desde ángulos distintos: <strong>el logaritmo baja un escalón cada operación</strong>. Multiplicar se vuelve sumar, dividir se vuelve restar, elevar se vuelve multiplicar, sacar raíz se vuelve dividir.</p>
      <div class="tw">
        <table>
          <thead><tr><th>Adentro del log hay…</th><th>Afuera queda…</th><th>Propiedad</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td>producto</td><td><strong>suma</strong></td><td>${m('log<sub><i>b</i></sub>(<i>a</i>·<i>c</i>) = log<sub><i>b</i></sub><i>a</i> + log<sub><i>b</i></sub><i>c</i>')}</td><td>${m('log 25 + log 40 = log 1000 = 3')}</td></tr>
            <tr><td>cociente</td><td><strong>resta</strong></td><td>${m('log<sub><i>b</i></sub>(<i>a</i>/<i>c</i>) = log<sub><i>b</i></sub><i>a</i> − log<sub><i>b</i></sub><i>c</i>')}</td><td>${m('log<sub>2</sub>40 − log<sub>2</sub>10 = 2')}</td></tr>
            <tr><td>potencia</td><td><strong>producto</strong></td><td>${m('log<sub><i>b</i></sub><i>a</i><sup><i>n</i></sup> = <i>n</i>·log<sub><i>b</i></sub><i>a</i>')}</td><td>${m('log<sub>2</sub>8<sup>4</sup> = 4·3 = 12')}</td></tr>
            <tr><td>raíz</td><td><strong>cociente</strong></td><td>${m(`log<sub><i>b</i></sub><sup><i>n</i></sup><span class="rad">√<i>a</i></span> = ${f('log<sub><i>b</i></sub><i>a</i>', '<i>n</i>')}`)}</td><td>${m('log<sub>2</sub><sup>5</sup><span class="rad">√128</span> = 1,4')}</td></tr>
            <tr><td>el número 1</td><td><strong>cero</strong></td><td>${m('log<sub><i>b</i></sub>1 = 0')}</td><td>siempre, con cualquier base</td></tr>
            <tr><td>la propia base</td><td><strong>el exponente</strong></td><td>${m('log<sub><i>b</i></sub><i>b</i><sup><i>n</i></sup> = <i>n</i>')}</td><td>${m('log<sub>5</sub>5<sup>7</sup> = 7')}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="note note-warn">
        <span class="tag">El error más caro de toda la unidad</span>
        <p>${m('log(<i>a</i> + <i>c</i>)')} <strong>no es</strong> ${m('log <i>a</i> + log <i>c</i>')}. El logaritmo <em>no es distributivo con la suma</em>. La Cartilla 5 lo demuestra así: ${m('log<sub>2</sub>(2+4+8+2) = log<sub>2</sub>16 = 4')}, pero ${m('log<sub>2</sub>2 + log<sub>2</sub>4 + log<sub>2</sub>8 + log<sub>2</sub>2 = 1+2+3+1 = 7')}. 4 ≠ 7. La suma <em>adentro</em> del log no se toca.</p>
      </div>` },

    { tipo: 'ex', kind: 'Propiedades', titulo: 'Cuando te dan los logaritmos y hay que armar', src: 'C5 · Ej 6a', log: true, pasos: [
      { op: m('log<sub><i>b</i></sub><i>x</i> = 3,1&nbsp;&nbsp;&nbsp;log<sub><i>b</i></sub><i>y</i> = 1,8'), why: 'Dato. Nunca vas a saber cuánto vale x ni b, y no hace falta.' },
      { op: m('log<sub><i>b</i></sub>(<i>x</i><sup>2</sup> : <i>y</i>)'), why: 'Consigna. Hay una división ⇒ se parte en resta.' },
      { op: m('= log<sub><i>b</i></sub><i>x</i><sup>2</sup> − log<sub><i>b</i></sub><i>y</i>'), why: 'Propiedad del cociente.' },
      { op: m('= 2·log<sub><i>b</i></sub><i>x</i> − log<sub><i>b</i></sub><i>y</i>'), why: 'Propiedad de la potencia: el 2 baja al frente.' },
      { op: m('= 2·(3,1) − 1,8'), why: 'Recién ahora reemplazás los datos.' },
      { op: m('= 4,4'), clase: 'final', why: 'Nunca calculaste ni x ni b.' }
    ]},

    { tipo: 'ex', kind: 'Propiedades', titulo: 'Con raíz y producto adentro', src: 'C5 · Ej 6b', log: true, pasos: [
      { op: m('log<sub><i>b</i></sub>(<sup>3</sup><span class="rad">√<i>y</i>·<i>x</i><sup>1/2</sup></span>)'), why: 'Hay raíz cúbica de todo ⇒ dividir todo por 3.' },
      { op: m(`= ${f(1, 3)}·log<sub><i>b</i></sub>(<i>y</i>·<i>x</i><sup>1/2</sup>)`), why: 'Propiedad de la raíz.' },
      { op: m(`= ${f(1, 3)}·(log<sub><i>b</i></sub><i>y</i> + log<sub><i>b</i></sub><i>x</i><sup>1/2</sup>)`), why: 'Adentro hay producto ⇒ suma.' },
      { op: m(`= ${f(1, 3)}·(1,8 + ½·3,1)`), why: 'El ½ baja al frente y reemplazo.' },
      { op: m(`= ${f(1, 3)}·3,35 ≈ 1,117`), clase: 'final', why: 'Orden siempre: raíz → producto/cociente → potencias → reemplazar.' }
    ]},

    { tipo: 'html', html: `
      <div class="note note-log">
        <span class="tag">El orden que te salva en los ejercicios 10 y 11</span>
        <p>De afuera hacia adentro: <strong>1)</strong> raíces que envuelven todo, <strong>2)</strong> productos y cocientes, <strong>3)</strong> potencias sueltas, <strong>4)</strong> recién ahí calculás números. Si empezás por el número que te llama la atención, te perdés.</p>
      </div>` }
  ]
},

/* ============================================================ 06 */
{
  id: 'ecuaciones-log',
  n: '06',
  titulo: 'Ecuaciones logarítmicas',
  resumen: 'Juntar todo en un solo logaritmo, despejar, y verificar: siempre hay una raíz trucha.',
  practica: ['log-ec', 'log-ec-def'],
  bloques: [
    { tipo: 'html', html: `
      <p>Ahora la <var>x</var> está <em>adentro</em> del logaritmo. Dos jugadas y listo:</p>
      <ul>
        <li><strong>Juntar todo en un solo log</strong> de cada lado, usando las propiedades.</li>
        <li>Después: si queda ${m('log A = log B')}, entonces ${m('A = B')}. Si queda ${m('log<sub>b</sub> A = <i>n</i>')}, aplicás la definición: ${m('A = <i>b</i><sup><i>n</i></sup>')}.</li>
      </ul>
      <div class="note note-warn">
        <span class="tag">Y siempre, siempre, verificar</span>
        <p>Al final te pueden salir dos soluciones y una ser <strong>trucha</strong>. Si al reemplazar te queda el logaritmo de un negativo o de cero, esa solución <em>no existe</em> y se descarta. Es el paso que más puntos hace perder y toma diez segundos.</p>
      </div>` },

    { tipo: 'ex', kind: 'Caso A', titulo: 'log = log, con raíz trucha', src: 'C5 · Ej 2d', log: true, pasos: [
      { op: m('log(<i>x</i>+1) + log <i>x</i> = log(<i>x</i>+9)'), why: 'Suma de logs a la izquierda ⇒ producto adentro.' },
      { op: m('log[(<i>x</i>+1)·<i>x</i>] = log(<i>x</i>+9)'), why: 'Un solo log de cada lado.' },
      { op: m('(<i>x</i>+1)·<i>x</i> = <i>x</i>+9'), why: 'Mismos logs ⇒ mismos argumentos. Se caen.' },
      { op: m('<i>x</i><sup>2</sup> = 9'), why: 'Se simplifican las x sueltas.' },
      { op: m('<i>x</i><sub>1</sub> = 3&nbsp;&nbsp;&nbsp;<i>x</i><sub>2</sub> = −3'), why: 'Dos candidatos. Todavía no terminaste.' },
      { op: m('<i>x</i> = −3 ⇒ log(−3) ✘'), clase: 'check', why: 'Logaritmo de negativo: no existe. Se descarta.' },
      { op: m('<i>x</i> = 3'), clase: 'final', why: 'Verificación: log 4 + log 3 = log 12 ✔' }
    ]},

    { tipo: 'ex', kind: 'Caso B', titulo: 'Coeficiente adelante del log', src: 'C5 · ejemplo c', log: true, pasos: [
      { op: m('2·log <i>x</i> = log(10 − 3<i>x</i>)'), why: 'El 2 de adelante tiene que subir como exponente.' },
      { op: m('log <i>x</i><sup>2</sup> = log(10 − 3<i>x</i>)'), why: 'Propiedad de la potencia, al revés.' },
      { op: m('<i>x</i><sup>2</sup> + 3<i>x</i> − 10 = 0'), why: 'Se caen los logs y paso todo a un lado.' },
      { op: m('<i>x</i><sub>1</sub> = 2&nbsp;&nbsp;&nbsp;<i>x</i><sub>2</sub> = −5'), why: 'Resolvente o factoreo.' },
      { op: m('<i>x</i> = −5 ⇒ 2·log(−5) ✘'), clase: 'check', why: 'No existe. Afuera.' },
      { op: m('<i>x</i> = 2'), clase: 'final', why: '2·log2 = log4, y 10−3·2 = 4 ✔' }
    ]},

    { tipo: 'ex', kind: 'Caso C', titulo: 'Definición: cuando no hay log del otro lado', src: 'C4 · pág. 3', log: true, pasos: [
      { op: m('log<sub>2</sub>(<i>x</i>+1) = 3'), why: 'A la derecha hay un número pelado, no un log.' },
      { op: m('2<sup>3</sup> = <i>x</i>+1'), why: 'Aplico la definición: base elevada al resultado = argumento.' },
      { op: m('8 = <i>x</i> + 1'), why: 'Cuenta normal.' },
      { op: m('<i>x</i> = 7'), clase: 'final', why: 'Verificación: log₂(7+1) = log₂8 = 3 ✔' }
    ]},

    { tipo: 'ex', kind: 'Caso D', titulo: 'La incógnita es la base', src: 'C5 · Ej 1n', log: true, pasos: [
      { op: m(`log<sub><i>x</i></sub> ${f(1, 25)} = −2`), why: 'Ahora lo que no sabés es la base.' },
      { op: m(`<i>x</i><sup>−2</sup> = ${f(1, 25)}`), why: 'Definición, igual que siempre.' },
      { op: m(`${f(1, '<i>x</i><sup>2</sup>')} = ${f(1, 25)}`), why: 'Exponente negativo = dar vuelta la fracción.' },
      { op: m('<i>x</i> = 5'), clase: 'final', why: 'x = −5 se descarta: la base tiene que ser positiva.' }
    ]}
  ]
},

/* ============================================================ 07 */
{
  id: 'funcion-log',
  n: '07',
  titulo: 'La función logarítmica',
  resumen: 'El espejo de la exponencial contra la recta y = x. Todo se da vuelta, y con sentido.',
  practica: [],
  bloques: [
    { tipo: 'html', html: `
      <p>Si ${m('<i>y</i> = <i>a</i><sup><i>x</i></sup>')} y ${m('<i>y</i> = log<sub><i>a</i></sub><i>x</i>')} son operaciones inversas, sus gráficos también lo son: <strong>uno es el espejo del otro contra la recta ${m('<i>y</i> = <i>x</i>')}</strong>. Doblás la hoja por esa diagonal y una curva cae justo sobre la otra.</p>` },

    { tipo: 'lab', lab: 'espejo' },

    { tipo: 'html', html: `
      <div class="note note-log">
        <span class="tag">Todo se da vuelta, y con sentido</span>
        <p>La exponencial acepta cualquier <var>x</var> pero sólo devuelve positivos. La logarítmica, al revés: <strong>sólo acepta positivos</strong> (por eso su dominio es ℝ⁺) y devuelve cualquier cosa. La asíntota horizontal de una se convierte en la asíntota <em>vertical</em> de la otra. Y la exponencial corta el eje <var>y</var> en (0;1); la logarítmica corta el eje <var>x</var> en (1;0) — los mismos números, dados vuelta.</p>
      </div>
      <p>Para el ejercicio de graficar ${m('log<sub>2</sub><i>x</i>')}, ${m('log<sub>3</sub><i>x</i>')}, ${m('log<sub>½</sub><i>x</i>')} y ${m('log<sub>⅓</sub><i>x</i>')}, la regla es la misma que en la exponencial pero invertida: <strong>base mayor que 1 ⇒ creciente</strong>; <strong>base entre 0 y 1 ⇒ decreciente</strong>. Y las de bases recíprocas (2 y ½) son espejo una de la otra respecto del eje <var>x</var>.</p>
      <h3>Corrimientos de la logarítmica</h3>
      <p>Igual que antes, pero acá el corrimiento mueve la <strong>asíntota vertical</strong>:</p>
      <div class="tw">
        <table>
          <thead><tr><th>Función</th><th>Asíntota vertical</th><th>Dominio</th><th>Corta eje x en</th></tr></thead>
          <tbody>
            <tr><th>${m('log<sub>2</sub><i>x</i>')}</th><td>${m('<i>x</i> = 0')}</td><td>${m('<i>x</i> &gt; 0')}</td><td>(1 ; 0)</td></tr>
            <tr><th>${m('log<sub>2</sub>(<i>x</i>−2)')}</th><td>${m('<i>x</i> = 2')}</td><td>${m('<i>x</i> &gt; 2')}</td><td>(3 ; 0)</td></tr>
            <tr><th>${m('log<sub>2</sub>(<i>x</i>+2)')}</th><td>${m('<i>x</i> = −2')}</td><td>${m('<i>x</i> &gt; −2')}</td><td>(−1 ; 0)</td></tr>
            <tr><th>${m('log<sub>2</sub>(<i>x</i>+3)')}</th><td>${m('<i>x</i> = −3')}</td><td>${m('<i>x</i> &gt; −3')}</td><td>(−2 ; 0)</td></tr>
          </tbody>
        </table>
      </div>
      <p class="dim" style="font-size:.92rem">Regla mecánica: la asíntota está donde <em>el paréntesis vale cero</em>, y el corte con el eje <var>x</var> donde <em>el paréntesis vale uno</em>.</p>` }
  ]
},

/* ============================================================ 08 */
{
  id: 'aplicaciones',
  n: '08',
  titulo: 'Aplicaciones reales',
  resumen: 'Porcentajes que se repiten, crecimiento continuo con e, y el pH como escala logarítmica.',
  practica: [],
  bloques: [
    { tipo: 'html', html: `
      <p>Esta es la parte que justifica todo lo anterior, y la que más aparece en evaluación porque hay que <em>armar</em> la fórmula, no sólo aplicarla.</p>
      <h3>El molde: todo porcentaje que se repite es una exponencial</h3>
      <div class="big-m">${m('<i>P</i>(<i>t</i>) = <i>P</i><sub>0</sub> · (1 ± <i>r</i>)<sup><i>t</i></sup>')}</div>
      <p>${m('<i>P</i><sub>0</sub>')} es lo que tenías al principio, ${m('<i>r</i>')} el porcentaje en decimales (12% → 0,12), <strong>+</strong> si aumenta y <strong>−</strong> si disminuye, y ${m('<i>t</i>')} la cantidad de períodos.</p>` },

    { tipo: 'ex', kind: 'Aplicación', titulo: 'El auto que se desvaloriza', src: 'C5 · Ej 10a', pasos: [
      { op: m('$35.000, baja 12% por año, ¿a los 6 años?'), why: 'Baja ⇒ resta ⇒ (1 − 0,12).' },
      { op: m('<i>V</i>(<i>t</i>) = 35000 · (0,88)<sup><i>t</i></sup>'), why: 'Perder el 12% es quedarse con el 88%. Ese es el atajo.' },
      { op: m('<i>V</i>(6) = 35000 · (0,88)<sup>6</sup>'), why: 'Reemplazo t = 6.' },
      { op: m('≈ $16.254'), clase: 'final', why: 'Menos de la mitad en 6 años.' }
    ]},

    { tipo: 'ex', kind: 'Aplicación', titulo: 'La ciudad que crece', src: 'C5 · Ej 10b', pasos: [
      { op: m('80.000 hab., +5% anual, ¿a los 10 años?'), why: 'Sube ⇒ suma ⇒ (1 + 0,05) = 1,05.' },
      { op: m('<i>P</i>(<i>t</i>) = 80000 · (1,05)<sup><i>t</i></sup>'), why: 'El molde de arriba, con r = 0,05.' },
      { op: m('<i>P</i>(10) ≈ 130.312 hab.'), clase: 'final', why: 'Fijate que NO es 80.000 + 50%. El interés se compone.' }
    ]},

    { tipo: 'ex', kind: 'Aplicación', titulo: 'Cuando el período no es 1 año', src: 'C5 · Ej 9b', pasos: [
      { op: m('55 millones, +12% cada 5 años'), why: 'El período es de 5 años, no de 1.' },
      { op: m('<i>P</i>(<i>t</i>) = 55 · (1,12)<sup><i>t</i>/5</sup>'), why: 'Dividís el tiempo por la duración del período. Ese es el único ajuste.' },
      { op: m('<i>P</i>(20) ≈ 86,5 millones'), clase: 'final', why: 'En 20 años entran 4 períodos: 55·1,12⁴.' }
    ]},

    { tipo: 'ex', kind: 'Aplicación', titulo: 'Bacterias que se duplican cada 30 segundos', src: 'C5 · Ej 9a', pasos: [
      { op: m('duplicar ⇒ base 2'), why: '"Se duplica" siempre significa base 2. "Se triplica", base 3.' },
      { op: m('<i>N</i>(<i>t</i>) = <i>N</i><sub>0</sub> · 2<sup><i>t</i>/30</sup>'), clase: 'final', why: 'Con t en segundos. Si querés t en minutos: 2^(2t).' }
    ]},

    { tipo: 'html', html: `
      <h3>El modelo continuo: ${m('<i>P</i> = <i>P</i><sub>0</sub>·<i>e</i><sup><i>kt</i></sup>')}</h3>
      <p>Cuando el crecimiento es <em>continuo</em> (no por saltos anuales) se usa <var>e</var>. Acá el logaritmo natural aparece porque hay que <strong>despejar la <var>k</var> del exponente</strong>, y esa es la única forma:</p>` },

    { tipo: 'ex', kind: 'Aplicación', titulo: 'Demografía: hallar k y proyectar', src: 'C5 · pág. 3', pasos: [
      { op: m('1978: 24 M &nbsp;·&nbsp; 1990: 35 M &nbsp;·&nbsp; ¿2008?'), why: 'Tomo 1978 como t = 0 ⇒ 1990 es t = 12.' },
      { op: m('35 = 24 · <i>e</i><sup>12<i>k</i></sup>'), why: 'Planteo con los dos datos que tengo.' },
      { op: m(`<i>e</i><sup>12<i>k</i></sup> = ${f(35, 24)} ≈ 1,4583`), why: 'Despejo la potencia.' },
      { op: m('12<i>k</i> = ln(1,4583)'), why: 'Acá entra el logaritmo natural: baja el exponente.' },
      { op: m(`<i>k</i> = ${f('0,3773', 12)} ≈ 0,0314`), why: 'Ya tengo el modelo completo.' },
      { op: m('<i>P</i>(30) = 24·<i>e</i><sup>0,0314·30</sup> ≈ 61,6 M'), clase: 'final', why: '2008 es t = 30. La cartilla da el mismo planteo.' }
    ]},

    { tipo: 'html', html: `
      <h3>pH: el logaritmo como <em>escala</em></h3>
      <p>La concentración de hidrógeno en la leche es 0,0000004. Escribir eso es un martirio. Por eso la química usa ${m('pH = −log[H<sup>+</sup>]')}: <strong>convierte números microscópicos en números de 0 a 14</strong>. Eso es lo que hace un logaritmo en la vida real: aplasta escalas gigantes a números manejables. Lo mismo hace Richter con los terremotos y los decibeles con el sonido.</p>` },

    { tipo: 'ex', kind: 'Aplicación', titulo: 'pH del tomate y del huevo', src: 'C5 · Química', log: true, pasos: [
      { op: m('tomate: [H<sup>+</sup>] = 6,3 · 10<sup>−7</sup>'), why: 'Dato.' },
      { op: m('pH = −log(6,3 · 10<sup>−7</sup>)'), why: 'Aplico la fórmula.' },
      { op: m('= −(log 6,3 + log 10<sup>−7</sup>)'), why: 'Producto adentro ⇒ suma afuera.' },
      { op: m('= −(0,7993 − 7)'), why: 'log 10⁻⁷ = −7, directo por definición.' },
      { op: m('pH ≈ 6,20'), clase: 'final', why: 'Huevo (1,6·10⁻⁷): pH ≈ 6,80. Ambos levemente ácidos.' }
    ]}
  ]
}
];

export const MODULOS_POR_ID = Object.fromEntries(MODULOS.map(m2 => [m2.id, m2]));

/** El chuletario vive aparte porque es una vista de consulta, no de lectura. */
export const CHULETARIO = [
  {
    titulo: `Exponencial · f(x) = k·a<sup>x−b</sup> + c`,
    items: [
      ['a', `${m('&gt;1')} crece · ${m('0&lt;a&lt;1')} decrece`],
      ['k', 'negativo ⇒ espeja contra el eje x'],
      ['b', 'corre horizontal (con el signo cambiado)'],
      ['c', 'corre vertical <strong>y la asíntota</strong>'],
      ['As', `${m('<i>y</i> = <i>c</i>')}, siempre`],
      ['Dm', `ℝ · Im ${m('(<i>c</i>;+∞)')} si k&gt;0`]
    ]
  },
  {
    titulo: 'Logaritmo · definición',
    items: [
      ['=', m('log<sub><i>b</i></sub><i>n</i> = <i>x</i> ⟺ <i>b</i><sup><i>x</i></sup> = <i>n</i>')],
      ['✘', 'no existe log de negativo ni de 0'],
      ['✘', 'base nunca 1, nunca negativa'],
      ['log', 'base 10 · <b>ln</b> base e'],
      ['Δb', m(`log<sub><i>b</i></sub><i>n</i> = ${f('log <i>n</i>', 'log <i>b</i>')}`)]
    ]
  },
  {
    titulo: 'Las 6 propiedades',
    items: [
      ['·', m('log(<i>a</i>·<i>c</i>) = log<i>a</i> + log<i>c</i>')],
      ['÷', m('log(<i>a</i>/<i>c</i>) = log<i>a</i> − log<i>c</i>')],
      ['^', m('log <i>a</i><sup><i>n</i></sup> = <i>n</i>·log <i>a</i>')],
      ['√', m(`log <sup><i>n</i></sup><span class="rad">√<i>a</i></span> = ${f('log <i>a</i>', '<i>n</i>')}`)],
      ['1', m('log<sub><i>b</i></sub>1 = 0')],
      ['b', m('log<sub><i>b</i></sub><i>b</i><sup><i>n</i></sup> = <i>n</i>')]
    ]
  },
  {
    titulo: 'Ecuaciones exponenciales',
    items: [
      ['1', 'Todo a la misma base'],
      ['2', 'Si la x se repite ⇒ factor común'],
      ['3', `Si aparece al cuadrado ⇒ ${m('<i>u</i> = <i>a</i><sup><i>x</i></sup>')}`],
      ['4', 'Bases iguales ⇒ exponentes iguales'],
      ['5', 'Si no se puede ⇒ logaritmo']
    ]
  },
  {
    titulo: 'Ecuaciones logarítmicas',
    items: [
      ['1', 'Los coeficientes suben como exponente'],
      ['2', 'Juntar en un solo log por lado'],
      ['3', m('log A = log B ⇒ A = B')],
      ['4', m('log<sub><i>b</i></sub>A = <i>n</i> ⇒ A = <i>b</i><sup><i>n</i></sup>')],
      ['5', '<strong style="color:var(--warn)">VERIFICAR</strong> y tirar las truchas']
    ]
  },
  {
    titulo: 'Aplicaciones',
    items: [
      ['%', m('<i>P</i><sub>0</sub>·(1±<i>r</i>)<sup><i>t</i></sup>')],
      ['×2', '"se duplica" ⇒ base 2'],
      ['e', `${m('<i>P</i><sub>0</sub>·<i>e</i><sup><i>kt</i></sup>')} — continuo`],
      ['k', 'se despeja con <b>ln</b>'],
      ['pH', m('−log[H<sup>+</sup>]')]
    ]
  }
];
