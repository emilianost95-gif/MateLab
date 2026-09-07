/**
 * Generadores de ejercicios.
 *
 * Cada generador arma un ejercicio nuevo con números al azar y devuelve,
 * además del enunciado, la resolución paso a paso y una lista de "trampas":
 * los resultados equivocados que se obtienen al cometer cada error típico.
 * Eso es lo que permite que la corrección diga *dónde* se rompió el
 * razonamiento en vez de un "incorrecto" pelado.
 *
 * Forma del objeto devuelto:
 * {
 *   tipo, prompt, enunciado, incognita,
 *   formato: 'numero' | 'opcion',
 *   decimales: number|null,   // null = comparación exacta
 *   respuesta: number,        // formato 'numero'
 *   opciones: [{html, ok}],   // formato 'opcion'
 *   pasos: [{op, why, clase?}],
 *   trampas: [{v, msg}]
 * }
 */

import { nice, niceHTML, minus, num, baseLabel, addend, coef, shiftExp } from '../lib/mathfmt.js';

/* ---------------- utilidades de azar ---------------- */
const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const uno = arr => arr[Math.floor(Math.random() * arr.length)];
const sinCero = (a, b) => { let v = 0; while (v === 0) v = ent(a, b); return v; };

/* ============================================================
   EXPONENCIALES · ecuaciones
   ============================================================ */

/** b^(m·x + p) = N, con N potencia de b. Se resuelve igualando bases. */
function genIgualarBases() {
  const b = uno([2, 3, 5]);
  const m = uno([1, 1, 1, 2]);
  const p = sinCero(-3, 3);
  const maxQ = b === 2 ? 6 : b === 3 ? 4 : 3;
  // q se elige múltiplo de m más p para que la solución sea entera
  const x = sinCero(-2, 4);
  const q = m * x + p;
  if (q < -2 || q > maxQ) return genIgualarBases();

  const N = b ** q;
  const expo = m === 1 ? shiftExp(-p) : `${m}x${p < 0 ? minus('-') + Math.abs(p) : '+' + p}`;

  return {
    tipo: 'exp-bases',
    params: { b, m, p, q, N, x },
    prompt: 'Escribí los dos lados como potencias de la misma base y despejá.',
    enunciado: `<span class="m">${b}<sup>${expo}</sup> = ${niceHTML(N)}</span>`,
    incognita: 'x',
    formato: 'numero',
    decimales: null,
    respuesta: x,
    pasos: [
      { op: `<span class="m">${b}<sup>${expo}</sup> = ${niceHTML(N)}</span>`,
        why: `${nice(N)} es una potencia de ${b}. Ahí está la base común.` },
      { op: `<span class="m">${b}<sup>${expo}</sup> = ${b}<sup>${q}</sup></span>`,
        why: `${b}<sup>${q}</sup> = ${nice(N)}.` },
      { op: `<span class="m">${expo} = ${q}</span>`,
        why: 'Bases iguales ⇒ exponentes iguales. Las bases se caen.' },
      { op: `<span class="m">x = ${nice(x)}</span>`, clase: 'final',
        why: `Verificación: ${b}<sup>${m}·${nice(x)}${p < 0 ? minus('-') + Math.abs(p) : '+' + p}</sup> = ${nice(N)} ✔` }
    ],
    trampas: [
      { v: (q + p) / m, msg: `Ojo con el signo del corrimiento. Si el exponente es <span class="m">x${p < 0 ? minus('-') + Math.abs(p) : '+' + p}</span>, al despejar hacés lo contrario: ${p < 0 ? 'sumás' : 'restás'} ${Math.abs(p)}.` },
      m > 1 && { v: q - p, msg: `Te faltó dividir por el ${m} que multiplica a la <var>x</var> en el exponente.` },
      { v: q, msg: 'Igualaste los exponentes pero no despejaste la <var>x</var>: todavía queda el corrimiento por resolver.' }
    ].filter(Boolean)
  };
}

