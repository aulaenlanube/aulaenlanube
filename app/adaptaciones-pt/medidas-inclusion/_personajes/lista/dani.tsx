/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Dani: 27 años, el bromista del grupo, puro nervio. Piel morena cálida con brillo en pómulos y nariz,
// RIZOS negro-violáceos en racimos de tirabuzones (cada uno con su muelle: rebotan con retraso y a
// destiempo), cejas gruesas muy expresivas, sonrisa enorme con hoyuelos y barba de tres días.
// Sudadera naranja con capucha (cordones con remates metálicos, bolsillo canguro, puños y bajo
// acanalados, parche de carita que guiña), mangas remangadas con pulsera de hilo y reloj, cascos
// verde menta al cuello con su cable, vaqueros con costuras y el bajo vuelto, y zapatillas altas de
// baloncesto verdes con suela gorda y franja.
// Es el MISMO esqueleto que el humano de serie (persona.tsx + rigs.tsx): pies en (0, 0), hombros en
// (±94, −522), manos en reposo en (±112, −285), brazo de 258 px, cara en (0, −680), ojos en
// (±36, −685), boca en −623, coronilla en −820. Entiende los mismos `extra` (sentado, balancea,
// teclea, rasca, asiente, ondea, rubor, sudor, cejas, parpado, boca, ojos, manoIzq/manoDer y
// mIx/mIy/mDx/mDy con IK) y los gags de serie con sus nombres, reinventados, y los suyos.
// x positiva = el lado de la mano derecha (manoDer).
import React from 'react';
import {random, useCurrentFrame} from '../remotion';
import {POSE_P, bocaHabla, oscurece, aclara, type Expresion, type Ficha, type Gesto, type PoseP, type PropsPersonaje} from '../nucleo';
import {F} from '../tema';

export const FICHA: Ficha = {
  nombre: 'Dani',
  alto: 830,
  ancho: 346,
  extras: {
    sentado: 'true: sentado (piernas colgando; con balancea: número 0..1, las balancea)',
    balancea: '0..1: balancea las piernas (sentado)',
    teclea: '0..1: teclea en el móvil (con manoDer: "movil")',
    manoIzq: 'abierta|puño|pulgar|saluda|movil|helado|dedo|saco',
    manoDer: 'ídem',
    mDx: 'px locales: dónde va la mano derecha (y mDy, mIx, mIy; hombros en ±94, −522; pies en 0, 0); la mano llega justo ahí (IK)',
    rasca: '0..1: se rasca la cabeza (mano izquierda)',
    asiente: '0..1: asiente',
    ondea: '0..1: agita la mano del saludo',
    rubor: '0..1: se sonroja (mejillas encendidas con rayitas)',
    sudor: '0..1: suda (gotas en las sienes)',
    cejas: 'número: altura de las cejas (−1 bajas … 1 arriba)',
    parpado: '0..1: párpados caídos',
    boca: "sonrisa|abierta|risa|o|plana|mueca|lengua|habla|bostezo|grande|tiembla|silba|dientes",
    ojos: 'normal|feliz|sorpresa|cerrados|apretados|espiral|guiño',
    cascos: '0..1: se pone los cascos (0 al cuello, 1 en las orejas)',
    gag: 'nombre de un gag de FICHA.gags para dispararlo',
  },
  gags: {
    // los comunes, a su manera
    estornudo: {descripcion: 'a… a… ¡ACHÍS!: estornudo con rociada que lo lanza hacia atrás de un bote, los rizos de punta y los cascos le saltan del cuello a la cabeza, torcidos; se los mira, se los baja al cuello y guiña', dur: 76, pico: 29},
    baile: {descripcion: '«running man» con las rodillas bien altas y los puños al ritmo entre notas, un giro completo con estela y pose final de puntillas con el dedo al cielo, sonrisa ladeada y destello', dur: 92, pico: 21},
    aplauso: {descripcion: 'aplaude a lo loco con chispitas en cada palmada, silba con dos dedos (fiu-fiuu) con el puño en alto y remata con una palmada enorme por encima de la cabeza que revienta en confeti', dur: 74, pico: 50},
    reverencia: {descripcion: 'reverencia de showman: floritura con la mano en molinillo, un brazo abierto y el pie atrás, se dobla con los rizos colgando hacia delante, sube de un bote y guiña con el pulgar y destello', dur: 84, pico: 34},
    bostezo: {descripcion: 'se estira de puntillas y bosteza enorme con lagrimita; al bajar los brazos hace «el truco del bostezo»: deja el brazo extendido por encima de un hombro imaginario y silba mirando a otro lado', dur: 96, pico: 25},
    agobio: {descripcion: 'demasiada información: manos a los rizos, que se le encrespan, ojos en espiral, humo por las orejas y un círculo de «cargando…» sobre la cabeza; se sacude como un perro mojado (los rizos vuelan) y resopla con sonrisa', dur: 86, pico: 34},
    // los del humano de serie, reinventados
    movil: {descripcion: 'el móvil se le escurre como una pastilla de jabón (¡flup!, pompas), hace malabares con él, lo caza con la zapatilla, le da dos toques como a un balón y se lo sube a la mano; pose chula y guiño', dur: 114, pico: 64},
    tropiezo: {descripcion: 'tropieza con los brazos como aspas, sale volando en voltereta y aterriza… de cabeza: se marca un giro de breakdance con las piernas en V y estela de colores, sale de otra voltereta y remata con los brazos cruzados, como si lo hubiera hecho queriendo', dur: 112, pico: 44},
    idea: {descripcion: 'piensa (…), chasquea los dedos: ¡CHAS!, estalla confeti, aparece la bombilla y se enciende tan fuerte que la luz lo baña todo y se le ponen los rizos de punta, electrizados; luego le caen con rebote', dur: 92, pico: 37},
    // los suyos
    magia: {descripcion: '«nada por aquí…»: se saca de la manga una ristra infinita de pañuelos de colores; tira, tira (se hace un montón en el suelo, suda)… y ¡PUF!, sale una paloma que da una vuelta y se le posa en los rizos; él la mira bizco y hace ¡ta-chán!', dur: 146, pico: 124},
    beatbox: {descripcion: 'se pone los cascos y hace beatbox con el puño de micro: BUM-TSS-KA con anillos de ondas de colores saliendo de la boca, baldosas del suelo que se iluminan al compás, cabeceo y rizos botando; en el ¡drop! salta y se enciende todo', dur: 130, pico: 72},
    chiste: {descripcion: 'cuenta un chiste en confidencia, remata con el dedo arriba (¡ba-dum-tss!) y se ríe él solo: se dobla, se da palmadas en la rodilla con lagrimones que saltan y JA JA JA, acaba en el suelo pataleando, se levanta de un salto y se recompone muy serio… hasta que se le escapa una risita', dur: 146, pico: 47},
  },
  muestras: {
    sentado: {extra: {sentado: true, balancea: 1}},
    'sentado tecleando': {extra: {sentado: true, manoDer: 'movil', mDx: 60, mDy: -440, teclea: 1}, miraX: 0.3, miraY: 0.9},
    'teclea de pie': {extra: {teclea: 1, manoDer: 'movil', mDx: 72, mDy: -440}, miraX: 0.3, miraY: 0.9},
    'sentado con helado': {extra: {sentado: true, balancea: 1, manoDer: 'helado', mDx: 120, mDy: -500, boca: 'lengua'}, miraX: 0.5, miraY: 0.3},
    'con un saco': {extra: {manoDer: 'saco', mDx: 150, mDy: -330}, expresion: 'orgullo'},
    'mano a un punto (mIx −250, mIy −650)': {extra: {mIx: -250, mIy: -650, manoIzq: 'dedo'}, miraX: -0.8, miraY: -0.4},
    'se rasca': {extra: {rasca: 1, mIx: -104, mIy: -738, manoIzq: 'abierta'}, expresion: 'duda', miraY: -0.6},
    'cascos puestos': {extra: {cascos: 1}, expresion: 'risa'},
    sonrojado: {extra: {rubor: 1}, miraX: -0.7, miraY: 0.6},
    sudando: {extra: {sudor: 1}, expresion: 'miedo'},
  },
};

// ─────────────────────────── paleta ───────────────────────────
const PIEL = '#c98a62';
const PIEL_S = '#a86c47';
const PIEL_O = oscurece(PIEL, 0.66);
const PIEL_C = aclara(PIEL, 0.3);
const MOFLETE = '#e0674f';
const PELO = '#1d0f2a';
const PELO_M = '#2c1842';
const PELO_C = '#46286a';
const PELO_B = '#9a7ad8';
const IRIS = '#6a3a1a';
const IRIS_C = '#9a5a2a';
const TINTA = '#23103f';
const BOCA = '#4a1626';
const LENGUA = '#ff7b8a';
const DIENTE = '#fbf8ff';
const NARANJA = '#ff8a3d';
const NARANJA_S = '#d4621c';
const NARANJA_O = oscurece(NARANJA_S, 0.78);
const NARANJA_C = aclara(NARANJA, 0.35);
const VAQUERO = '#27327a';
const VAQUERO_S = '#1c2560';
const VAQUERO_C = aclara(VAQUERO, 0.22);
const HILO = '#f0b04a';
const MENTA = '#2ef0a4';
const MENTA_S = oscurece(MENTA, 0.7);
const MENTA_C = aclara(MENTA, 0.45);
const ALMOHADILLA = '#2e1f55';
const BLANCO = '#f7f5ff';
const BLANCO_S = '#c4bde2';
const METAL = '#e4e8f4';
const METAL_S = '#98a0bd';
const AMARILLO = '#ffd23f';
const AMARILLO_S = oscurece(AMARILLO);
const ROJO = '#ff3b4e';
const ROSA = '#ff7ac6';
const CIAN = '#59e1ff';
const VERDE = '#7ee85f';
const LILA = '#b592ff';
const VIOLETA = '#7b4dff';
const GOTA = '#9fe8ff';
const CONFETI = [AMARILLO, ROSA, CIAN, VERDE, NARANJA, LILA, ROJO, MENTA];

// ─────────────────────────── medidas (las del humano de serie) ───────────────────────────
const HIP_Y = -330;
const SH_X = 94;
const SH_Y = -522;
const BRAZO_A = 132;
const BRAZO_B = 126;
const PIERNA = 149;
const HY = -680; // centro de la cara
const CUELLO = -584; // pivote de la cabeza

// ─────────────────────────── utilidades ───────────────────────────
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const lin = (k: number, a: number, b: number) => cl((k - a) / (b - a));
/** 0→1 suave entre a y b. */
const seg = (k: number, a: number, b: number) => {
  const t = lin(k, a, b);
  return t * t * (3 - 2 * t);
};
/** 0→1→0 entre a y b. */
const ventana = (k: number, a: number, b: number) => (k <= a || k >= b ? 0 : Math.sin(Math.PI * lin(k, a, b)));
/** Avance 0..1 de un efecto entre dos fotogramas (−1 fuera). */
const tramo = (k: number, a: number, b: number) => (k >= a && k < b ? (k - a) / (b - a) : -1);
type Punto = [number, number, ('o' | 'i' | 'r')?];
/** Claves [fotograma, valor, curva?]: 'o' sale rápido y frena, 'i' arranca lento y acelera, 'r' se pasa y vuelve. */
const kf = (k: number, pts: Punto[]) => {
  if (k <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1, c] = pts[i];
    if (k <= t1) {
      const [t0, v0] = pts[i - 1];
      const u = cl((k - t0) / Math.max(1e-6, t1 - t0));
      const e = c === 'o' ? 1 - (1 - u) ** 3 : c === 'i' ? u * u * u : c === 'r' ? 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2 : u * u * (3 - 2 * u);
      return v0 + (v1 - v0) * e;
    }
  }
  return pts[pts.length - 1][1];
};
const rnd = (s: string) => random(`dani-${s}`);