/** k·b^x = N con k potencia de b. El coeficiente también hay que convertirlo. */
function genCoeficiente() {
  const b = uno([2, 3, 5]);
  const mExp = ent(1, 3);
  const x = ent(1, b === 2 ? 7 : b === 3 ? 4 : 3);
  const q = mExp + x;
  const k = b ** mExp;
  const N = b ** q;
  if (N > 200000) return genCoeficiente();

  return {
    tipo: 'exp-coef',
    params: { b, mExp, x, q, k, N },
    prompt: 'El coeficiente de adelante también es una potencia de la misma base.',
    enunciado: `<span class="m">${nice(N)} = ${k} · ${b}<sup>x</sup></span>`,
    incognita: 'x',
    formato: 'numero',
    decimales: null,
    respuesta: x,
    pasos: [
      { op: `<span class="m">${nice(N)} = ${k} · ${b}<sup>x</sup></span>`,
        why: `${nice(N)} y ${k} son los dos potencias de ${b}.` },
      { op: `<span class="m">${b}<sup>${q}</sup> = ${b}<sup>${mExp}</sup> · ${b}<sup>x</sup></span>`,
        why: `${nice(N)} = ${b}<sup>${q}</sup> y ${k} = ${b}<sup>${mExp}</sup>.` },
      { op: `<span class="m">${b}<sup>${q}</sup> = ${b}<sup>${mExp}+x</sup></span>`,
        why: 'Producto de potencias de igual base: los exponentes se suman.' },
      { op: `<span class="m">${q} = ${mExp} + x</span>`, why: 'Se caen las bases.' },
      { op: `<span class="m">x = ${x}</span>`, clase: 'final',
        why: `Verificación: ${k}·${b}<sup>${x}</sup> = ${nice(N)} ✔` }
    ],
    trampas: [
      { v: q, msg: 'Te olvidaste del coeficiente. No basta con mirar el número de la derecha: el <span class="m">' + k + '</span> de adelante también aporta exponente.' },
      { v: q + mExp, msg: 'El coeficiente <em>suma</em> exponente del lado derecho, así que al despejar hay que <em>restarlo</em>, no sumarlo.' }
    ]
  };
}

/** b^x + b^(x+p) = R. Se resuelve sacando b^x como factor común. */
function genFactorComun() {
  const b = uno([2, 3]);
  const p = ent(1, 3);
  const x = ent(-2, 3);
  const S = 1 + b ** p;          // factor común
  const R = b ** x * S;
  if (!isFinite(R) || R > 5000) return genFactorComun();

  return {
    tipo: 'exp-factor',
    params: { b, p, x, S, R },
    prompt: 'La incógnita aparece en dos términos. Sacá factor común.',
    enunciado: `<span class="m">${b}<sup>x</sup> + ${b}<sup>x+${p}</sup> = ${niceHTML(R)}</span>`,
    incognita: 'x',
    formato: 'numero',
    decimales: null,
    respuesta: x,
    pasos: [
      { op: `<span class="m">${b}<sup>x</sup> + ${b}<sup>x+${p}</sup> = ${niceHTML(R)}</span>`,
        why: 'Las potencias no se suman así nomás: hay que factorizar.' },
      { op: `<span class="m">${b}<sup>x</sup> + ${b}<sup>x</sup>·${b}<sup>${p}</sup> = ${niceHTML(R)}</span>`,
        why: `Separo <span class="m">${b}<sup>x+${p}</sup></span> en <span class="m">${b}<sup>x</sup>·${b}<sup>${p}</sup></span>. Ahora ${b}<sup>x</sup> está en los dos términos.` },
      { op: `<span class="m">${b}<sup>x</sup>·(1 + ${b ** p}) = ${niceHTML(R)}</span>`,
        why: 'Factor común. Este es el paso que resuelve todo el tipo.' },
      { op: `<span class="m">${b}<sup>x</sup> · ${S} = ${niceHTML(R)}</span>`,
        why: `1 + ${b ** p} = ${S}.` },
      { op: `<span class="m">${b}<sup>x</sup> = ${niceHTML(R / S)} = ${b}<sup>${x}</sup></span>`,
        why: `Paso el ${S} dividiendo y lo escribo como potencia de ${b}.` },
      { op: `<span class="m">x = ${nice(x)}</span>`, clase: 'final', why: 'Bases iguales ⇒ exponentes iguales.' }
    ],
    trampas: [
      { v: x + p, msg: 'Factorizaste bien pero te quedaste con el exponente del segundo término. La <var>x</var> que despejás es la del factor común.' },
      { v: Math.log(R) / Math.log(b), msg: `Parece que resolviste <span class="m">${b}<sup>x</sup> = ${nice(R)}</span> directamente. No se puede: primero hay que sacar factor común, porque el ${nice(R)} es el resultado de <em>los dos</em> términos juntos.` }
    ]
  };
}

/** b^(2x) + A·b^x + C = 0. Cambio de variable u = b^x; una raíz se descarta. */
function genCambioVariable() {
  const b = uno([2, 3]);
  const m = ent(1, b === 2 ? 4 : 3);
  const r = ent(1, 5);
  const u1 = b ** m;             // raíz válida
  const A = r - u1;              // coeficiente de b^x
  const C = -r * u1;

  const signoA = A < 0 ? ` ${minus('-')} ${Math.abs(A)}` : ` + ${A}`;
  const signoC = C < 0 ? ` ${minus('-')} ${Math.abs(C)}` : ` + ${C}`;

  return {
    tipo: 'exp-cambio',
    params: { b, m, r, u1, A, C },
    prompt: 'Parece cuadrática. Llamá <var>u</var> a la potencia y resolvela como tal.',
    enunciado: `<span class="m">${b}<sup>2x</sup>${signoA}·${b}<sup>x</sup>${signoC} = 0</span>`,
    incognita: 'x',
    formato: 'numero',
    decimales: null,
    respuesta: m,
    pasos: [
      { op: `<span class="m">u = ${b}<sup>x</sup> ⇒ ${b}<sup>2x</sup> = u<sup>2</sup></span>`,
        why: `Porque ${b}<sup>2x</sup> = (${b}<sup>x</sup>)<sup>2</sup>.` },
      { op: `<span class="m">u<sup>2</sup>${signoA}u${signoC} = 0</span>`,
        why: 'Reemplazo. Ya no hay exponentes con incógnita: es una cuadrática común.' },
      { op: `<span class="m">u<sub>1</sub> = ${u1}&nbsp;&nbsp;&nbsp;u<sub>2</sub> = ${minus('-' + r)}</span>`,
        why: 'Resolvente o factoreo.' },
      { op: `<span class="m">u<sub>2</sub> = ${minus('-' + r)}</span> se descarta`, clase: 'check',
        why: `Una potencia de base positiva <strong>nunca</strong> da un resultado negativo. <span class="m">${b}<sup>x</sup></span> siempre es mayor que 0.` },
      { op: `<span class="m">${b}<sup>x</sup> = ${u1} = ${b}<sup>${m}</sup></span>`,
        why: 'Vuelvo a la variable original con la raíz que sí sirve.' },
      { op: `<span class="m">x = ${m}</span>`, clase: 'final', why: 'Bases iguales ⇒ exponentes iguales.' }
    ],
    trampas: [
      { v: -r, msg: `Tomaste la raíz <span class="m">u = ${minus('-' + r)}</span>. Esa hay que descartarla: <span class="m">${b}<sup>x</sup></span> es siempre positivo, así que nunca puede valer un número negativo.` },
      { v: u1, msg: `Ese es el valor de <var>u</var>, no de <var>x</var>. Falta el último paso: resolver <span class="m">${b}<sup>x</sup> = ${u1}</span>.` }
    ]
  };
}

/** b^x = N con N que no es potencia de b: hay que usar logaritmo. */
function genConLogaritmo() {
  const b = uno([2, 3, 5, 7]);
  let N = ent(3, 60);
  const esPotencia = Number.isInteger(Math.round(Math.log(N) / Math.log(b) * 1e6) / 1e6)
    && Math.abs(b ** Math.round(Math.log(N) / Math.log(b)) - N) < 1e-9;
  if (esPotencia) return genConLogaritmo();

  const x = Math.log(N) / Math.log(b);

  return {
    tipo: 'exp-log',
    params: { b, N, x },
    prompt: 'Acá no se pueden igualar las bases. Redondeá a 2 decimales.',
    enunciado: `<span class="m">${b}<sup>x</sup> = ${N}</span>`,
    incognita: 'x',
    formato: 'numero',
    decimales: 2,
    respuesta: x,
    pasos: [
      { op: `<span class="m">${b}<sup>x</sup> = ${N}</span>`,
        why: `${N} no es potencia de ${b}. No hay truco algebraico que sirva.` },
      { op: `<span class="m">x = log<sub>${b}</sub> ${N}</span>`,
        why: 'Esta es la razón de existir del logaritmo: bajar la incógnita del exponente.' },
      { op: `<span class="m">x = <span class="frac"><span>log ${N}</span><span>log ${b}</span></span> = <span class="frac"><span>${num(Math.log10(N), 4)}</span><span>${num(Math.log10(b), 4)}</span></span></span>`,
        why: 'Cambio de base, para poder usar la calculadora. Con <b>ln</b> da lo mismo.' },
      { op: `<span class="m">x ≈ ${num(x, 2)}</span>`, clase: 'final',
        why: `Comprobación: ${b}<sup>${num(x, 2)}</sup> ≈ ${num(b ** Math.round(x * 100) / 100, 2)} ✔` }
    ],
    trampas: [
      { v: N / b, msg: 'Dividiste el número por la base. El exponente no se despeja dividiendo: se despeja con logaritmo.' },
      { v: Math.log10(N), msg: `Calculaste <span class="m">log ${N}</span> en base 10, pero la base de la potencia es ${b}. Falta dividir por <span class="m">log ${b}</span>.` },
      { v: Math.log(N) / Math.log(b) * -1, msg: 'Revisá el signo: el resultado tiene que ser positivo porque ' + N + ' > 1.' }
    ]
  };
}