/** Cinemática inversa de dos huesos: el codo (o la rodilla) sale hacia fuera. */
const ik = (sx: number, sy: number, tx: number, ty: number, a: number, b: number, lado: number, pesoAbajo = 0.35) => {
  let dx = tx - sx;
  let dy = ty - sy;
  let d = Math.hypot(dx, dy) || 1;
  const max = a + b - 0.5;
  if (d > max) {
    tx = sx + (dx / d) * max;
    ty = sy + (dy / d) * max;
    dx = tx - sx;
    dy = ty - sy;
    d = max;
  }
  d = Math.max(d, Math.abs(a - b) + 1);
  const base = Math.atan2(dy, dx);
  const A = Math.acos(cl((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  const e1 = [sx + a * Math.cos(base + A), sy + a * Math.sin(base + A)];
  const e2 = [sx + a * Math.cos(base - A), sy + a * Math.sin(base - A)];
  const nota = (e: number[]) => e[0] * lado + e[1] * pesoAbajo;
  const e = nota(e1) >= nota(e2) ? e1 : e2;
  return {ex: e[0], ey: e[1], hx: tx, hy: ty};
};

/** La parte de una elipse que queda por debajo de y = y0 (párpados sin clipPath). */
const debajo = (cx: number, cy: number, rx: number, ry: number, y0: number, fill: string) => {
  if (y0 >= cy + ry) return null;
  if (y0 <= cy - ry) return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} />;
  const d = rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
  return <path d={`M ${cx - d} ${y0} L ${cx + d} ${y0} A ${rx} ${ry} 0 ${y0 < cy ? 1 : 0} 1 ${cx - d} ${y0} Z`} fill={fill} />;
};
/** Estrella de n puntas. */
const estrellaD = (cx: number, cy: number, R: number, puntas = 5, dentro = 0.45) => {
  let d = '';
  for (let i = 0; i < puntas * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / puntas;
    const rr = i % 2 ? R * dentro : R;
    d += `${i ? 'L' : 'M'} ${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `;
  }
  return `${d}Z`;
};
/** Destello de cuatro puntas, de lados cóncavos. */
const chispaD = (cx: number, cy: number, t: number) =>
  `M ${cx} ${cy - t * 1.7} Q ${cx + t * 0.25} ${cy - t * 0.25} ${cx + t * 1.7} ${cy} Q ${cx + t * 0.25} ${cy + t * 0.25} ${cx} ${cy + t * 1.7} Q ${cx - t * 0.25} ${cy + t * 0.25} ${cx - t * 1.7} ${cy} Q ${cx - t * 0.25} ${cy - t * 0.25} ${cx} ${cy - t * 1.7} Z`;

// matrices afines [a b c d e f]: x' = a·x + c·y + e, y' = b·x + d·y + f
type M = [number, number, number, number, number, number];
const I: M = [1, 0, 0, 1, 0, 0];
const mul = (A: M, B: M): M => [
  A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1],
  A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3],
  A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5],
];
const tr = (x: number, y: number): M => [1, 0, 0, 1, x, y];
const sc = (x: number, y: number): M => [x, 0, 0, y, 0, 0];
const rot = (g: number, cx = 0, cy = 0): M => {
  const a = (g * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return mul(tr(cx, cy), mul([c, s, -s, c, 0, 0], tr(-cx, -cy)));
};
const ap = (m: M, x: number, y: number) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const mstr = (m: M) => `matrix(${m.map((v) => v.toFixed(4)).join(' ')})`;

/** Muelle amortiguado: cuánto se retrasa (y rebota) algo que cuelga, a partir de la señal del cuerpo
 *  en los últimos fotogramas (sig[j] = valor en f − j). w: rapidez; z: amortiguación. */
const muelle = (sig: number[], w: number, z: number) => {
  const wd = w * Math.sqrt(1 - z * z);
  let d = 0;
  for (let j = 0; j + 2 < sig.length; j++) {
    const a = sig[j] - 2 * sig[j + 1] + sig[j + 2];
    const t = j + 1;
    d -= a * Math.exp(-z * w * t) * Math.sin(wd * t) / wd;
  }
  return d;
};

// ─────────────────────────── la pose (la de persona.tsx, ampliada) ───────────────────────────
type Boca = 'sonrisa' | 'abierta' | 'risa' | 'o' | 'plana' | 'mueca' | 'lengua' | 'habla' | 'bostezo' | 'grande' | 'tiembla' | 'silba' | 'dientes'
  | 'sonrisota' | 'triste' | 'ladeada' | 'duda' | 'morros';
type Ojos = 'normal' | 'feliz' | 'sorpresa' | 'cerrados' | 'apretados' | 'espiral' | 'guiño';
type Mano = 'abierta' | 'puño' | 'pulgar' | 'saluda' | 'movil' | 'helado' | 'dedo' | 'saco' | 'pinza' | 'chasca' | 'tambor' | 'palma';

type Pose = {
  x: number; y: number; s: number; salto: number; inclina: number; cabeza: number; miraX: number; miraY: number;
  cejas: number; parpado: number; mIx: number; mIy: number; mDx: number; mDy: number;
  anda: number; balancea: number; teclea: number; ondea: number; rasca: number; asiente: number; rubor: number; sudor: number;
  habla: number; ceno: number; asim: number; ladea: number; mof: number; pupila: number; ojoG: number; mXE: number; mYE: number;
  tiembla: number; hombros: number; gesticula: number; cascos: number; giro: number;
  boca: Boca; bocaE: Boca; ojos: Ojos; manoIzq: Mano; manoDer: Mano; sentado: boolean;
  /** la expresión pedida por la escena (para que las manías no la pisen) */
  expr: Expresion;
};
const NUM: (keyof Pose)[] = ['x', 'y', 's', 'salto', 'inclina', 'cabeza', 'miraX', 'miraY', 'cejas', 'parpado', 'mIx', 'mIy', 'mDx', 'mDy',
  'anda', 'balancea', 'teclea', 'ondea', 'rasca', 'asiente', 'rubor', 'sudor', 'habla', 'ceno', 'asim', 'ladea', 'mof', 'pupila', 'ojoG',
  'mXE', 'mYE', 'tiembla', 'hombros', 'gesticula', 'cascos', 'giro'];

const POSE_BASE: Pose = {
  x: 0, y: 0, s: 1, salto: 0, inclina: 0, cabeza: 0, miraX: 0, miraY: 0, cejas: 0, parpado: 0,
  mIx: -112, mIy: -285, mDx: 112, mDy: -285, anda: 0, balancea: 0, teclea: 0, ondea: 0, rasca: 0, asiente: 0, rubor: 0, sudor: 0,
  habla: 0, ceno: 0, asim: 0, ladea: 0, mof: 0, pupila: 1, ojoG: 1, mXE: 0, mYE: 0, tiembla: 0, hombros: 0, gesticula: 0, cascos: 0, giro: 1,
  boca: 'sonrisa', bocaE: 'sonrisa', ojos: 'normal', manoIzq: 'abierta', manoDer: 'abierta', sentado: false, expr: 'neutra',
};

type Cara = {boca: Boca; ojos: Ojos; cejas: number; parpado: number; ceno: number; asim: number; ladea: number; mof: number; pupila: number; ojoG: number; mXE: number; mYE: number; tiembla: number};
const c0: Cara = {boca: 'plana', ojos: 'normal', cejas: 0, parpado: 0, ceno: 0, asim: 0, ladea: 0, mof: 0, pupila: 1, ojoG: 1, mXE: 0, mYE: 0, tiembla: 0};
// cejas: altura · ceno: + enfado, − pena · asim: sube la ceja derecha (x+) y baja la otra · mof: los mofletes suben al sonreír
const EXPR: Record<Expresion, Cara> = {
  neutra: {...c0, boca: 'plana', parpado: 0.12},
  feliz: {...c0, boca: 'sonrisota', cejas: 0.3, ladea: -3, mof: 0.6},
  risa: {...c0, boca: 'risa', ojos: 'feliz', cejas: 0.55, ladea: 6, mof: 1},
  sorpresa: {...c0, boca: 'o', ojos: 'sorpresa', cejas: 1.25, pupila: 0.8, ojoG: 1.12},
  piensa: {...c0, boca: 'mueca', cejas: 0.3, ceno: 0.2, asim: 1, parpado: 0.22, ladea: 7, mXE: 0.55, mYE: -0.7},
  duda: {...c0, boca: 'duda', cejas: 0.2, ceno: 0.45, asim: -1.3, ladea: 10, mXE: -0.35},
  triste: {...c0, boca: 'triste', cejas: -0.1, ceno: -1.25, parpado: 0.38, ladea: 5, pupila: 1.25, mYE: 0.45},
  orgullo: {...c0, boca: 'ladeada', cejas: 0.3, asim: 0.9, parpado: 0.48, ladea: -8, mof: 0.45},
  enfado: {...c0, boca: 'dientes', cejas: -0.75, ceno: 1.35, parpado: 0.25, pupila: 0.85},
  miedo: {...c0, boca: 'tiembla', ojos: 'sorpresa', cejas: 1.1, ceno: -1, pupila: 0.55, ojoG: 1.12, tiembla: 1},
};

// Coordenadas del humano: pies en (0, 0), hombros en y ≈ −522 y x ≈ ±94, brazo de ~258 px.
type Gest = {mIx: number; mIy: number; mDx: number; mDy: number; manoIzq: Mano; manoDer: Mano; ondea: number; rasca: number; hombros: number; gesticula: number};
const GESTO: Record<Gesto, Gest> = {
  reposo: {mIx: -112, mIy: -285, mDx: 112, mDy: -285, manoIzq: 'abierta', manoDer: 'abierta', ondea: 0, rasca: 0, hombros: 0, gesticula: 0},
  saluda: {mIx: -112, mIy: -285, mDx: 175, mDy: -700, manoIzq: 'abierta', manoDer: 'saluda', ondea: 1, rasca: 0, hombros: 0, gesticula: 0},
  senala: {mIx: -112, mIy: -285, mDx: 330, mDy: -560, manoIzq: 'abierta', manoDer: 'dedo', ondea: 0, rasca: 0, hombros: 0, gesticula: 0.3},
  pulgar: {mIx: -112, mIy: -285, mDx: 170, mDy: -470, manoIzq: 'abierta', manoDer: 'pulgar', ondea: 0, rasca: 0, hombros: 0, gesticula: 0},
  celebra: {mIx: -170, mIy: -760, mDx: 170, mDy: -760, manoIzq: 'puño', manoDer: 'puño', ondea: 0, rasca: 0, hombros: -6, gesticula: 0},
  explica: {mIx: -150, mIy: -400, mDx: 150, mDy: -400, manoIzq: 'abierta', manoDer: 'abierta', ondea: 0, rasca: 0, hombros: 0, gesticula: 1},
  encoge: {mIx: -210, mIy: -440, mDx: 210, mDy: -440, manoIzq: 'abierta', manoDer: 'abierta', ondea: 0, rasca: 0, hombros: -18, gesticula: 0.4},
  // mano a la barbilla con el codo apoyado en la otra mano, cruzada sobre la tripa
  piensa: {mIx: -26, mIy: -574, mDx: -44, mDy: -396, manoIzq: 'dedo', manoDer: 'abierta', ondea: 0, rasca: 0, hombros: 0, gesticula: 0},
};

/** De la pose genérica (con sus extra) a la pose de Dani: como aPersona en rigs.tsx. */
const aDani = (p: PoseP): Partial<Pose> => {
  const e = EXPR[p.expresion] ?? EXPR.feliz;
  const g = GESTO[p.gesto] ?? GESTO.reposo;
  return {
    x: p.x, y: p.y, s: p.s, salto: p.salto, inclina: p.inclina, miraX: p.miraX, miraY: p.miraY, anda: p.anda, habla: p.habla,
    cabeza: p.cabeza + (p.gesto === 'piensa' ? 9 : p.gesto === 'encoge' ? 6 : 0),
    ...e, ...g,
    sudor: p.expresion === 'miedo' ? 0.8 : 0,
    bocaE: e.boca,
    boca: p.habla > 0.5 ? 'habla' : e.boca,
    giro: p.voltea ? -1 : 1,
    expr: p.expresion,
    ...(p.extra as Partial<Pose> | undefined),
  };
};

const mezclaP = (a: Pose, b: Pose, k: number): Pose => {
  const o = {...b};
  for (const c of NUM) (o as Record<string, unknown>)[c] = (a[c] as number) + ((b[c] as number) - (a[c] as number)) * k;
  return o;
};
type ClaveD = {t: number; p: Partial<Pose>; dur?: number; curva?: 'suave' | 'rebote'};
const suaveE = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const reboteE = (t: number) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2;
/** Pose en el fotograma f: cada clave arranca desde donde iba la anterior. */
const poseEn = (f: number, base: Pose, claves: ClaveD[]): Pose => {
  let desde = base;
  let objetivo = base;
  let t0 = -1e9;
  let dur = 1;
  let curva = suaveE;
  for (const c of claves) {
    if (c.t > f) break;
    desde = mezclaP(desde, objetivo, curva(cl((c.t - t0) / dur)));
    objetivo = {...objetivo, ...c.p};
    t0 = c.t;
    dur = c.dur ?? 10;
    curva = c.curva === 'rebote' ? reboteE : suaveE;
  }
  return mezclaP(desde, objetivo, curva(cl((f - t0) / dur)));
};

// ─────────────────────────── gags y manías ───────────────────────────

/** Rótulo de onomatopeya: texto, posición (tronco), avance 0..1, color y tamaño. */
type Onom = {txt: string; x: number; y: number; t: number; c: string; s: number};
/** Lo que un gag (o una manía) cambia sobre la pose y lo que dibuja encima. px en coordenadas del tronco
 *  (pies en 0, 0); pesos 0..1; los efectos con −1 no se dibujan. */
type Est = {
  // cuerpo: desplazamiento, salto, inclinación del tronco, estirón (+) o aplastado (−), rodillas, hombros,
  // cabeza (baja y gira), vuelta entera alrededor de (pvX, pvY) y giro sobre sí mismo (escala x)
  dx: number; salto: number; rot: number; estira: number; agacha: number; hunde: number; cabY: number; cab: number;
  rotG: number; pvX: number; pvY: number; giroX: number;
  // brazos (peso hacia el destino y mano) y pies (alza, aparta, o destino absoluto con fK)
  bI: number; iX: number; iY: number; bD: number; dX: number; dY: number; manoI: Mano | ''; manoD: Mano | '';
  pieI: number; pieD: number; pieIx: number; pieDx: number; fK: number; fIx: number; fIy: number; fDx: number; fDy: number; rod: number;
  // cara
  mK: number; mX: number; mY: number; cK: number; cejas: number; ceno: number; asim: number; pK: number; parpado: number;
  ojos: Ojos | ''; boca: Boca | ''; abre: number; rubor: number; sudor: number; mof: number; bizco: number; nariz: number; habla: number;
  // pelo y cascos: rizos de punta, empujón del pelo, rizo de la frente levantado; cascos (0 cuello, 1 orejas) y su torcedura
  punta: number; peloY: number; peloX: number; rizo: number; casK: number; cascos: number; cRot: number;
  // efectos
  spray: number; lineas: number; gotas: number; humo: number; cargando: number; resopla: number; lagrima: number; lagrimones: number;
  notas: number; puntos: number; bombilla: number; luz: number; movil: number; mvX: number; mvY: number; mvR: number; espuma: number;
  estela: number; polvo: number; pan: number; panV: number; paloma: number; palX: number; palY: number; palPosa: number; palAla: number;
  plumas: number; puf: number; beat: number; beatU: number; drop: number; jaja: number; silbido: number;
  /** estallidos de chispas [x, y, avance, tamaño], destellos [x, y, fuerza, tamaño] y confeti [x, y, avance, cuántos] */
  chis: number[][]; dest: number[][]; conf: number[][]; onom: Onom[];
};
const quieto = (): Est => ({
  dx: 0, salto: 0, rot: 0, estira: 0, agacha: 0, hunde: 0, cabY: 0, cab: 0, rotG: 0, pvX: 0, pvY: -415, giroX: 1,
  bI: 0, iX: -112, iY: -285, bD: 0, dX: 112, dY: -285, manoI: '', manoD: '',
  pieI: 0, pieD: 0, pieIx: 0, pieDx: 0, fK: 0, fIx: -50, fIy: -30, fDx: 50, fDy: -30, rod: 0,
  mK: 0, mX: 0, mY: 0, cK: 0, cejas: 0, ceno: 0, asim: 0, pK: 0, parpado: 0, ojos: '', boca: '', abre: 0.6, rubor: 0, sudor: 0, mof: 0, bizco: 0, nariz: 0, habla: 0,
  punta: 0, peloY: 0, peloX: 0, rizo: 0, casK: 0, cascos: 0, cRot: 0,
  spray: -1, lineas: 0, gotas: 0, humo: -1, cargando: 0, resopla: -1, lagrima: -1, lagrimones: 0,
  notas: 0, puntos: 0, bombilla: 0, luz: 0, movil: 0, mvX: 0, mvY: 0, mvR: 0, espuma: -1,
  estela: 0, polvo: -1, pan: 0, panV: 0, paloma: 0, palX: 0, palY: 0, palPosa: 0, palAla: 0,
  plumas: -1, puf: -1, beat: -1, beatU: 0, drop: 0, jaja: 0, silbido: 0,
  chis: [], dest: [], conf: [], onom: [],
});

/** Cascos: dónde va cada auricular (lado ±1) entre el cuello (0) y las orejas (1), en coordenadas del tronco
 *  (aproximado: sin la inclinación de la cabeza, para llevar las manos). */
const auricular = (lado: number, c: number) => [lado * mix(68, 106, c), mix(-546, -676, c)];

const gagEn = (gag: string, k: number): Est => {
  const e = quieto();
  const dur = FICHA.gags?.[gag]?.dur ?? -1;
  if (!(k >= 0 && k <= dur)) return e;
  switch (gag) {
    case 'estornudo': {
      // a… (0-10) a… (10-26) ¡ACHÍS! (27): rociada, bote atrás, rizos de punta y los cascos saltan a la cabeza,
      // torcidos (27-36); aturdido los mira (36-48), se los baja al cuello (48-58) y guiña (62-74)
      const pre2 = seg(k, 10, 26) * (1 - lin(k, 26, 28));
      const pre = Math.max(ventana(k, 0, 10) * 0.5, pre2);
      const golpe = ventana(k, 27, 38);
      e.cab = -16 * pre + 14 * golpe;
      e.cabY = -12 * pre + 10 * golpe;
      e.rot = -5 * pre + 7 * golpe;
      e.estira = 0.07 * pre - 0.13 * ventana(k, 27, 32) + 0.05 * ventana(k, 32, 38);
      e.salto = kf(k, [[27, 0], [31, 46, 'o'], [36, 0, 'i'], [39, 10, 'o'], [42, 0, 'i']]);
      e.dx = kf(k, [[26, 0], [31, -60, 'o'], [44, -60], [60, 0]]);
      e.nariz = pre;
      e.cK = seg(k, 0, 4) * (1 - seg(k, 68, 76));
      e.cejas = k < 27 ? 1.1 * pre : k < 36 ? 0.9 : k < 60 ? 0.6 : 0.35;
      e.ceno = k < 27 ? -0.5 * pre : k < 36 ? 0.6 : 0;
      e.pK = k < 27 ? 1 : 0;
      e.parpado = 0.8 * pre;
      e.ojos = k >= 27 && k < 34 ? 'apretados' : k >= 34 && k < 42 ? 'sorpresa' : k >= 62 && k < 74 ? 'guiño' : '';
      e.boca = k >= 3 && k < 12 ? 'o' : k >= 12 && k < 34 ? 'grande' : k >= 34 && k < 46 ? 'o' : k >= 46 && k < 60 ? 'mueca' : k >= 60 && k < 74 ? 'ladeada' : '';
      e.abre = k < 27 ? 0.25 + 0.6 * pre2 : kf(k, [[27, 1], [32, 1], [34, 0.5]]);
      e.spray = tramo(k, 27, 46);
      e.lineas = ventana(k, 28, 40) * 0.8;
      e.punta = kf(k, [[27, 0], [29, 0.95, 'o'], [36, 0.9], [46, 0, 'r']]);
      e.casK = seg(k, 25, 27) * (1 - seg(k, 70, 76));
      e.cascos = kf(k, [[27, 0], [33, 1.1, 'o'], [36, 1], [48, 1], [57, 0, 'i']]);
      e.cRot = kf(k, [[27, 0], [33, 24], [48, 24], [57, 0]]);
      e.mK = seg(k, 36, 40) * (1 - seg(k, 50, 54));
      e.mY = -0.95;
      e.mX = 0.25;
      const abre = ventana(k, 25, 44);
      const quita = seg(k, 42, 47) * (1 - seg(k, 58, 64));
      e.bI = Math.max(abre, quita);
      e.bD = e.bI;
      const [cx, cy] = auricular(1, e.cascos);
      e.iX = k < 44 ? -190 : -cx;
      e.iY = k < 44 ? -430 : cy;
      e.dX = k < 44 ? 190 : cx;
      e.dY = k < 44 ? -430 : cy;
      e.manoI = k < 44 ? 'abierta' : 'pinza';
      e.manoD = e.manoI;
      e.rubor = 0.35 * seg(k, 40, 46) * (1 - seg(k, 62, 70));
      if (k >= 62 && k < 76) e.dest.push([96, -742, ventana(k, 62, 76), 1.1]);
      break;
    }
    case 'baile': {
      // coge impulso (0-6), «running man» (6-44), giro completo con estela (46-58), pose de puntillas con el dedo al cielo (58-86)
      const env = seg(k, 4, 8) * (1 - seg(k, 42, 46));
      const lado = Math.sin((Math.PI * (k - 6)) / 10);
      const izq = Math.max(0, lado);
      const der = Math.max(0, -lado);
      const gira = seg(k, 44, 48) * (1 - seg(k, 56, 60));
      const fin = seg(k, 57, 61) * (1 - seg(k, 82, 90));
      e.agacha = kf(k, [[0, 0], [4, 22], [7, 0]]) + env * (1 - Math.abs(lado)) * 16;
      e.pieI = 118 * izq ** 0.8 * env;
      e.pieD = 118 * der ** 0.8 * env;
      e.pieIx = -18 * izq * env;
      e.pieDx = 18 * der * env;
      e.salto = env * Math.abs(lado) * 12 + kf(k, [[44, 0], [50, 44, 'o'], [58, 0, 'i']]) + 10 * fin;
      e.giroX = k >= 46 && k < 58 ? Math.cos(2 * Math.PI * seg(k, 46, 58)) : 1;
      e.estela = ventana(k, 45, 60);
      e.estira = 0.05 * fin + kf(k, [[57, 0], [59, -0.08], [62, 0]]);
      e.rot = lado * 4 * env + 4 * fin;
      e.cab = -lado * 7 * env - 8 * fin;
      const w = seg(k, 1, 5) * (1 - seg(k, 84, 92));
      e.bI = w;
      e.bD = w;
      // puños que bombean al revés que las rodillas → brazos abiertos en el giro → pose final
      let I = [-150, mix(-330, -540, der)];
      let D = [150, mix(-330, -540, izq)];
      I = [mix(I[0], -215, gira), mix(I[1], -480, gira)];
      D = [mix(D[0], 215, gira), mix(D[1], -480, gira)];
      I = [mix(I[0], -122, fin), mix(I[1], -365, fin)];
      D = [mix(D[0], 180, fin), mix(D[1], -800, fin)];
      [e.iX, e.iY, e.dX, e.dY] = [I[0], I[1], D[0], D[1]];
      e.manoI = gira > 0.5 ? 'abierta' : 'puño';
      e.manoD = gira > 0.5 ? 'abierta' : fin > 0.5 ? 'dedo' : 'puño';
      e.cK = w;
      e.cejas = 0.6;
      e.ojos = k < 6 ? '' : k < 57 ? 'feliz' : k < 86 ? 'guiño' : '';
      e.boca = k < 6 ? '' : k < 57 ? 'risa' : k < 86 ? 'ladeada' : '';
      e.notas = Math.max(env, gira);
      e.rubor = 0.3 * env;
      if (k >= 60 && k < 76) e.chis.push([186, -860, lin(k, 60, 76), 1.3]);
      if (k >= 60 && k < 84) e.dest.push([186, -862, ventana(k, 60, 84), 1.5]);
      break;
    }
    case 'aplauso': {
      // abre los brazos (0-6), palmadas a toda prisa (6-34), silba con dos dedos y el puño en alto (34-46),
      // palmada enorme por encima de la cabeza que revienta en confeti (46-58), vuelve
      const P = 5;
      const c = k - 6;
      const palmas = k >= 6 && k < 34;
      const u = palmas ? (c % P) / P : 0;
      const abre = Math.sin(Math.PI * u);
      const w = seg(k, 0, 4) * (1 - seg(k, 64, 74));
      e.bI = w;
      e.bD = w;
      if (k < 6) {
        const sep = kf(k, [[0, 90], [4, 190], [6, 14, 'i']]);
        [e.iX, e.iY, e.dX, e.dY] = [-sep, -440, sep, -440];
      } else if (palmas) {
        const cy = -440 + (Math.floor(c / P) % 2 ? -26 : 0);
        [e.iX, e.iY, e.dX, e.dY] = [-16 - 100 * abre, cy - 26 * abre, 16 + 100 * abre, cy - 26 * abre];
        e.salto = abre * 14;
        e.agacha = u < 0.25 ? 8 : 0;
        e.chis.push([0, cy - 6, Math.min(0.99, (c % P) / 6), 1]);
        e.lineas = 0.4;
      } else if (k < 46) {
        // silbido: dos dedos a la boca (mano derecha) y puño en alto
        [e.iX, e.iY] = [-170, -740 + Math.sin(k * 0.9) * 22];
        [e.dX, e.dY] = [26, -608];
        e.silbido = seg(k, 36, 39) * (1 - seg(k, 44, 46));
      } else {
        // palmadón arriba, a un lado (la cara, a la vista), con el cuerpo ladeado
        const sep = kf(k, [[46, 170], [49, 180], [51, 18, 'i'], [58, 18], [64, 150]]);
        const cx = kf(k, [[46, 60], [50, 175], [58, 175], [66, 0]]);
        const cy = kf(k, [[46, -600], [49, -700], [58, -690], [66, -440]]);
        [e.iX, e.iY, e.dX, e.dY] = [cx - sep, cy, cx + sep, cy];
        e.rot = -7 * seg(k, 46, 50) * (1 - seg(k, 58, 66));
        e.cab = -9 * seg(k, 46, 50) * (1 - seg(k, 58, 66));
        e.salto = kf(k, [[48, 0], [52, 36, 'o'], [58, 0, 'i']]);
        if (k >= 51) {
          e.conf.push([175, -720, lin(k, 51, 74), 46]);
          if (k < 64) e.chis.push([175, -720, lin(k, 51, 64), 1.9]);
        }
      }
      e.manoI = k >= 34 && k < 46 ? 'puño' : 'abierta';
      e.manoD = k >= 34 && k < 46 ? 'dedo' : 'abierta';
      e.cK = w;
      e.cejas = 0.9;
      e.ojos = k < 6 ? 'sorpresa' : palmas ? 'feliz' : k < 46 ? '' : k < 66 ? 'feliz' : '';
      e.boca = k < 6 ? 'o' : palmas ? 'risa' : k < 46 ? 'silba' : k < 68 ? 'risa' : '';
      e.rubor = 0.45 * w;
      break;
    }
    case 'reverencia': {
      // floritura con la mano en molinillo (0-14), se dobla con los rizos colgando (10-50), sube de un bote (50-58),
      // guiño con el pulgar y destello (58-78)
      const flori = seg(k, 0, 6) * (1 - seg(k, 10, 16));
      const baja = seg(k, 8, 20) * (1 - seg(k, 48, 56));
      let D = [160 + Math.cos(k * 1.1) * 44, -620 + Math.sin(k * 1.1) * 44];
      D = [mix(D[0], 26, seg(k, 10, 20)), mix(D[1], -428, seg(k, 10, 20))];
      D = [mix(D[0], 172, seg(k, 50, 58)), mix(D[1], -490, seg(k, 50, 58))];
      e.bD = seg(k, 0, 4) * (1 - seg(k, 74, 84));
      [e.dX, e.dY] = D;
      e.manoD = k < 50 ? 'abierta' : 'pulgar';
      e.bI = seg(k, 4, 12) * (1 - seg(k, 50, 58));
      [e.iX, e.iY] = [-255, -470];
      e.manoI = 'palma';
      e.hunde = 70 * baja;
      e.cabY = 62 * baja;
      e.cab = 12 * baja - 5 * flori + Math.sin(k * 0.4) * 1.5 * baja;
      e.agacha = 22 * baja;
      e.rot = -3 * flori + 4 * baja;
      e.pieDx = -34 * baja;
      e.pieD = 16 * baja;
      e.peloY = 34 * baja;
      e.salto = 12 * flori + kf(k, [[50, 0], [55, 22, 'o'], [61, 0, 'i']]);
      e.estira = kf(k, [[50, 0], [54, 0.06], [58, -0.03], [62, 0]]);
      e.mK = baja;
      e.mY = 1;
      e.ojos = baja > 0.5 ? 'cerrados' : k > 56 && k < 78 ? 'guiño' : '';
      e.boca = baja > 0.3 ? 'sonrisa' : k > 54 && k < 80 ? 'sonrisota' : '';
      e.cK = seg(k, 54, 58) * (1 - seg(k, 74, 80));
      e.cejas = 0.5;
      e.asim = 0.8;
      if (k >= 58 && k < 78) e.dest.push([96, -742, ventana(k, 58, 78), 1.2]);
      if (k >= 58 && k < 72) e.chis.push([180, -560, lin(k, 58, 72), 1]);
      break;
    }
    case 'bostezo': {
      // se estira de puntillas (4-14) y bosteza (8-36) con lagrimita; baja el brazo por encima de un hombro
      // imaginario y silba mirando a otro lado (40-84); guiño (84-94)
      const est = seg(k, 4, 12) * (1 - seg(k, 32, 40));
      const abre = seg(k, 8, 16) * (1 - seg(k, 32, 40));
      const truco = seg(k, 38, 48) * (1 - seg(k, 80, 90));
      e.bI = est;
      [e.iX, e.iY] = [-120, -790];
      e.manoI = 'puño';
      e.bD = Math.max(est, truco);
      const t = seg(k, 34, 46);
      [e.dX, e.dY] = [mix(120, 300, t), mix(-790, -478, t)];
      e.manoD = k < 36 ? 'puño' : 'abierta';
      e.salto = 16 * est;
      e.estira = 0.1 * est;
      e.agacha = kf(k, [[0, 0], [4, 12], [8, 0]]);
      e.cab = -6 * est - 5 * truco;
      e.rot = 3 * truco;
      e.mK = truco;
      e.mX = -0.9;
      e.mY = -0.3;
      e.boca = k >= 8 && k < 36 ? 'bostezo' : truco > 0.4 ? 'silba' : k >= 84 && k < 94 ? 'sonrisota' : '';
      e.abre = abre;
      e.ojos = k >= 9 && k < 36 ? 'cerrados' : k >= 84 && k < 94 ? 'guiño' : '';
      e.lagrima = tramo(k, 20, 62);
      e.cK = Math.max(seg(k, 6, 10) * (1 - seg(k, 36, 40)), truco);
      e.cejas = truco > 0.1 ? 0.45 + 0.55 * Math.max(0, Math.sin(k * 0.55)) : 1;
      e.ceno = truco > 0.1 ? 0 : -0.3;
      e.notas = 0.75 * truco;
      e.peloY = -14 * est;
      break;
    }
    case 'agobio': {
      // manos a los rizos, que se encrespan, ojos en espiral, humo y «cargando…» (8-46); se sacude como un perro
      // mojado (48-60); resopla (60-76) y sonríe subiendo y bajando las cejas (70-86)
      const tension = seg(k, 4, 10) * (1 - seg(k, 46, 50));
      const sac = k >= 48 && k < 60 ? Math.sin((k - 48) * 1.7) * (1 - (k - 48) / 12) : 0;
      const w = seg(k, 2, 8) * (1 - seg(k, 56, 64));
      e.bI = w;
      e.bD = w;
      [e.iX, e.iY] = [-108 + Math.sin(k * 1.7) * 7 * tension, -772];
      [e.dX, e.dY] = [108 + Math.sin(k * 1.5 + 1) * 7 * tension, -772];
      e.manoI = 'abierta';
      e.manoD = 'abierta';
      e.punta = 0.5 * tension + 0.12 * Math.sin(k * 1.3) * tension;
      e.cab = Math.sin(k * 1.9) * 4 * tension + sac * 24;
      e.rot = sac * 7;
      e.dx = sac * 8 + Math.sin(k * 3) * 2 * tension;
      e.agacha = 12 * tension;
      e.ojos = k < 8 ? 'sorpresa' : k < 48 ? 'espiral' : k < 60 ? 'apretados' : k < 66 ? 'cerrados' : '';
      e.boca = k < 8 ? 'o' : k < 48 ? 'tiembla' : k < 60 ? 'dientes' : k < 70 ? 'morros' : k < 84 ? 'sonrisota' : '';
      e.cK = seg(k, 0, 4) * (1 - seg(k, 80, 86));
      e.cejas = k < 48 ? 1 : k < 60 ? -0.6 : 0.3 + 0.6 * ventana(k, 70, 76) + 0.6 * ventana(k, 76, 82);
      e.ceno = k < 48 ? -0.9 : k < 60 ? 1 : 0;
      e.sudor = seg(k, 6, 12) * (1 - seg(k, 62, 70));
      e.gotas = Math.max(0.6 * tension, Math.abs(sac) > 0.15 ? 1 : 0);
      e.humo = k >= 14 && k < 50 ? k - 14 : -1;
      e.cargando = seg(k, 12, 18) * (1 - seg(k, 44, 48));
      e.lineas = ventana(k, 47, 60);
      e.resopla = tramo(k, 60, 76);
      e.rubor = 0.3 * tension;
      break;
    }
    case 'movil': {
      // mira el móvil (0-10); ¡flup!, se escurre como un jabón (10); malabares (20-47); cae y lo caza con la
      // zapatilla (56); dos toques como a un balón (60, 74) y se lo sube a la mano (94); pose chula y guiño
      e.movil = k >= 10 && k < 94 ? 1 : 0;
      e.mvX = kf(k, [[10, 60], [20, 10], [27, -100], [32, -40], [37, 105], [42, 50], [47, -70], [56, 150], [60, 150], [67, 165], [74, 150], [84, 100], [94, 120]]);
      e.mvY = kf(k, [[10, -540], [20, -850, 'o'], [27, -610, 'i'], [32, -770, 'o'], [37, -590, 'i'], [42, -740, 'o'], [47, -600, 'i'], [56, -188, 'i'], [58, -200], [60, -186], [67, -470, 'o'], [74, -188, 'i'], [84, -800, 'o'], [94, -560, 'i']]);
      e.mvR = kf(k, [[10, 0], [20, 300], [27, 420], [37, 700], [47, 900], [56, 990], [60, 990], [67, 1170], [74, 1260], [84, 1400], [94, 1440]]);
      e.pieD = kf(k, [[44, 0], [52, 48], [56, 46], [58, 52], [60, 42, 'i'], [63, 120, 'o'], [68, 60], [72, 50], [74, 44, 'i'], [77, 130, 'o'], [82, 50], [90, 0]]);
      e.pieDx = kf(k, [[44, 0], [52, 100], [82, 100], [90, 0]]);
      e.agacha = kf(k, [[44, 0], [52, 22], [84, 22], [92, 0]]) + kf(k, [[92, 0], [95, 12], [99, 0]]);
      e.salto = kf(k, [[10, 0], [13, 16, 'o'], [17, 0, 'i']]);
      e.rot = kf(k, [[16, 0], [22, -3], [27, -6], [37, 6], [47, -4], [56, -3], [86, -3], [92, 0]]);
      e.bD = seg(k, 0, 5) * (1 - seg(k, 104, 112));
      e.dX = kf(k, [[0, 112], [6, 60], [10, 60], [16, 120], [22, 150], [33, 150], [37, 105], [40, 140], [47, 160], [54, 180], [86, 180], [90, 125], [94, 120], [104, 120]]);
      e.dY = kf(k, [[0, -285], [6, -470], [10, -470], [16, -640], [22, -700], [33, -620], [37, -580], [40, -600], [47, -520], [54, -450], [86, -470], [90, -560], [94, -523], [104, -500]]);
      e.manoD = k < 10 || k >= 94 ? 'movil' : 'abierta';
      e.bI = seg(k, 8, 14) * (1 - seg(k, 88, 96));
      e.iX = kf(k, [[0, -112], [14, -150], [22, -140], [27, -100], [30, -130], [40, -120], [47, -70], [50, -150], [56, -190], [86, -190]]);
      e.iY = kf(k, [[0, -285], [14, -500], [22, -600], [27, -600], [30, -560], [40, -640], [47, -600], [50, -520], [56, -470], [86, -470]]);
      e.manoI = 'abierta';
      e.mK = seg(k, 0, 4) * (1 - seg(k, 96, 100));
      e.mX = k < 10 ? 0.3 : cl(e.mvX / 120, -1, 1);
      e.mY = k < 10 ? 0.85 : cl((e.mvY + 660) / 200, -1, 1);
      e.cK = seg(k, 8, 12) * (1 - seg(k, 104, 112));
      e.cejas = k < 47 ? 1.1 : k < 92 ? 0.3 : 0.4 + 0.6 * ventana(k, 98, 104);
      e.ceno = k >= 56 && k < 92 ? 0.4 : 0;
      e.ojos = k >= 10 && k < 47 ? 'sorpresa' : k >= 100 && k < 110 ? 'guiño' : '';
      e.boca = k < 10 ? 'sonrisota' : k < 47 ? 'grande' : k < 56 ? 'o' : k < 92 ? 'lengua' : k < 112 ? 'ladeada' : '';
      e.abre = 0.55;
      e.espuma = k >= 10 && k < 56 ? k - 10 : -1;
      e.sudor = 0.5 * ventana(k, 44, 60);
      for (const [t, x, y] of [[27, -100, -610], [37, 105, -590], [56, 150, -160], [60, 150, -160], [74, 150, -160], [94, 120, -560]]) {
        if (k >= t && k < t + 11) e.chis.push([x, y, lin(k, t, t + 11), t === 94 ? 1.3 : 0.9]);
      }
      if (k >= 96 && k < 112) e.dest.push([150, -610, ventana(k, 96, 112), 1.3]);
      break;
    }
    case 'tropiezo': {
      // paso (0-6), tropieza con los brazos como aspas (6-16), voltereta (16-30), aterriza de cabeza y gira
      // con las piernas en V y estela (30-62), sale de otra voltereta (62-74) y remata con los brazos cruzados
      // (74-100), como si nada; mira de reojo y respira (100-112)
      const aspas = seg(k, 6, 9) * (1 - seg(k, 16, 20));
      const spin = seg(k, 29, 32) * (1 - seg(k, 60, 63));
      const tuck = ventana(k, 16, 31) + ventana(k, 61, 74);
      const cruz = seg(k, 74, 80) * (1 - seg(k, 100, 110));
      e.pieD = kf(k, [[0, 0], [4, 40], [7, 0]]);
      e.pieI = 90 * tuck;
      e.pieD += 90 * tuck;
      e.rot = kf(k, [[6, 0], [12, 24, 'o'], [16, 30], [26, 0]]);
      e.rotG = kf(k, [[16, 0], [30, 180, 'i'], [62, 180], [74, 360, 'o']]);
      e.salto = kf(k, [[14, 0], [22, 90, 'o'], [30, 16, 'i']]) + kf(k, [[58, 0], [60, -16], [67, 120, 'o'], [74, 0, 'i']]);
      e.giroX = spin > 0.01 ? mix(1, Math.cos((2 * Math.PI * (k - 30)) / 10), spin) : 1;
      e.estela = spin;
      e.polvo = tramo(k, 30, 50);
      e.estira = kf(k, [[73, 0], [75, -0.12, 'o'], [80, 0.04], [84, 0]]);
      // piernas en V durante el giro (en coordenadas del cuerpo: los pies arriba del todo)
      e.fK = spin;
      [e.fIx, e.fIy, e.fDx, e.fDy] = [-190, -80, 190, -80];
      const w = (k - 6) * 0.8;
      e.bI = Math.max(aspas, spin, cruz, seg(k, 16, 20) * (1 - seg(k, 74, 78)));
      e.bD = e.bI;
      if (k < 20) {
        [e.iX, e.iY] = [-160 + Math.cos(w) * 115, -560 + Math.sin(w) * 115];
        [e.dX, e.dY] = [160 + Math.cos(w + Math.PI) * 115, -560 + Math.sin(w + Math.PI) * 115];
      } else if (k < 74) {
        // manos al suelo (que ahora está arriba)
        [e.iX, e.iY, e.dX, e.dY] = [-150, -790, 150, -790];
      } else {
        [e.iX, e.iY, e.dX, e.dY] = [44, -452, -38, -428];
      }
      e.manoI = k < 20 ? 'abierta' : k < 74 ? 'palma' : 'puño';
      e.manoD = e.manoI;
      e.lineas = aspas * 0.7;
      e.cK = seg(k, 6, 10) * (1 - seg(k, 104, 112));
      e.cejas = k < 74 ? 1.1 : k < 100 ? 0.3 : 0.8;
      e.asim = k >= 74 ? 0.9 : 0;
      e.pK = k >= 74 && k < 100 ? 1 : 0;
      e.parpado = 0.45;
      e.ojos = k >= 6 && k < 30 ? 'sorpresa' : '';
      e.boca = k < 6 ? '' : k < 30 ? 'grande' : k < 62 ? 'o' : k < 74 ? 'grande' : k < 100 ? 'ladeada' : k < 108 ? 'sonrisota' : '';
      e.abre = 0.8;
      e.cab = -7 * cruz;
      e.mK = seg(k, 98, 101) * (1 - seg(k, 106, 110));
      e.mX = -0.85;
      e.sudor = 0.6 * ventana(k, 96, 112);
      e.rubor = 0.3 * cruz;
      if (k >= 30 && k < 42) e.chis.push([0, -830, lin(k, 30, 42), 1.3]);
      if (k >= 74 && k < 88) e.chis.push([0, -30, lin(k, 74, 88), 1.8]);
      if (k >= 76 && k < 98) e.dest.push([100, -746, ventana(k, 76, 98), 1.4]);
      break;
    }
    case 'idea': {
      // piensa (0-18), sube la mano (18-24) y ¡CHAS! (24): confeti; aparece la bombilla (26-30) y se enciende a lo
      // bestia (31): la luz lo baña, rizos de punta y salto (31-62); se apaga y los rizos caen con rebote (62-72);
      // se los aplasta a palmaditas (72-90)
      e.bI = Math.max(seg(k, 0, 6) * (1 - seg(k, 18, 22)), seg(k, 70, 74) * (1 - seg(k, 84, 92)));
      [e.iX, e.iY] = k < 40 ? [-28, -566 + (k > 6 && k < 18 ? Math.sin((k - 6) * 0.9) * 7 : 0)] : [-104 + Math.sin(k * 1.2) * 10, -790 + Math.abs(Math.sin(k * 0.6)) * 16];
      e.manoI = k < 40 ? 'dedo' : 'abierta';
      e.bD = seg(k, 16, 22) * (1 - seg(k, 78, 88));
      [e.dX, e.dY] = k < 25 ? [175, -700] : [mix(175, 160, seg(k, 25, 30)), mix(-700, -830, seg(k, 25, 30))];
      e.manoD = k < 24 ? 'chasca' : 'dedo';
      e.cab = 9 * seg(k, 0, 8) * (1 - seg(k, 18, 24)) - 4 * ventana(k, 30, 60);
      e.agacha = kf(k, [[18, 0], [23, 14], [25, 0]]);
      e.mK = seg(k, 0, 6) * (1 - seg(k, 62, 70));
      e.mX = k < 24 ? 0.55 : 0.3;
      e.mY = k < 24 ? -0.8 : -0.9;
      e.puntos = k < 20 ? kf(k, [[4, 0], [18, 3]]) : 0;
      e.boca = k < 22 ? 'mueca' : k < 31 ? 'o' : k < 62 ? 'risa' : k < 72 ? 'o' : k < 88 ? 'sonrisota' : '';
      e.ojos = k >= 31 && k < 40 ? 'sorpresa' : k >= 40 && k < 60 ? 'feliz' : '';
      e.cK = seg(k, 0, 6) * (1 - seg(k, 84, 92));
      e.cejas = k < 22 ? 0.4 : 1.2;
      e.asim = k < 22 ? 1 : 0;
      if (k >= 24 && k < 36) e.chis.push([176, -752, lin(k, 24, 36), 1.4]);
      if (k >= 24) e.conf.push([176, -752, lin(k, 24, 88), 50]);
      if (k >= 24 && k < 36) e.onom.push({txt: '¡CHAS!', x: 250, y: -800, t: lin(k, 24, 36), c: AMARILLO, s: 1});
      e.bombilla = kf(k, [[26, 0], [30, 1.2, 'o'], [33, 1], [64, 1], [72, 0]]);
      e.luz = (k < 31 ? 0 : k < 33 ? 1 : k < 34 ? 0.2 : 1) * kf(k, [[60, 1], [68, 0]]);
      e.punta = kf(k, [[31, 0], [34, 1.15, 'o'], [38, 1], [62, 1], [72, 0, 'r']]);
      e.salto = kf(k, [[30, 0], [36, 50, 'o'], [44, 0, 'i']]);
      e.estira = kf(k, [[30, 0], [33, -0.06], [37, 0.1, 'o'], [44, 0], [47, -0.04], [51, 0]]);
      e.peloY = k >= 72 && k < 86 ? Math.abs(Math.sin((k - 72) * 0.6)) * 10 : 0;
      break;
    }
    case 'magia': {
      // «nada por aquí» (0-14); pinza en el puño de la manga (14-22); tira, tira… (22-86): la ristra de pañuelos
      // se amontona en el suelo; ¡PUF! sale una paloma (86), da una vuelta (86-114) y se le posa en los rizos;
      // la mira bizco y ¡ta-chán! (114-134); la paloma se va y ¡puf!, adiós pañuelos (134-146)
      const nada = seg(k, 0, 4) * (1 - seg(k, 12, 16));
      const tira = seg(k, 12, 18) * (1 - seg(k, 86, 92));
      const tachan = seg(k, 116, 122) * (1 - seg(k, 136, 146));
      const c = k - 22;
      const n = Math.floor(Math.max(0, c) / 12);
      const u = Math.max(0, c) % 12;
      const fuerte = n >= 4 ? 1 : 0;
      const sale = c < 0 ? 0 : u < 7 ? seg(u, 0, 7) : 1 - seg(u, 7, 12);
      const lejos = [250 + 50 * fuerte, -520 - 40 * fuerte];
      const cerca = [-150, -452];
      const sorp = seg(k, 86, 90) * (1 - seg(k, 114, 120));
      e.bI = Math.max(nada, tira, sorp, tachan);
      e.bD = e.bI;
      let I = [-190 + Math.sin(k * 2.2) * 8 * nada, -470];
      let D = [190 - Math.sin(k * 2.2) * 8 * nada, -470];
      I = [mix(I[0], -215, tira), mix(I[1], -450, tira)];
      const pD = k < 22 ? cerca : [mix(cerca[0], lejos[0], sale), mix(cerca[1], lejos[1], sale) + (u >= 7 ? 40 * Math.sin(Math.PI * seg(u, 7, 12)) : 0)];
      D = [mix(D[0], pD[0], tira), mix(D[1], pD[1], tira)];
      I = [mix(I[0], -175, sorp), mix(I[1], -545, sorp)];
      D = [mix(D[0], 175, sorp), mix(D[1], -545, sorp)];
      I = [mix(I[0], -240, tachan), mix(I[1], -640, tachan)];
      D = [mix(D[0], 240, tachan), mix(D[1], -640, tachan)];
      [e.iX, e.iY, e.dX, e.dY] = [I[0], I[1], D[0], D[1]];
      e.manoI = nada > 0.3 || tachan > 0.3 || sorp > 0.3 ? 'palma' : 'abierta';
      e.manoD = nada > 0.3 || tachan > 0.3 || sorp > 0.3 ? 'palma' : 'pinza';
      // cuánta ristra ha salido (px): cada tirón, un poco más; el último, enorme
      e.pan = k < 18 ? 0 : 24 + Math.min(n, 5) * 420 + (c >= 0 && n < 5 ? (u < 7 ? seg(u, 0, 7) : 1) * 420 : 0) + (k >= 86 ? 300 : 0);
      e.panV = seg(k, 18, 20) * (1 - seg(k, 134, 138));
      e.rot = -8 * fuerte * sale * tira - 3 * tira;
      e.dx = -24 * fuerte * tira;
      e.agacha = 8 * sale * tira;
      e.cab = -4 * tira;
      // la paloma
      e.paloma = k >= 86 && k < 146 ? 1 : 0;
      e.palX = kf(k, [[86, -250], [92, -330], [98, -180], [104, 150], [109, 150], [114, 0], [134, 0], [146, 260]]);
      e.palY = kf(k, [[86, -450], [92, -720, 'o'], [98, -940], [104, -930], [109, -880], [114, -850], [134, -850], [146, -1200, 'i']]);
      e.palPosa = seg(k, 108, 114) * (1 - seg(k, 134, 137));
      e.palAla = k < 112 || k >= 134 ? Math.sin(k * 1.5) : k > 124 && k < 130 ? Math.sin(k * 1.5) * 0.6 : -1;
      e.plumas = tramo(k, 86, 112);
      e.puf = tramo(k, 134, 146);
      e.lineas = ventana(k, 84, 94) * 0.8;
      // cara
      e.cK = seg(k, 0, 4) * (1 - seg(k, 138, 146));
      e.cejas = k < 22 ? 0.4 + 0.6 * Math.max(0, Math.sin(k * 0.6)) : k < 40 ? 0.4 : k < 60 ? 1 : k < 86 ? 0.5 : k < 114 ? 1.2 : 0.6;
      e.asim = k < 40 ? 0.9 : 0;
      e.ceno = k >= 60 && k < 86 ? 0.5 : 0;
      e.boca = k < 40 ? 'ladeada' : k < 60 ? 'o' : k < 86 ? 'dientes' : k < 114 ? 'o' : k < 142 ? 'sonrisota' : '';
      e.ojos = k >= 86 && k < 100 ? 'sorpresa' : k >= 126 && k < 136 ? 'guiño' : '';
      e.mK = seg(k, 36, 40) * (1 - seg(k, 128, 132));
      e.mX = k < 86 ? 0.8 : cl(e.palX / 200, -1, 1);
      e.mY = k < 86 ? 0.2 : k < 114 ? cl((e.palY + 700) / 200, -1, 1) : -1;
      e.bizco = seg(k, 112, 116) * (1 - seg(k, 124, 128));
      e.sudor = 0.8 * seg(k, 60, 66) * (1 - seg(k, 90, 98));
      if (k >= 86 && k < 100) e.chis.push([-250, -450, lin(k, 86, 100), 1.8]);
      if (k >= 118 && k < 136) e.dest.push([0, -900, ventana(k, 118, 136), 1.4]);
      if (k >= 116 && k < 132) e.onom.push({txt: '¡TA-CHÁN!', x: 0, y: -1010, t: lin(k, 116, 132), c: AMARILLO, s: 1.1});
      break;
    }
    case 'beatbox': {
      // se pone los cascos (0-16); beatbox con el puño de micro (22-108), a 8 fotogramas por golpe: BUM-TSS-KA-TSS;
      // ¡drop! en el 70; se quita los cascos y saluda (108-130)
      const w = seg(k, 0, 5) * (1 - seg(k, 118, 128));
      e.casK = seg(k, 2, 5) * (1 - seg(k, 124, 130));
      e.cascos = kf(k, [[4, 0], [14, 1, 'r'], [108, 1], [118, 0]]);
      e.bI = w;
      e.bD = w;
      const [cx, cy] = auricular(1, e.cascos);
      const manosCascos = k < 16 || k >= 106;
      [e.dX, e.dY] = [cx, cy];
      [e.iX, e.iY] = manosCascos ? [-cx, cy] : [-58, -588];
      e.manoI = manosCascos ? 'pinza' : 'puño';
      e.manoD = manosCascos ? 'pinza' : 'abierta';
      if (k >= 22 && k < 108) {
        const b = Math.floor((k - 22) / 8);
        const u = (k - 22) % 8;
        const pat = b % 4;
        const pulso = 1 - u / 8;
        e.beat = b;
        e.beatU = u;
        e.agacha = (pat === 1 || pat === 3 ? 6 : 14) * pulso;
        e.cab = (b % 2 ? 1 : -1) * 4 * pulso;
        e.cabY = 6 * pulso;
        e.boca = pat === 0 ? (u < 5 ? 'morros' : 'plana') : pat === 2 ? 'grande' : 'dientes';
        e.abre = 0.55 * pulso + 0.2;
        e.mof = pat === 0 ? pulso : 0;
        e.pieD = pat === 0 ? 16 * pulso : 0;
        e.pieI = pat === 2 ? 16 * pulso : 0;
        e.ojos = b % 8 >= 5 ? 'cerrados' : '';
        const txt = ['BUM', 'TSS', 'KA', 'TSS'][pat];
        e.onom.push({txt, x: (b % 2 ? 1 : -1) * 190, y: -760 - (b % 3) * 30, t: u / 8, c: CONFETI[b % CONFETI.length], s: pat === 1 || pat === 3 ? 0.75 : 1});
      }
      e.drop = ventana(k, 70, 88);
      e.salto = kf(k, [[70, 0], [74, 44, 'o'], [80, 0, 'i']]);
      e.punta = 0.4 * ventana(k, 71, 82);
      if (k >= 70 && k < 84) e.chis.push([0, -30, lin(k, 70, 84), 2]);
      if (k >= 70 && k < 88) e.onom.push({txt: '¡DROP!', x: 0, y: -990, t: lin(k, 70, 88), c: ROSA, s: 1.2});
      e.cK = w;
      e.cejas = 0.5;
      e.parpado = 0.2;
      if (k >= 108) {
        e.boca = 'sonrisota';
        e.ojos = k >= 116 && k < 126 ? 'guiño' : '';
        e.hunde = 16 * ventana(k, 112, 128);
        e.cabY = 16 * ventana(k, 112, 128);
      }
      e.rubor = 0.25 * w;
      break;
    }
    case 'chiste': {
      // lo cuenta en confidencia (0-26), remate con el dedo arriba y ¡ba-dum-tss! (26-34), espera (34-40),
      // carcajada doblado con palmadas en la rodilla, lagrimones y JA JA (40-60), se cae al suelo (58-66) y
      // patalea (66-100), se levanta de un salto (100-111), se recompone serio (112-132)… y se le escapa (132-146)
      const cuenta = seg(k, 0, 4) * (1 - seg(k, 26, 28));
      const remate = seg(k, 26, 29) * (1 - seg(k, 38, 42));
      const ris = seg(k, 40, 44) * (1 - seg(k, 58, 62));
      const suelo = seg(k, 62, 66) * (1 - seg(k, 100, 104));
      const serio = seg(k, 112, 116) * (1 - seg(k, 140, 146));
      e.bD = Math.max(cuenta, remate, ris, suelo, serio);
      e.bI = e.bD;
      if (k < 26) {
        [e.dX, e.dY] = [78, -606];
        [e.iX, e.iY] = [-160 + Math.sin(k * 0.7) * 20, -420 + Math.cos(k * 0.9) * 26];
        e.manoD = 'palma';
        e.manoI = 'abierta';
      } else if (k < 40) {
        [e.dX, e.dY] = [150, -760];
        [e.iX, e.iY] = [-150, -380];
        e.manoD = 'dedo';
        e.manoI = 'abierta';
      } else if (k < 62) {
        const pl = Math.abs(Math.sin((Math.PI * (k - 40)) / 6));
        [e.dX, e.dY] = [100, -215 - 50 * pl];
        [e.iX, e.iY] = [-36, -420];
        e.manoD = 'abierta';
        e.manoI = 'abierta';
        if ((k - 40) % 6 < 3) e.chis.push([100, -205, ((k - 40) % 6) / 4, 0.7]);
      } else if (k < 104) {
        [e.dX, e.dY, e.iX, e.iY] = [30, -420, -30, -440];
        e.manoD = 'abierta';
        e.manoI = 'abierta';
      } else if (k < 124) {
        const baja = seg(k, 116, 121);
        [e.dX, e.dY, e.iX, e.iY] = [88, -330 + 24 * baja, -88, -330 + 24 * baja];
        e.manoD = 'puño';
        e.manoI = 'puño';
      } else {
        [e.dX, e.dY] = [24, -600];
        [e.iX, e.iY] = [-112, -300];
        e.manoD = 'puño';
        e.manoI = 'abierta';
      }
      e.habla = cuenta;
      e.rot = 5 * cuenta + ris * (4 + Math.sin(k * 0.9) * 5) + suelo * Math.sin(k * 2.1) * 3;
      e.cab = 6 * cuenta + ris * Math.sin(k * 0.9) * 10 + suelo * Math.sin(k * 1.7) * 8 - 5 * serio;
      e.hunde = 42 * ris;
      e.cabY = 30 * ris;
      e.agacha = 30 * ris;
      e.rotG = kf(k, [[58, 0], [66, -90, 'i'], [100, -90], [108, 0, 'o']]);
      e.pvX = 162;
      e.pvY = -252;
      e.salto = kf(k, [[66, 0], [69, 16, 'o'], [72, 0, 'i']]) + kf(k, [[100, 0], [105, 90, 'o'], [111, 0, 'i']]);
      e.estira = kf(k, [[110, 0], [112, -0.1, 'o'], [116, 0.03], [119, 0]]);
      e.polvo = tramo(k, 66, 86);
      // pataleo: los pies van «arriba» (x+ en el cuerpo tumbado) pedaleando
      e.fK = seg(k, 62, 68) * (1 - seg(k, 98, 104));
      e.rod = e.fK;
      const ph = k * 0.75;
      [e.fDx, e.fDy] = [250 + Math.cos(ph) * 50, -240 + Math.sin(ph) * 60];
      [e.fIx, e.fIy] = [240 + Math.cos(ph + Math.PI) * 50, -330 + Math.sin(ph + Math.PI) * 60];
      e.cK = seg(k, 0, 4) * (1 - seg(k, 140, 146));
      e.cejas = k < 26 ? 0.35 + 0.5 * Math.max(0, Math.sin(k * 0.8)) : k < 40 ? 1 : k < 104 ? 0.7 : k < 132 ? -0.3 : 0.5;
      e.asim = k >= 26 && k < 40 ? 0.9 : 0;
      e.pK = k >= 112 && k < 132 ? 1 : 0;
      e.parpado = 0.45;
      e.ojos = k >= 40 && k < 104 ? 'apretados' : k >= 134 && k < 144 ? 'feliz' : '';
      e.boca = k < 26 ? 'habla' : k < 34 ? 'ladeada' : k < 40 ? 'sonrisota' : k < 104 ? 'risa' : k < 132 ? 'plana' : k < 136 ? 'morros' : k < 146 ? 'sonrisota' : '';
      e.mof = k >= 132 && k < 136 ? 1 : 0;
      e.lagrimones = Math.max(ris, suelo);
      e.jaja = Math.max(ris, suelo);
      e.lagrima = tramo(k, 134, 146);
      e.rubor = 0.6 * Math.max(ris, suelo);
      if (k >= 27 && k < 44) e.onom.push({txt: '¡ba-dum-tss!', x: 230, y: -860, t: lin(k, 27, 44), c: CIAN, s: 0.8});
      if (k >= 124 && k < 132) e.onom.push({txt: 'ejem', x: -200, y: -760, t: lin(k, 124, 132), c: BLANCO, s: 0.7});
      break;
    }
  }
  return e;
};

type Mania = 'tambor' | 'rizo' | 'cejas' | 'cascos' | 'ritmo' | '';
const DUR_MANIA = 46;

/** Cada 4-7 s, a destiempo según la semilla, una micro-manía de culo inquieto. */
const calendario = (f: number, semilla: string) => {
  const tipo = (j: number): Mania => {
    const q = random(`${semilla}-dmt${j}`);
    return q < 0.22 ? 'tambor' : q < 0.42 ? 'rizo' : q < 0.62 ? 'cejas' : q < 0.8 ? 'cascos' : 'ritmo';
  };
  let t = 45 + random(`${semilla}-dm0`) * 75;
  if (f < t) return {k: -1, tipo: '' as Mania};
  let i = 0;
  for (;;) {
    const sig = t + 120 + random(`${semilla}-dm${i + 1}`) * 90;
    if (sig > f) break;
    t = sig;
    i++;
  }
  return {k: f - t, tipo: tipo(i)};
};

/** Qué deja tocar la escena: la cara (solo con neutra, piensa o duda), la boca (además, sin hablar) y cada mano
 *  (sin posición puesta, sin objeto y en reposo). Si algo no está libre, la manía se queda en mirada, cabeza o accesorio. */
type Libre = {cara: boolean; boca: boolean; manoI: boolean; manoD: boolean};

const maniaEn = (tipo: Mania, k: number, libre: Libre): Est => {
  const e = quieto();
  if (k < 0 || k > DUR_MANIA) return e;
  const v = ventana(k, 0, DUR_MANIA);
  const w = seg(k, 0, 7) * (1 - seg(k, 36, 44));
  switch (tipo) {
    case 'tambor':
      // tamborilea con los dedos en el muslo, mirando a otro lado
      if (libre.manoD) {
        e.bD = w;
        [e.dX, e.dY] = [98, -262];
        e.manoD = 'tambor';
      }
      e.mK = v;
      e.mX = -0.45;
      e.mY = -0.25;
      break;
    case 'rizo':
      // se sube el rizo de la frente, que vuelve a caer con rebote
      if (libre.manoI) {
        e.bI = seg(k, 0, 7) * (1 - seg(k, 22, 30));
        [e.iX, e.iY] = [-30, mix(-730, -790, seg(k, 8, 16))];
        e.manoI = 'abierta';
        e.rizo = seg(k, 8, 14) * (1 - seg(k, 22, 24));
      }
      e.mK = v;
      e.mY = -0.8;
      break;
    case 'cejas':
      // sube y baja las cejas dos veces, pícaro; si la escena ha pedido otra cara, solo la mirada pícara de reojo
      if (libre.cara) {
        e.cK = v;
        e.cejas = 0.1 + 1.1 * Math.max(0, Math.sin((k - 6) * 0.42)) * (k > 6 && k < 36 ? 1 : 0);
        if (libre.boca) e.boca = k > 4 && k < 40 ? 'ladeada' : '';
      } else {
        e.mX = 0.55;
        e.mY = -0.2;
      }
      e.mK = v;
      break;
    case 'cascos':
      // se ajusta los cascos del cuello
      if (libre.manoD) {
        e.bD = w;
        [e.dX, e.dY] = auricular(1, 0);
        e.manoD = 'pinza';
        e.cRot = Math.sin(k * 0.9) * 9 * ventana(k, 8, 32);
      }
      e.mK = v;
      e.mX = 0.4;
      e.mY = 0.6;
      break;
    case 'ritmo':
      // cabecea al ritmo de una música que solo él oye
      e.cab = Math.sin((k * Math.PI) / 7) * 3.5 * v;
      e.cabY = Math.abs(Math.sin((k * Math.PI) / 7)) * 6 * v;
      e.agacha = Math.abs(Math.sin((k * Math.PI) / 7)) * 4 * v;
      // ojos entornados y media sonrisa solo si la escena no ha pedido otra cara
      if (libre.cara) {
        e.cK = v;
        e.pK = v;
        e.parpado = 0.35;
        if (libre.boca) e.boca = k > 4 && k < 42 ? 'ladeada' : '';
      }
      break;
  }
  return e;
};

// ─────────────────────────── rizos ───────────────────────────
/** Cada tirabuzón: ángulo del arranque alrededor de la cabeza (0 = derecha, −90 = arriba), radio del arranque,
 *  cuántas vueltas, tamaño, familia de muelle (0-2), caída (hacia dónde se dobla) y capa (0 detrás, 1 delante). */
type Rizo = {a: number; r: number; n: number; t: number; fam: number; cae: number; capa: number};
const RIZOS: Rizo[] = [
  // detrás: el volumen de la nuca y los laterales, más cortos
  {a: -182, r: 96, n: 2, t: 25, fam: 0, cae: 0.8, capa: 0},
  {a: 2, r: 96, n: 2, t: 25, fam: 1, cae: 0.8, capa: 0},
  {a: -160, r: 100, n: 2, t: 29, fam: 2, cae: 0.35, capa: 0},
  {a: -20, r: 100, n: 2, t: 29, fam: 0, cae: 0.35, capa: 0},
  {a: -137, r: 98, n: 2, t: 30, fam: 1, cae: 0.12, capa: 0},
  {a: -43, r: 98, n: 2, t: 30, fam: 2, cae: 0.12, capa: 0},
  {a: -113, r: 92, n: 2, t: 27, fam: 0, cae: 0, capa: 0},
  {a: -67, r: 92, n: 2, t: 27, fam: 1, cae: 0, capa: 0},
  {a: -90, r: 90, n: 2, t: 27, fam: 2, cae: 0, capa: 0},
  // delante: la corona
  {a: -165, r: 84, n: 2, t: 21, fam: 1, cae: 0.9, capa: 1},
  {a: -15, r: 84, n: 2, t: 21, fam: 2, cae: 0.9, capa: 1},
  {a: -146, r: 80, n: 2, t: 23, fam: 0, cae: 0.4, capa: 1},
  {a: -34, r: 80, n: 2, t: 23, fam: 1, cae: 0.4, capa: 1},
  {a: -124, r: 76, n: 2, t: 24, fam: 2, cae: 0.15, capa: 1},
  {a: -56, r: 76, n: 2, t: 24, fam: 0, cae: 0.15, capa: 1},
  {a: -101, r: 74, n: 2, t: 24, fam: 1, cae: 0.05, capa: 1},
  {a: -79, r: 74, n: 2, t: 24, fam: 2, cae: 0.05, capa: 1},
];
/** El flequillo: rizos pequeños que cuelgan sobre la frente (x, y del arranque, tamaño, vueltas). */
const FLEQUILLO = [[-66, -742, 17, 1], [-42, -752, 18, 2], [-18, -757, 17, 1], [20, -757, 17, 1], [44, -752, 18, 2], [68, -742, 17, 1]];
const CENTRO_PELO = -700;
const MUELLES = [[0.42, 0.14], [0.55, 0.18], [0.72, 0.22]];

// ─────────────────────────── el personaje ───────────────────────────

type Brazo = {lado: 1 | -1; mano: Mano; sx: number; sy: number; ex: number; ey: number; hx: number; hy: number; ang: number; cx: number; cy: number; wx: number; wy: number};

export const Personaje: React.FC<PropsPersonaje> = (props) => {
  const f = useCurrentFrame();
  const semilla = props.semilla ?? 'dani';
  const sid = semilla.replace(/[^a-zA-Z0-9_-]/g, '_');
  const rS = random(semilla);
  const b: PoseP = {...POSE_P, ...props.base};
  const clavesP = [...(props.claves ?? [])].sort((x, y) => x.t - y.t);
  let estado = b;
  const cs: ClaveD[] = clavesP.map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: aDani(estado)};
  });
  const base0: Pose = {...POSE_BASE, ...aDani(b)};
  // el gag en curso: el de la última clave con extra.gag, y cuántos fotogramas lleva
  let tGag = -Infinity;
  let nGag = '';
  for (const c of clavesP) {
    if (c.t > f) break;
    if (c.p.extra && 'gag' in c.p.extra) {
      tGag = c.t;
      nGag = String(c.p.extra.gag);
    }
  }
  const kG = f - tGag;
  const durG = FICHA.gags?.[nGag]?.dur ?? -1;
  // voltea: se da la vuelta en 8 fotogramas (se estrecha y se abre del otro lado)
  let vol = !!b.voltea;
  let volA = vol;
  let tVol = -Infinity;
  for (const c of clavesP) {
    if (c.t > f) break;
    if (c.p.voltea !== undefined && c.p.voltea !== vol) {
      volA = vol;
      vol = c.p.voltea;
      tVol = c.t;
    }
  }
  const giro = mix(volA ? -1 : 1, vol ? -1 : 1, seg(f - tVol, 0, 8));
  const signo = giro < 0 ? -1 : 1;
  const agenda = calendario(f, semilla);

  /** Todo lo que hace falta del cuerpo en el fotograma ff (para dibujar y para las inercias). */
  const momento = (ff: number) => {
    const q = poseEn(ff, base0, cs);
    const d = f - ff;
    const k = kG - d;
    const enG = k >= 0 && k <= durG;
    // las manías no pisan lo que pide la escena: nada durante un gag (ni si el gag acabó con la manía ya empezada)
    // ni tecleando; la cara solo con neutra/piensa/duda, la boca además sin hablar, y cada mano solo si está libre
    const kM = agenda.k - d;
    const gagEnMania = tGag <= ff && tGag + durG >= ff - kM;
    const cuerpoQuieto = q.anda < 0.1 && q.rasca < 0.1 && q.ondea < 0.05 && q.gesticula < 0.05 && !q.sentado && q.salto < 4;
    const libre: Libre = {
      cara: q.expr === 'neutra' || q.expr === 'piensa' || q.expr === 'duda',
      boca: q.habla <= 0.01,
      manoI: cuerpoQuieto && q.manoIzq === 'abierta' && Math.hypot(q.mIx + 112, q.mIy + 285) < 30,
      manoD: cuerpoQuieto && q.manoDer === 'abierta' && Math.hypot(q.mDx - 112, q.mDy + 285) < 30,
    };
    const sinMania = gagEnMania || q.teclea > 0.1;
    const E = enG ? gagEn(nGag, k) : sinMania ? quieto() : maniaEn(agenda.tipo, kM, libre);
    const s = Math.max(0.01, q.s);
    const fa = ff / 4.2 + rS * 6;
    const alzaI = Math.max(0, Math.sin(fa)) * 46 * q.anda;
    const alzaD = Math.max(0, Math.sin(fa + Math.PI)) * 46 * q.anda;
    const bote = Math.abs(Math.sin(fa)) * 10 * q.anda - E.agacha;
    const dyT = q.sentado ? 85 : 0;
    const resp = Math.sin(ff / 15 + rS * 6);
    const hombro = resp * 2.6;
    const nod = q.asiente * Math.sin(ff / 3.6) * 6;
    const hablaY = q.habla > 0.05 ? Math.abs(Math.sin(ff / 4.3)) * 2 * q.habla : 0;
    const hyOff = dyT - hombro * 0.8 + nod + E.hunde + E.cabY + hablaY;
    const mx0 = cl(q.miraX + q.mXE, -1, 1);
    const inclCab = q.cabeza + q.ladea + E.cab + Math.sin(ff / 29 + rS * 5) * 1.6 + mx0 * 3 + q.tiembla * Math.sin(ff * 1.9) * 2
      + (q.habla > 0.05 ? Math.sin(ff / 4.3) * 1.8 * q.habla : 0);
    const saltoL = q.salto / s + E.salto;
    const contoneo = Math.sin(fa) * 2.5 * q.anda;
    const Mt = mul(tr(0, -bote), rot(q.inclina + E.rot + contoneo, 0, HIP_Y + dyT));
    const Mh = mul(rot(inclCab, 0, CUELLO + hyOff), tr(0, hyOff));
    const hazMc = (est: number) => mul(tr(E.dx, -saltoL), mul(rot(E.rotG, E.pvX, E.pvY), sc((1 - est * 0.5) * E.giroX, 1 + est)));
    return {q, E, s, fa, alzaI, alzaD, bote, dyT, resp, hombro, hyOff, inclCab, saltoL, Mt, Mh, hazMc, Mc: hazMc(E.estira), enG, k};
  };

  // ── historia (inercias de rizos, cordones y cable) ──
  const N = 20;
  const hist = Array.from({length: N + 3}, (_, j) => momento(f - j));
  const m = hist[0];
  const {q, E, s} = m;
  const sX: number[] = [];
  const sY: number[] = [];
  const tX: number[] = [];
  const tY: number[] = [];
  for (const h of hist) {
    const Mcab = mul(h.Mc, mul(h.Mt, h.Mh));
    const P = ap(Mcab, 0, -790);
    const T = ap(mul(h.Mc, h.Mt), 0, -460);
    const px = h.q.x / h.s;
    sX.push(P[0] + px);
    sY.push(P[1] + h.q.y / h.s);
    tX.push(T[0] + px);
    tY.push(T[1] + h.q.y / h.s);
  }
  const lim = (v: number, a = 44) => cl(v, -a, a);
  const fam = MUELLES.map(([w, z]) => [lim(muelle(sX, w, z) * 1.25), lim(muelle(sY, w, z) * 1.25)]);
  const cuerda = [lim(muelle(tX, 0.5, 0.16) * 1.6, 60), lim(muelle(tY, 0.5, 0.16) * 1.2, 30)];

  // squash & stretch al saltar y aterrizar
  const vS = (m.saltoL - hist[2].saltoL) / 2;
  const alto = m.saltoL;
  const estiraV = alto > 6 ? cl(Math.abs(vS) * 0.01, 0, 0.12) : 0;
  const aplastaV = vS < 0 && alto < 30 ? cl(-vS * 0.012, 0, 0.14) * (1 - alto / 30) : 0;
  const Mc = m.hazMc(E.estira + estiraV - aplastaV);
  const MT = mul(Mc, m.Mt); // tronco → mundo
  const MH = mul(MT, m.Mh); // cabeza → mundo
  const angH = Math.atan2(MH[1], MH[0]);
  /** Vector del mundo → coordenadas de la cabeza (solo giro). */
  const aCabeza = (vx: number, vy: number) => [vx * Math.cos(-angH) - vy * Math.sin(-angH), vx * Math.sin(-angH) + vy * Math.cos(-angH)];
  const angT = Math.atan2(MT[1], MT[0]);
  const aTronco = (vx: number, vy: number) => [vx * Math.cos(-angT) - vy * Math.sin(-angT), vx * Math.sin(-angT) + vy * Math.cos(-angT)];
  const gravH = aCabeza(0, 1);

  // ── la pose con el gag encima ──
  const G = m.enG ? E : undefined;
  const bl = (a: number, bb: number, w: number) => mix(a, bb, cl(w));
  const periodo = 70 + Math.floor(rS * 60);
  const parp = (ff: number) => {
    const fase = (ff + Math.floor(rS * 300)) % periodo;
    return fase < 5 ? 1 - Math.abs(fase - 2.5) / 2.5 : rS > 0.45 && fase > 8 && fase < 13 ? 1 - Math.abs(fase - 10.5) / 2.5 : 0;
  };
  const cejas = bl(q.cejas, E.cejas, E.cK);
  const ceno = bl(q.ceno, E.ceno, E.cK);
  const asim = bl(q.asim, E.asim, E.cK);
  const parpadoBase = bl(q.parpado, E.parpado, E.pK);
  const mx = cl(bl(q.miraX + q.mXE, E.mX, E.mK), -1, 1);
  const my = cl(bl(q.miraY + q.mYE, E.mY, E.mK), -1, 1);
  const fx = mx * 12;
  const fy = my * 8;
  const ojos: Ojos = (E.ojos || q.ojos) as Ojos;
  const bocaT: Boca = (E.boca || q.boca) as Boca;
  const rubor = cl(Math.max(q.rubor, E.rubor), 0, 1.2);
  const sudor = Math.max(q.sudor, E.sudor);
  const mof = Math.max(q.mof, E.mof);
  const cascos = cl(bl(q.cascos, E.cascos, E.casK), 0, 1.15);
  const apertura = E.habla > 0.01 ? bocaHabla(f, E.habla, `${semilla}-g`) : bocaHabla(f, q.habla, semilla);
  const punta = E.punta;
  const dyT = m.dyT;
  const hipY = HIP_Y + dyT;
  const hombro = m.hombro;
  const sy = -548 + dyT - hombro + E.hunde + q.hombros;
  const wy = hipY + 14;
  const hyOff = m.hyOff;

  // ── brazos (IK: la mano llega justo al punto pedido) ──
  const brazo = (lado: 1 | -1): Brazo => {
    const der = lado > 0;
    const manoQ = der ? q.manoDer : q.manoIzq;
    let tx = der ? q.mDx : q.mIx;
    let ty = (der ? q.mDy : q.mIy) + dyT;
    const wG = der ? E.bD : E.bI;
    if (manoQ === 'saluda') tx += Math.sin(f / 2.6) * 26 * q.ondea * (1 - wG);
    if (!der) {
      tx += Math.sin(f / 1.8) * 9 * q.rasca * (1 - wG);
      ty += Math.cos(f / 1.8) * 6 * q.rasca * (1 - wG);
    }
    if (manoQ === 'movil') ty += Math.sin(f * 1.3) * 2 * q.teclea;
    // acompaña al habla con las manos
    const g = q.gesticula * q.habla;
    ty += Math.sin(f / 5 + (der ? 0 : 1.7)) * 10 * g;
    tx += Math.cos(f / 6 + (der ? 0 : 2.1)) * 6 * g;
    // al andar, los brazos que cuelgan se balancean
    const abajo = cl((ty - dyT + 360) / 80);
    const sw = Math.sin(m.fa + (der ? 0 : Math.PI)) * q.anda * abajo;
    tx += sw * 12;
    ty -= Math.abs(sw) * 12;
    tx = mix(tx, der ? E.dX : E.iX, wG);
    ty = mix(ty, (der ? E.dY : E.iY) + dyT, wG);
    const sx = lado * SH_X;
    const s0 = SH_Y + dyT - hombro + E.hunde + q.hombros;
    // el codo, mejor abajo que por encima del hombro
    const {ex, ey, hx, hy} = ik(sx, s0, tx, ty, BRAZO_A, BRAZO_B, lado, 1);
    const ang = Math.atan2(hy - ey, hx - ex);
    const eM = der ? E.manoD : E.manoI;
    const mano = (eM && wG > 0.3 ? eM : manoQ) as Mano;
    return {lado, mano, sx, sy: s0, ex, ey, hx, hy, ang, cx: ex + (hx - ex) * 0.46, cy: ey + (hy - ey) * 0.46, wx: hx - Math.cos(ang) * 26, wy: hy - Math.sin(ang) * 26};
  };
  const brazos = [brazo(-1), brazo(1)];
  const gra = (r: number) => (r * 180) / Math.PI;

  const manga = (bz: Brazo) => {
    const {sx, sy: s0, ex, ey, cx, cy, wx, wy: wyy, ang, lado} = bz;
    const d = gra(ang);
    const mangaD = `M ${sx} ${s0} L ${ex} ${ey} L ${cx} ${cy}`;
    return (
      <g key={`manga${lado}`}>
        <line x1={cx} y1={cy + 4} x2={wx} y2={wyy + 4} stroke={PIEL_S} strokeWidth={31} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={wx} y2={wyy} stroke={PIEL} strokeWidth={29} strokeLinecap="round" />
        <line x1={mix(cx, wx, 0.3)} y1={mix(cy, wyy, 0.3) - 6} x2={mix(cx, wx, 0.8)} y2={mix(cy, wyy, 0.8) - 6} stroke="rgba(255,255,255,.16)" strokeWidth={6} strokeLinecap="round" />
        <path d={mangaD} transform="translate(0 7)" stroke={NARANJA_S} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={mangaD} stroke={NARANJA} strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M ${sx - lado * 8} ${s0 - 6} Q ${(sx + ex) / 2 - lado * 18} ${(s0 + ey) / 2} ${ex - lado * 14} ${ey}`} stroke="rgba(255,255,255,.28)" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* pliegues del codo */}
        <g transform={`rotate(${d} ${ex} ${ey})`}>
          <path d={`M ${ex - 16} ${ey - 12} Q ${ex - 4} ${ey - 4} ${ex - 14} ${ey + 8}`} stroke={NARANJA_S} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d={`M ${ex - 4} ${ey - 16} Q ${ex + 6} ${ey - 6} ${ex - 2} ${ey + 4}`} stroke={NARANJA_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
        {/* puño acanalado, remangado */}
        <g transform={`rotate(${d} ${cx} ${cy})`}>
          <rect x={cx - 13} y={cy - 24} width={28} height={52} rx={13} fill={NARANJA_O} />
          <rect x={cx - 14} y={cy - 26} width={28} height={52} rx={13} fill={NARANJA_S} />
          {[-18, -9, 0, 9, 18].map((o) => (
            <line key={`canale${lado}${o}`} x1={cx - 8} y1={cy + o} x2={cx + 8} y2={cy + o} stroke={NARANJA_O} strokeWidth={2.6} strokeLinecap="round" opacity={0.55} />
          ))}
          <line x1={cx - 9} y1={cy - 22} x2={cx + 7} y2={cy - 22} stroke="rgba(255,255,255,.3)" strokeWidth={4} strokeLinecap="round" />
        </g>
        {/* pulsera de hilo (izquierda) o reloj (derecha) */}
        <g transform={`rotate(${d} ${wx} ${wyy})`}>
          {lado < 0 ? (
            <>
              {[ROJO, AMARILLO, CIAN, ROSA].map((c, i) => (
                <rect key={`hilo${i}`} x={wx - 12 + i * 5} y={wyy - 17} width={4.5} height={34} rx={2.2} fill={c} />
              ))}
              <circle cx={wx - 2} cy={wyy + 18} r={4} fill={ROJO} />
              <path d={`M ${wx - 2} ${wyy + 20} q -3 8 -8 10 M ${wx - 1} ${wyy + 21} q 2 8 6 9`} stroke={AMARILLO} strokeWidth={2.5} fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <rect x={wx - 9} y={wyy - 19} width={18} height={38} rx={7} fill={ALMOHADILLA} />
              <circle cx={wx} cy={wyy + 2} r={13} fill={METAL_S} />
              <circle cx={wx} cy={wyy} r={13} fill={METAL} />
              <circle cx={wx} cy={wyy} r={9.5} fill="#1d2b55" />
              <line x1={wx} y1={wyy} x2={wx + 5 * Math.cos(f / 9)} y2={wyy + 5 * Math.sin(f / 9)} stroke={CIAN} strokeWidth={2.2} strokeLinecap="round" />
              <line x1={wx} y1={wyy} x2={wx - 4} y2={wyy - 5} stroke={CIAN} strokeWidth={2.6} strokeLinecap="round" />
              <path d={`M ${wx - 7} ${wyy - 5} Q ${wx - 5} ${wyy - 9} ${wx - 1} ${wyy - 9}`} stroke="rgba(255,255,255,.7)" strokeWidth={2} fill="none" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    );
  };

  // ── manos ──
  const manoSvg = (bz: Brazo) => {
    const {hx, hy, lado, mano, ang} = bz;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const clave = `m${lado}`;
    const bola = (r: number, x = hx, y = hy) => (
      <>
        <circle cx={x} cy={y + 4} r={r} fill={PIEL_S} />
        <circle cx={x} cy={y} r={r} fill={PIEL} />
        <ellipse cx={x - r * 0.35} cy={y - r * 0.42} rx={r * 0.32} ry={r * 0.2} fill="rgba(255,255,255,.22)" />
      </>
    );
    const dedo = (x1: number, y1: number, x2: number, y2: number, w: number, k: string) => (
      <g key={k}>
        <line x1={x1} y1={y1 + 3} x2={x2} y2={y2 + 3} stroke={PIEL_S} strokeWidth={w} strokeLinecap="round" />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={PIEL} strokeWidth={w} strokeLinecap="round" />
      </g>
    );
    const nudillos = [-9, 0, 9].map((d) => (
      <path key={`nud${clave}${d}`} d={`M ${hx + d - 4} ${hy - 11} Q ${hx + d} ${hy - 15} ${hx + d + 4} ${hy - 11}`} stroke={PIEL_S} strokeWidth={3} fill="none" strokeLinecap="round" />
    ));
    const puno = (
      <g>
        {bola(25)}
        {nudillos}
        <path d={`M ${hx - lado * 19} ${hy + 3} Q ${hx - lado * 4} ${hy + 11} ${hx + lado * 7} ${hy + 2}`} stroke={PIEL_S} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    );
    const palma = (giroM: number) => (
      <g transform={`rotate(${giroM} ${hx} ${hy})`}>
        {[-13, -4.5, 4.5, 13].map((dx, i) => dedo(hx + dx, hy - 8, hx + dx * 1.3, hy - 38 + Math.abs(dx) * 0.6, 10.5, `pd${clave}${i}`))}
        {dedo(hx - lado * 14, hy + 2, hx - lado * 32, hy - 12, 11, `pp${clave}`)}
        <ellipse cx={hx} cy={hy + 4} rx={22} ry={20} fill={PIEL_S} />
        <ellipse cx={hx} cy={hy} rx={22} ry={20} fill={PIEL} />
        <path d={`M ${hx - 10} ${hy + 6} Q ${hx} ${hy - 2} ${hx + 11} ${hy + 4}`} stroke={PIEL_S} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      </g>
    );
    switch (mano) {
      case 'pulgar':
        return (
          <g>
            {puno}
            {dedo(hx - lado * 4, hy - 14, hx - lado * 4, hy - 52, 17, `pul${clave}`)}
            <ellipse cx={hx - lado * 4} cy={hy - 54} rx={5} ry={4} fill={PIEL_C} />
          </g>
        );
      case 'dedo':
        return (
          <g>
            {puno}
            {dedo(hx + ca * 8, hy + sa * 8, hx + ca * 50, hy + sa * 50, 15, `ind${clave}`)}
            <circle cx={hx + ca * 50} cy={hy + sa * 50} r={4} fill={PIEL_C} />
          </g>
        );
      case 'saluda':
        return palma(Math.sin(f / 2.6) * 14 * Math.max(q.ondea, 0.3));
      case 'palma':
        return palma(0);
      case 'pinza':
        return (
          <g>
            {bola(22)}
            {dedo(hx + ca * 8 - sa * 8, hy + sa * 8 + ca * 8, hx + ca * 30, hy + sa * 30, 11, `pz1${clave}`)}
            {dedo(hx + ca * 8 + sa * 8, hy + sa * 8 - ca * 8, hx + ca * 30, hy + sa * 30, 11, `pz2${clave}`)}
          </g>
        );
      case 'chasca':
        return (
          <g>
            {bola(23)}
            {dedo(hx + lado * 2, hy - 10, hx + lado * 6, hy - 40, 12, `ch1${clave}`)}
            {dedo(hx - lado * 14, hy - 2, hx + lado * 2, hy - 38, 12, `ch2${clave}`)}
            {nudillos}
          </g>
        );
      case 'tambor':
      case 'abierta': {
        const tam = mano === 'tambor';
        return (
          <g transform={`rotate(${gra(ang) - 90} ${hx} ${hy})`}>
            {[-12, -4, 4, 12].map((dx, i) => {
              const largo = 40 - Math.abs(dx) * 0.4 + (tam ? Math.sin(f * 1.4 - i * 1.1) * 7 : 0);
              return dedo(hx + dx, hy + 6, hx + dx * 1.1, hy + largo, 10.5, `ab${clave}${i}`);
            })}
            {dedo(hx - lado * 15, hy - 2, hx - lado * 27, hy + 17, 11, `abp${clave}`)}
            <ellipse cx={hx} cy={hy + 4} rx={22} ry={21} fill={PIEL_S} />
            <ellipse cx={hx} cy={hy} rx={22} ry={21} fill={PIEL} />
            <ellipse cx={hx - 7} cy={hy - 8} rx={7} ry={4} fill="rgba(255,255,255,.2)" />
          </g>
        );
      }
      case 'movil': {
        const toque = q.teclea > 0.1 && Math.sin(f * 1.3) > 0 ? 6 : 0;
        return (
          <g>
            <circle cx={hx} cy={hy - 44} r={76} fill={CIAN} opacity={0.12} />
            <rect x={hx - 34} y={hy - 90} width={68} height={118} rx={16} fill={oscurece(VIOLETA)} />
            <rect x={hx - 34} y={hy - 96} width={68} height={118} rx={16} fill={VIOLETA} />
            <rect x={hx - 26} y={hy - 88} width={52} height={98} rx={10} fill="#1a2250" />
            <rect x={hx - 24} y={hy - 86} width={48} height={94} rx={9} fill="#3ec7ff" />
            <rect x={hx - 19} y={hy - 76} width={30} height={12} rx={6} fill={BLANCO} />
            <rect x={hx - 9} y={hy - 58} width={28} height={12} rx={6} fill={MENTA} />
            <rect x={hx - 19} y={hy - 40} width={24} height={12} rx={6} fill={BLANCO} />
            <circle cx={hx + 12} cy={hy - 34} r={6} fill={AMARILLO} />
            <path d={`M ${hx - 20} ${hy - 82} L ${hx - 8} ${hy - 82}`} stroke="rgba(255,255,255,.7)" strokeWidth={3} strokeLinecap="round" />
            <circle cx={hx + 22} cy={hy - 86} r={3} fill={ROSA} />
            {puno}
            {dedo(hx - lado * 6, hy - 12, hx - lado * 8, hy - 34 - toque, 13, `tq${clave}`)}
          </g>
        );
      }
      case 'helado':
        return (
          <g>
            <path d={`M ${hx - 25} ${hy - 40} L ${hx + 25} ${hy - 40} L ${hx} ${hy + 22} Z`} fill="#c9853f" transform="translate(0 4)" />
            <path d={`M ${hx - 25} ${hy - 40} L ${hx + 25} ${hy - 40} L ${hx} ${hy + 22} Z`} fill="#e9aa5c" />
            <path d={`M ${hx - 17} ${hy - 32} L ${hx + 7} ${hy - 4} M ${hx + 17} ${hy - 32} L ${hx - 7} ${hy - 4} M ${hx - 5} ${hy - 38} L ${hx + 13} ${hy - 18} M ${hx + 5} ${hy - 38} L ${hx - 13} ${hy - 18}`} stroke="#c07a33" strokeWidth={3} strokeLinecap="round" />
            <circle cx={hx} cy={hy - 54} r={26} fill="#e0709f" />
            <circle cx={hx} cy={hy - 58} r={26} fill="#ff9ec7" />
            <path d={`M ${hx + 14} ${hy - 40} q 2 12 -3 16`} stroke="#ff9ec7" strokeWidth={7} fill="none" strokeLinecap="round" />
            <circle cx={hx - 6} cy={hy - 86} r={21} fill="#5fd4a8" />
            <circle cx={hx - 6} cy={hy - 90} r={21} fill="#8ff0c8" />
            <circle cx={hx - 14} cy={hy - 98} r={6} fill="rgba(255,255,255,.65)" />
            {[[-12, -64, ROJO], [8, -70, AMARILLO], [12, -52, CIAN], [-2, -86, ROSA], [4, -98, AMARILLO]].map(([dx, dy, c], i) => (
              <rect key={`virutas${i}`} x={hx + (dx as number) - 4} y={hy + (dy as number) - 1.5} width={8} height={3.5} rx={1.7} fill={c as string} transform={`rotate(${i * 47} ${hx + (dx as number)} ${hy + (dy as number)})`} />
            ))}
            <circle cx={hx - 4} cy={hy - 112} r={6} fill={ROJO} />
            {puno}
          </g>
        );
      default:
        return puno;
    }
  };

  // ── piernas y zapatillas ──
  const zapato = (x: number, y: number, lado: number, clave: string) => {
    const empeine = 'M -34 18 L -37 -30 Q -37 -54 -14 -56 L 6 -56 Q 19 -56 21 -42 L 25 -15 Q 52 -9 58 8 Q 60 18 51 18 Z';
    return (
      <g key={clave} transform={`translate(${x} ${y - 4}) scale(${lado} 1)`}>
        <rect x={-42} y={22} width={102} height={14} rx={7} fill={BLANCO_S} />
        <path d={empeine} fill={MENTA_S} transform="translate(0 6)" />
        <path d={empeine} fill={MENTA} />
        <path d="M 30 -9 Q 55 -7 58 8 Q 60 18 51 18 L 27 18 Q 21 3 30 -9 Z" fill={BLANCO} />
        <rect x={4} y={-68} width={20} height={26} rx={8} fill={MENTA_S} />
        <rect x={3} y={-70} width={20} height={24} rx={8} fill={MENTA} />
        <rect x={-38} y={-60} width={60} height={12} rx={6} fill={MENTA_S} />
        <path d="M -31 8 Q -8 -2 17 -32" stroke={NARANJA} strokeWidth={9} fill="none" strokeLinecap="round" />
        {[0, 1, 2].map((i) => {
          const x0 = 13 + i * 3.6;
          const y0 = -42 + i * 10;
          return <path key={`cordon${clave}${i}`} d={`M ${x0 - 6} ${y0 - 3} L ${x0 + 6} ${y0 + 3} M ${x0 - 6} ${y0 + 3} L ${x0 + 6} ${y0 - 3}`} stroke={BLANCO} strokeWidth={3.4} strokeLinecap="round" />;
        })}
        <circle cx={-19} cy={-32} r={9} fill={BLANCO} />
        <path d={estrellaD(-19, -32, 6.5)} fill={NARANJA} />
        <rect x={-42} y={16} width={102} height={17} rx={8} fill={BLANCO} />
        <line x1={-36} y1={25} x2={54} y2={25} stroke={BLANCO_S} strokeWidth={2.6} strokeLinecap="round" />
        <path d="M -31 -42 Q -29 -50 -17 -51" stroke="rgba(255,255,255,.55)" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 36 -2 Q 46 -2 50 6" stroke="rgba(255,255,255,.8)" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  /** Pernera de vaquero de a a b (con rodilla k): costura, brillo y el bajo vuelto. */
  const pernera = (hx: number, hy: number, kx: number, ky: number, ax: number, ay: number, lado: number, clave: string) => {
    const d = `M ${hx} ${hy} L ${kx} ${ky} L ${ax} ${ay}`;
    const L = Math.hypot(ax - kx, ay - ky) || 1;
    const ux = (ax - kx) / L;
    const uy = (ay - ky) / L;
    const b0 = [ax - ux * 36, ay - uy * 36];
    const b1 = [ax - ux * 14, ay - uy * 14];
    return (
      <g key={clave}>
        <path d={d} stroke={VAQUERO_S} strokeWidth={62} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 5)" />
        <path d={d} stroke={VAQUERO} strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M ${hx + lado * 21} ${hy + 10} L ${kx + lado * 21} ${ky} L ${b0[0] + lado * 21} ${b0[1]}`} stroke={HILO} strokeWidth={2.8} fill="none" strokeDasharray="8 7" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        <path d={`M ${hx - lado * 10} ${hy + 14} L ${kx - lado * 10} ${ky - 16}`} stroke={VAQUERO_C} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d={`M ${kx - 14} ${ky - 4} Q ${kx} ${ky + 4} ${kx + 14} ${ky - 4} M ${kx - 10} ${ky + 8} Q ${kx} ${ky + 13} ${kx + 10} ${ky + 8}`} stroke={VAQUERO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <line x1={b0[0]} y1={b0[1]} x2={b1[0]} y2={b1[1]} stroke={VAQUERO_C} strokeWidth={66} strokeLinecap="round" />
        <line x1={b0[0] - uy * 28} y1={b0[1] + ux * 28} x2={b0[0] + uy * 28} y2={b0[1] - ux * 28} stroke={aclara(VAQUERO, 0.38)} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  };
  const pierna = (lado: 1 | -1) => {
    const hx = lado * 44;
    if (q.sentado) {
      const sw = Math.sin(f / 7 + (lado > 0 ? 0 : Math.PI) + rS * 3) * q.balancea;
      const kx = lado * 66;
      const ky = hipY + 36;
      const px = lado * 66 + sw * 14;
      const py = -30 - Math.max(0, sw) * 12;
      // muslos en escorzo (vienen hacia nosotros): una masa redonda con la rodilla delante
      return (
        <g key={`pierna${lado}`}>
          {pernera(kx, ky + 10, kx, ky + 12, px, py, lado, `pernS${lado}`)}
          {zapato(px, py, lado, `zapS${lado}`)}
        </g>
      );
    }
    const alza = (lado < 0 ? m.alzaI : m.alzaD) + (lado < 0 ? E.pieI : E.pieD);
    const pieX = lado < 0 ? E.pieIx : E.pieDx;
    const tx = mix(lado * 50 + pieX, lado < 0 ? E.fIx : E.fDx, E.fK);
    const ty = mix(-30 - alza, lado < 0 ? E.fIy : E.fDy, E.fK);
    const {ex, ey, hx: ax, hy: ay} = ik(hx, hipY - m.bote, tx, ty, PIERNA, PIERNA, E.rod > 0.5 ? 1 : lado, 0);
    return (
      <g key={`pierna${lado}`}>
        {pernera(hx, hipY - m.bote, ex, ey, ax, ay, lado, `pern${lado}`)}
        {zapato(ax, ay, lado, `zap${lado}`)}
      </g>
    );
  };

  /** Sentado, los muslos vienen hacia nosotros: van por delante del bajo de la sudadera. */
  const muslos = q.sentado && [-1, 1].map((lado) => {
    const kx = lado * 62;
    const ky = hipY + 40;
    return (
      <g key={`muslo${lado}`}>
        <ellipse cx={lado * 50} cy={hipY + 22} rx={56} ry={40} fill={VAQUERO_S} />
        <ellipse cx={lado * 50} cy={hipY + 16} rx={56} ry={38} fill={VAQUERO} />
        <ellipse cx={kx} cy={ky + 5} rx={40} ry={32} fill={VAQUERO_S} />
        <ellipse cx={kx} cy={ky} rx={39} ry={31} fill={VAQUERO} />
        <ellipse cx={kx - lado * 9} cy={ky - 12} rx={16} ry={9} fill={VAQUERO_C} opacity={0.85} />
        <path d={`M ${kx - 20} ${ky + 16} Q ${kx} ${ky + 24} ${kx + 20} ${ky + 16}`} stroke={VAQUERO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <path d={`M ${lado * 100} ${hipY + 4} Q ${lado * 104} ${hipY + 30} ${kx + lado * 34} ${ky + 8}`} stroke={HILO} strokeWidth={2.6} fill="none" strokeDasharray="7 6" opacity={0.7} strokeLinecap="round" />
      </g>
    );
  });

  // ── tronco: sudadera con capucha ──
  const torsoD = `M -94 ${wy} C -100 ${wy - 80} -112 ${sy + 64} -106 ${sy + 28} Q -100 ${sy} -62 ${sy - 6} L 62 ${sy - 6} Q 100 ${sy} 106 ${sy + 28} C 112 ${sy + 64} 100 ${wy - 80} 94 ${wy} Z`;
  const bolsilloD = `M -68 ${wy - 22} L -54 ${wy - 104} Q 0 ${wy - 114} 54 ${wy - 104} L 68 ${wy - 22} Z`;
  const gT = aTronco(0, 1);
  const cuerdaT = aTronco(cuerda[0], cuerda[1]);
  const capucha = (
    <g key="capucha">
      <path d={`M -84 ${sy + 34} C -104 ${sy - 30} -64 ${sy - 64} 0 ${sy - 62} C 64 ${sy - 64} 104 ${sy - 30} 84 ${sy + 34} Z`} fill={NARANJA_S} transform="translate(0 8)" />
      <path d={`M -84 ${sy + 34} C -104 ${sy - 30} -64 ${sy - 64} 0 ${sy - 62} C 64 ${sy - 64} 104 ${sy - 30} 84 ${sy + 34} Z`} fill={NARANJA} />
      <path d={`M -70 ${sy - 22} Q -50 ${sy - 52} -8 ${sy - 54}`} stroke="rgba(255,255,255,.3)" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
  const vaqueroArriba = (
    <g key="cintura">
      <rect x={-94} y={hipY - 24} width={188} height={70} rx={30} fill={VAQUERO_S} transform="translate(0 5)" />
      <rect x={-94} y={hipY - 24} width={188} height={70} rx={30} fill={VAQUERO} />
      {[-1, 1].map((l) => (
        <g key={`bolsV${l}`}>
          <path d={`M ${l * 58} ${wy + 2} Q ${l * 66} ${hipY + 32} ${l * 92} ${hipY + 34}`} stroke={VAQUERO_S} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d={`M ${l * 52} ${wy + 4} Q ${l * 60} ${hipY + 38} ${l * 90} ${hipY + 42}`} stroke={HILO} strokeWidth={2.4} fill="none" strokeDasharray="6 6" opacity={0.7} />
          <circle cx={l * 62} cy={wy + 6} r={3.6} fill={AMARILLO} />
        </g>
      ))}
      <path d={`M 0 ${wy + 4} L 0 ${hipY + 42} M 14 ${wy + 4} Q 16 ${hipY + 36} 2 ${hipY + 44}`} stroke={HILO} strokeWidth={2.4} fill="none" strokeDasharray="6 6" opacity={0.7} />
    </g>
  );
  const cordon = (l: number) => {
    const ox = l * 21;
    const oy = sy + 24;
    const largo = 96;
    const tx = ox + gT[0] * largo + cuerdaT[0] * (l > 0 ? 1 : 0.8) + l * 3;
    const ty = oy + gT[1] * largo + cuerdaT[1] * 0.5;
    const cx = (ox + tx) / 2 + cuerdaT[0] * 0.3 + l * 4;
    const cy = (oy + ty) / 2;
    const a = Math.atan2(ty - cy, tx - cx);
    return (
      <g key={`cordon${l}`}>
        <circle cx={ox} cy={oy} r={7} fill={METAL_S} />
        <circle cx={ox} cy={oy - 1} r={5.5} fill={METAL} />
        <path d={`M ${ox} ${oy} Q ${cx} ${cy} ${tx} ${ty}`} stroke={BLANCO_S} strokeWidth={7} fill="none" strokeLinecap="round" transform="translate(1.5 2.5)" />
        <path d={`M ${ox} ${oy} Q ${cx} ${cy} ${tx} ${ty}`} stroke={BLANCO} strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${gra(a) - 90} ${tx} ${ty})`}>
          <rect x={tx - 5} y={ty - 2} width={10} height={20} rx={4} fill={METAL_S} />
          <rect x={tx - 5} y={ty - 4} width={10} height={20} rx={4} fill={METAL} />
          <line x1={tx - 2} y1={ty} x2={tx - 2} y2={ty + 12} stroke="rgba(255,255,255,.9)" strokeWidth={2} strokeLinecap="round" />
        </g>
      </g>
    );
  };
  const torso = (
    <g key="torso">
      <path d={torsoD} fill={NARANJA_S} transform="translate(0 12)" />
      <path d={torsoD} fill={NARANJA} />
      <path d={`M 40 ${sy - 6} L 62 ${sy - 6} Q 100 ${sy} 106 ${sy + 28} C 112 ${sy + 64} 100 ${wy - 80} 94 ${wy} L 58 ${wy} C 76 ${wy - 90} 72 ${sy + 50} 40 ${sy - 6} Z`} fill={NARANJA_S} opacity={0.5} />
      <path d={`M -92 ${sy + 26} Q -78 ${sy + 4} -44 ${sy}`} stroke="rgba(255,255,255,.35)" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M -96 ${sy + 70} Q -100 ${sy + 120} -94 ${sy + 160}`} stroke="rgba(255,255,255,.18)" strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* costuras raglán */}
      {[-1, 1].map((l) => (
        <path key={`raglan${l}`} d={`M ${l * 44} ${sy - 2} Q ${l * 70} ${sy + 30} ${l * 102} ${sy + 72}`} stroke={NARANJA_O} strokeWidth={2.6} fill="none" strokeDasharray="7 6" strokeLinecap="round" opacity={0.55} />
      ))}
      {/* bolsillo canguro */}
      <path d={bolsilloD} fill={NARANJA_S} transform="translate(0 6)" />
      <path d={bolsilloD} fill={NARANJA} />
      <path d={`M -54 ${wy - 104} L -68 ${wy - 22}`} stroke={NARANJA_O} strokeWidth={8} strokeLinecap="round" />
      <path d={`M 54 ${wy - 104} L 68 ${wy - 22}`} stroke={NARANJA_O} strokeWidth={8} strokeLinecap="round" />
      <path d={`M -44 ${wy - 98} Q 0 ${wy - 106} 44 ${wy - 98}`} stroke={NARANJA_S} strokeWidth={2.6} fill="none" strokeDasharray="6 5" strokeLinecap="round" />
      <path d={`M -40 ${wy - 94} Q -10 ${wy - 100} 16 ${wy - 99}`} stroke="rgba(255,255,255,.28)" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* bajo acanalado */}
      <rect x={-96} y={wy - 28} width={192} height={32} rx={14} fill={NARANJA_O} transform="translate(0 4)" />
      <rect x={-96} y={wy - 28} width={192} height={32} rx={14} fill={NARANJA_S} />
      {Array.from({length: 17}, (_, i) => -80 + i * 10).map((x) => (
        <line key={`bajo${x}`} x1={x} y1={wy - 22} x2={x} y2={wy - 2} stroke={NARANJA_O} strokeWidth={2.6} strokeLinecap="round" opacity={0.5} />
      ))}
      {/* parche: carita que guiña */}
      <g transform={`translate(-54 ${sy + 76}) rotate(-8)`}>
        <circle cx={0} cy={3} r={19} fill={AMARILLO_S} />
        <circle cx={0} cy={0} r={19} fill={AMARILLO} />
        <circle cx={0} cy={0} r={15} fill="none" stroke={AMARILLO_S} strokeWidth={2} strokeDasharray="3 3" />
        <circle cx={-6} cy={-4} r={2.8} fill={TINTA} />
        <path d="M 3 -4 L 10 -4" stroke={TINTA} strokeWidth={2.8} strokeLinecap="round" />
        <path d="M -8 4 Q 0 12 9 4" stroke={TINTA} strokeWidth={2.8} fill="none" strokeLinecap="round" />
        <path d="M -12 -8 Q -8 -14 -2 -15" stroke="rgba(255,255,255,.7)" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
  // el hueco de la capucha (forro), el cuello y el borde del escote
  const cuello = (
    <g key="cuello">
      <ellipse cx={0} cy={sy - 10} rx={48} ry={24} fill={NARANJA_O} />
      <rect x={-27} y={-610 + hyOff} width={54} height={Math.max(0, sy - (-610 + hyOff) + 4)} fill={PIEL} />
      <path d={`M -27 ${-586 + hyOff} Q 0 ${-566 + hyOff} 27 ${-586 + hyOff} L 27 ${-576 + hyOff} Q 0 ${-556 + hyOff} -27 ${-576 + hyOff} Z`} fill={PIEL_S} />
      <path d={`M -48 ${sy - 8} Q 0 ${sy + 30} 48 ${sy - 8}`} stroke={NARANJA_S} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M -44 ${sy - 12} Q 0 ${sy + 24} 44 ${sy - 12}`} stroke={NARANJA} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );

  // ── cascos: al cuello (0) o en las orejas (1) ──
  const auri = (l: number) => {
    const Pn = [l * 68, sy + 2];
    const Ph = ap(mul(m.Mh, rot(E.cRot, 0, -700)), l * 106, -678);
    const arco = Math.sin(Math.PI * cl(cascos)) * 26;
    return [mix(Pn[0], Ph[0], cl(cascos)) + l * arco, mix(Pn[1], Ph[1], cl(cascos)) - arco * 0.5];
  };
  const PL = auri(-1);
  const PR = auri(1);
  const arcoCtrl = (() => {
    const Cn = [0, sy - 62];
    const Ch = ap(mul(m.Mh, rot(E.cRot, 0, -700)), 0, -900);
    return [mix(Cn[0], Ch[0], cl(cascos)), mix(Cn[1], Ch[1], cl(cascos))];
  })();
  const angCab = m.inclCab + E.cRot;
  const cascosDiadema = (
    <g key="diadema">
      <path d={`M ${PL[0]} ${PL[1] - 20} Q ${arcoCtrl[0]} ${arcoCtrl[1]} ${PR[0]} ${PR[1] - 20}`} stroke={ALMOHADILLA} strokeWidth={17} fill="none" strokeLinecap="round" />
      <path d={`M ${PL[0]} ${PL[1] - 22} Q ${arcoCtrl[0]} ${arcoCtrl[1] - 3} ${PR[0]} ${PR[1] - 22}`} stroke={MENTA} strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d={`M ${mix(PL[0], arcoCtrl[0], 0.4)} ${mix(PL[1], arcoCtrl[1], 0.45) - 4} Q ${arcoCtrl[0]} ${mix(PL[1], arcoCtrl[1], 0.9) - 4} ${mix(PR[0], arcoCtrl[0], 0.55)} ${mix(PR[1], arcoCtrl[1], 0.5) - 4}`} stroke="rgba(255,255,255,.55)" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
  const auricularSvg = (l: number, P: number[]) => {
    const g = mix(l * 24, angCab, cl(cascos)) + (cascos < 0.5 ? E.cRot * 0.6 : 0);
    return (
      <g key={`auri${l}`} transform={`rotate(${g} ${P[0]} ${P[1]})`}>
        <ellipse cx={P[0] - l * 10} cy={P[1]} rx={15} ry={31} fill={ALMOHADILLA} />
        <ellipse cx={P[0] + l * 4} cy={P[1] + 5} rx={25} ry={33} fill={MENTA_S} />
        <ellipse cx={P[0] + l * 4} cy={P[1]} rx={25} ry={33} fill={MENTA} />
        <ellipse cx={P[0] + l * 8} cy={P[1]} rx={14} ry={21} fill={MENTA_C} />
        <circle cx={P[0] + l * 8} cy={P[1]} r={6} fill={NARANJA} />
        <path d={`M ${P[0] - 8} ${P[1] - 24} Q ${P[0] + 2} ${P[1] - 32} ${P[0] + 12} ${P[1] - 26}`} stroke="rgba(255,255,255,.7)" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  const cable = (() => {
    const a = [PL[0] - 4, PL[1] + 30];
    const bq = [-60, wy - 86];
    const c = [mix(a[0], bq[0], 0.5) - 26 + cuerdaT[0] * 0.8, mix(a[1], bq[1], 0.5) + 30 + cuerdaT[1] * 0.4];
    const dC = `M ${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${bq[0]} ${bq[1]}`;
    return (
      <g key="cable">
        <path d={dC} stroke={ALMOHADILLA} strokeWidth={6} fill="none" strokeLinecap="round" transform="translate(1 3)" opacity={0.6} />
        <path d={dC} stroke={ALMOHADILLA} strokeWidth={5} fill="none" strokeLinecap="round" />
        <rect x={bq[0] - 5} y={bq[1] - 12} width={10} height={16} rx={4} fill={METAL} transform={`rotate(-18 ${bq[0]} ${bq[1]})`} />
      </g>
    );
  })();

  // el saco (con la mano que lo lleva)
  const saco = brazos[1].mano === 'saco' && (
    <g key="saco" transform={`translate(${brazos[1].hx + 64} ${brazos[1].hy - 14}) rotate(${-14 + Math.sin(f / 5) * 4 * q.anda}) scale(1.2)`}>
      <path d="M -70 -60 Q -110 70 -40 92 L 40 92 Q 110 70 70 -60 Z" fill="#b8924f" transform="translate(0 7)" />
      <path d="M -70 -60 Q -110 70 -40 92 L 40 92 Q 110 70 70 -60 Z" fill="#d8b36a" />
      <path d="M -40 -60 L -52 -96 L 52 -96 L 40 -60 Z" fill="#c29a4e" />
      <rect x={-46} y={-72} width={92} height={18} rx={7} fill="#8a5a1d" />
      <path d="M -52 -30 Q -70 20 -48 62" stroke="rgba(255,255,255,.3)" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M 50 -40 L 58 -10 M 40 70 L 60 40" stroke="#a37c3c" strokeWidth={3} strokeDasharray="5 5" strokeLinecap="round" />
      <text x={0} y={52} textAnchor="middle" fontFamily={F.titulo} fontWeight={900} fontSize={72} fill="#8a5a1d">€</text>
    </g>
  );

  // ── rizos (cada uno con su muelle; de punta con la electricidad) ──
  const saltaPelo = (i: number) => aCabeza(fam[i][0] + E.peloX, fam[i][1]);
  const chispazo = punta > 0.55;
  const coil = (x: number, y: number, r: number, clave: string, claro: boolean) => (
    <g key={clave}>
      <circle cx={x} cy={y + 5} r={r} fill={PELO} />
      <circle cx={x} cy={y} r={r} fill={claro ? PELO_C : PELO_M} />
      <path d={`M ${x + r * 0.45} ${y + r * 0.05} A ${r * 0.48} ${r * 0.48} 0 1 1 ${x - r * 0.05} ${y - r * 0.46}`} stroke={PELO} strokeWidth={Math.max(2.5, r * 0.2)} fill="none" strokeLinecap="round" />
      <path d={`M ${x - r * 0.76} ${y - r * 0.12} A ${r * 0.78} ${r * 0.78} 0 0 1 ${x - r * 0.08} ${y - r * 0.77}`} stroke={PELO_B} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>
  );
  const norm = (x: number, y: number) => {
    const l = Math.hypot(x, y) || 1;
    return [x / l, y / l];
  };
  const rizoSvg = (rz: Rizo, i: number) => {
    const a = (rz.a * Math.PI) / 180;
    const ax = Math.cos(a) * rz.r * 1.04;
    const ay = CENTRO_PELO + Math.sin(a) * rz.r;
    const cae = rz.cae * (1 - punta);
    const [ux, uy] = norm(Math.cos(a) + gravH[0] * cae, Math.sin(a) + gravH[1] * cae);
    const [vx, vy0] = saltaPelo(rz.fam);
    // los de delante no caen sobre los ojos
    const vy = rz.capa ? Math.min(vy0, 8) : vy0;
    const sway = Math.sin(f / 23 + i * 1.7) * 1.6;
    const largo = 1 + punta * 1.4;
    const out: React.ReactNode[] = [];
    for (let j = rz.n - 1; j >= 0; j--) {
      const d = j * rz.t * 0.72 * largo;
      const w = (j + 1) / rz.n;
      const zz = punta * (j % 2 ? 7 : -7) + (chispazo ? (rnd(`z${i}-${j}-${f}`) - 0.5) * 7 : 0);
      const pY = E.peloY * (rz.capa ? 1 : 0.4);
      const x = ax + ux * d - uy * zz + (vx + sway) * w + gravH[0] * pY * w;
      const y = ay + uy * d + ux * zz + vy * w + gravH[1] * pY * w;
      const r = rz.t * (1 - j * 0.15) * (1 - punta * 0.2);
      out.push(coil(x, y, r, `rz${i}-${j}`, (i + j) % 3 === 0));
    }
    return <g key={`rizo${i}`}>{out}</g>;
  };
  const colgando = (x0: number, y0: number, t: number, n: number, iF: number, clave: string, levanta = 0) => {
    const [vx, vy1] = saltaPelo(iF % 3);
    const vy = Math.min(vy1, 6);
    const arriba = norm(x0 / 70, -1);
    const [ux, uy] = norm(mix(gravH[0], arriba[0], Math.max(punta, levanta)), mix(gravH[1], arriba[1], Math.max(punta, levanta)));
    const out: React.ReactNode[] = [];
    for (let j = n - 1; j >= 0; j--) {
      const w = (j + 1) / n;
      const d = j * t * 0.78 * (1 + punta);
      const x = x0 + ux * d + (vx * 0.8 + Math.sin(f / 19 + iF) * 1.2) * w;
      const y = y0 + uy * d + vy * 0.8 * w + E.peloY * 0.6 * w;
      out.push(coil(x, y, t * (1 - j * 0.16), `${clave}-${j}`, j === 0));
    }
    return <g key={clave}>{out}</g>;
  };

  // ── cara ──
  const ojo = (lado: number) => {
    const cx = lado * 36 + fx;
    const cy = -685 + fy;
    const k = `ojo${lado}`;
    if (ojos === 'feliz' || (ojos === 'guiño' && lado > 0)) {
      return (
        <g key={k}>
          <path d={`M ${cx - 17} ${cy + 5} Q ${cx} ${cy - 15} ${cx + 17} ${cy + 5}`} stroke={TINTA} strokeWidth={6.5} fill="none" strokeLinecap="round" />
          <path d={`M ${cx + lado * 15} ${cy + 1} L ${cx + lado * 22} ${cy - 4}`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    }
    if (ojos === 'cerrados') {
      return (
        <g key={k}>
          <path d={`M ${cx - 17} ${cy + 1} Q ${cx} ${cy + 13} ${cx + 17} ${cy + 1}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M ${cx + lado * 15} ${cy + 4} L ${cx + lado * 22} ${cy}`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    }
    if (ojos === 'apretados') {
      const sN = -lado;
      return <path key={k} d={`M ${cx - sN * 12} ${cy - 13} L ${cx + sN * 11} ${cy} L ${cx - sN * 12} ${cy + 13}`} stroke={TINTA} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    }
    if (ojos === 'espiral') {
      const pts = Array.from({length: 30}, (_, i) => {
        const t = i / 29;
        const a = t * Math.PI * 4.4 + f * 0.45 * lado;
        const rr = 1.5 + t * 15;
        return `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr * 1.15).toFixed(1)}`;
      });
      return (
        <g key={k}>
          <ellipse cx={cx} cy={cy} rx={19} ry={23} fill="#fff" />
          <path d={`M ${pts.join(' L ')}`} stroke={TINTA} strokeWidth={3.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    const sorpresa = ojos === 'sorpresa';
    const g = q.ojoG * (sorpresa ? 1.1 : 1);
    const rx = 18.5 * g;
    const ry = 22.5 * g;
    const parpadeo = parp(lado > 0 ? f - 1 : f);
    const parpado = Math.max(parpadoBase, parpadeo);
    const y0 = cy - ry + 2 * ry * cl(parpado);
    const ri = sorpresa ? 10 : 12.5;
    const ix = cx + mx * 5 - lado * E.bizco * 7;
    const iy = cy + my * 7 + 2;
    const pu = (sorpresa ? 4.5 : 6) * q.pupila;
    const media = y0 <= cy - ry ? 0 : rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
    return (
      <g key={k}>
        {debajo(cx, cy, rx, ry, y0, '#fff')}
        {debajo(ix, iy, ri, ri, y0, IRIS)}
        {debajo(ix, iy + ri * 0.35, ri * 0.7, ri * 0.55, y0, IRIS_C)}
        {debajo(ix, iy, pu, pu, y0, TINTA)}
        {iy - 5 > y0 + 4 && <circle cx={ix + 4.5} cy={iy - 5} r={4} fill="#fff" />}
        {iy + 4 > y0 + 1.8 && <circle cx={ix - 4} cy={iy + 4.5} r={1.9} fill="rgba(255,255,255,.75)" />}
        {parpado > 0.08 ? (
          media > 0 && <line x1={cx - media - 1} y1={y0} x2={cx + media + 1} y2={y0} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        ) : (
          <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`} stroke={TINTA} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        )}
        <path d={`M ${cx + lado * rx * 0.86} ${Math.max(y0, cy - ry * 0.55)} L ${cx + lado * (rx + 6)} ${Math.max(y0, cy - ry * 0.55) - 5}`} stroke={TINTA} strokeWidth={3.6} strokeLinecap="round" />
        {/* el moflete empuja el párpado de abajo al sonreír */}
        {mof > 0.05 && <ellipse cx={cx} cy={cy + ry + 13 - mof * 12} rx={rx + 7} ry={13} fill={PIEL} />}
        {mof > 0.05 && <path d={`M ${cx - rx * 0.8} ${cy + ry + 1 - mof * 12} Q ${cx} ${cy + ry - 5 - mof * 12} ${cx + rx * 0.8} ${cy + ry + 1 - mof * 12}`} stroke={PIEL_S} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />}
      </g>
    );
  };
  const ceja = (lado: number) => {
    const alza = cejas + asim * lado * 0.45 + (bocaT === 'mueca' ? (lado > 0 ? 0.3 : -0.15) : 0);
    const cx = lado * 37 + fx * 1.1;
    const cy = -728 - alza * 13 + fy * 0.6;
    const xi = cx - lado * 22;
    const xo = cx + lado * 23;
    const yi = cy + ceno * 8;
    const yo = cy + 3 - ceno * 2;
    const ctrl = cy - 10 - alza * 2;
    return (
      <g key={`ceja${lado}`}>
        <path d={`M ${xi} ${yi} Q ${cx} ${ctrl} ${xo} ${yo}`} stroke={PELO} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d={`M ${xi + lado * 5} ${yi - 3} Q ${cx} ${ctrl - 3} ${xo - lado * 7} ${yo - 3}`} stroke={PELO_C} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.75} />
      </g>
    );
  };
  const bocaSvg = () => {
    const x = fx * 1.05;
    const y = -623 + fy * 0.5;
    const hoyuelo = (l: number, dy = -10) => (
      <path key={`hoy${l}`} d={`M ${x + l * 44} ${y + dy - 7} Q ${x + l * 51} ${y + dy} ${x + l * 45} ${y + dy + 7}`} stroke={PIEL_S} strokeWidth={3.6} fill="none" strokeLinecap="round" />
    );
    const abierta = (w: number, h: number, top: number, sonrie: boolean) => (
      <g>
        <path d={`M ${x - w} ${top} Q ${x} ${top + (sonrie ? 9 : 3)} ${x + w} ${top} Q ${x + w * 0.8} ${top + h} ${x} ${top + h} Q ${x - w * 0.8} ${top + h} ${x - w} ${top} Z`} fill={BOCA} />
        {h > 16 && <ellipse cx={x} cy={top + h * 0.8} rx={w * 0.45} ry={h * 0.2} fill={LENGUA} />}
        {h > 9 && <path d={`M ${x - w * 0.84} ${top + 2} Q ${x} ${top + (sonrie ? 11 : 5)} ${x + w * 0.84} ${top + 2} L ${x + w * 0.72} ${top + 11} Q ${x} ${top + (sonrie ? 19 : 14)} ${x - w * 0.72} ${top + 11} Z`} fill={DIENTE} />}
        <path d={`M ${x - w * 0.38} ${top + h + 8} Q ${x} ${top + h + 12} ${x + w * 0.38} ${top + h + 8}`} stroke={PIEL_S} strokeWidth={4} fill="none" strokeLinecap="round" />
        {sonrie && hoyuelo(-1)}
        {sonrie && hoyuelo(1)}
      </g>
    );
    switch (bocaT) {
      case 'sonrisota':
        return abierta(40, 36, y - 8, true);
      case 'risa':
        return abierta(46, 54, y - 12, true);
      case 'abierta':
        return abierta(32, 30, y - 6, true);
      case 'habla': {
        const sonrie = ['sonrisota', 'risa', 'sonrisa', 'ladeada', 'abierta'].includes(q.bocaE);
        return abierta(30 - apertura * 4, 5 + apertura * 30, y - 6, sonrie);
      }
      case 'sonrisa':
        return (
          <g>
            <path d={`M ${x - 32} ${y - 7} Q ${x} ${y + 20} ${x + 32} ${y - 7}`} stroke={BOCA} strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d={`M ${x - 12} ${y + 17} Q ${x} ${y + 20} ${x + 12} ${y + 17}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            {hoyuelo(-1, -8)}
            {hoyuelo(1, -8)}
          </g>
        );
      case 'o':
        return (
          <g>
            <ellipse cx={x} cy={y + 6} rx={14} ry={17} fill={BOCA} />
            <ellipse cx={x} cy={y + 14} rx={8} ry={5} fill={LENGUA} />
            <path d={`M ${x - 8} ${y - 6} Q ${x} ${y - 9} ${x + 8} ${y - 6}`} stroke={DIENTE} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'plana':
        return <path d={`M ${x - 19} ${y + 3} Q ${x} ${y + 6} ${x + 19} ${y}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
      case 'mueca':
        return <path d={`M ${x - 20} ${y + 6} Q ${x - 3} ${y - 1} ${x + 20} ${y - 3}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
      case 'ladeada':
        return (
          <g>
            <path d={`M ${x - 24} ${y + 2} Q ${x + 2} ${y + 12} ${x + 28} ${y - 9}`} stroke={BOCA} strokeWidth={7} fill="none" strokeLinecap="round" />
            {hoyuelo(1, -12)}
          </g>
        );
      case 'duda':
        return <path d={`M ${x - 22} ${y + 5} q 11 -9 22 -2 q 11 7 22 -5`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
      case 'triste':
        return <path d={`M ${x - 24} ${y + 10} Q ${x} ${y - 8} ${x + 24} ${y + 10}`} stroke={BOCA} strokeWidth={7} fill="none" strokeLinecap="round" />;
      case 'lengua':
        return (
          <g>
            <path d={`M ${x - 7} ${y + 4} Q ${x - 8} ${y + 26} ${x + 6} ${y + 26} Q ${x + 18} ${y + 25} ${x + 16} ${y + 4} Z`} fill={LENGUA} />
            <line x1={x + 5} y1={y + 8} x2={x + 5} y2={y + 18} stroke="#e0566a" strokeWidth={2.6} strokeLinecap="round" />
            <path d={`M ${x - 26} ${y - 2} Q ${x} ${y + 12} ${x + 26} ${y - 2}`} stroke={BOCA} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'bostezo':
      case 'grande': {
        const a = cl(E.abre);
        const rx = bocaT === 'bostezo' ? 20 + 10 * a : 26 + 7 * a;
        const ry = bocaT === 'bostezo' ? 8 + 32 * a : 8 + 19 * a;
        const cy = y + 4 + ry * 0.55;
        return (
          <g>
            <ellipse cx={x} cy={cy} rx={rx} ry={ry} fill={BOCA} />
            <ellipse cx={x} cy={cy + ry * 0.55} rx={rx * 0.6} ry={ry * 0.35} fill={LENGUA} />
            <path d={`M ${x - rx * 0.62} ${cy - ry * 0.8} Q ${x} ${cy - ry * 1.02} ${x + rx * 0.62} ${cy - ry * 0.8} L ${x + rx * 0.5} ${cy - ry * 0.6} Q ${x} ${cy - ry * 0.72} ${x - rx * 0.5} ${cy - ry * 0.6} Z`} fill={DIENTE} />
          </g>
        );
      }
      case 'tiembla': {
        const t = Math.sin(f * 2.1) * 2;
        return <path d={`M ${x - 24} ${y + 6 + t} q 6 -8 12 0 q 6 8 12 0 q 6 -8 12 0 q 6 8 12 0`} stroke={BOCA} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      }
      case 'silba':
        return (
          <g>
            <ellipse cx={x + 10} cy={y + 5} rx={12} ry={12} fill="#b85a5a" />
            <ellipse cx={x + 10} cy={y + 5} rx={5} ry={5.5} fill={BOCA} />
          </g>
        );
      case 'morros':
        return (
          <g>
            <ellipse cx={x + 2} cy={y + 4} rx={14} ry={10} fill="#a24a4a" />
            <ellipse cx={x + 2} cy={y + 2} rx={13} ry={8} fill="#c46262" />
            <path d={`M ${x - 7} ${y + 3} L ${x + 11} ${y + 3}`} stroke={BOCA} strokeWidth={3} strokeLinecap="round" />
            <ellipse cx={x - 3} cy={y - 1} rx={4} ry={2} fill="rgba(255,255,255,.4)" />
          </g>
        );
      case 'dientes':
        return (
          <g>
            <rect x={x - 29} y={y - 8} width={58} height={28} rx={13} fill={BOCA} />
            <rect x={x - 25} y={y - 5} width={50} height={22} rx={10} fill={DIENTE} />
            <path d={`M ${x - 23} ${y + 6} L ${x + 23} ${y + 6} M ${x - 8} ${y - 4} L ${x - 8} ${y + 16} M ${x + 8} ${y - 4} L ${x + 8} ${y + 16}`} stroke="#d9cfe8" strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      default:
        return <path d={`M ${x - 20} ${y} Q ${x} ${y + 14} ${x + 20} ${y}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
    }
  };
  /** Gota con volumen (sudor, lágrimas). */
  const gota = (x: number, y: number, sc0: number, clave: string, color = GOTA, giroG = 0) => {
    const d = 'M 0 -22 Q 15 -2 13 9 Q 11 22 0 22 Q -11 22 -13 9 Q -15 -2 0 -22 Z';
    return (
      <g key={clave} transform={`translate(${x} ${y}) rotate(${giroG}) scale(${sc0})`}>
        <path d={d} fill={oscurece(color, 0.78)} transform="translate(0 4)" />
        <path d={d} fill={color} />
        <ellipse cx={-4} cy={6} rx={3.5} ry={6} fill="rgba(255,255,255,.75)" />
      </g>
    );
  };

  const barba = (() => {
    const pt = (th: number, rx: number, ry: number) => [Math.cos((th * Math.PI) / 180) * rx, -684 + Math.sin((th * Math.PI) / 180) * ry];
    const ths = Array.from({length: 13}, (_, i) => 12 + i * 13);
    const fuera = ths.map((t) => pt(t, 92, 105));
    const dentro = [...ths].reverse().map((t) => pt(t, 72, 79));
    const d = `M ${[...fuera, ...dentro].map(([a, bb]) => `${a.toFixed(1)} ${bb.toFixed(1)}`).join(' L ')} Z`;
    return (
      <g key="barba">
        <path d={d} fill={PELO} opacity={0.17} strokeLinejoin="round" />
        <path d={`M ${fx - 30} ${-642 + fy * 0.5} Q ${fx} ${-652 + fy * 0.5} ${fx + 30} ${-642 + fy * 0.5} Q ${fx} ${-637 + fy * 0.5} ${fx - 30} ${-642 + fy * 0.5} Z`} fill={PELO} opacity={0.16} />
        {Array.from({length: 46}, (_, i) => {
          const th = 14 + rnd(`bt${i}`) * 152;
          const [ox, oy] = pt(th, 90, 103);
          const [ix, iy] = pt(th, 74, 81);
          const u = rnd(`bd${i}`);
          return <circle key={`pelillo${i}`} cx={mix(ox, ix, u)} cy={mix(oy, iy, u)} r={1.4} fill={PELO} opacity={0.2} />;
        })}
      </g>
    );
  })();

  const cabezaD = 'M 0 -786 C 58 -786 96 -748 96 -686 C 96 -632 80 -598 52 -582 C 32 -572 -32 -572 -52 -582 C -80 -598 -96 -632 -96 -686 C -96 -748 -58 -786 0 -786 Z';
  const peloAtras = (
    <g key="peloAtras">
      <path d="M -112 -662 C -128 -764 -70 -800 0 -800 C 70 -800 128 -764 112 -662 Q 102 -640 92 -662 L -92 -662 Q -102 -640 -112 -662 Z" fill={PELO} />
      {RIZOS.map((rz, i) => (rz.capa === 0 ? rizoSvg(rz, i) : null))}
    </g>
  );
  const idLuz = `dani-luz-${sid}`;
  const efCabeza = (
    <g key="efCabeza">
      {E.humo >= 0 &&
        [-1, 1].map((l) =>
          [0, 1, 2].map((i) => {
            const u = ((E.humo + i * 8 + (l > 0 ? 4 : 0)) % 24) / 24;
            const x = l * (104 + u * 36 + Math.sin(u * 7 + i) * 6);
            const y = -676 - u * 120;
            const rr = 10 + u * 22;
            return (
              <g key={`humo${l}${i}`} opacity={1 - u * 0.75}>
                <circle cx={x} cy={y + 5} r={rr} fill="#b9b0e6" />
                <circle cx={x} cy={y} r={rr} fill="#efeaff" />
              </g>
            );
          }),
        )}
      {E.cargando > 0.01 && (
        <g key="cargando" opacity={E.cargando} transform={`translate(0 -960) scale(${(0.6 + 0.4 * E.cargando) * 1.35})`}>
          <circle cx={0} cy={4} r={58} fill={oscurece(VIOLETA, 0.5)} />
          <circle cx={0} cy={0} r={58} fill={oscurece(VIOLETA, 0.7)} />
          <circle cx={0} cy={0} r={34} fill="none" stroke="rgba(255,255,255,.15)" strokeWidth={14} />
          {Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
            const cab = (Math.floor(f / 3) % 8 + 8 - i) % 8;
            return <circle key={`carga${i}`} cx={Math.cos(a) * 34} cy={Math.sin(a) * 34} r={10 - cab * 0.8} fill={cab < 2 ? CIAN : BLANCO} opacity={1 - cab * 0.1} />;
          })}
          <path d="M -30 -40 Q -12 -52 8 -52" stroke="rgba(255,255,255,.4)" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      )}
      {E.lineas > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1].map((i) => (
            <path key={`raya${l}${i}`} d={`M ${l * (142 + i * 26)} ${-730 + i * 14} Q ${l * (158 + i * 26)} -670 ${l * (142 + i * 26)} ${-610 - i * 14}`}
              stroke="#fff" strokeWidth={7 - i * 2} fill="none" strokeLinecap="round" opacity={E.lineas * (0.85 - i * 0.25)} />
          )),
        )}
      {E.puntos > 0.01 &&
        [0, 1, 2].map((i) => {
          const sc0 = cl(E.puntos - i);
          return sc0 > 0 && <circle key={`punto${i}`} cx={80 + i * 36} cy={-850 - i * 24} r={12 * sc0} fill="#fff" />;
        })}
      {sudor > 0.01 && (
        <g key="sudor" opacity={cl(sudor * 1.5)}>
          {gota(84, -738 + ((f % 50) / 50) * 18, 1.05 * cl(0.5 + sudor * 0.5), 'sudor1')}
          {sudor > 0.5 && gota(-86, -712 + (((f + 23) % 50) / 50) * 14, 0.75, 'sudor2')}
        </g>
      )}
      {E.lagrima >= 0 && gota(52 + fx, -666 + E.lagrima * 26, 0.55 * cl(E.lagrima * 3) * (1 - cl((E.lagrima - 0.85) * 6)), 'lagrima')}
      {E.bombilla > 0.01 && (
        <g key="bombilla" transform={`translate(${fx * 0.6} -968) scale(${E.bombilla})`}>
          {E.luz > 0.01 && (
            <g opacity={E.luz}>
              <defs>
                <radialGradient id={idLuz}>
                  <stop offset="0%" stopColor="#fff6b0" stopOpacity={0.9} />
                  <stop offset="35%" stopColor="#ffe45c" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#ffe45c" stopOpacity={0} />
                </radialGradient>
              </defs>
              <circle cx={0} cy={-6} r={260} fill={`url(#${idLuz})`} />
              {Array.from({length: 12}, (_, i) => {
                const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
                const r0 = 70 + Math.sin(f / 2 + i) * 4;
                const r1 = r0 + (i % 2 ? 30 : 52) + Math.sin(f / 1.5 + i * 2) * 6;
                return <line key={`rayo${i}`} x1={Math.cos(a) * r0} y1={-6 + Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={-6 + Math.sin(a) * r1} stroke="#ffe45c" strokeWidth={i % 2 ? 7 : 10} strokeLinecap="round" />;
              })}
            </g>
          )}
          <circle cx={0} cy={4} r={46} fill="#b8b0de" />
          <circle cx={0} cy={-6} r={46} fill="#ece8ff" />
          <path d="M -22 22 Q -24 36 -18 46 L 18 46 Q 24 36 22 22 Z" fill="#ece8ff" />
          <g opacity={E.luz}>
            <circle cx={0} cy={-6} r={46} fill="#ffe45c" />
            <path d="M -22 22 Q -24 36 -18 46 L 18 46 Q 24 36 22 22 Z" fill="#ffe45c" />
            <circle cx={0} cy={-6} r={30} fill="#fff8c8" />
          </g>
          <path d="M -12 30 L -12 6 Q -12 -8 -4 -8 Q 4 -8 0 4 Q -4 14 6 10 Q 12 6 12 -6 M 12 -6 L 12 30" stroke={E.luz > 0.5 ? NARANJA : '#8e86b8'} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x={-22} y={44} width={44} height={30} rx={10} fill="#8f96c7" />
          <path d="M -20 54 L 20 54 M -20 64 L 20 64" stroke="#6b72a6" strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={78} r={8} fill="#6b72a6" />
          <path d="M -30 -26 Q -22 -44 -4 -46" stroke="rgba(255,255,255,.8)" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {chispazo &&
        Array.from({length: 5}, (_, i) => {
          const a = -Math.PI * (0.1 + 0.8 * rnd(`zz${i}-${Math.floor(f / 2)}`));
          const R = 130 + rnd(`zr${i}-${Math.floor(f / 2)}`) * 40;
          const x = Math.cos(a) * R;
          const y = CENTRO_PELO + Math.sin(a) * R;
          return <path key={`zap${i}`} d={`M ${x} ${y} l ${6 + i} -10 l -8 4 l 8 -14`} stroke={i % 2 ? AMARILLO : CIAN} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
        })}
    </g>
  );
  const cabezaFrente = (
    <g key="cabeza">
      {[-1, 1].map((l) => (
        <g key={`oreja${l}`}>
          <ellipse cx={l * 94 + fx * 0.4} cy={-668} rx={17} ry={25} fill={PIEL_S} />
          <ellipse cx={l * 94 + fx * 0.4} cy={-672} rx={17} ry={25} fill={PIEL} />
          <path d={`M ${l * 92 + fx * 0.4} ${-686} Q ${l * 102 + fx * 0.4} -672 ${l * 92 + fx * 0.4} -656`} stroke={PIEL_S} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d={cabezaD} fill={PIEL_S} transform="translate(0 10)" />
      <path d={cabezaD} fill={PIEL} />
      <path d="M 50 -770 Q 104 -700 76 -618 Q 60 -584 18 -578 Q 70 -610 74 -680 Q 76 -730 50 -770 Z" fill={PIEL_S} opacity={0.35} />
      <path d="M -74 -736 Q -60 -770 -20 -780" stroke="rgba(255,255,255,.2)" strokeWidth={9} fill="none" strokeLinecap="round" />
      {barba}
      {[-1, 1].map((l) => (
        <g key={`moflete${l}`}>
          <ellipse cx={l * 55 + fx} cy={-642 + fy * 0.5 - mof * 5} rx={18} ry={10} fill={MOFLETE} opacity={0.24 + mof * 0.12} />
          <ellipse cx={l * 58 + fx * 0.9} cy={-664 + fy * 0.5 - mof * 6} rx={9} ry={4.5} fill="rgba(255,255,255,.28)" transform={`rotate(${-l * 16} ${l * 58 + fx * 0.9} ${-664 + fy * 0.5})`} />
        </g>
      ))}
      {bocaT === 'morros' && mof > 0.05 &&
        [-1, 1].map((l) => (
          <g key={`hincha${l}`}>
            <circle cx={l * 44 + fx} cy={-628 + fy * 0.5} r={25 * mof} fill={PIEL_S} />
            <circle cx={l * 44 + fx} cy={-632 + fy * 0.5} r={25 * mof} fill={PIEL} />
            <ellipse cx={l * 44 + fx - 6} cy={-642 + fy * 0.5} rx={8 * mof} ry={5 * mof} fill="rgba(255,255,255,.25)" />
          </g>
        ))}
      {rubor > 0.01 &&
        [-1, 1].map((l) => (
          <g key={`rubor${l}`} opacity={cl(rubor)}>
            <ellipse cx={l * 54 + fx} cy={-640 + fy * 0.5} rx={25} ry={14} fill="#ff4f78" opacity={0.55} />
            {[-10, 0, 10].map((d) => (
              <line key={`rubor${l}${d}`} x1={l * 54 + fx + d - 4} y1={-634 + fy * 0.5} x2={l * 54 + fx + d + 4} y2={-646 + fy * 0.5} stroke="#e02d5a" strokeWidth={3.5} strokeLinecap="round" />
            ))}
          </g>
        ))}
      {ojo(-1)}
      {ojo(1)}
      {ceja(-1)}
      {ceja(1)}
      {(() => {
        const x = fx * 1.2;
        const y = -652 + fy * 0.7;
        const fl = E.nariz * 4;
        return (
          <g key="nariz">
            <path d={`M ${x - 4} ${y - 40} Q ${x - 11} ${y - 20} ${x - 9} ${y - 6}`} stroke={PIEL_S} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.55} />
            <ellipse cx={x + 3} cy={y + 5} rx={17 + fl} ry={12} fill={PIEL_S} />
            <ellipse cx={x} cy={y} rx={16 + fl} ry={12.5} fill={PIEL} />
            <path d={`M ${x - 13 - fl} ${y + 4} Q ${x - 9} ${y + 10} ${x - 4} ${y + 6}`} stroke={PIEL_O} strokeWidth={3.2} fill="none" strokeLinecap="round" />
            <path d={`M ${x + 13 + fl} ${y + 4} Q ${x + 9} ${y + 10} ${x + 4} ${y + 6}`} stroke={PIEL_O} strokeWidth={3.2} fill="none" strokeLinecap="round" />
            <ellipse cx={x - 5} cy={y - 5} rx={5.5} ry={3.5} fill="rgba(255,255,255,.45)" />
          </g>
        );
      })()}
      {bocaSvg()}
      <path d="M -98 -690 C -104 -772 -60 -806 0 -806 C 60 -806 104 -772 98 -690 C 90 -716 76 -740 50 -748 C 24 -756 -24 -756 -50 -748 C -76 -740 -90 -716 -98 -690 Z" fill={PELO} />
      {[-1, 1].map((l) => (
        <path key={`patilla${l}`} d={`M ${l * 96} -706 Q ${l * 98} -678 ${l * 90} -652 L ${l * 81} -656 Q ${l * 86} -682 ${l * 82} -708 Z`} fill={PELO} />
      ))}
      {RIZOS.map((rz, i) => (rz.capa === 1 ? rizoSvg(rz, i) : null))}
      {FLEQUILLO.map(([x0, y0, t, n], i) => colgando(x0, y0, t, n, i, `fleq${i}`))}
      {colgando(-4, -754, 14, 3, 4, 'mechon', E.rizo)}
      {efCabeza}
    </g>
  );

  // ── efectos en coordenadas del mundo (pies en 0, 0; antes de escalar) ──
  const W = (M0: M, x: number, y: number) => ap(M0, x, y);
  const boca0 = W(MH, fx, -612);
  const cabeza0 = W(MH, 0, -700);
  const centro = W(MT, 0, -420);
  /** Onomatopeya en el mundo (x, y), que salta al aparecer y se desvanece; siempre se lee al derecho. */
  const textoEn = (txt: string, x: number, y: number, t: number, c: string, sc0: number, clave: string) => {
    const pop = t < 0.2 ? rebote(t / 0.2) * 1.15 : 1.15 - 0.15 * lin(t, 0.2, 0.5);
    const op = 1 - lin(t, 0.75, 1);
    return (
      <g key={clave} transform={`translate(${x} ${y - t * 30}) scale(${signo * pop * sc0} ${pop * sc0}) rotate(-8)`} opacity={op}>
        <text x={0} y={6} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={64} fill={oscurece(c, 0.55)}>{txt}</text>
        <text x={0} y={0} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={64} fill={c}>{txt}</text>
      </g>
    );
  };
  const texto = (o: Onom, clave: string) => {
    const [x, y] = W(MT, o.x, o.y);
    return textoEn(o.txt, x, y, o.t, o.c, o.s, clave);
  };
  const nota = (x: number, y: number, c: string, sc0: number, giroN: number, op: number, clave: string) => (
    <g key={clave} transform={`translate(${x} ${y}) rotate(${giroN}) scale(${sc0})`} opacity={op}>
      <g transform="translate(0 5)" fill={oscurece(c)}>
        <ellipse cx={0} cy={0} rx={14} ry={10.5} transform="rotate(-22)" />
        <rect x={8} y={-50} width={7} height={50} rx={3.5} />
      </g>
      <ellipse cx={0} cy={0} rx={14} ry={10.5} transform="rotate(-22)" fill={c} />
      <rect x={8} y={-50} width={7} height={50} rx={3.5} fill={c} />
      <path d="M 12 -48 Q 30 -40 26 -20" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />
      <ellipse cx={-4} cy={-3} rx={4} ry={2.5} fill="rgba(255,255,255,.6)" transform="rotate(-22)" />
    </g>
  );
  const panuelo = (x: number, y: number, i: number, giroP: number, clave: string) => {
    const c = CONFETI[i % CONFETI.length];
    return (
      <g key={clave} transform={`translate(${x} ${y}) rotate(${45 + giroP})`}>
        <rect x={-15} y={-11} width={30} height={30} rx={6} fill={oscurece(c, 0.7)} />
        <rect x={-15} y={-15} width={30} height={30} rx={6} fill={c} />
        <path d="M -10 -10 L 10 10" stroke="rgba(255,255,255,.35)" strokeWidth={3} strokeLinecap="round" />
        {i % 3 === 0 && <circle cx={0} cy={0} r={4} fill="rgba(255,255,255,.7)" />}
        <circle cx={-15} cy={-15} r={4} fill={BLANCO} />
      </g>
    );
  };
  const palomaSvg = (x: number, y: number, ala: number, mira: number, clave: string) => {
    const vuela = ala > -0.9;
    const alaY = -ala * 34;
    return (
      <g key={clave} transform={`translate(${x} ${y}) scale(${mira * 1.35} 1.35)`}>
        {vuela && <path d={`M -4 -8 Q -26 ${-18 + alaY} -48 ${-22 + alaY * 1.4} Q -30 ${-4 + alaY * 0.4} -8 4 Z`} fill={BLANCO_S} />}
        <path d="M -40 2 L -64 -8 L -62 10 L -64 22 Z" fill={BLANCO_S} />
        <ellipse cx={0} cy={6} rx={36} ry={24} fill={BLANCO_S} />
        <ellipse cx={0} cy={2} rx={36} ry={24} fill={BLANCO} />
        <circle cx={28} cy={-20} r={16} fill={BLANCO_S} transform="translate(0 3)" />
        <circle cx={28} cy={-20} r={16} fill={BLANCO} />
        <path d="M 42 -22 L 56 -17 L 42 -12 Z" fill={NARANJA} />
        <circle cx={32} cy={-24} r={3.6} fill={TINTA} />
        <circle cx={33} cy={-25} r={1.2} fill="#fff" />
        <ellipse cx={22} cy={-10} rx={6} ry={4} fill={ROSA} opacity={0.35} />
        {vuela ? (
          <path d={`M -2 -6 Q 18 ${-14 + alaY} 34 ${-30 + alaY * 1.5} Q 20 ${-2 + alaY * 0.4} 2 6 Z`} fill="#fff" />
        ) : (
          <>
            <ellipse cx={-8} cy={4} rx={24} ry={14} fill="#e6e1f7" />
            <path d="M -24 4 Q -10 12 8 6 M -20 10 Q -8 16 6 12" stroke={BLANCO_S} strokeWidth={2.6} fill="none" strokeLinecap="round" />
            <path d="M -6 24 L -8 34 M 8 24 L 8 34" stroke={ROSA} strokeWidth={4} strokeLinecap="round" />
          </>
        )}
        <path d="M -24 -12 Q -10 -22 8 -20" stroke="rgba(255,255,255,.9)" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  const efMundo: React.ReactNode[] = [];
  /** Lo que va detrás de él (las ondas del beatbox). */
  const efDetras: React.ReactNode[] = [];
  // rociada del estornudo
  if (E.spray >= 0) {
    const t = E.spray;
    efMundo.push(
      <g key="spray">
        {Array.from({length: 7}, (_, i) => {
          const a = (i / 7) * Math.PI * 2 + 0.3;
          const d = 60 + t * 130;
          return <circle key={`nube${i}`} cx={boca0[0] + Math.cos(a) * d * 0.9} cy={boca0[1] + 20 + Math.sin(a) * d * 0.6} r={14 + t * 28} fill="#efeaff" opacity={0.75 * (1 - t)} />;
        })}
        {Array.from({length: 14}, (_, i) => {
          const a = (i / 14) * Math.PI * 2 + (i % 2) * 0.2;
          const d = 50 + t * (200 + (i % 3) * 40);
          return <circle key={`gotita${i}`} cx={boca0[0] + Math.cos(a) * d} cy={boca0[1] + Math.sin(a) * d * 0.8 + t * t * 60} r={9 - t * 4} fill="#bfeeff" opacity={1 - t * 0.8} />;
        })}
        {textoEn('¡ACHÍS!', boca0[0] + 210, boca0[1] - 120, t, BLANCO, 1.1, 'achis')}
      </g>,
    );
  }
  // ¡uf!
  if (E.resopla >= 0)
    efMundo.push(
      ...[0, 1, 2].map((i) => {
        const u = cl(E.resopla * 1.3 - i * 0.12);
        const x = boca0[0] + 26 + u * (70 + i * 34);
        const y = boca0[1] - u * (20 + i * 22);
        return (
          <g key={`uf${i}`} opacity={u > 0 ? 1 - E.resopla : 0}>
            <circle cx={x} cy={y + 5} r={(12 + i * 5) * (0.5 + u)} fill="#b9b0e6" />
            <circle cx={x} cy={y} r={(12 + i * 5) * (0.5 + u)} fill="#efeaff" />
          </g>
        );
      }),
    );
  // silbido con dos dedos
  if (E.silbido > 0.01)
    efMundo.push(
      <g key="silbido" opacity={E.silbido}>
        {[0, 1, 2].map((i) => {
          const u = ((f + i * 4) % 12) / 12;
          const x0 = boca0[0] + 60 + u * 120;
          const y0 = boca0[1] - 30 - i * 26 - u * 40;
          return <path key={`fiu${i}`} d={`M ${x0} ${y0} q 12 -12 24 0 q 12 12 24 0 q 12 -12 24 0`} stroke={i % 2 ? CIAN : AMARILLO} strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - u} />;
        })}
      </g>,
    );
  // notas musicales
  if (E.notas > 0.01)
    efMundo.push(
      ...[0, 1, 2, 3].map((i) => {
        const u = ((f + i * 11) % 44) / 44;
        const l = i % 2 ? 1 : -1;
        return nota(cabeza0[0] + l * (140 + u * 70) + Math.sin(u * 9 + i) * 12, cabeza0[1] - 20 - u * 190, CONFETI[i % 4], 0.8 + 0.4 * Math.sin(Math.PI * u), Math.sin(u * 8 + i) * 16, E.notas * Math.min(1, Math.sin(Math.PI * u) * 2.2), `nota${i}`);
      }),
    );
  // lagrimones de risa que saltan de los ojos
  if (E.lagrimones > 0.01) {
    for (const l of [-1, 1]) {
      const [ex0, ey0] = W(MH, l * 54 + fx, -680);
      for (let i = 0; i < 7; i++) {
        const u = ((f + i * 2.6) % 18) / 18;
        const T = u * 18;
        const vx = l * (8 + (i % 3) * 3);
        const vy = -8 - (i % 2) * 3.5;
        efMundo.push(gota(ex0 + vx * T, ey0 + vy * T + 0.62 * T * T, 0.5 + (i % 2) * 0.15, `lagrimon${l}${i}`, GOTA, (Math.atan2(vy + 1.24 * T, vx) * 180) / Math.PI - 90));
      }
    }
  }
  // JA JA JA
  if (E.jaja > 0.01)
    efMundo.push(
      ...[0, 1, 2].map((i) => {
        const u = ((f + i * 9) % 27) / 27;
        const l = i % 2 ? 1 : -1;
        return textoEn('JA', cabeza0[0] + l * (160 + u * 60), cabeza0[1] - 70 - u * 110 - i * 20, u, [AMARILLO, ROSA, CIAN][i], 0.9 * E.jaja, `jaja${i}`);
      }),
    );
  // estela de colores al girar
  if (E.estela > 0.01) {
    const alturas = [W(Mc, 0, -130), W(Mc, 0, -330), centro];
    alturas.forEach(([x, y], j) =>
      [0, 1, 2].forEach((i) => {
        const c = CONFETI[(i + j * 2) % CONFETI.length];
        efMundo.push(
          <ellipse key={`estela${j}${i}`} cx={x} cy={y + i * 12} rx={150 + i * 26} ry={24 + i * 6} fill="none" stroke={c} strokeWidth={9 - i * 2}
            strokeDasharray={`${90 + i * 30} ${140 + i * 20}`} strokeDashoffset={-f * 38 - i * 70 - j * 50} strokeLinecap="round" opacity={E.estela * (0.9 - i * 0.2)} />,
        );
      }),
    );
  }
  // polvo del golpe contra el suelo
  if (E.polvo >= 0) {
    const t = E.polvo;
    const x0 = centro[0];
    efMundo.push(
      ...[-1, 1].flatMap((l) =>
        [0, 1, 2].map((i) => (
          <g key={`polvo${l}${i}`} opacity={0.85 * (1 - t)}>
            <circle cx={x0 + l * (60 + i * 50 + t * 150)} cy={-14 - i * 10 - t * 30} r={(16 + i * 6) * (0.6 + t)} fill="#9c8fd0" />
            <circle cx={x0 + l * (60 + i * 50 + t * 150)} cy={-18 - i * 10 - t * 30} r={(16 + i * 6) * (0.6 + t)} fill="#e4defa" />
          </g>
        )),
      ),
    );
  }
  // estallidos de chispas y destellos
  E.chis.forEach(([x, y, t, tam], i) => {
    const [cx, cy] = W(MT, x, y);
    efMundo.push(
      <g key={`chis${i}`}>
        {t < 0.18 && <circle cx={cx} cy={cy} r={(16 + t * 110) * tam} fill="#fff6c8" opacity={0.9} />}
        {t < 0.6 &&
          [0, 1, 2, 3, 4].map((j) => {
            const a = (j / 5) * Math.PI * 2 + 0.6;
            const r0 = (30 + t * 60) * tam;
            return <line key={`golpe${i}${j}`} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * (r0 + 22 * tam)} y2={cy + Math.sin(a) * (r0 + 22 * tam)} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={1 - t / 0.6} />;
          })}
        {Array.from({length: 7}, (_, j) => {
          const a = (j / 7) * Math.PI * 2 - Math.PI / 2;
          const d = (26 + t * (80 + (j % 2) * 34)) * tam;
          const tt = (8 + (j % 2) * 4) * Math.sin(Math.PI * Math.min(1, t * 1.1)) * Math.min(1.4, tam);
          return <path key={`chispa${i}${j}`} d={chispaD(cx + Math.cos(a) * d, cy + Math.sin(a) * d, tt)} fill={CONFETI[j % CONFETI.length]} />;
        })}
      </g>,
    );
  });
  E.dest.forEach(([x, y, fu, tam], i) => {
    const [cx, cy] = W(MT, x, y);
    efMundo.push(
      <g key={`dest${i}`} opacity={fu} transform={`rotate(${f * 4} ${cx} ${cy})`}>
        <path d={chispaD(cx, cy, 16 * tam * (0.6 + 0.4 * fu))} fill="#fff" />
        <circle cx={cx} cy={cy} r={6 * tam} fill="#fff" />
      </g>,
    );
  });
  // confeti que cae de verdad
  E.conf.forEach(([x, y, t, n], i) => {
    const [ox, oy] = W(MT, x, y);
    const T = t * 60;
    for (let j = 0; j < n; j++) {
      const a = -Math.PI / 2 + (rnd(`ca${i}-${j}`) - 0.5) * 2.8;
      const v = 8 + rnd(`cv${i}-${j}`) * 11;
      const dr = 12 * (1 - Math.exp(-T / 12));
      const px = ox + Math.cos(a) * v * dr + Math.sin(T * 0.25 + j) * 10 * lin(T, 8, 30);
      const py = oy + Math.sin(a) * v * dr + 2.6 * Math.max(0, T - 6) * lin(T, 4, 20);
      const c = CONFETI[j % CONFETI.length];
      efMundo.push(
        <rect key={`conf${i}-${j}`} x={px - 7} y={py - 4} width={14} height={8} rx={3} fill={c}
          transform={`rotate(${j * 37 + T * (8 + (j % 5) * 3)} ${px} ${py}) scale(1 ${Math.max(0.15, Math.abs(Math.cos(T * 0.3 + j)))})`} opacity={1 - lin(t, 0.8, 1)} />,
      );
    }
  });
  // la ristra de pañuelos y su montón
  if (E.panV > 0.01) {
    const A = W(MT, brazos[0].cx, brazos[0].cy);
    const B = W(MT, brazos[1].hx, brazos[1].hy);
    const span = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const L = Math.max(E.pan, span);
    const R = L - span;
    const P = [B[0] + 60, -24];
    const len2 = Math.hypot(P[0] - B[0], P[1] - B[1]);
    const n1 = Math.max(1, Math.floor(span / 30));
    const sag = 26 + Math.min(80, R * 0.05);
    const piezas: React.ReactNode[] = [];
    const quad = (p0: number[], c0: number[], p1: number[], t: number) => [
      (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c0[0] + t * t * p1[0],
      (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c0[1] + t * t * p1[1],
    ];
    const c1 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sag];
    for (let i = 0; i <= n1; i++) {
      const [x, y] = quad(A, c1, B, i / n1);
      piezas.push(panuelo(x, y, i, Math.sin(f / 5 + i) * 10, `pan1-${i}`));
    }
    const n2 = Math.floor(Math.min(R, len2) / 30);
    const c2 = [B[0] + 70, (B[1] + P[1]) / 2];
    for (let i = 1; i <= n2; i++) {
      const [x, y] = quad(B, c2, [B[0] + (P[0] - B[0]) * Math.min(1, R / len2), B[1] + (P[1] - B[1]) * Math.min(1, R / len2)], i / Math.max(1, n2));
      piezas.push(panuelo(x, y, n1 + i, Math.sin(f / 4 + i) * 16, `pan2-${i}`));
    }
    const nP = Math.min(44, Math.floor(Math.max(0, R - len2) / 30));
    const ancho = Math.min(190, 40 + nP * 5);
    const monton: React.ReactNode[] = [];
    for (let i = 0; i < nP; i++) {
      const u = rnd(`pm${i}`);
      const x = P[0] + (u - 0.5) * ancho;
      const alt = Math.min(70, 12 + nP * 1.6) * (1 - Math.abs(u - 0.5) * 1.8);
      monton.push(panuelo(x, -10 - rnd(`ph${i}`) * alt, i + 3, rnd(`pr${i}`) * 90, `mon${i}`));
    }
    efMundo.push(
      <g key="panuelos" opacity={E.panV}>
        {monton}
        {piezas}
      </g>,
    );
  }
  // la paloma, sus plumas y el ¡puf!
  if (E.plumas >= 0) {
    const A = W(MT, -250, -450);
    efMundo.push(
      ...Array.from({length: 7}, (_, i) => {
        const T = E.plumas * 26;
        const x = A[0] + (rnd(`plx${i}`) - 0.5) * 60 * Math.min(T, 8) / 2 + Math.sin(T * 0.4 + i) * 16;
        const y = A[1] - 60 * Math.min(1, T / 5) + T * 3 + i * 4;
        return (
          <g key={`pluma${i}`} transform={`translate(${x} ${y}) rotate(${Math.sin(T * 0.3 + i) * 40 + i * 50})`} opacity={1 - lin(E.plumas, 0.7, 1)}>
            <ellipse cx={0} cy={0} rx={6} ry={16} fill={BLANCO} />
            <line x1={0} y1={-14} x2={0} y2={18} stroke={BLANCO_S} strokeWidth={2} strokeLinecap="round" />
          </g>
        );
      }),
    );
    if (E.plumas < 0.3) efMundo.push(<circle key="flashPaloma" cx={A[0]} cy={A[1]} r={40 + E.plumas * 300} fill="#fff" opacity={0.8 * (1 - E.plumas / 0.3)} />);
  }
  if (E.paloma > 0.5) {
    const vuelo = W(MT, E.palX, E.palY);
    const posada = W(MH, 4, -858);
    const x = mix(vuelo[0], posada[0], E.palPosa);
    const y = mix(vuelo[1], posada[1], E.palPosa);
    const mira = E.palPosa > 0.5 ? 1 : Math.sign(gagEn(nGag, kG + 1).palX - E.palX || 1);
    const arrullo = E.palPosa > 0.9 ? Math.sin(f * 0.5) * 3 : 0;
    efMundo.push(palomaSvg(x, y + arrullo, E.palAla, mira, 'paloma'));
  }
  if (E.puf >= 0) {
    const A = W(MT, brazos[0].cx, brazos[0].cy);
    const B = W(MT, brazos[1].hx + 60, 0);
    efMundo.push(
      ...[A, [B[0], -30]].flatMap((P, j) =>
        [0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + j;
          const d = 20 + E.puf * 60;
          return (
            <g key={`puf${j}${i}`} opacity={1 - E.puf}>
              <circle cx={P[0] + Math.cos(a) * d} cy={P[1] + Math.sin(a) * d * 0.7 + 4} r={28 + E.puf * 20} fill="#b9b0e6" />
              <circle cx={P[0] + Math.cos(a) * d} cy={P[1] + Math.sin(a) * d * 0.7} r={28 + E.puf * 20} fill="#efeaff" />
            </g>
          );
        }),
      ),
    );
  }
  // anillos de sonido del beatbox
  if (E.beat >= 0) {
    for (let j = 0; j < 3; j++) {
      const bI = E.beat - j;
      if (bI < 0) continue;
      const edad = E.beatU + 8 * j;
      const fuerte = bI === 6 ? 1.8 : bI % 4 === 1 || bI % 4 === 3 ? 0.7 : 1;
      const r0 = 90 + edad * 17 * fuerte;
      const c = CONFETI[bI % CONFETI.length];
      const grosor = Math.max(2, 14 * (1 - edad / 24));
      efDetras.push(
        <g key={`onda${j}`} opacity={cl(1 - edad / 22)}>
          <ellipse cx={boca0[0] + 10} cy={boca0[1] + 5} rx={r0} ry={r0 * 0.78} fill="none" stroke={oscurece(c, 0.6)} strokeWidth={grosor} />
          <ellipse cx={boca0[0] + 10} cy={boca0[1]} rx={r0} ry={r0 * 0.78} fill={c} fillOpacity={0.06} stroke={c} strokeWidth={grosor} />
          <path d={`M ${boca0[0] + 10 - r0 * 0.7} ${boca0[1] - r0 * 0.5} A ${r0} ${r0 * 0.78} 0 0 1 ${boca0[0] + 10 - r0 * 0.1} ${boca0[1] - r0 * 0.77}`} stroke="rgba(255,255,255,.7)" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>,
      );
    }
  }
  E.onom.forEach((o, i) => efMundo.push(texto(o, `onom${i}`)));

  // ── el suelo: sombra y baldosas de colores ──
  const suelo: React.ReactNode[] = [];
  const hSuelo = Math.max(0, -Math.min(W(Mc, -50, 0)[1], W(Mc, 50, 0)[1]));
  suelo.push(<ellipse key="sombra" cx={centro[0]} cy={4} rx={Math.max(60, 150 - hSuelo * 0.35)} ry={Math.max(10, 22 - hSuelo * 0.04)} fill="rgba(0,0,0,.22)" />);
  const baldosas = E.beat >= 0 || E.drop > 0.01 ? Math.max(E.beat >= 0 ? 1 : 0, E.drop) : 0;
  if (baldosas > 0) {
    const filas = [[-36, -6, 96], [-6, 26, 108], [26, 64, 122]];
    filas.forEach(([y0, y1, w], r) => {
      const w1 = w * (1 + (y1 - y0) / 240);
      for (let c = 0; c < 7; c++) {
        const xa = (c - 3.5) * w;
        const xb = (c - 2.5) * w;
        const xc = (c - 2.5) * w1;
        const xd = (c - 3.5) * w1;
        const encendida = E.beat >= 0 && (rnd(`b${E.beat}-${r}-${c}`) < 0.4 || E.drop > 0.3);
        const col = CONFETI[(c + r * 3 + Math.max(0, E.beat)) % CONFETI.length];
        const brillo = encendida ? 1 - E.beatU / 10 : 0;
        const d = `M ${xa + 5} ${y0 + 3} L ${xb - 5} ${y0 + 3} L ${xc - 5} ${y1 - 3} L ${xd + 5} ${y1 - 3} Z`;
        suelo.push(
          <g key={`baldosa${r}${c}`}>
            <path d={d} fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.07)" strokeWidth={6} strokeLinejoin="round" opacity={baldosas} />
            {brillo > 0.02 && <path d={d} fill={col} stroke={col} strokeWidth={6} strokeLinejoin="round" opacity={brillo * 0.9} />}
            {brillo > 0.02 && <path d={`M ${xa + 12} ${y0 + 7} L ${xb - 14} ${y0 + 7}`} stroke="rgba(255,255,255,.75)" strokeWidth={4} strokeLinecap="round" opacity={brillo} />}
          </g>,
        );
      }
    });
  }
  // la luz de la bombilla y del drop: un halo detrás de él
  const idHalo = `dani-halo-${sid}`;
  const luzFondo = Math.max(E.luz * cl(E.bombilla), E.drop * 0.8);
  const halo = luzFondo > 0.01 && (
    <g key="halo" opacity={luzFondo}>
      <defs>
        <radialGradient id={idHalo}>
          <stop offset="0%" stopColor={E.drop > E.luz ? '#ff7ac6' : '#ffe98a'} stopOpacity={0.55} />
          <stop offset="50%" stopColor={E.drop > E.luz ? '#b592ff' : '#ffd23f'} stopOpacity={0.18} />
          <stop offset="100%" stopColor="#ffd23f" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={cabeza0[0]} cy={cabeza0[1] - 120} r={420} fill={`url(#${idHalo})`} />
    </g>
  );

  // ── lo que va con el tronco: el móvil volando y las pompas de jabón ──
  const efTronco: React.ReactNode[] = [];
  if (E.espuma >= 0)
    for (let i = 0; i < 9; i++) {
      const T = E.espuma - i * 1.5;
      if (T < 0) continue;
      const x = 110 + (rnd(`pox${i}`) - 0.3) * 90 + T * 2.2 + Math.sin(T * 0.2 + i) * 16;
      const y = -540 - T * (2.4 + rnd(`poy${i}`) * 2);
      const rr = 8 + rnd(`por${i}`) * 12;
      efTronco.push(
        <g key={`pompa${i}`} opacity={1 - lin(T, 26, 40)}>
          <circle cx={x} cy={y} r={rr} fill="rgba(160,230,255,.18)" stroke="rgba(220,245,255,.8)" strokeWidth={2.5} />
          <path d={`M ${x - rr * 0.5} ${y - rr * 0.3} Q ${x - rr * 0.3} ${y - rr * 0.6} ${x} ${y - rr * 0.62}`} stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </g>,
      );
    }
  if (E.movil > 0.5)
    efTronco.push(
      <g key="movilVuela" transform={`translate(${E.mvX} ${E.mvY + dyT}) rotate(${E.mvR})`}>
        <rect x={-34} y={-53} width={68} height={118} rx={16} fill={oscurece(VIOLETA)} />
        <rect x={-34} y={-59} width={68} height={118} rx={16} fill={VIOLETA} />
        <rect x={-24} y={-49} width={48} height={94} rx={9} fill="#3ec7ff" />
        <rect x={-19} y={-39} width={30} height={12} rx={6} fill={BLANCO} />
        <rect x={-9} y={-21} width={28} height={12} rx={6} fill={MENTA} />
        <rect x={-19} y={-3} width={24} height={12} rx={6} fill={BLANCO} />
        <path d="M -20 -45 L -8 -45" stroke="rgba(255,255,255,.7)" strokeWidth={3} strokeLinecap="round" />
      </g>,
    );

  const sG = Math.max(0.08, Math.abs(giro)) * signo;
  return (
    <g transform={`translate(${q.x} ${q.y}) scale(${sG * s} ${s})`}>
      {suelo}
      {halo}
      {efDetras}
      <g transform={mstr(Mc)}>
        {pierna(-1)}
        {pierna(1)}
        <g transform={mstr(m.Mt)}>
          {capucha}
          <g transform={mstr(m.Mh)}>{peloAtras}</g>
          {vaqueroArriba}
          {torso}
          {muslos}
          {cordon(-1)}
          {cordon(1)}
          {cascos < 0.5 && cascosDiadema}
          {cuello}
          {cascos < 0.5 && auricularSvg(-1, PL)}
          {cascos < 0.5 && auricularSvg(1, PR)}
          {cable}
          <g transform={mstr(m.Mh)}>{cabezaFrente}</g>
          {cascos >= 0.5 && cascosDiadema}
          {cascos >= 0.5 && auricularSvg(-1, PL)}
          {cascos >= 0.5 && auricularSvg(1, PR)}
          {saco}
          {brazos.map((bz) => (
            <g key={`brazo${bz.lado}`}>
              {manga(bz)}
              {manoSvg(bz)}
            </g>
          ))}
          {efTronco}
        </g>
      </g>
      {efMundo}
    </g>
  );
};

/** Llega pasándose un poco y vuelve. */
function rebote(t: number) {
  const u = cl(t) - 1;
  return 1 + 2.70158 * u ** 3 + 1.70158 * u ** 2;
}