/* ============================================================
   LOGARITMOS
   ============================================================ */

/** log_B A aplicando sólo la definición. Incluye bases fraccionarias y con raíz. */
function genDefinicion() {
  const c = uno([2, 3, 5]);
  const k = uno([1, 1, 1, 2, 3, 4]);      // base = c^k (k>1 da respuesta fraccionaria)
  const j = sinCero(-4, 4);               // argumento = c^j
  const invertida = Math.random() < 0.25; // base recíproca

  const baseVal = invertida ? 1 / c ** k : c ** k;
  const argVal = c ** j;
  if (c ** k > 100 || argVal > 2000 || argVal < 1 / 2000) return genDefinicion();

  const resp = (invertida ? -j : j) / k;

  const baseTxt = invertida ? `<span class="frac"><span>1</span><span>${c ** k}</span></span>` : String(c ** k);
  const argTxt = niceHTML(argVal);

  return {
    tipo: 'log-def',
    params: { c, k, j, invertida, baseVal, argVal, resp },
    prompt: 'Preguntate: ¿a qué exponente hay que elevar la base para llegar al argumento?',
    enunciado: `<span class="m">log<sub>${baseTxt}</sub> ${argTxt} = </span>`,
    incognita: '',
    formato: 'numero',
    decimales: null,
    respuesta: resp,
    pasos: [
      { op: `<span class="m">log<sub>${baseTxt}</sub> ${argTxt} = x</span>`,
        why: 'Escribo el logaritmo como pregunta.' },
      { op: `<span class="m">(${baseTxt})<sup>x</sup> = ${argTxt}</span>`,
        why: 'Aplico la definición: base elevada al resultado = argumento.' },
      { op: `<span class="m">${invertida ? `${c}<sup>${minus('-' + k)}x</sup>` : `${c}<sup>${k}x</sup>`} = ${c}<sup>${j}</sup></span>`,
        why: `Escribo todo en base ${c}${invertida ? '. Una base fraccionaria es la base con exponente negativo.' : '.'}` },
      { op: `<span class="m">${invertida ? minus('-') : ''}${k}x = ${j}</span>`, why: 'Bases iguales ⇒ exponentes iguales.' },
      { op: `<span class="m">x = ${nice(resp)}</span>`, clase: 'final',
        why: resp < 0 ? 'Da negativo, y está bien: eso pasa cuando el argumento es menor que 1 (o la base es fraccionaria).' : 'Listo.' }
    ],
    trampas: [
      { v: -resp, msg: 'El signo está al revés. Fijate: si el argumento es menor que 1 con base mayor que 1, el exponente tiene que ser negativo (y viceversa).' },
      k > 1 && { v: k / (invertida ? -j : j), msg: 'Diste vuelta la fracción. El exponente que buscás es el del argumento dividido por el de la base, en ese orden.' },
      k > 1 && { v: j, msg: `La base no es ${c}, es ${c}<sup>${k}</sup>. Cada paso de la base vale ${k} pasos, así que hay que dividir por ${k}.` },
      invertida && { v: j, msg: `La base es <span class="m"><span class="frac"><span>1</span><span>${c ** k}</span></span></span>, que es ${c}<sup>${minus('-' + k)}</sup>. Ese exponente negativo te da vuelta el signo del resultado.` }
    ].filter(Boolean)
  };
}

/** Aplicar propiedades sabiendo log_b x y log_b y. */
function genPropiedades() {
  const X = ent(10, 45) / 10;
  const Y = ent(10, 45) / 10;
  const m = ent(2, 3);
  const n = ent(1, 2);
  const forma = uno(['prod', 'coc', 'raiz']);

  let enunciado, resp, pasos, trampas;

  if (forma === 'prod') {
    resp = m * X + n * Y;
    enunciado = `<span class="m">log<sub>b</sub>(x<sup>${m}</sup> · y<sup>${n}</sup>)</span>`;
    pasos = [
      { op: `<span class="m">log<sub>b</sub>(x<sup>${m}</sup> · y<sup>${n}</sup>)</span>`, why: 'Adentro hay un producto ⇒ afuera queda una suma.' },
      { op: `<span class="m">= log<sub>b</sub>x<sup>${m}</sup> + log<sub>b</sub>y<sup>${n}</sup></span>`, why: 'Propiedad del producto.' },
      { op: `<span class="m">= ${m}·log<sub>b</sub>x + ${n}·log<sub>b</sub>y</span>`, why: 'Los exponentes bajan al frente.' },
      { op: `<span class="m">= ${m}·(${num(X)}) + ${n}·(${num(Y)})</span>`, why: 'Recién ahora reemplazo los datos.' },
      { op: `<span class="m">= ${num(resp, 2)}</span>`, clase: 'final', why: 'Nunca hizo falta saber cuánto valen x, y ni b.' }
    ];
    trampas = [
      { v: X + Y, msg: 'Separaste bien el producto en suma, pero te olvidaste de bajar los exponentes al frente.' },
      { v: m * X - n * Y, msg: 'Adentro hay un producto, no un cociente: la propiedad da <strong>suma</strong>, no resta.' },
      { v: m * n * X * Y, msg: 'El logaritmo de un producto es la <em>suma</em> de los logaritmos, no el producto.' }
    ];
  } else if (forma === 'coc') {
    resp = m * X - n * Y;
    enunciado = `<span class="m">log<sub>b</sub><span class="frac"><span>x<sup>${m}</sup></span><span>y<sup>${n}</sup></span></span></span>`;
    pasos = [
      { op: `<span class="m">log<sub>b</sub>(x<sup>${m}</sup> : y<sup>${n}</sup>)</span>`, why: 'Adentro hay un cociente ⇒ afuera queda una resta.' },
      { op: `<span class="m">= log<sub>b</sub>x<sup>${m}</sup> ${minus('-')} log<sub>b</sub>y<sup>${n}</sup></span>`, why: 'Propiedad del cociente.' },
      { op: `<span class="m">= ${m}·log<sub>b</sub>x ${minus('-')} ${n}·log<sub>b</sub>y</span>`, why: 'Los exponentes bajan al frente.' },
      { op: `<span class="m">= ${m}·(${num(X)}) ${minus('-')} ${n}·(${num(Y)})</span>`, why: 'Reemplazo.' },
      { op: `<span class="m">= ${num(resp, 2)}</span>`, clase: 'final', why: 'Puede dar negativo y está perfecto.' }
    ];
    trampas = [
      { v: X - Y, msg: 'Separaste bien el cociente en resta, pero faltó bajar los exponentes al frente.' },
      { v: m * X + n * Y, msg: 'Adentro hay una división: la propiedad da <strong>resta</strong>, no suma.' },
      { v: (m * X) / (n * Y), msg: 'El logaritmo de un cociente es la <em>resta</em> de los logaritmos, no el cociente.' }
    ];
  } else {
    const r = ent(2, 3);
    resp = (m * X + Y) / r;
    enunciado = `<span class="m">log<sub>b</sub> <sup>${r}</sup><span class="rad">√<span style="white-space:nowrap">x<sup>${m}</sup>·y</span></span></span>`;
    pasos = [
      { op: `<span class="m">log<sub>b</sub> <sup>${r}</sup><span class="rad">√(x<sup>${m}</sup>·y)</span></span>`, why: `Hay una raíz de índice ${r} envolviendo todo ⇒ se divide todo por ${r}.` },
      { op: `<span class="m">= <span class="frac"><span>1</span><span>${r}</span></span>·log<sub>b</sub>(x<sup>${m}</sup>·y)</span>`, why: 'Propiedad de la raíz. Siempre se resuelve de afuera hacia adentro.' },
      { op: `<span class="m">= <span class="frac"><span>1</span><span>${r}</span></span>·(${m}·log<sub>b</sub>x + log<sub>b</sub>y)</span>`, why: 'Adentro había producto ⇒ suma, y el exponente baja.' },
      { op: `<span class="m">= <span class="frac"><span>1</span><span>${r}</span></span>·(${m}·${num(X)} + ${num(Y)})</span>`, why: 'Reemplazo.' },
      { op: `<span class="m">= ${num(resp, 2)}</span>`, clase: 'final', why: 'Orden: raíz → producto → potencias → números.' }
    ];
    trampas = [
      { v: m * X + Y, msg: `Resolviste lo de adentro pero te olvidaste de dividir por el índice de la raíz (${r}).` },
      { v: (X + Y) / r, msg: 'Dividiste bien por el índice, pero faltó bajar el exponente de la <var>x</var>.' }
    ];
  }

  return {
    tipo: 'log-prop',
    params: { X, Y, m, n, forma, resp },
    prompt: `Sabiendo que <span class="m">log<sub>b</sub>x = ${num(X)}</span> y <span class="m">log<sub>b</sub>y = ${num(Y)}</span>, calculá. Redondeá a 2 decimales.`,
    enunciado,
    incognita: '',
    formato: 'numero',
    decimales: 2,
    respuesta: resp,
    pasos,
    trampas
  };
}

/** log(x+a) + log x = log(x+c). Una raíz es válida y la otra hay que descartarla. */
function genEcuacionLog() {
  const r = ent(1, 6);            // raíz válida
  const s = -ent(1, 6);           // raíz a descartar
  const a = 1 - r - s;
  const c = -r * s;
  if (a === 0) return genEcuacionLog();

  const aTxt = a > 0 ? `x + ${a}` : `x ${minus('-')} ${Math.abs(a)}`;

  return {
    tipo: 'log-ec',
    params: { r, s, a, c },
    prompt: 'Juntá todo en un solo logaritmo por lado. Y acordate de verificar.',
    enunciado: `<span class="m">log(${aTxt}) + log x = log(x + ${c})</span>`,
    incognita: 'x',
    formato: 'numero',
    decimales: null,
    respuesta: r,
    pasos: [
      { op: `<span class="m">log(${aTxt}) + log x = log(x + ${c})</span>`, why: 'Suma de logaritmos a la izquierda ⇒ producto adentro.' },
      { op: `<span class="m">log[(${aTxt})·x] = log(x + ${c})</span>`, why: 'Ya hay un solo logaritmo de cada lado.' },
      { op: `<span class="m">(${aTxt})·x = x + ${c}</span>`, why: 'Mismos logaritmos ⇒ mismos argumentos. Se caen.' },
      { op: `<span class="m">x<sup>2</sup> ${a - 1 >= 0 ? '+ ' + (a - 1) : minus('-') + ' ' + Math.abs(a - 1)}x ${minus('-')} ${c} = 0</span>`, why: 'Paso todo a un lado: queda una cuadrática.' },
      { op: `<span class="m">x<sub>1</sub> = ${r}&nbsp;&nbsp;&nbsp;x<sub>2</sub> = ${minus(String(s))}</span>`, why: 'Dos candidatos. Todavía no terminaste.' },
      { op: `<span class="m">x = ${minus(String(s))} ⇒ log(${minus(String(s))}) ✘</span>`, clase: 'check',
        why: 'No existe el logaritmo de un número negativo. Esta raíz se descarta.' },
      { op: `<span class="m">x = ${r}</span>`, clase: 'final',
        why: `Verificación: log(${r + a}) + log(${r}) = log(${r * (r + a)}) y ${r} + ${c} = ${r + c} ✔` }
    ],
    trampas: [
      { v: s, msg: `Esa raíz sale de la cuadrática, pero al reemplazarla te queda <span class="m">log(${minus(String(s))})</span>, que no existe. Por eso hay que verificar siempre: se descarta.` },
      c !== r && { v: c, msg: 'Ese es el término independiente del enunciado, no la solución. Falta resolver la cuadrática.' }
    ].filter(Boolean)
  };
}

/** log_b(m·x + n) = e. Se resuelve aplicando la definición. */
function genEcuacionDef() {
  const b = uno([2, 3, 5, 10]);
  const e = ent(1, b === 10 ? 3 : b === 2 ? 5 : 3);
  const m = ent(1, 4);
  const x = ent(1, 12);
  const n = b ** e - m * x;
  const nTxt = n >= 0 ? `+ ${n}` : `${minus('-')} ${Math.abs(n)}`;
  const mTxt = m === 1 ? 'x' : `${m}x`;
  const logTxt = b === 10 ? 'log' : `log<sub>${b}</sub>`;

  return {
    tipo: 'log-ec-def',
    params: { b, e, m, n, x },
    prompt: 'Del lado derecho hay un número pelado, no un logaritmo. Usá la definición.',
    enunciado: `<span class="m">${logTxt}(${mTxt} ${nTxt}) = ${e}</span>`,
    incognita: 'x',
    formato: 'numero',
    decimales: null,
    respuesta: x,
    pasos: [
      { op: `<span class="m">${logTxt}(${mTxt} ${nTxt}) = ${e}</span>`, why: 'A la derecha no hay logaritmo: no se pueden "cancelar".' },
      { op: `<span class="m">${b}<sup>${e}</sup> = ${mTxt} ${nTxt}</span>`, why: 'Definición: base elevada al resultado = argumento.' },
      { op: `<span class="m">${b ** e} = ${mTxt} ${nTxt}</span>`, why: `${b}<sup>${e}</sup> = ${b ** e}.` },
      { op: `<span class="m">${mTxt} = ${b ** e - n}</span>`, why: 'Paso el término independiente.' },
      { op: `<span class="m">x = ${x}</span>`, clase: 'final',
        why: `Verificación: ${logTxt}(${m}·${x} ${nTxt}) = ${logTxt}(${b ** e}) = ${e} ✔` }
    ],
    trampas: [
      b ** e !== x && { v: b ** e, msg: 'Ese es el valor del <em>argumento</em>, no de la <var>x</var>. Falta despejar lo que está adentro del paréntesis.' },
      e !== x && { v: e, msg: 'Ese es el resultado del logaritmo, que ya te lo daban. Lo que hay que encontrar es la <var>x</var> de adentro.' },
      { v: (b ** e + n) / m, msg: 'Revisá el signo del término independiente al pasarlo del otro lado.' }
    ].filter(Boolean)
  };
}

/* ============================================================
   GRÁFICOS · leer la fórmula
   ============================================================ */

function funcionAlAzar() {
  const a = uno([2, 3, 4, 5, 0.5, 0.25]);
  const k = uno([1, 1, 2, 3, 5, -1, -2, -3]);
  const b = ent(-2, 2);
  const c = sinCero(-4, 4);
  return { a, k, b, c };
}

function fnHTML({ a, k, b, c }) {
  return `<span class="m">f(x) = ${coef(k)}${baseLabel(a)}<sup>${shiftExp(b)}</sup>${addend(c)}</span>`;
}

/** Identificar la asíntota horizontal: siempre es el término independiente. */
function genAsintota() {
  const f = funcionAlAzar();
  return {
    tipo: 'graf-asintota',
    params: { ...f },
    prompt: 'Indicá el valor de <var>y</var> de la asíntota horizontal.',
    enunciado: fnHTML(f),
    incognita: 'y',
    formato: 'numero',
    decimales: null,
    respuesta: f.c,
    pasos: [
      { op: fnHTML(f), why: 'La asíntota sale de un solo número de la fórmula.' },
      { op: `<span class="m">y = c</span>`, why: 'Siempre es el término independiente: el que está sumando afuera de la potencia.' },
      { op: `<span class="m">y = ${minus(String(f.c))}</span>`, clase: 'final',
        why: 'Ni la base, ni el coeficiente, ni el corrimiento horizontal la mueven.' }
    ],
    trampas: [
      { v: 0, msg: 'La asíntota es <span class="m">y = 0</span> sólo cuando no hay término sumando afuera de la potencia. Acá sí lo hay, y la corre.' },
      f.b !== f.c && { v: f.b, msg: 'Ese es el corrimiento <em>horizontal</em>, el que está dentro del exponente. La asíntota la mueve el que está afuera.' },
      f.k !== f.c && { v: f.k, msg: 'Ese es el coeficiente: estira la curva y decide para qué lado abre, pero no mueve la asíntota.' }
    ].filter(Boolean)
  };
}

/** Ordenada al origen: evaluar en x = 0. */
function genOrdenada() {
  const f = funcionAlAzar();
  const resp = f.k * f.a ** (0 - f.b) + f.c;
  return {
    tipo: 'graf-ordenada',
    params: { ...f },
    prompt: 'Calculá la ordenada al origen, o sea <span class="m">f(0)</span>.',
    enunciado: fnHTML(f),
    incognita: 'f(0)',
    formato: 'numero',
    decimales: null,
    respuesta: resp,
    pasos: [
      { op: `<span class="m">f(0) = ${coef(f.k)}${baseLabel(f.a)}<sup>0${f.b < 0 ? '+' + Math.abs(f.b) : f.b > 0 ? minus('-') + f.b : ''}</sup>${addend(f.c)}</span>`,
        why: 'Reemplazo x por 0. Nada más.' },
      { op: `<span class="m">= ${coef(f.k)}${niceHTML(f.a ** -f.b)}${addend(f.c)}</span>`,
        why: f.b === 0 ? 'Cualquier base elevada a 0 da 1.' : `${baseLabel(f.a)}<sup>${minus(String(-f.b))}</sup> = ${nice(f.a ** -f.b)}.` },
      { op: `<span class="m">f(0) = ${nice(resp)}</span>`, clase: 'final',
        why: 'Es el punto donde la curva cruza el eje de ordenadas.' }
    ],
    trampas: [
      f.b !== 0 && { v: f.k + f.c, msg: 'Tomaste el coeficiente tal cual, pero el corrimiento horizontal cambia el valor de la potencia en x = 0.' },
      { v: f.c, msg: 'Ese es el valor de la asíntota, no el de la ordenada al origen. La curva nunca llega a tocar la asíntota.' },
      f.b !== 0 && { v: f.k * f.a ** f.b + f.c, msg: 'Cuidado con el signo del corrimiento: el exponente en x = 0 es <span class="m">0 − b</span>, o sea <span class="m">−b</span>.' }
    ].filter(Boolean)
  };
}

/** Conjunto imagen: depende del signo del coeficiente. */
function genImagen() {
  const f = funcionAlAzar();
  const cTxt = minus(String(f.c));
  const correcta = f.k > 0 ? `(${cTxt} ; +∞)` : `(${minus('-')}∞ ; ${cTxt})`;

  const opciones = [
    { html: `<span class="m">(${cTxt} ; +∞)</span>`, ok: f.k > 0 },
    { html: `<span class="m">(${minus('-')}∞ ; ${cTxt})</span>`, ok: f.k < 0 },
    { html: `<span class="m">ℝ</span>`, ok: false },
    { html: `<span class="m">(0 ; +∞)</span>`, ok: false }
  ].sort(() => Math.random() - 0.5);

  return {
    tipo: 'graf-imagen',
    params: { ...f },
    prompt: 'Elegí el conjunto imagen.',
    enunciado: fnHTML(f),
    incognita: 'Im',
    formato: 'opcion',
    decimales: null,
    respuesta: correcta,
    opciones,
    pasos: [
      { op: `<span class="m">asíntota: y = ${cTxt}</span>`, why: 'La imagen siempre arranca en la asíntota.' },
      { op: `<span class="m">k = ${minus(String(f.k))}</span> ⇒ ${f.k > 0 ? 'positivo' : 'negativo'}`,
        why: f.k > 0 ? 'Con k positivo la curva vive por <strong>arriba</strong> de la asíntota.' : 'Con k negativo la curva se espeja y vive por <strong>abajo</strong> de la asíntota.' },
      { op: `<span class="m">Im = ${correcta}</span>`, clase: 'final',
        why: 'El dominio en cambio es siempre ℝ: una exponencial acepta cualquier x.' }
    ],
    trampas: []
  };
}

/* ============================================================
   Catálogo
   ============================================================ */

export const TIPOS = [
  { id: 'exp-bases',     nombre: 'Igualar bases',            grupo: 'exponenciales', modulo: 'ecuaciones-exp', gen: genIgualarBases },
  { id: 'exp-coef',      nombre: 'Con coeficiente',          grupo: 'exponenciales', modulo: 'ecuaciones-exp', gen: genCoeficiente },
  { id: 'exp-factor',    nombre: 'Factor común',             grupo: 'exponenciales', modulo: 'ecuaciones-exp', gen: genFactorComun },
  { id: 'exp-cambio',    nombre: 'Cambio de variable',       grupo: 'exponenciales', modulo: 'ecuaciones-exp', gen: genCambioVariable },
  { id: 'exp-log',       nombre: 'Sin base común',           grupo: 'exponenciales', modulo: 'ecuaciones-exp', gen: genConLogaritmo },

  { id: 'log-def',       nombre: 'Definición',               grupo: 'logaritmos',    modulo: 'logaritmo',      gen: genDefinicion },
  { id: 'log-prop',      nombre: 'Propiedades',              grupo: 'logaritmos',    modulo: 'propiedades',    gen: genPropiedades },
  { id: 'log-ec',        nombre: 'Ecuación logarítmica',     grupo: 'logaritmos',    modulo: 'ecuaciones-log', gen: genEcuacionLog },
  { id: 'log-ec-def',    nombre: 'Ecuación por definición',  grupo: 'logaritmos',    modulo: 'ecuaciones-log', gen: genEcuacionDef },

  { id: 'graf-asintota', nombre: 'Asíntota horizontal',      grupo: 'graficos',      modulo: 'anatomia',       gen: genAsintota },
  { id: 'graf-ordenada', nombre: 'Ordenada al origen',       grupo: 'graficos',      modulo: 'anatomia',       gen: genOrdenada },
  { id: 'graf-imagen',   nombre: 'Conjunto imagen',          grupo: 'graficos',      modulo: 'anatomia',       gen: genImagen }
];

export const GRUPOS = [
  { id: 'exponenciales', nombre: 'Ecuaciones exponenciales' },
  { id: 'logaritmos',    nombre: 'Logaritmos' },
  { id: 'graficos',      nombre: 'Leer la fórmula' }
];

const porId = Object.fromEntries(TIPOS.map(t => [t.id, t]));

/** Genera un ejercicio de un tipo concreto. */
export function generar(tipoId) {
  const t = porId[tipoId];
  if (!t) throw new Error(`Tipo desconocido: ${tipoId}`);
  const ej = t.gen();
  ej.tipoNombre = t.nombre;
  return ej;
}

/** Elige un tipo al azar entre los habilitados, evitando repetir el anterior. */
export function elegirTipo(habilitados, anterior = null) {
  const pool = habilitados.length ? habilitados : TIPOS.map(t => t.id);
  if (pool.length > 1 && anterior) {
    const otros = pool.filter(id => id !== anterior);
    return uno(otros);
  }
  return uno(pool);
}

export { porId as TIPOS_POR_ID };
