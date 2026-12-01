/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Alba: 17 años, 2.º de Bachillerato. Reflexiva, irónica y muy lectora: tranquila por fuera y con mucha presión por
// dentro por la nota de corte. Personaje FICTICIO (no se parece a nadie real), para la serie «Caso de aula» de
// OposicionesIA: tiene que poder estar seria, triste, preocupada o agobiada con dignidad, sin que su aspecto sea el chiste.
// MEDIA MELENA pelirroja oscura con FLEQUILLO RECTO (la puntas se mecen con inercia), el pelo metido detrás de la oreja
// derecha con un ARO dorado pequeño; piel muy clara con pecas, ojos verdes. JERSEY GRANDE DE PUNTO LILA (puntos, una
// franja crema y granate en el pecho, cuello bebé crema asomando, mangas que le tapan media mano), FALDA GRANATE DE
// PANA, medias ciruela y botines. CASCOS de diadema crema y granate al cuello y LIBROS DE LA PAU bajo el brazo izquierdo.
// Mismo esqueleto e interfaz que el humano de serie (persona.tsx + rigs.tsx: IK de brazos y piernas, sentado, manos,
// claves y extras), dibujado con medidas de adulto y escalado a sus 17 años (K = 0,86, cabeza ×1,08): pies en (0, 0),
// hombros en (±83, −449), manos en reposo en (±98, −249), cara en (0, −582), lo alto del pelo en −710.
// Los 6 gags comunes a su manera y cuatro propios: torre, fosforito, suspiro y cascos.
import React from 'react';
import {Easing, random, useCurrentFrame} from '../remotion';
import {POSE_P, aclara, bocaHabla, oscurece, vida, type Expresion, type Ficha, type Gesto, type PoseP, type PropsPersonaje} from '../nucleo';
import {F} from '../tema';

/** Se dibuja con las medidas del humano de serie y se encoge a sus 17 años. */
const K = 0.86;
/** La cabeza, apenas más grande que la del adulto (adolescente mayor, no niña). */
const CAB = 1.08;
/** De px del dibujo a px de Alba (lo que ven las escenas). */
const e = (v: number) => Math.round(v * K);

export const FICHA: Ficha = {
  nombre: 'Alba',
  alto: 710,
  ancho: 290,
  extras: {
    sentado: 'true: sentada (silla, banco, escalón), con las piernas colgando',
    balancea: '0..1: balancea las piernas (sentada)',
    sinLibros: 'true: sin los libros (por defecto los lleva bajo el brazo izquierdo)',
    abraza: '0..1: abraza los libros contra el pecho con los dos brazos (nervios, inseguridad; con miedo lo hace sola)',
    encorva: '0..1: hombros caídos y cabeza baja (preocupada o triste con dignidad; con triste lo hace sola)',
    cascos: 'true: los cascos puestos en la cabeza (por defecto, al cuello)',
    llora: '0..1: ojos brillantes y, de 0,5 en adelante, alguna lágrima que cae (tristeza contenida)',
    manoIzq: 'libros|abierta|puño|pulgar|saluda|dedo|cuenta|fosforito|movil',
    manoDer: 'abierta|puño|pulgar|saluda|dedo|cuenta|fosforito|movil',
    dedos: '0..5: cuántos dedos levanta con la mano "cuenta" (cuenta con los dedos)',
    mDx: 'px locales: dónde va la mano derecha (y mDy, mIx, mIy; hombros en ±83, −449; manos en reposo en ±98, −249; cara en 0, −582; pies en 0, 0): la mano llega justo ahí y el codo se dobla solo',
    ondea: '0..1: agita la mano (con mano "saluda")',
    rasca: '0..1: se rasca la cabeza (mano derecha, llévala con mDx/mDy)',
    asiente: '0..1: asiente',
    rubor: '0..1: se sonroja',
    sudor: '0..1: suda (gotas en las sienes)',
    cejas: '−1..1: sube o baja las cejas',
    parpado: '0..1: entorna los ojos',
    boca: 'sonrisa|abierta|risa|o|plana|mueca|lengua|triste|ladina|dientes|silba|tiembla: fuerza una boca',
    ojos: 'normal|feliz|sorpresa|cerrados|apretados|espiral|guiño: fuerza unos ojos',
    gag: 'nombre de un gag de FICHA.gags para dispararlo',
  },
  gags: {
    estornudo: {descripcion: 'a… a… ¡ACHÍS!: el flequillo se le levanta de golpe, los cascos pegan un brinco en el cuello y de los libros salen volando tres hojas de apuntes; caza una al vuelo, colorada', dur: 72, pico: 29},
    baile: {descripcion: 'bailecito con los libros en alto, el dedo arriba y abajo, la falda de pana al vaivén y una vuelta completa sobre sí misma con la media melena abierta; notas y remate con guiño y lengua', dur: 84, pico: 26},
    aplauso: {descripcion: 'deja un libro en el suelo y aplaude con otros dos como si fueran platillos, ¡PLAF, PLAF!, con chispitas; al final lo recoge todo', dur: 72, pico: 36},
    reverencia: {descripcion: 'floritura con la mano y reverencia teatral abrazada a los libros: la melena se le cae hacia delante y los cascos le resbalan; se incorpora de un respingo, guiña y pulgar', dur: 78, pico: 30},
    bostezo: {descripcion: 'se estira con un brazo y la espalda arqueada, bosteza enorme con lagrimita y se tapa con la manga del jersey; zetas de sueño y los cascos caídos', dur: 84, pico: 24},
    agobio: {descripcion: 'notas de corte, «PAU» e interrogantes le dan vueltas a la cabeza; se agarra el pelo, ojos en espiral, el pelo encrespado, sudor y humo; se sacude y resopla', dur: 84, pico: 34},
    torre: {descripcion: 'se le cae la torre de libros: carga ocho libros apilados que se tambalean cada vez más mientras ella compensa a saltitos… y salen todos volando; caen al suelo y el último le aterriza en la cabeza, ¡TOC!, con estrellitas; mirada irónica hacia arriba y lo recoge', dur: 100, pico: 51},
    fosforito: {descripcion: 'saca un fosforito gigante y subraya en el aire su nota de corte, «12,8», con un trazo de neón que brilla y luego lo rodea; sopla la punta como un pistolero y el fosforito desaparece con un ¡puf!', dur: 84, pico: 44},
    suspiro: {descripcion: 'suspiro dramático de teatro: coge aire, se lleva el dorso de la mano a la frente y se desinfla hacia atrás, ¡AAAY…!; le sale una nubecita de lluvia encima, la mira con ironía, la sopla y sale un solecito', dur: 92, pico: 40},
    cascos: {descripcion: 'se sube los cascos del cuello a la cabeza y desconecta: ojos cerrados, cabeceo al ritmo, ondas de música y notas; alguien la llama, se levanta un auricular, «¿eh?», y se los vuelve a bajar al cuello', dur: 96, pico: 50},
  },
  muestras: {
    sentada: {extra: {sentado: true}},
    'abraza los libros': {extra: {abraza: 1}, expresion: 'triste', miraY: 0.5},
    'preocupada, encogida': {extra: {encorva: 0.8, abraza: 0.6}, expresion: 'duda', miraX: -0.4, miraY: 0.4},
    'a punto de llorar': {extra: {llora: 0.8, encorva: 0.5}, expresion: 'triste'},
    'con los cascos puestos': {extra: {cascos: true}, expresion: 'neutra', miraX: 0.5},
    'sin libros': {extra: {sinLibros: true}, gesto: 'explica', expresion: 'feliz'},
    'con el móvil': {extra: {manoDer: 'movil', mDx: e(60), mDy: e(-450)}, expresion: 'neutra', miraY: 0.7},
    'con el fosforito': {extra: {manoDer: 'fosforito', mDx: e(150), mDy: e(-480)}, expresion: 'orgullo'},
    'cuenta con los dedos': {extra: {manoDer: 'cuenta', dedos: 3, mDx: e(150), mDy: e(-540)}, expresion: 'piensa'},
    'se rasca la cabeza': {extra: {rasca: 1, mDx: e(96), mDy: e(-800), manoDer: 'abierta'}, expresion: 'duda', miraY: -0.6},
    sonrojada: {extra: {rubor: 1}, miraX: -0.7, miraY: 0.6},
    sudando: {extra: {sudor: 1}, expresion: 'miedo'},
  },
};

// ─────────────────────────── paleta ───────────────────────────

const TINTA = '#23103f';
const BOCA = '#5a1f2e';
const LENGUA = '#ff7b8a';
const LABIO = '#e98f94';
const PIEL = '#fde4d4';
const PIEL_S = '#e9b39d';
const MEJILLA = '#ff9a9a';
const PECAS = '#d58a62';
const PELO = '#b8452c';
const PELO_O = '#74241a';
const PELO_M = '#9a3722';
const PELO_C = '#d9653c';
const PELO_B = '#f29a68';
const PELO_S = oscurece(PELO, 0.68);
const CEJA = '#8a2f1f';
const IRIS = '#2f8a55';
const IRIS_C = '#86d69c';
const LILA = '#c6a4ff';
const LILA_S = '#9a78d8';
const LILA_O = '#ad88f0';
const LILA_C = aclara(LILA, 0.4);
const CREMA = '#fbefd6';
const CREMA_S = '#d8c39b';
const GRANATE = '#9b2741';
const GRANATE_S = '#6c1a2d';
const GRANATE_C = '#c94a66';
const MEDIAS = '#6a3263';
const MEDIAS_S = '#4a2146';
const MEDIAS_C = '#9a5c90';
const BOTA = '#6a2232';
const BOTA_S = '#481521';
const TEAL = '#2fb7a6';
const MOSTAZA = '#f0b43a';
const ORO = '#ffcd4a';
const ORO_S = oscurece(ORO, 0.7);
const FLUOR = '#eaff3a';
const FLUOR_S = '#b6c81c';
const FLUOR_G = '#f7ff9e';
const COLORES = ['#ffd23f', '#59e1ff', '#ff7ac6', '#2ef0a4', '#b592ff', '#ff8a3d'];
/** Los libros: [color de tapa, rótulo] (los tres de la PAU y los de la torre). */
const LIBROS: [string, string][] = [[GRANATE, 'PAU'], [CREMA, ''], [TEAL, ''], [LILA_S, ''], [MOSTAZA, ''], ['#59a8ff', ''], ['#ff8f8a', ''], [GRANATE_C, '']];

// ─────────────────────────── utilidades ───────────────────────────

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const lin = (k: number, a: number, b: number) => cl((k - a) / (b - a));
/** 0 → 1 → 0 entre a y b (seno). */
const ventana = (k: number, a: number, b: number) => (k <= a || k >= b ? 0 : Math.sin(Math.PI * lin(k, a, b)));
/** Avance 0..1 de un efecto entre dos fotogramas (0 fuera). */
const tramo = (k: number, a: number, b: number) => (k > a && k < b ? (k - a) / (b - a) : 0);
const r1 = (v: number) => Math.round(v * 10) / 10;
const op = (v: number) => Math.round(cl(v) * 100) / 100;

/** Claves [fotograma, valor, curva?] (suave; 'o' sale rápido y frena, 'i' arranca lento y acelera). */
type Punto = [number, number, ('o' | 'i')?];
const kf = (k: number, pts: Punto[]) => {
  if (k <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1, c] = pts[i];
    if (k <= t1) {
      const [t0, v0] = pts[i - 1];
      const u = cl((k - t0) / Math.max(1e-6, t1 - t0));
      const s = c === 'o' ? 1 - (1 - u) ** 3 : c === 'i' ? u * u * u : u * u * (3 - 2 * u);
      return v0 + (v1 - v0) * s;
    }
  }
  return pts[pts.length - 1][1];
};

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
  const nota = (q: number[]) => q[0] * lado + q[1] * pesoAbajo;
  const q = nota(e1) >= nota(e2) ? e1 : e2;
  return {ex: q[0], ey: q[1], hx: tx, hy: ty};
};

/** La parte de una elipse por debajo de y = y0 (párpados sin clipPath). */
const debajo = (cx: number, cy: number, rx: number, ry: number, y0: number, fill: string) => {
  if (y0 >= cy + ry) return null;
  if (y0 <= cy - ry) return <ellipse cx={r1(cx)} cy={r1(cy)} rx={rx} ry={ry} fill={fill} />;
  const d = rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
  return <path d={`M ${r1(cx - d)} ${r1(y0)} L ${r1(cx + d)} ${r1(y0)} A ${rx} ${ry} 0 ${y0 < cy ? 1 : 0} 1 ${r1(cx - d)} ${r1(y0)} Z`} fill={fill} />;
};

/** Estrellita de cuatro puntas. */
const estrella4 = (x: number, y: number, t: number, color: string, clave: string) => (
  <path key={clave} transform={`translate(${r1(x)} ${r1(y)})`} fill={color}
    d={`M 0 ${r1(-t * 1.7)} Q ${r1(t * 0.3)} ${r1(-t * 0.3)} ${r1(t * 1.7)} 0 Q ${r1(t * 0.3)} ${r1(t * 0.3)} 0 ${r1(t * 1.7)} Q ${r1(-t * 0.3)} ${r1(t * 0.3)} ${r1(-t * 1.7)} 0 Q ${r1(-t * 0.3)} ${r1(-t * 0.3)} 0 ${r1(-t * 1.7)} Z`} />
);

/** Estrella de cinco puntas (radio exterior 1). */
const ESTRELLA5 = Array.from({length: 10}, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5;
  const rr = i % 2 ? 0.45 : 1;
  return `${r1(Math.cos(a) * rr * 100) / 100} ${r1(Math.sin(a) * rr * 100) / 100}`;
}).join(' L ');

// ─────────────────────────── pose (la del humano de serie) ───────────────────────────

type Boca = 'sonrisa' | 'abierta' | 'risa' | 'o' | 'plana' | 'mueca' | 'lengua' | 'triste' | 'ladina' | 'dientes' | 'silba' | 'tiembla' | 'bostezo' | 'grande' | 'pff';
type Ojos = 'normal' | 'feliz' | 'sorpresa' | 'cerrados' | 'apretados' | 'espiral' | 'guiño';
/** Las manos del humano de serie y las suyas: los libros, contar con los dedos, el fosforito y el móvil. */
type Mano = 'abierta' | 'puño' | 'pulgar' | 'saluda' | 'dedo' | 'libros' | 'cuenta' | 'fosforito' | 'movil';

type Pose = {
  x: number; y: number; s: number; salto: number; inclina: number; cabeza: number; miraX: number; miraY: number;
  cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number;
  mIx: number; mIy: number; mDx: number; mDy: number;
  anda: number; balancea: number; ondea: number; rasca: number; asiente: number;
  rubor: number; sudor: number; llora: number; habla: number; bocaFija: number; abraza: number; encorva: number; dedos: number;
  boca: Boca; ojos: Ojos; manoIzq: Mano; manoDer: Mano; sentado: boolean; voltea: boolean;
  sinLibros: boolean; cascos: boolean;
  expr: Expresion; // la expresión que pide la escena (las micro-manías no la pisan)
};

const NUM: (keyof Pose)[] = ['x', 'y', 's', 'salto', 'inclina', 'cabeza', 'miraX', 'miraY', 'cejas', 'parpado', 'ceno', 'asim', 'emx', 'emy',
  'mIx', 'mIy', 'mDx', 'mDy', 'anda', 'balancea', 'ondea', 'rasca', 'asiente', 'rubor', 'sudor', 'llora', 'habla', 'bocaFija', 'abraza', 'encorva', 'dedos'];

/** Dónde sujeta la mano izquierda los libros bajo el brazo (px del dibujo). */
const LIB = [-100, -318];

// (en px del dibujo: hombros en ±96, −522; manos en reposo en ±114, −290)
const POSE_BASE: Pose = {
  x: 0, y: 0, s: 1, salto: 0, inclina: 0, cabeza: 0, miraX: 0, miraY: 0, cejas: 0, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0,
  mIx: LIB[0], mIy: LIB[1], mDx: 114, mDy: -290, anda: 0, balancea: 0, ondea: 0, rasca: 0, asiente: 0,
  rubor: 0, sudor: 0, llora: 0, habla: 0, bocaFija: 0, abraza: 0, encorva: 0, dedos: 2,
  boca: 'sonrisa', ojos: 'normal', manoIzq: 'libros', manoDer: 'abierta', sentado: false, voltea: false,
  sinLibros: false, cascos: false,
  expr: 'feliz',
};
const CAMPOS = Object.keys(POSE_BASE);
/** Los que no se copian tal cual de `extra` (booleanos con nombre propio). */
const APARTE = ['sentado', 'sinLibros', 'cascos', 'expr', 'bocaFija'];
/** Los extras que llegan en px de Alba y se pasan a px del dibujo. */
const EN_PX = ['mIx', 'mIy', 'mDx', 'mDy'];

type Clave = {t: number; p: Partial<Pose>; dur?: number; curva?: 'suave' | 'rebote'};
const suaveC = Easing.inOut(Easing.cubic);
const reboteC = Easing.out(Easing.back(1.7));
const mezcla = (a: Pose, b: Pose, k: number): Pose => {
  const o = {...b};
  for (const c of NUM) (o as Record<string, unknown>)[c] = (a[c] as number) + ((b[c] as number) - (a[c] as number)) * k;
  return o;
};
/** Pose en el fotograma f: cada clave arranca desde donde iba la anterior. */
const poseEn = (f: number, base: Pose, claves: Clave[]): Pose => {
  let desde = base;
  let objetivo = base;
  let t0 = -1e9;
  let dur = 1;
  let curva = suaveC;
  for (const c of claves) {
    if (c.t > f) break;
    desde = mezcla(desde, objetivo, curva(cl((c.t - t0) / dur)));
    objetivo = {...objetivo, ...c.p};
    t0 = c.t;
    dur = c.dur ?? 10;
    curva = c.curva === 'rebote' ? reboteC : suaveC;
  }
  return mezcla(desde, objetivo, curva(cl((f - t0) / dur)));
};

// Expresiones: claras de lejos y con dignidad (la tristeza y la preocupación, contenidas). La ironía es suya: orgullo y
// duda llevan la ceja levantada y media sonrisa. emx/emy: hacia dónde mira si nadie le dice nada.
const EXPR: Record<Expresion, {boca: Boca; ojos: Ojos; cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number}> = {
  neutra: {boca: 'plana', ojos: 'normal', cejas: 0, parpado: 0.2, ceno: 0, asim: 0, emx: 0, emy: 0},
  feliz: {boca: 'sonrisa', ojos: 'normal', cejas: 0.25, parpado: 0.08, ceno: 0, asim: 0, emx: 0, emy: 0},
  risa: {boca: 'risa', ojos: 'feliz', cejas: 0.45, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0},
  sorpresa: {boca: 'o', ojos: 'sorpresa', cejas: 1.2, parpado: 0, ceno: -0.2, asim: 0, emx: 0, emy: 0},
  piensa: {boca: 'mueca', ojos: 'normal', cejas: 0.3, parpado: 0.2, ceno: 0.2, asim: 0.7, emx: 0.5, emy: -0.8},
  duda: {boca: 'mueca', ojos: 'normal', cejas: -0.1, parpado: 0.4, ceno: 0.45, asim: 1.4, emx: -0.55, emy: 0},
  triste: {boca: 'triste', ojos: 'normal', cejas: 0.1, parpado: 0.45, ceno: -1, asim: 0, emx: 0, emy: 0.6},
  orgullo: {boca: 'ladina', ojos: 'normal', cejas: 0.35, parpado: 0.4, ceno: -0.1, asim: 0.9, emx: 0, emy: 0},
  enfado: {boca: 'dientes', ojos: 'normal', cejas: -0.5, parpado: 0.3, ceno: 1.3, asim: 0, emx: 0, emy: 0},
  miedo: {boca: 'tiembla', ojos: 'sorpresa', cejas: 1, parpado: 0, ceno: -1.1, asim: 0, emx: 0, emy: 0},
};

// Gestos: los destinos de mano del humano de serie (px del dibujo). Los libros van bajo el brazo izquierdo, y al
// celebrar, explicar o encogerse los lleva en esa mano. La derecha saluda, señala y hace el pulgar.
const GESTO: Record<Gesto, Partial<Pose>> = {
  reposo: {mIx: LIB[0], mIy: LIB[1], mDx: 114, mDy: -290, manoIzq: 'libros', manoDer: 'abierta', ondea: 0, rasca: 0},
  saluda: {mIx: LIB[0], mIy: LIB[1], mDx: 178, mDy: -700, manoIzq: 'libros', manoDer: 'saluda', ondea: 1, rasca: 0},
  senala: {mIx: LIB[0], mIy: LIB[1], mDx: 330, mDy: -560, manoIzq: 'libros', manoDer: 'dedo', ondea: 0, rasca: 0},
  pulgar: {mIx: LIB[0], mIy: LIB[1], mDx: 172, mDy: -470, manoIzq: 'libros', manoDer: 'pulgar', ondea: 0, rasca: 0},
  celebra: {mIx: -172, mIy: -700, mDx: 172, mDy: -760, manoIzq: 'libros', manoDer: 'puño', ondea: 0, rasca: 0},
  explica: {mIx: -150, mIy: -400, mDx: 150, mDy: -400, manoIzq: 'libros', manoDer: 'abierta', ondea: 0, rasca: 0},
  encoge: {mIx: -212, mIy: -420, mDx: 212, mDy: -440, manoIzq: 'libros', manoDer: 'abierta', ondea: 0, rasca: 0},
  piensa: {mIx: LIB[0], mIy: LIB[1], mDx: 62, mDy: -540, manoIzq: 'libros', manoDer: 'dedo', ondea: 0, rasca: 0},
};
/** Sin libros, la mano izquierda hace lo del humano de serie. */
const GESTO_LIBRE: Record<Gesto, Partial<Pose>> = {
  reposo: {mIx: -114, mIy: -290, manoIzq: 'abierta'},
  saluda: {mIx: -114, mIy: -290, manoIzq: 'abierta'},
  senala: {mIx: -114, mIy: -290, manoIzq: 'abierta'},
  pulgar: {mIx: -114, mIy: -290, manoIzq: 'abierta'},
  celebra: {mIx: -172, mIy: -760, manoIzq: 'puño'},
  explica: {mIx: -150, mIy: -400, manoIzq: 'abierta'},
  encoge: {mIx: -212, mIy: -440, manoIzq: 'abierta'},
  piensa: {mIx: -114, mIy: -290, manoIzq: 'abierta'},
};

/** De la pose genérica a la suya (como aPersona en rigs.tsx: `extra` se reparte sobre la pose). */
const aAlba = (p: PoseP): Partial<Pose> => {
  const ex = EXPR[p.expresion] ?? EXPR.feliz;
  const gesto = GESTO[p.gesto] ? p.gesto : 'reposo';
  const g: Partial<Pose> = {...GESTO[gesto]};
  const x = (p.extra ?? {}) as Record<string, number | string | boolean>;
  const propios: Record<string, unknown> = {};
  for (const c of Object.keys(x)) {
    if (!CAMPOS.includes(c) || APARTE.includes(c)) continue;
    propios[c] = EN_PX.includes(c) && typeof x[c] === 'number' ? (x[c] as number) / K : x[c];
  }
  const no = (v: unknown) => v === false || v === 0 || v === 'false';
  if ('sentado' in x) propios.sentado = !!x.sentado && !no(x.sentado);
  if ('sinLibros' in x) propios.sinLibros = !!x.sinLibros && !no(x.sinLibros);
  if ('cascos' in x) propios.cascos = !!x.cascos && !no(x.cascos);
  if (propios.sinLibros) Object.assign(g, GESTO_LIBRE[gesto]);
  propios.bocaFija = typeof x.boca === 'string' ? 1 : 0;
  return {
    x: p.x, y: p.y, s: p.s, salto: p.salto, inclina: p.inclina, miraX: p.miraX, miraY: p.miraY, anda: p.anda, habla: p.habla, voltea: p.voltea,
    expr: p.expresion,
    encorva: p.expresion === 'triste' ? 1 : p.expresion === 'miedo' ? 0.5 : 0,
    abraza: p.expresion === 'miedo' && gesto === 'reposo' ? 0.8 : 0,
    cabeza: p.cabeza + (gesto === 'piensa' ? 8 : gesto === 'encoge' ? 6 : 0) + (p.expresion === 'duda' ? 7 : p.expresion === 'orgullo' ? -5 : 0),
    ...ex,
    ...g,
    ...(propios as Partial<Pose>),
  };
};

// ─────────────────────────── gags y manías: un estado por fotograma ───────────────────────────

/** Lo que un gag (o una micro-manía) cambia en un fotograma. px del dibujo (pies en 0, 0). */
type GL = {
  // cuerpo: desplazamiento, salto, inclinación, estirón (+ estira, − aplasta), rodillas, hombros, cabeza; giro (vuelta
  // entera 0..1) y vuelo de la falda (px)
  dx: number; salto: number; rot: number; estira: number; agacha: number; hunde: number; cabY: number; cab: number; giro: number; falda: number;
  // brazos: peso hacia el destino de cada mano, qué mano pone y cuántos dedos cuenta
  bI: number; iX: number; iY: number; bD: number; dX: number; dY: number; manoI: Mano | ''; manoD: Mano | ''; dedos: number;
  pieI: number; pieD: number; pieIx: number; pieDx: number;
  // cara (con su peso)
  mK: number; mX: number; mY: number; cK: number; cejas: number; ceno: number; asim: number; pK: number; parpado: number;
  ojos: Ojos | ''; boca: Boca | ''; abre: number; rubor: number; sudor: number; mofletes: number;
  // pelo: viento (px), puntas abiertas, flequillo levantado (0..1), pelo encrespado
  viento: number; mechones: number; flequillo: number; encrespa: number;
  // cascos: −1 lo que diga la escena, 0 al cuello, 1 en la cabeza; brinco de los del cuello (px); auricular levantado
  casco: number; cascoY: number; copa: number;
  // libros: pila oculta (1), giro de la pila (°), libro en el suelo (opacidad, altura y giro), dos libros-platillo
  pila: number; pR: number; suelo: number; sueloY: number; sueloR: number; platillos: number;
  // fotograma del gag (para los efectos que lo necesitan) y qué efectos propios van
  kg: number; torre: number; papeles: number;
  // fosforito: tamaño (0..1), punta, subrayado y lazo (0..1), la nota (0..1) y el brillo del trazo
  fosf: number; tipX: number; tipY: number; trazo: number; lazo: number; numero: number; estela: number;
  // nubecita de lluvia (aparece, se va soplada) y solecito
  nube: number; nubeX: number; nubeY: number; sol: number;
  ondas: number; estrellas: number;
  // efectos
  spray: number; notas: number; chispas: number; chX: number; chY: number; humo: number; lagrima: number; gotas: number;
  lineas: number; zzz: number; resopla: number; orbita: number;
  // un rótulo de cómic (texto, avance 0..1, posición, tamaño y color)
  rotulo: string; rotT: number; rotX: number; rotY: number; rotTam: number; rotC: string;
};

const G0: GL = {
  dx: 0, salto: 0, rot: 0, estira: 0, agacha: 0, hunde: 0, cabY: 0, cab: 0, giro: 0, falda: 0,
  bI: 0, iX: LIB[0], iY: LIB[1], bD: 0, dX: 114, dY: -290, manoI: '', manoD: '', dedos: 0,
  pieI: 0, pieD: 0, pieIx: 0, pieDx: 0,
  mK: 0, mX: 0, mY: 0, cK: 0, cejas: 0, ceno: 0, asim: 0, pK: 0, parpado: 0, ojos: '', boca: '', abre: 0, rubor: 0, sudor: 0, mofletes: 0,
  viento: 0, mechones: 0, flequillo: 0, encrespa: 0,
  casco: -1, cascoY: 0, copa: 0,
  pila: 0, pR: 0, suelo: 0, sueloY: 0, sueloR: 0, platillos: 0,
  kg: 0, torre: 0, papeles: 0,
  fosf: 0, tipX: 0, tipY: 0, trazo: 0, lazo: 0, numero: 0, estela: 0,
  nube: 0, nubeX: 0, nubeY: 0, sol: 0, ondas: 0, estrellas: 0,
  spray: 0, notas: 0, chispas: 0, chX: 0, chY: 0, humo: 0, lagrima: 0, gotas: 0, lineas: 0, zzz: 0, resopla: 0, orbita: 0,
  rotulo: '', rotT: 0, rotX: 0, rotY: 0, rotTam: 60, rotC: '#ffe45c',
};

/** El hombro derecho (px del dibujo, de pie). */
const HOMBRO = [96, -522];
/** Largo del fosforito gigante de la mano a la punta. */
const FOSF_L = 130;
/** El subrayado de «fosforito» (de izquierda a derecha) y el lazo que rodea la nota. */
const subrayado = (u: number) => [mix(120, 340, u), -735 + Math.sin(u * Math.PI * 2) * 7 - u * 8];
const NOTA_C = [230, -800];
const lazoPt = (u: number) => {
  // empieza y acaba por la derecha: así el brazo no le cruza la cara al final
  const a = -0.1 + u * Math.PI * 2.1;
  return [NOTA_C[0] + Math.cos(a) * 122, NOTA_C[1] + Math.sin(a) * 54];
};
/** Dónde va la mano para que la punta del fosforito llegue a (tx, ty): en la recta del hombro. */
const manoPara = (tx: number, ty: number) => {
  const dx = tx - HOMBRO[0];
  const dy = ty - HOMBRO[1];
  const d = Math.hypot(dx, dy) || 1;
  const k = Math.max(0.2, (d - FOSF_L) / d);
  return [HOMBRO[0] + dx * k, HOMBRO[1] + dy * k];
};
/** La punta del fosforito en el fotograma k del gag. */
const puntaFosf = (k: number) => {
  const reposo = [190, -600];
  if (k < 10) {
    const a = subrayado(0);
    const t = lin(k, 2, 10);
    return [mix(reposo[0], a[0], t), mix(reposo[1], a[1], t)];
  }
  if (k < 24) return subrayado(lin(k, 10, 24));
  if (k < 28) {
    const a = subrayado(1);
    const b = lazoPt(0);
    const t = lin(k, 24, 28);
    return [mix(a[0], b[0], t), mix(a[1], b[1], t)];
  }
  if (k < 44) return lazoPt(lin(k, 28, 44));
  const fin = lazoPt(1);
  const sopla = [176, -724];
  if (k < 56) {
    const t = lin(k, 48, 56);
    return [mix(fin[0], sopla[0], t), mix(fin[1], sopla[1], t)];
  }
  if (k < 68) return sopla;
  const t = lin(k, 68, 78);
  return [mix(sopla[0], reposo[0], t), mix(sopla[1], reposo[1], t)];
};

/** Los libros de la torre: dónde aterriza cada uno (el 7, en la cabeza). */
const TORRE_SUELO = [-220, -290, -250, 220, 290, 250, -310];
const TORRE_N = 8;
/** El balanceo de la torre (px en lo alto) en el fotograma k. */
const torreBal = (k: number) => kf(k, [[14, 0], [20, 10], [26, -16], [32, 24], [38, -34], [44, 54]]);

const gagL = (nombre: string, k: number): GL => {
  const g: GL = {...G0, kg: k};
  switch (nombre) {
    case 'estornudo': {
      // a… (0-8) a… (11-25) ¡ACHÍS! (27): el flequillo se levanta, los cascos brincan y salen tres hojas de apuntes
      // (28-70); caza una al vuelo (46) y la enseña, colorada (46-60)
      const mareo = k > 32 && k < 46 ? Math.sin((k - 32) * 0.8) * 5 * (1 - (k - 32) / 14) : 0;
      g.estira = kf(k, [[0, 0], [8, 0.04], [11, 0.02], [25, 0.09], [28, -0.14, 'o'], [33, 0.05], [38, -0.04], [43, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -8], [11, -5], [25, -14], [28, 12, 'o'], [34, 4], [42, 0]]);
      g.cab = kf(k, [[0, 0], [8, -8], [11, -4], [25, -15], [28, 10, 'o'], [36, 2], [46, 0]]) + mareo;
      g.rot = kf(k, [[0, 0], [25, -6], [28, 7, 'o'], [35, -2], [42, 0]]) + mareo * 0.4;
      g.dx = kf(k, [[25, 0], [29, -30, 'o'], [40, -20], [54, 0]]);
      g.salto = kf(k, [[27, 0], [31, 34, 'o'], [36, 0, 'i'], [39, 8, 'o'], [42, 0, 'i']]);
      g.pieD = kf(k, [[27, 0], [30, 28, 'o'], [36, 0]]);
      g.mK = kf(k, [[0, 0], [5, 1], [60, 1], [66, 0]]);
      g.mX = k < 27 ? 0 : k < 46 ? 0.7 : 0.5;
      g.mY = k < 27 ? -0.9 : k < 46 ? -0.8 : -0.1;
      g.pK = k < 27 ? kf(k, [[0, 0], [8, 0.5], [11, 0.35], [25, 0.8]]) : 0;
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [6, 1], [62, 1], [68, 0]]);
      g.cejas = k < 27 ? 1.1 : k < 46 ? 0.9 : 0.4;
      g.ceno = k < 27 ? -0.5 : 0;
      g.asim = k >= 50 ? 0.8 : 0;
      g.ojos = k < 27 ? '' : k < 33 ? 'apretados' : k < 46 ? 'sorpresa' : '';
      g.boca = k < 11 ? 'o' : k < 34 ? 'grande' : k < 46 ? 'o' : k < 66 ? 'ladina' : '';
      g.abre = k < 27 ? kf(k, [[11, 0.15], [25, 0.8]]) : kf(k, [[27, 1], [32, 1], [35, 0.4]]);
      g.spray = tramo(k, 27, 46);
      g.flequillo = kf(k, [[25, 0], [28, 1, 'o'], [34, 0.75], [44, 0]]);
      g.mechones = kf(k, [[27, 0], [29, 1, 'o'], [40, 0.2], [48, 0]]);
      g.viento = kf(k, [[27, 0], [29, -34, 'o'], [38, 12], [46, 0]]);
      g.cascoY = kf(k, [[27, 0], [29, -28, 'o'], [34, 0, 'i'], [37, -7, 'o'], [40, 0, 'i']]);
      g.pR = kf(k, [[27, 0], [29, -14, 'o'], [35, 5], [42, 0]]);
      g.papeles = k >= 28 && k < 72 ? 1 : 0;
      g.lineas = kf(k, [[27, 0], [28, 1], [34, 1], [37, 0]]);
      g.bD = kf(k, [[0, 0], [8, 1], [64, 1], [70, 0]]);
      g.dX = kf(k, [[0, 114], [25, 150], [28, 215, 'o'], [36, 230], [46, 190], [58, 180], [64, 114]]);
      g.dY = kf(k, [[0, -290], [25, -390], [28, -480, 'o'], [36, -560], [46, -640], [58, -620], [64, -290]]);
      g.manoD = k < 44 ? 'abierta' : k < 60 ? 'puño' : 'abierta';
      g.chispas = tramo(k, 46, 60);
      g.chX = 190;
      g.chY = -700;
      g.rubor = kf(k, [[48, 0], [52, 0.6], [62, 0.6], [70, 0]]);
      g.rotulo = '¡ACHÍS!';
      g.rotT = tramo(k, 26, 48);
      g.rotX = -230;
      g.rotY = -960;
      g.rotTam = 64;
      g.rotC = '#9fe8ff';
      break;
    }
    case 'baile': {
      // coge impulso (0-8), baila a 3 tiempos por segundo con los libros en alto y el dedo arriba y abajo (8-62), con
      // una vuelta entera (30-46) que le abre la falda y la melena; pose con guiño y lengua (62-78)
      const on = kf(k, [[0, 0], [8, 1], [62, 1], [66, 0]]);
      const b = Math.max(0, k - 8);
      const sw = Math.sin((Math.PI * b) / 10);
      const d = Math.sin((Math.PI * b) / 20);
      const arriba = 0.5 + 0.5 * Math.sign(d) * Math.abs(d) ** 0.4;
      const fin = kf(k, [[60, 0], [64, 1], [76, 1], [82, 0]]);
      g.giro = kf(k, [[30, 0], [46, 1]]);
      const vuelta = Math.sin(Math.PI * g.giro);
      g.rot = sw * 8 * on * (1 - vuelta);
      g.cab = -sw * 12 * on + kf(k, [[64, 0], [68, 8], [76, 8], [82, 0]]);
      g.salto = Math.abs(sw) * 16 * on + vuelta * 26 + kf(k, [[60, 0], [64, 30, 'o'], [68, 0, 'i']]);
      g.agacha = kf(k, [[0, 0], [5, 24], [8, 0]]) + (1 - Math.abs(sw)) * 12 * on * (1 - vuelta) + kf(k, [[66, 0], [68, 16], [72, 0]]);
      g.estira = kf(k, [[0, 0], [5, -0.05], [8, 0]]) + (Math.abs(sw) - 0.5) * 0.06 * on + vuelta * 0.05;
      g.pieI = Math.max(0, sw) * 40 * on;
      g.pieD = Math.max(0, -sw) * 40 * on + vuelta * 30;
      g.pieIx = -Math.max(0, sw) * 16 * on;
      g.pieDx = Math.max(0, -sw) * 16 * on;
      g.falda = sw * 14 * on + vuelta * 26;
      g.mechones = vuelta * 0.9;
      g.bD = kf(k, [[0, 0], [8, 1], [76, 1], [84, 0]]);
      g.dX = mix(mix(-20, 180, arriba), 200, fin);
      g.dY = mix(mix(-360, -850, arriba), -560, fin);
      g.bI = g.bD;
      g.iX = mix(-170 + sw * 26, -150, fin);
      g.iY = mix(-660 - Math.abs(sw) * 50, -420, fin);
      g.manoD = fin > 0.5 ? 'pulgar' : arriba > 0.45 ? 'dedo' : 'puño';
      g.manoI = 'libros';
      g.pR = sw * 12 * on;
      g.viento = -sw * 30 * on;
      g.notas = kf(k, [[6, 0], [12, 1], [62, 1], [70, 0]]);
      g.ojos = k < 6 ? '' : k < 62 ? 'feliz' : k < 78 ? 'guiño' : '';
      g.boca = k < 6 ? '' : k < 62 ? 'risa' : k < 78 ? 'lengua' : '';
      g.cK = on;
      g.cejas = 0.6;
      g.chispas = tramo(k, 63, 78);
      g.chX = 200;
      g.chY = -640;
      g.rubor = 0.3 * on;
      break;
    }
    case 'aplauso': {
      // amaga (0-4) y deja caer un libro al suelo (4-10); aplaude con los otros dos como platillos, ¡PLAF! (12-54);
      // se agacha, lo recoge todo y vuelve (56-72)
      const P = 8;
      const c = k - 12;
      const palmas = c >= 0 && k < 54;
      const u = palmas ? (c % P) / P : 0;
      const sep = palmas ? 76 * Math.sin(Math.PI * u) : k < 12 ? kf(k, [[4, 90], [12, 40]]) : kf(k, [[54, 0], [60, 60]]);
      g.platillos = k >= 5 && k < 62 ? 1 : 0;
      g.pila = k >= 5 && k < 64 ? 1 : 0;
      g.suelo = k >= 5 && k < 60 ? 1 : kf(k, [[60, 1], [66, 0]]);
      g.sueloY = kf(k, [[5, -300], [11, 0, 'i'], [13, -16, 'o'], [15, 0, 'i']]);
      g.sueloR = kf(k, [[5, -70], [11, 0]]);
      g.bI = kf(k, [[0, 0], [4, 1], [62, 1], [70, 0]]);
      g.bD = g.bI;
      const y = -440 + (palmas && u < 0.2 ? 6 : 0);
      g.iX = k < 5 ? kf(k, [[0, LIB[0]], [5, -150]]) : -(48 + sep) - 30;
      g.dX = k < 5 ? kf(k, [[0, 114], [5, 150]]) : 48 + sep + 30;
      g.iY = k < 5 ? kf(k, [[0, LIB[1]], [5, -440]]) : y;
      g.dY = k < 5 ? kf(k, [[0, -290], [5, -440]]) : y;
      g.manoI = k < 5 || k >= 62 ? 'libros' : 'puño';
      g.manoD = k < 5 || k >= 62 ? 'abierta' : 'puño';
      g.salto = palmas ? Math.sin(Math.PI * u) * 12 : kf(k, [[1, 0], [4, 12, 'o'], [8, 0, 'i']]);
      g.estira = palmas && u < 0.25 ? -0.03 : 0;
      g.agacha = kf(k, [[0, 0], [3, 16], [6, 0]]) + kf(k, [[54, 0], [60, 26], [66, 0]]);
      g.cab = kf(k, [[54, 0], [60, 8], [66, 0]]);
      g.chispas = palmas ? Math.min(0.99, (c % P) / 9) : 0;
      g.chX = 0;
      g.chY = -470;
      g.mK = kf(k, [[0, 0], [4, 1], [64, 1], [68, 0]]);
      g.mX = k < 12 ? -0.6 : 0;
      g.mY = k < 12 ? 0.9 : k < 54 ? 0.4 : 0.9;
      g.ojos = k < 12 ? '' : k < 54 ? 'feliz' : '';
      g.boca = k < 12 ? 'o' : k < 54 ? 'risa' : k < 68 ? 'sonrisa' : '';
      g.cK = kf(k, [[0, 0], [4, 1], [62, 1], [68, 0]]);
      g.cejas = 1;
      g.rubor = kf(k, [[18, 0], [24, 0.4], [52, 0.4], [60, 0]]);
      g.mechones = palmas ? 0.15 * Math.sin(Math.PI * u) : 0;
      g.rotulo = '¡PLAF!';
      g.rotT = tramo(k, 12, 36);
      g.rotX = -220;
      g.rotY = -930;
      g.rotTam = 58;
      g.rotC = '#ffb35c';
      break;
    }
    case 'reverencia': {
      // floritura (0-13), reverencia abrazada a los libros: la melena cae hacia delante y los cascos resbalan (13-44);
      // sube de un respingo (44-54), guiña y pulgar con chispitas (52-72)
      g.estira = kf(k, [[0, 0], [8, 0.05], [16, -0.03], [22, 0], [44, 0], [50, 0.06], [56, -0.02], [60, 0]]);
      g.salto = kf(k, [[0, 0], [8, 12], [14, 0]]) + kf(k, [[46, 0], [50, 16, 'o'], [55, 0, 'i']]);
      g.hunde = kf(k, [[0, 0], [8, -6], [22, 70], [44, 70], [52, -8, 'o'], [58, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -6], [22, 44], [44, 44], [52, -4], [58, 0]]);
      g.cab = kf(k, [[0, 0], [8, -4], [22, 12], [44, 12], [52, -10, 'o'], [60, 0]]);
      g.rot = kf(k, [[0, 0], [8, -3], [22, 6], [44, 6], [52, 0]]);
      g.mechones = kf(k, [[14, 0], [22, 0.9, 'o'], [44, 0.8], [50, 0]]);
      g.viento = kf(k, [[14, 0], [22, 26], [44, 22], [50, -20, 'o'], [58, 8], [64, 0]]);
      g.cascoY = kf(k, [[14, 0], [22, 16], [44, 16], [50, -14, 'o'], [56, 0]]);
      g.bI = kf(k, [[0, 0], [10, 1], [50, 1], [60, 0]]);
      g.iX = -150;
      g.iY = -330;
      g.pR = kf(k, [[0, 0], [10, -6], [50, -6], [60, 0]]);
      g.mK = kf(k, [[0, 0], [10, 1], [46, 1], [52, 0]]);
      g.mY = 1;
      g.ojos = k < 12 ? '' : k < 48 ? 'cerrados' : k < 72 ? 'guiño' : '';
      g.boca = k < 48 ? 'sonrisa' : k < 72 ? 'ladina' : '';
      g.cK = kf(k, [[44, 0], [50, 1], [70, 1], [76, 0]]);
      g.asim = 1;
      g.cejas = 0.3;
      g.bD = kf(k, [[0, 0], [6, 1], [64, 1], [74, 0]]);
      // la floritura acaba con el brazo abierto hacia fuera (no delante de la cara inclinada)
      g.dX = kf(k, [[0, 114], [8, 240], [13, 250], [22, 220], [44, 220], [52, 172], [66, 172], [72, 114]]);
      g.dY = kf(k, [[0, -290], [8, -720], [13, -640], [22, -380], [44, -380], [52, -480], [66, -480], [72, -290]]);
      g.manoD = k < 48 ? 'abierta' : 'pulgar';
      g.pieDx = kf(k, [[10, 0], [20, -34], [44, -34], [52, 0]]);
      g.pieD = kf(k, [[10, 0], [20, 16], [44, 16], [52, 0]]);
      g.chispas = tramo(k, 52, 70);
      g.chX = 190;
      g.chY = -560;
      break;
    }
    case 'bostezo': {
      // coge aire (0-6), se estira con un brazo y la espalda arqueada y bosteza (6-30), se tapa con la manga (36-46);
      // los cascos se le caen un poco, zetas de sueño (42-80)
      g.agacha = kf(k, [[0, 0], [6, 12], [10, 0]]);
      g.estira = kf(k, [[0, 0], [6, -0.04], [14, 0.1, 'o'], [30, 0.1], [36, -0.03], [42, 0]]);
      g.salto = kf(k, [[6, 0], [14, 14, 'o'], [30, 14], [36, 0]]);
      g.rot = (k >= 14 && k < 30 ? Math.sin(k * 1.7) * 1.5 : 0) + kf(k, [[6, 0], [14, -5], [30, -5], [38, 0]]);
      g.cabY = kf(k, [[0, 0], [14, -12], [30, -12], [38, 0]]);
      g.cab = kf(k, [[0, 0], [14, -10], [30, -10], [38, 3], [46, 0]]) + (k >= 58 && k < 70 ? Math.sin((k - 58) * 1.3) * 5 * (1 - (k - 58) / 12) : 0);
      g.pR = kf(k, [[6, 0], [14, -8], [30, -8], [40, 0]]);
      g.bD = kf(k, [[0, 0], [6, 1], [56, 1], [66, 0]]);
      g.dX = kf(k, [[0, 114], [14, 90], [30, 90], [36, 18], [46, 18], [56, 114]]) + (k >= 36 && k < 46 ? Math.sin((k - 36) * 1.6) * 9 : 0);
      g.dY = kf(k, [[0, -290], [6, -330], [14, -880], [30, -880], [36, -616], [46, -616], [56, -290]]);
      g.manoD = k < 32 ? 'puño' : 'abierta';
      g.ojos = k < 6 ? '' : k < 48 ? 'cerrados' : '';
      g.pK = k < 6 ? kf(k, [[0, 0], [6, 0.5]]) : kf(k, [[48, 0.6], [66, 0.55], [76, 0]]);
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [8, 1], [42, 1], [50, 0]]);
      g.cejas = 0.9;
      g.ceno = -0.4;
      g.boca = k < 6 ? '' : k < 42 ? 'bostezo' : k < 52 ? 'plana' : k < 74 ? 'sonrisa' : '';
      g.abre = kf(k, [[6, 0.1], [18, 1, 'o'], [32, 1], [42, 0.2]]);
      g.lagrima = kf(k, [[24, 0], [32, 1], [60, 1], [66, 0]]);
      g.zzz = kf(k, [[42, 0], [48, 1], [72, 1], [80, 0]]);
      g.cascoY = kf(k, [[14, 0], [24, 12], [62, 12], [68, -6, 'o'], [74, 0]]);
      g.viento = kf(k, [[30, 0], [36, 14], [44, -6], [50, 0]]);
      break;
    }
    case 'agobio': {
      // se asusta (0-8); notas de corte y «PAU» le dan vueltas a la cabeza; se aprieta los libros y se agarra el pelo,
      // ojos en espiral (8-44); SACUDIDA (44-56) con el pelo encrespado; resopla (56-84)
      const tension = kf(k, [[0, 0], [8, 1], [42, 1], [45, 0]]);
      const sac = k >= 44 && k < 57 ? Math.sin((k - 44) * 1.5) * (1 - (k - 44) / 13) : 0;
      g.bI = kf(k, [[0, 0], [8, 1], [60, 1], [70, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, LIB[0]], [8, -80], [44, -80], [66, LIB[0]]]);
      g.iY = kf(k, [[0, LIB[1]], [8, -360], [44, -360], [66, LIB[1]]]);
      g.dX = kf(k, [[0, 114], [8, 112], [44, 112], [48, 210], [56, 210], [66, 114]]);
      g.dY = kf(k, [[0, -290], [8, -720], [44, -720], [48, -440], [56, -440], [66, -290]]);
      g.manoI = 'libros';
      g.manoD = k < 44 ? 'puño' : 'abierta';
      g.pR = 8 * tension;
      g.cab = Math.sin(k * 1.9) * 4 * tension + sac * 18;
      g.rot = sac * 6;
      g.agacha = 16 * tension;
      g.hunde = 12 * tension;
      g.estira = -0.03 * tension + kf(k, [[56, 0], [60, 0.05], [64, 0]]);
      g.viento = sac * 50 + Math.sin(k * 1.9) * 6 * tension;
      g.encrespa = kf(k, [[8, 0], [16, 1], [50, 1], [62, 0]]);
      g.orbita = kf(k, [[4, 0], [12, 1], [44, 1], [52, 0]]);
      g.ojos = k < 8 ? 'sorpresa' : k < 44 ? 'espiral' : k < 56 ? 'apretados' : k < 64 ? 'cerrados' : '';
      g.boca = k < 8 ? 'o' : k < 44 ? 'tiembla' : k < 56 ? 'dientes' : k < 64 ? 'o' : k < 78 ? 'sonrisa' : '';
      g.cK = kf(k, [[0, 0], [6, 1], [60, 1], [68, 0]]);
      g.cejas = k < 44 ? 1 : k < 56 ? -0.6 : 0.4;
      g.ceno = k < 44 ? -0.8 : 0;
      g.sudor = kf(k, [[4, 0], [10, 1], [60, 1], [68, 0]]);
      g.gotas = kf(k, [[10, 0], [14, 1], [54, 1], [58, 0]]);
      g.humo = kf(k, [[12, 0], [18, 1], [42, 1], [48, 0]]);
      g.lineas = kf(k, [[43, 0], [45, 1], [54, 1], [57, 0]]);
      g.resopla = tramo(k, 57, 74);
      break;
    }
    case 'torre': {
      // los libros se apilan (2-16) y se tambalean cada vez más mientras compensa (16-44); salen volando (44-66) y caen
      // al suelo; el último le aterriza en la cabeza, ¡TOC! (70), estrellitas y mirada irónica (70-84); lo recoge (84-100)
      const bal = torreBal(k);
      const vuela = k >= 44;
      g.torre = 1;
      g.pila = k >= 2 && k < 92 ? 1 : 0;
      g.suelo = kf(k, [[84, 1], [92, 0]]);
      g.bI = kf(k, [[0, 0], [4, 1], [90, 1], [98, 0]]);
      g.bD = g.bI;
      if (!vuela) {
        g.iX = -66 + bal * 0.12;
        g.dX = 66 + bal * 0.12;
        g.iY = -326;
        g.dY = -326;
      } else {
        const ag = k >= 84 ? kf(k, [[84, 0], [90, 1]]) : 0;
        g.iX = mix(kf(k, [[44, -66], [48, -190, 'o'], [52, -170], [56, -200], [66, -150], [76, LIB[0]]]), -120, ag);
        g.iY = mix(kf(k, [[44, -326], [48, -600, 'o'], [52, -560], [56, -620], [66, -420], [76, LIB[1]]]), -220, ag);
        g.dX = mix(kf(k, [[44, 66], [48, 190, 'o'], [52, 170], [56, 210], [66, 150], [76, 114]]), 150, ag);
        g.dY = mix(kf(k, [[44, -326], [48, -620, 'o'], [52, -580], [56, -600], [66, -420], [76, -290]]), -220, ag);
      }
      g.manoI = vuela && k < 66 ? 'abierta' : k >= 84 ? 'abierta' : vuela ? 'libros' : 'puño';
      g.manoD = vuela ? 'abierta' : 'puño';
      g.rot = !vuela ? -bal * 0.13 : kf(k, [[44, -7], [50, 4], [58, -2], [64, 0]]);
      g.dx = !vuela ? bal * 0.5 : kf(k, [[44, 27], [56, 0]]);
      g.salto = (!vuela && k > 24 ? Math.abs(Math.sin(k * 0.5)) * 10 : 0) + kf(k, [[44, 0], [48, 30, 'o'], [53, 0, 'i']]);
      g.pieI = !vuela && k > 26 ? Math.max(0, Math.sin(k * 0.5)) * 22 : 0;
      g.pieD = !vuela && k > 26 ? Math.max(0, -Math.sin(k * 0.5)) * 22 : 0;
      g.agacha = kf(k, [[0, 0], [3, 10], [6, 0]]) + kf(k, [[68, 0], [70, 14, 'o'], [74, 0]]) + kf(k, [[82, 0], [88, 40], [94, 0]]);
      g.cabY = kf(k, [[68, 0], [70, 14, 'o'], [75, 0]]);
      g.estira = kf(k, [[68, 0], [70, -0.06, 'o'], [74, 0.02], [78, 0]]);
      g.cab = !vuela ? -bal * 0.08 : kf(k, [[70, 0], [72, 6], [76, -3], [84, 0]]);
      g.mK = kf(k, [[0, 0], [4, 1], [90, 1], [96, 0]]);
      g.mX = !vuela ? cl(bal / 45, -1, 1) : k < 68 ? Math.sin(k * 0.3) * 0.7 : 0.1;
      g.mY = !vuela ? -0.5 : k < 68 ? -0.6 : k < 86 ? -1 : 0.8;
      g.cK = kf(k, [[0, 0], [6, 1], [90, 1], [96, 0]]);
      g.cejas = k < 44 ? 0.7 : k < 68 ? 1.2 : k < 86 ? -0.1 : 0.3;
      g.ceno = k < 44 ? -0.3 : k < 68 ? -0.6 : 0.4;
      g.asim = k >= 70 && k < 88 ? 1.3 : 0;
      g.pK = kf(k, [[68, 0], [72, 1], [86, 1], [90, 0]]);
      g.parpado = 0.5;
      g.ojos = k < 44 ? '' : k < 68 ? 'sorpresa' : k < 72 ? 'apretados' : '';
      g.boca = k < 16 ? 'sonrisa' : k < 44 ? 'mueca' : k < 68 ? 'o' : k < 72 ? 'dientes' : k < 88 ? 'plana' : k < 96 ? 'ladina' : '';
      g.sudor = kf(k, [[26, 0], [34, 0.8], [60, 0.8], [66, 0]]);
      g.lineas = kf(k, [[43, 0], [45, 1], [52, 1], [55, 0]]);
      g.mechones = kf(k, [[44, 0], [47, 0.8, 'o'], [56, 0]]);
      g.estrellas = kf(k, [[70, 0], [72, 1], [84, 1], [88, 0]]);
      g.rotulo = '¡TOC!';
      g.rotT = tramo(k, 69, 90);
      g.rotX = -210;
      g.rotY = -960;
      g.rotTam = 56;
      g.rotC = '#ffe45c';
      break;
    }
    case 'fosforito': {
      // saca el fosforito gigante, ¡pop! (0-8); subraya «12,8» (10-24) y lo rodea con un lazo (28-44) con trazo de
      // neón; lo admira (44-50), sopla la punta como un pistolero (56-66) y el fosforito desaparece, ¡puf! (66-72)
      const [tx, ty] = puntaFosf(k);
      const [hx, hy] = manoPara(tx, ty);
      g.tipX = tx;
      g.tipY = ty;
      g.fosf = k < 2 ? 0 : k < 8 ? reboteC(lin(k, 2, 8)) : k < 66 ? 1 : 1 - lin(k, 66, 70);
      g.bD = kf(k, [[0, 0], [4, 1], [74, 1], [82, 0]]);
      g.dX = hx;
      g.dY = hy;
      g.manoD = k < 2 || k >= 70 ? 'abierta' : 'fosforito';
      g.trazo = lin(k, 10, 24);
      g.lazo = lin(k, 28, 44);
      g.numero = k < 6 ? 0 : k < 74 ? reboteC(lin(k, 6, 12)) : 1 - lin(k, 74, 80);
      g.estela = k < 56 ? 1 : 1 - lin(k, 58, 76);
      g.mK = kf(k, [[0, 0], [4, 1], [74, 1], [80, 0]]);
      g.mX = k < 50 ? cl(tx / 230, -1, 1) : 0.7;
      g.mY = k < 50 ? cl((ty + 640) / 140, -1, 1) : -0.5;
      g.cK = kf(k, [[0, 0], [6, 1], [78, 1], [84, 0]]);
      g.cejas = k < 44 ? 0.1 : 0.5;
      g.ceno = k < 44 ? 0.4 : 0;
      g.asim = k < 44 ? 0.3 : 1.1;
      g.ojos = k >= 74 && k < 84 ? 'guiño' : '';
      g.boca = k < 8 ? 'o' : k < 44 ? 'lengua' : k < 56 ? 'ladina' : k < 66 ? 'silba' : k < 82 ? 'ladina' : '';
      g.resopla = tramo(k, 57, 70);
      g.rot = kf(k, [[4, 0], [12, 3], [44, 3], [52, 0]]);
      g.estira = kf(k, [[2, 0], [5, 0.05, 'o'], [10, 0]]) + kf(k, [[44, 0], [48, 0.04], [56, 0]]);
      g.cab = kf(k, [[0, 0], [12, 6], [44, 6], [50, -6], [70, -6], [80, 0]]);
      g.chispas = k < 20 ? tramo(k, 2, 16) : tramo(k, 44, 60);
      g.chX = k < 20 ? 190 : NOTA_C[0];
      g.chY = k < 20 ? -620 : NOTA_C[1];
      g.rubor = kf(k, [[44, 0], [50, 0.3], [70, 0.3], [78, 0]]);
      g.rotulo = '¡PUF!';
      g.rotT = tramo(k, 66, 84);
      g.rotX = 250;
      g.rotY = -900;
      g.rotTam = 50;
      g.rotC = FLUOR;
      break;
    }
    case 'suspiro': {
      // coge aire (0-12); dorso de la mano a la frente y se desinfla hacia atrás, ¡AAAY…! (14-40); le sale una nubecita
      // de lluvia (26); la mira con ironía (44-60), la sopla (60-70) y sale un solecito (68-86)
      g.estira = kf(k, [[0, 0], [12, 0.07], [16, 0.07], [26, -0.07], [42, -0.06], [52, 0]]);
      g.hunde = kf(k, [[0, 0], [12, -16], [16, -16], [26, 14], [42, 14], [52, 0]]);
      g.agacha = kf(k, [[16, 0], [26, 14], [42, 14], [50, 0]]);
      g.rot = kf(k, [[0, 0], [12, 2], [16, 2], [26, -8], [42, -8], [50, 0]]);
      g.cab = kf(k, [[0, 0], [12, -6], [16, -6], [26, -14], [42, -14], [50, 0]]);
      g.mofletes = kf(k, [[6, 0], [11, 0.6], [15, 0.6], [17, 0]]);
      g.bD = kf(k, [[12, 0], [20, 1], [42, 1], [50, 0]]);
      g.dX = kf(k, [[12, 114], [20, 74], [42, 74]]);
      g.dY = kf(k, [[12, -290], [20, -780], [42, -780]]);
      g.manoD = 'abierta';
      g.cK = kf(k, [[0, 0], [6, 1], [86, 1], [92, 0]]);
      g.cejas = k < 44 ? 0.8 : k < 62 ? -0.1 : 0.4;
      g.ceno = k < 44 ? -0.9 : k < 62 ? 0.35 : 0;
      g.asim = k >= 44 && k < 62 ? 1.2 : 0;
      g.ojos = k < 4 ? '' : k < 44 ? 'cerrados' : k < 60 ? '' : k < 68 ? 'cerrados' : '';
      g.pK = kf(k, [[42, 0], [46, 1], [58, 1], [62, 0]]);
      g.parpado = 0.5;
      g.mK = kf(k, [[42, 0], [46, 1], [84, 1], [90, 0]]);
      g.mX = 0.3;
      g.mY = -1;
      g.boca = k < 4 ? '' : k < 16 ? 'pff' : k < 40 ? 'grande' : k < 60 ? 'plana' : k < 68 ? 'silba' : k < 88 ? 'sonrisa' : '';
      g.abre = kf(k, [[16, 0.3], [22, 0.75], [36, 0.6], [40, 0.3]]);
      g.resopla = tramo(k, 18, 40) || tramo(k, 60, 74);
      g.nube = k < 26 ? 0 : k < 62 ? reboteC(lin(k, 26, 32)) : 1 - lin(k, 64, 72);
      g.nubeX = kf(k, [[60, 40], [72, 200, 'i']]);
      g.nubeY = kf(k, [[60, -930], [72, -1010, 'i']]);
      g.sol = k < 68 ? 0 : k < 86 ? reboteC(lin(k, 68, 74)) : 1 - lin(k, 86, 92);
      g.chispas = tramo(k, 70, 86);
      g.chX = 40;
      g.chY = -930;
      g.rubor = kf(k, [[70, 0], [76, 0.3], [86, 0.3], [92, 0]]);
      g.rotulo = 'AAAY…';
      g.rotT = tramo(k, 17, 44);
      g.rotX = -230;
      g.rotY = -880;
      g.rotTam = 54;
      g.rotC = LILA_C;
      break;
    }
    case 'cascos': {
      // se lleva la mano a los cascos (0-10) y se los sube a la cabeza (10-20); desconecta: ojos cerrados, cabeceo, ondas
      // y notas (24-76); alguien la llama: levanta un auricular, «¿eh?» (76-86), y se los baja al cuello (86-96)
      const on = kf(k, [[22, 0], [28, 1], [72, 1], [76, 0]]);
      const bob = Math.sin((k - 24) * 0.55);
      g.casco = k < 17 ? 0 : k < 90 ? 1 : 0;
      g.bD = kf(k, [[0, 0], [6, 1], [26, 1], [32, 0]]) + kf(k, [[72, 0], [78, 1], [92, 1], [96, 0]]);
      g.dX = k < 40 ? kf(k, [[0, 114], [8, 56], [12, 60], [18, 70], [26, 114]]) : kf(k, [[72, 114], [78, 130], [86, 130], [90, 60], [96, 114]]);
      g.dY = k < 40 ? kf(k, [[0, -290], [8, -548], [12, -560], [18, -880, 'o'], [26, -290]]) : kf(k, [[72, -290], [78, -700], [86, -700], [90, -556], [96, -290]]);
      g.manoD = k < 40 ? (k < 22 ? 'puño' : 'abierta') : 'puño';
      g.copa = kf(k, [[76, 0], [80, 1, 'o'], [86, 1], [88, 0]]);
      g.cab = bob * 8 * on + kf(k, [[78, 0], [82, 8], [88, 0]]);
      g.cabY = Math.abs(bob) * 6 * on;
      g.rot = Math.sin((k - 24) * 0.275) * 3 * on;
      g.salto = Math.max(0, bob) * 6 * on;
      g.falda = Math.sin((k - 24) * 0.275) * 10 * on;
      g.ondas = on;
      g.notas = kf(k, [[40, 0], [46, 1], [66, 1], [72, 0]]);
      g.ojos = k < 22 ? '' : k < 76 ? 'cerrados' : k < 88 ? 'sorpresa' : '';
      g.boca = k < 22 ? '' : k < 44 ? 'sonrisa' : k < 66 ? (Math.floor(k / 5) % 2 ? 'o' : 'sonrisa') : k < 76 ? 'sonrisa' : k < 88 ? 'o' : '';
      g.cK = kf(k, [[20, 0], [26, 1], [88, 1], [94, 0]]);
      g.cejas = k < 76 ? 0.4 : 1;
      g.ceno = k < 76 ? -0.3 : 0;
      g.mK = kf(k, [[74, 0], [78, 1], [88, 1], [92, 0]]);
      g.mX = 0.9;
      g.mY = 0;
      g.rubor = 0.25 * on;
      g.rotulo = '¿eh?';
      g.rotT = tramo(k, 77, 92);
      g.rotX = 250;
      g.rotY = -880;
      g.rotTam = 50;
      g.rotC = '#ffffff';
      break;
    }
  }
  return g;
};

// ─────────────────────────── micro-manías (cada 4-7 s, a destiempo según la semilla) ───────────────────────────

type Mania = 'oreja' | 'cascos' | 'libros' | 'mira' | 'flequillo' | '';
const MANIAS: Mania[] = ['oreja', 'cascos', 'libros', 'mira', 'flequillo'];
const DUR_MANIA = 48;

const calendario = (f: number, semilla: string) => {
  let t = 50 + random(`${semilla}-m0`) * 70;
  if (f < t) return {k: -1, tipo: '' as Mania};
  let i = 0;
  for (;;) {
    const sig = t + 125 + random(`${semilla}-m${i + 1}`) * 85;
    if (sig > f) break;
    t = sig;
    i++;
  }
  return {k: f - t, tipo: MANIAS[Math.floor(random(`${semilla}-mt${i}`) * MANIAS.length)]};
};

/** Lo que la escena deja tocar a una manía: la mano derecha (libre y en reposo), los libros (bajo el brazo), los cascos
 *  (al cuello), la mirada (si la escena no la ha fijado y no habla) y la cabeza (quieta). Ninguna toca la cara. */
type Permiso = {manoD: boolean; libros: boolean; cascos: boolean; mirada: boolean; quieto: boolean};

/** La manía `tipo` cuando lleva k fotogramas. Si lo que usa está ocupado, se cambia por otra. */
const maniaEn = (tipo: Mania, k: number, ok: Permiso): GL => {
  const g: GL = {...G0};
  if (k < 0 || k > DUR_MANIA || !tipo) return g;
  let t: Mania = tipo;
  if (t === 'oreja' && !ok.manoD) t = 'libros';
  if (t === 'cascos' && !(ok.manoD && ok.cascos)) t = 'libros';
  if (t === 'libros' && !(ok.libros && ok.quieto)) t = 'flequillo';
  if (t === 'flequillo' && !ok.quieto) t = 'mira';
  if (t === 'mira' && !(ok.mirada && ok.quieto)) t = '';
  switch (t) {
    case 'oreja': {
      // se mete el pelo detrás de la oreja con la manga del jersey
      g.bD = kf(k, [[0, 0], [10, 1], [28, 1], [38, 0]]);
      g.dX = kf(k, [[10, 74], [18, 92], [26, 104]]);
      g.dY = kf(k, [[10, -700], [18, -690], [26, -650]]);
      g.manoD = 'abierta';
      g.cab = kf(k, [[6, 0], [14, 5], [28, 5], [38, 0]]);
      break;
    }
    case 'cascos': {
      // se recoloca los cascos del cuello con un toquecito
      g.bD = kf(k, [[0, 0], [10, 1], [28, 1], [38, 0]]);
      g.dX = 58;
      g.dY = kf(k, [[0, -290], [10, -540], [16, -556], [22, -540]]);
      g.manoD = 'puño';
      g.cascoY = kf(k, [[12, 0], [16, -6, 'o'], [22, 0]]);
      break;
    }
    case 'libros': {
      // se recoloca los libros bajo el brazo con un saltito
      g.bI = kf(k, [[0, 0], [4, 1], [30, 1], [34, 0]]);
      g.iX = LIB[0];
      g.iY = LIB[1] + kf(k, [[4, 0], [10, -22, 'o'], [16, 4], [22, 0]]);
      g.pR = kf(k, [[4, 0], [10, -8, 'o'], [16, 3], [22, 0]]);
      g.hunde = kf(k, [[4, 0], [10, -4], [18, 0]]);
      break;
    }
    case 'flequillo': {
      // un golpe de cabeza para colocarse el flequillo
      g.cab = kf(k, [[0, 0], [8, -5], [14, 7, 'o'], [24, -2], [32, 0]]);
      g.viento = kf(k, [[8, 0], [14, 26, 'o'], [24, -10], [34, 0]]);
      g.flequillo = kf(k, [[10, 0], [14, 0.25, 'o'], [22, 0]]);
      break;
    }
    case 'mira': {
      // echa un vistazo de reojo a un lado y vuelve
      const v = kf(k, [[2, 0], [8, 1], [30, 1], [38, 0]]);
      g.mK = v;
      g.mX = -0.75;
      g.mY = 0.1;
      g.cab = -3 * v;
      break;
    }
  }
  return g;
};

// ─────────────────────────── la cabeza (coordenadas de la cara: centro en 0, 0; cuello en 0, 86) ───────────────────────────

const CUELLO_C = 86;
const CARA_D = 'M 0 -100 C 52 -100 82 -64 82 -14 C 82 36 62 82 22 100 Q 0 108 -22 100 C -62 82 -82 36 -82 -14 C -82 -64 -52 -100 0 -100 Z';
/** Las pecas: [x, y] (coordenadas de la cara). */
const PECAS_P = [[-58, 20], [-48, 28], [-40, 18], [-52, 12], [-12, 14], [12, 14], [40, 18], [48, 28], [58, 20], [52, 12]];

// ─────────────────────────── el personaje ───────────────────────────

export const Personaje: React.FC<PropsPersonaje> = (props) => {
  const f = useCurrentFrame();
  const semilla = props.semilla ?? 'alba';
  const sid = semilla.replace(/[^a-zA-Z0-9_-]/g, '_');
  const id = (n: string) => `alba-${n}-${sid}`;

  // claves genéricas → claves de su pose (llevando el estado acumulado, como RigPersona)
  const base: PoseP = {...POSE_P, ...props.base};
  const claves = [...(props.claves ?? [])].sort((a, b) => a.t - b.t);
  let estado = base;
  const cs: Clave[] = claves.map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: aAlba(estado)};
  });
  const b0: Pose = {...POSE_BASE, ...aAlba(base)};
  const poseT = (t: number) => poseEn(t, b0, cs);
  const q = poseT(f);
  const qa = poseT(f - 2);
  const V = vida(f, semilla);
  const r = V.r;

  // gag en curso (el de la última clave con extra.gag) o, si no, micro-manía
  const gagHasta = (t: number) => {
    let tg = -Infinity;
    let ng = '';
    for (const c of claves) {
      if (c.t > t) break;
      if (c.p.extra && 'gag' in c.p.extra) {
        tg = c.t;
        ng = String(c.p.extra.gag);
      }
    }
    return {ng, k: t - tg};
  };
  // lo que la escena deja a las micro-manías (regla «las micro-manías no pisan lo que pide la escena»)
  const permiso = (x: Pose): Permiso => {
    const quieto = x.anda < 0.1 && x.rasca < 0.05 && x.ondea < 0.05 && x.salto < 4;
    const bajoBrazo = !x.sinLibros && x.manoIzq === 'libros' && Math.abs(x.mIx - LIB[0]) < 30 && Math.abs(x.mIy - LIB[1]) < 40 && x.abraza < 0.2;
    return {
      quieto,
      manoD: quieto && !x.sentado && x.manoDer === 'abierta' && x.abraza < 0.2 && Math.abs(x.mDx - 114) < 30 && Math.abs(x.mDy + 290) < 40,
      libros: bajoBrazo,
      cascos: !x.cascos,
      mirada: x.habla <= 0.05 && Math.abs(x.miraX) < 0.05 && Math.abs(x.miraY) < 0.05,
    };
  };
  const estadoEn = (t: number, x: Pose): GL => {
    const {ng, k} = gagHasta(t);
    const def = FICHA.gags?.[ng];
    if (def && k >= 0 && k <= def.dur) return gagL(ng, k);
    const m = calendario(t, semilla);
    // ninguna manía que empezó con un gag en marcha (no aparece a medias al acabar el gag)
    if (def && m.k >= 0 && k - m.k <= def.dur && k - m.k + DUR_MANIA >= 0) return {...G0};
    return maniaEn(m.tipo, m.k, permiso(x));
  };
  const G = estadoEn(f, q);
  const Ga = estadoEn(f - 2, qa);

  const s = Math.max(0.01, q.s);
  const esp = q.voltea ? -1 : 1;
  const sE = s * K; // px de pantalla por px del dibujo

  // ── inercia del pelo, los cascos, el aro y la falda: muelle amortiguado con lo que hizo el cuerpo ──
  const ancla = (t: number) => {
    const x = t === f ? q : poseT(t);
    const g = t === f ? G : estadoEn(t, x);
    const an = Math.abs(Math.sin(t / 4.2 + r * 6)) * 10 * x.anda;
    return [(x.x / sE) * esp + g.dx, -(x.salto / sE + g.salto + an) + g.agacha + g.cabY * 0.5 + g.hunde * 0.5, x.inclina + x.cabeza + g.rot + g.cab];
  };
  const NM = 26;
  const H = Array.from({length: NM + 2}, (_, i) => ancla(f - i));
  let ux = 0;
  let uy = 0;
  for (let i = 0; i < NM; i++) {
    const w = (Math.exp(-0.1 * i) * Math.sin(0.34 * (i + 1))) / 0.34;
    const acc = (j: number) => H[i][j] - 2 * H[i + 1][j] + H[i + 2][j];
    ux -= w * (acc(0) + acc(2) * 1.9);
    uy -= w * acc(1);
  }
  const vx0 = H[0][0] - H[1][0];
  const bal = cl(ux * 1.3 - vx0 * 1.0, -70, 70) + Math.sin(f / 23 + r * 4) * 3;
  const lev = cl(uy * 1.5, -50, 50);

  // ── la pose con el gag encima ──
  const conLibros = !q.sinLibros;
  const abI = conLibros ? q.abraza * (1 - G.bI) : 0;
  const abD = conLibros ? q.abraza * (1 - G.bD) : 0;
  const P: Pose = {
    ...q,
    mIx: mix(mix(q.mIx, G.iX, G.bI), -60, abI), mIy: mix(mix(q.mIy, G.iY, G.bI), -366, abI),
    mDx: mix(mix(q.mDx, G.dX, G.bD), -10, abD), mDy: mix(mix(q.mDy, G.dY, G.bD), -440, abD),
    manoIzq: abI > 0.5 ? 'libros' : G.manoI && G.bI > 0.3 ? G.manoI : q.manoIzq,
    manoDer: abD > 0.5 ? 'abierta' : G.manoD && G.bD > 0.3 ? G.manoD : q.manoDer,
    ondea: q.ondea * (1 - G.bD) * (1 - abD), rasca: q.rasca * (1 - G.bD) * (1 - abD),
    miraX: mix(q.miraX + (Math.abs(q.miraX) < 0.05 ? q.emx : 0), G.mX, G.mK),
    miraY: mix(q.miraY + (Math.abs(q.miraY) < 0.05 ? q.emy : 0), G.mY, G.mK),
    cejas: mix(q.cejas, G.cejas, G.cK), ceno: mix(q.ceno, G.ceno, G.cK), asim: mix(q.asim, G.asim, G.cK),
    parpado: mix(q.parpado, G.parpado, G.pK),
    ojos: G.ojos || q.ojos, boca: G.boca || q.boca,
    rubor: Math.max(q.rubor, G.rubor), sudor: Math.max(q.sudor, G.sudor),
    cabeza: q.cabeza + G.cab, inclina: q.inclina + G.rot,
    dedos: G.manoD === 'cuenta' && G.bD > 0.3 ? G.dedos : q.dedos,
  };
  const hablando = P.habla > 0.05 && q.bocaFija < 0.5 && !G.boca;
  const bocaA = bocaHabla(f, P.habla, semilla);
  const cascosCabeza = G.casco >= 0 ? G.casco > 0.5 : P.cascos;

  // ── vida propia y medidas del fotograma (px del dibujo) ──
  const fa = f / 4.2 + r * 6;
  const alzaI = Math.max(0, Math.sin(fa)) * 46 * P.anda;
  const alzaD = Math.max(0, Math.sin(fa + Math.PI)) * 46 * P.anda;
  const bote = Math.abs(Math.sin(fa)) * 10 * P.anda - G.agacha;
  const nod = P.asiente * Math.sin(f / 3.6) * 6;
  const mx = cl(P.miraX, -1, 1);
  const my = cl(P.miraY, -1, 1);
  const hablaCab = P.habla > 0.05 ? Math.sin(f / 4.1) * 1.8 * P.habla : 0;
  const inclCab = P.cabeza + V.mece * 1.6 + hablaCab + mx * 2;
  const parpado = cl(Math.max(P.parpado, V.parpadeo));
  const dyT = P.sentado ? 85 : 0;
  const hombro = V.respira * 2.6;
  const hunde = G.hunde + P.encorva * 12;
  const hipY = -330 + dyT;
  const sy = -548 + dyT - hombro + hunde;
  const hem = hipY + 50;
  const cuello = -584 + dyT - hombro * 0.8 + nod + hunde + G.cabY + P.encorva * 8;
  const caraY = cuello - CUELLO_C * CAB;
  const fx = mx * 10;
  const fy = my * 7;

  // squash & stretch: el del gag y el de los saltos (se estira al subir, se aplasta al caer)
  const alto = q.salto / sE + G.salto;
  const altoA = qa.salto / sE + Ga.salto;
  const vS = (alto - altoA) / 2;
  const stretch = alto > 6 ? cl(Math.abs(vS) * 0.012, 0, 0.12) : 0;
  const aplasta = vS < 0 && alto < 30 ? cl(-vS * 0.014, 0, 0.14) * (1 - alto / 30) : 0;
  const sqY = 1 + G.estira + stretch - aplasta;
  const sqX = 1 - G.estira * 0.5 - stretch * 0.5 + aplasta * 0.7;

  // el pelo: balanceo (px de la cara) y vaivén al andar
  const peloX = (bal + G.viento + Math.sin(fa) * 6 * P.anda) / CAB;
  const peloY = lev / CAB;
  const cabT = `translate(0 ${r1(cuello)}) rotate(${r1(inclCab)}) scale(${CAB}) translate(0 ${-CUELLO_C})`;

  // ─────────── brazos ───────────
  type Brazo = {sx: number; s0: number; ex: number; ey: number; hx: number; hy: number; ang: number; mu: number[]; mano: Mano; lado: number};
  const brazo = (lado: 1 | -1): Brazo => {
    const mano = lado < 0 ? P.manoIzq : P.manoDer;
    let tx = lado < 0 ? P.mIx : P.mDx;
    let ty = (lado < 0 ? P.mIy : P.mDy) + dyT;
    if (mano === 'saluda') tx += Math.sin(f / 2.6) * 26 * P.ondea;
    if (lado > 0) {
      tx += Math.sin(f / 1.8) * 9 * P.rasca;
      ty += Math.cos(f / 1.8) * 6 * P.rasca;
    }
    const sx = lado * 96;
    const s0 = -522 + dyT - hombro + hunde;
    const {ex, ey, hx, hy} = ik(sx, s0, tx, ty, 130, 124, lado);
    const ang = Math.atan2(hy - ey, hx - ex);
    const mu = [hx - Math.cos(ang) * 18, hy - Math.sin(ang) * 18];
    return {sx, s0, ex, ey, hx, hy, ang, mu, mano, lado};
  };
  const brazos = [brazo(-1), brazo(1)];
  // el gag en curso
  const gk = gagHasta(f);
  const gDef = FICHA.gags?.[gk.ng];
  const enGag = (n: string) => gk.ng === n && !!gDef && gk.k >= 0 && gk.k <= gDef.dur;
  const bi = brazos[0];
  const bd = brazos[1];

  const brazoSvg = (b: Brazo) => {
    // la manga del jersey, ancha, con el puño de canalé que le tapa media mano
    const L = Math.hypot(b.mu[0] - b.ex, b.mu[1] - b.ey) || 1;
    const ux0 = (b.mu[0] - b.ex) / L;
    const uy0 = (b.mu[1] - b.ey) / L;
    const c0 = [b.mu[0] - ux0 * 30, b.mu[1] - uy0 * 30];
    const d = `M ${r1(b.sx)} ${r1(b.s0)} L ${r1(b.ex)} ${r1(b.ey)} L ${r1(c0[0])} ${r1(c0[1])}`;
    return (
      <g key={`brazo${b.lado}`}>
        <path d={d} stroke={LILA_S} strokeWidth={54} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 7)" />
        <path d={d} stroke={LILA} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* los puntos del jersey en la manga */}
        {[0.3, 0.55, 0.8].map((t, i) => {
          const px = mix(b.sx, b.ex, t);
          const py = mix(b.s0, b.ey, t);
          return <path key={`puntoM${b.lado}${i}`} d={`M ${r1(px - 5)} ${r1(py - 3)} L ${r1(px)} ${r1(py + 3)} L ${r1(px + 5)} ${r1(py - 3)}`} stroke={LILA_S} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />;
        })}
        {/* el puño de canalé */}
        <path d={`M ${r1(c0[0])} ${r1(c0[1])} L ${r1(b.mu[0])} ${r1(b.mu[1])}`} stroke={LILA_S} strokeWidth={46} strokeLinecap="round" transform="translate(0 4)" />
        <path d={`M ${r1(c0[0])} ${r1(c0[1])} L ${r1(b.mu[0])} ${r1(b.mu[1])}`} stroke={LILA_O} strokeWidth={44} strokeLinecap="round" />
        {[-12, -4, 4, 12].map((o, i) => (
          <path key={`canale${b.lado}${i}`} d={`M ${r1(c0[0] - uy0 * o)} ${r1(c0[1] + ux0 * o)} L ${r1(b.mu[0] - uy0 * o)} ${r1(b.mu[1] + ux0 * o)}`} stroke={LILA_S} strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />
        ))}
        <path d={`M ${r1(b.sx - b.lado * 14)} ${r1(b.s0 - 8)} Q ${r1((b.sx + b.ex) / 2 - b.lado * 22)} ${r1((b.s0 + b.ey) / 2)} ${r1(b.ex - b.lado * 16)} ${r1(b.ey - 4)}`} stroke="rgba(255,255,255,.32)" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  /** El borde de la manga por encima de la mano (manos de jersey). */
  const mangaSobre = (b: Brazo) => {
    const L = Math.hypot(b.hx - b.mu[0], b.hy - b.mu[1]) || 1;
    const ux0 = (b.hx - b.mu[0]) / L;
    const uy0 = (b.hy - b.mu[1]) / L;
    return (
      <path key={`mangaSobre${b.lado}`} d={`M ${r1(b.mu[0])} ${r1(b.mu[1])} L ${r1(b.mu[0] + ux0 * 6)} ${r1(b.mu[1] + uy0 * 6)}`} stroke={LILA_O} strokeWidth={42} strokeLinecap="round" />
    );
  };

  /** Un libro de pie, visto por el lomo (abajo a la izquierda en 0, 0). */
  const lomo = (x: number, w: number, h: number, c: string, lab: string, clave: string) => (
    <g key={clave}>
      <rect x={x} y={-h + 6} width={w} height={h} rx={5} fill={oscurece(c, 0.7)} />
      <rect x={x} y={-h} width={w} height={h} rx={5} fill={c} />
      <rect x={x} y={-h + 14} width={w} height={7} fill={oscurece(c, 0.8)} />
      <rect x={x} y={-26} width={w} height={7} fill={oscurece(c, 0.8)} />
      {lab ? (
        <g>
          <rect x={x + 4} y={-h / 2 - 32} width={w - 8} height={58} rx={4} fill={CREMA} />
          <g transform={`translate(${x + w / 2} ${-h / 2 - 3}) scale(${esp} 1) rotate(-90)`}>
            <text x={0} y={5.5} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={16} fill={GRANATE}>{lab}</text>
          </g>
        </g>
      ) : (
        <circle cx={x + w / 2} cy={-h / 2} r={4} fill={oscurece(c, 0.6)} opacity={0.6} />
      )}
      <path d={`M ${x + 5} ${-h + 8} L ${x + 5} ${-34}`} stroke="rgba(255,255,255,.35)" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
  /** Los tres libros de la PAU bajo el brazo (abajo, en la mano izquierda). */
  const pilaSvg = (x: number, y: number, rot: number) => (
    <g key="pila" transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})`}>
      {lomo(0, 30, 176, LIBROS[0][0], LIBROS[0][1], 'lomo0')}
      {lomo(30, 22, 158, CREMA, '', 'lomo1')}
      {lomo(52, 28, 168, TEAL, '', 'lomo2')}
    </g>
  );
  /** Un libro tumbado, visto de canto (centro en x, y). */
  const tumbado = (x: number, y: number, w: number, c: string, rot: number, clave: string, opac = 1) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})`} opacity={op(opac)}>
      <rect x={-w / 2} y={-8} width={w} height={22} rx={6} fill={oscurece(c, 0.7)} />
      <rect x={-w / 2} y={-11} width={w} height={22} rx={6} fill={c} />
      <rect x={-w / 2 + 8} y={-6} width={w - 16} height={12} rx={2} fill={CREMA} />
      <path d={`M ${-w / 2 + 12} -2 L ${w / 2 - 12} -2 M ${-w / 2 + 12} 2 L ${w / 2 - 12} 2`} stroke={CREMA_S} strokeWidth={1.6} />
      <rect x={-w / 2} y={-11} width={10} height={22} rx={5} fill={oscurece(c, 0.85)} />
      <path d={`M ${-w / 2 + 14} -9 L ${w / 2 - 10} -9`} stroke="rgba(255,255,255,.4)" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
  /** Un libro de frente (centro en x, y; 96 × 128), con su rótulo. */
  const tapa = (x: number, y: number, c: string, lab: string, rot: number, lomoIzq: boolean, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})`}>
      <rect x={-48} y={-58} width={96} height={128} rx={9} fill={oscurece(c, 0.7)} />
      <rect x={-46} y={-62} width={92} height={124} rx={4} fill={CREMA} />
      <rect x={-48} y={-64} width={96} height={128} rx={9} fill={c} />
      <rect x={lomoIzq ? -48 : 34} y={-64} width={14} height={128} rx={6} fill={oscurece(c, 0.82)} />
      <rect x={-30} y={-40} width={60} height={34} rx={6} fill={CREMA} />
      <g transform={`translate(0 -23) scale(${esp} 1)`}>
        <text x={0} y={6} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={19} fill={oscurece(c, 0.6)}>{lab}</text>
      </g>
      <path d="M -26 14 L 26 14 M -26 26 L 14 26" stroke={oscurece(c, 0.78)} strokeWidth={4} strokeLinecap="round" />
      <path d="M -36 -50 Q -40 0 -36 50" stroke="rgba(255,255,255,.3)" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );

  const manoSvg = (b: Brazo) => {
    const {hx, hy: y, lado, mano} = b;
    const puno = (
      <g>
        <circle cx={r1(hx)} cy={r1(y + 4)} r={21} fill={PIEL_S} />
        <circle cx={r1(hx)} cy={r1(y)} r={20} fill={PIEL} />
        <path d={`M ${r1(hx - 10)} ${r1(y - 7)} Q ${r1(hx)} ${r1(y - 12)} ${r1(hx + 10)} ${r1(y - 7)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <circle cx={r1(hx - 7)} cy={r1(y - 8)} r={4} fill="rgba(255,255,255,.35)" />
      </g>
    );
    const dedo = (dx: number, rot: number, largo: number, clave: string) => (
      <rect key={clave} x={r1(hx + dx - 6)} y={r1(y - 14 - largo)} width={12} height={largo + 6} rx={6} fill={PIEL} transform={`rotate(${rot} ${r1(hx + dx)} ${r1(y - 12)})`} />
    );
    switch (mano) {
      case 'pulgar':
        return (
          <g key={`mano${lado}`}>
            {puno}
            <rect x={r1(hx - 8 - lado * 4)} y={r1(y - 50)} width={15} height={36} rx={7.5} fill={PIEL} />
            <rect x={r1(hx - 8 - lado * 4)} y={r1(y - 50)} width={15} height={10} rx={5} fill="rgba(255,255,255,.3)" />
          </g>
        );
      case 'dedo':
        return (
          <g key={`mano${lado}`}>
            {puno}
            {dedo(0, 0, 40, 'dedoU')}
          </g>
        );
      case 'cuenta': {
        // cuenta con los dedos: índice, corazón, anular, meñique y, con cinco, el pulgar
        const n = Math.round(cl(P.dedos, 0, 5));
        const DED = [[-14, -15], [-4, -5], [6, 5], [15, 15]];
        return (
          <g key={`mano${lado}`}>
            {puno}
            {DED.slice(0, Math.min(4, n)).map(([dx, rot], i) => dedo(dx * lado, rot * lado, i === 3 ? 30 : 38 - Math.abs(i - 1.5) * 2, `cuenta${i}`))}
            {n >= 5 && <rect x={r1(hx - lado * 30 - 6)} y={r1(y - 16)} width={12} height={28} rx={6} fill={PIEL} transform={`rotate(${-lado * 48} ${r1(hx - lado * 30)} ${r1(y)})`} />}
          </g>
        );
      }
      case 'fosforito': {
        // el fosforito gigante amarillo neón con capuchón granate: de la mano a la punta
        const enF = enGag('fosforito');
        const sc = enF ? G.fosf : 1;
        const tip = enF ? [G.tipX, G.tipY] : [hx + 46 * lado, y - 120];
        const L = Math.hypot(tip[0] - hx, tip[1] - y) || 1;
        const ux0 = (tip[0] - hx) / L;
        const uy0 = (tip[1] - y) / L;
        const largo = FOSF_L * sc;
        const t = [hx + ux0 * largo, y + uy0 * largo];
        const cola = [hx - ux0 * 40 * sc, y - uy0 * 40 * sc];
        const cuerpo = [t[0] - ux0 * 22 * sc, t[1] - uy0 * 22 * sc];
        const g2 = Math.max(0.01, sc);
        return (
          <g key={`mano${lado}`}>
            {sc > 0.02 && (
              <g>
                {enF && G.trazo > 0 && G.trazo < 1 && <circle cx={r1(t[0])} cy={r1(t[1])} r={26} fill={FLUOR_G} opacity={0.45} />}
                {enF && G.lazo > 0 && G.lazo < 1 && <circle cx={r1(t[0])} cy={r1(t[1])} r={26} fill={FLUOR_G} opacity={0.45} />}
                <path d={`M ${r1(cola[0])} ${r1(cola[1])} L ${r1(cuerpo[0])} ${r1(cuerpo[1])}`} stroke={FLUOR_S} strokeWidth={r1(34 * g2)} strokeLinecap="round" transform="translate(0 5)" />
                <path d={`M ${r1(cuerpo[0])} ${r1(cuerpo[1])} L ${r1(t[0])} ${r1(t[1])}`} stroke={FLUOR_S} strokeWidth={r1(16 * g2)} strokeLinecap="round" />
                <path d={`M ${r1(cola[0])} ${r1(cola[1])} L ${r1(cuerpo[0])} ${r1(cuerpo[1])}`} stroke={FLUOR} strokeWidth={r1(32 * g2)} strokeLinecap="round" />
                <path d={`M ${r1(cola[0])} ${r1(cola[1])} L ${r1(cola[0] + ux0 * 30 * sc)} ${r1(cola[1] + uy0 * 30 * sc)}`} stroke={GRANATE} strokeWidth={r1(36 * g2)} strokeLinecap="round" />
                <path d={`M ${r1(cola[0] + ux0 * 36 * sc - uy0 * 9 * sc)} ${r1(cola[1] + uy0 * 36 * sc + ux0 * 9 * sc)} L ${r1(cuerpo[0] - uy0 * 9 * sc)} ${r1(cuerpo[1] + ux0 * 9 * sc)}`} stroke="rgba(255,255,255,.55)" strokeWidth={r1(6 * g2)} strokeLinecap="round" />
                <path d={`M ${r1(hx + ux0 * 50 * sc)} ${r1(y + uy0 * 50 * sc)} L ${r1(hx + ux0 * 80 * sc)} ${r1(y + uy0 * 80 * sc)}`} stroke={FLUOR_S} strokeWidth={r1(20 * g2)} strokeLinecap="round" opacity={0.5} />
              </g>
            )}
            {puno}
          </g>
        );
      }
      case 'movil':
        // el móvil con funda granate y una pegatina de estrella, visto por detrás
        return (
          <g key={`mano${lado}`}>
            <g transform={`translate(${r1(hx)} ${r1(y - 34)}) rotate(${-lado * 8})`}>
              <rect x={-25} y={-44} width={50} height={88} rx={11} fill={GRANATE_S} transform="translate(0 5)" />
              <rect x={-25} y={-44} width={50} height={88} rx={11} fill={GRANATE} />
              <rect x={-17} y={-36} width={18} height={22} rx={6} fill={TINTA} />
              <circle cx={-12} cy={-30} r={3.6} fill="#59e1ff" />
              <circle cx={-5} cy={-21} r={3.6} fill="#59e1ff" />
              <g transform="translate(6 14) scale(10)">
                <path d={`M ${ESTRELLA5} Z`} fill={ORO} />
              </g>
              <path d="M -18 -6 L -18 30" stroke="rgba(255,255,255,.3)" strokeWidth={5} strokeLinecap="round" />
            </g>
            {puno}
          </g>
        );
      case 'libros':
        // la mano sujeta los libros por abajo
        return (
          <g key={`mano${lado}`}>
            {puno}
            <path d={`M ${r1(hx - 2)} ${r1(y - 8)} L ${r1(hx - 2)} ${r1(y + 6)} M ${r1(hx + 8)} ${r1(y - 8)} L ${r1(hx + 8)} ${r1(y + 6)} M ${r1(hx + 17)} ${r1(y - 6)} L ${r1(hx + 17)} ${r1(y + 6)}`} stroke={PIEL_S} strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />
          </g>
        );
      case 'saluda':
        return (
          <g key={`mano${lado}`} transform={`rotate(${r1(Math.sin(f / 2.6) * 12 * P.ondea)} ${r1(hx)} ${r1(y)})`}>
            {[-15, -5, 5, 15].map((dx, i) => (
              <rect key={`saludaD${i}`} x={r1(hx + dx - 6)} y={r1(y - 46 + Math.abs(dx) * 0.4)} width={12} height={36} rx={6} fill={PIEL} />
            ))}
            <ellipse cx={r1(hx)} cy={r1(y - 2)} rx={22} ry={21} fill={PIEL} />
            <rect x={r1(hx - lado * 27 - 6)} y={r1(y - 16)} width={12} height={27} rx={6} fill={PIEL} transform={`rotate(${-lado * 40} ${r1(hx - lado * 27)} ${r1(y)})`} />
          </g>
        );
      case 'abierta':
        return (
          <g key={`mano${lado}`}>
            <ellipse cx={r1(hx)} cy={r1(y + 4)} rx={21} ry={25} fill={PIEL_S} />
            <ellipse cx={r1(hx)} cy={r1(y)} rx={20} ry={24} fill={PIEL} />
            <ellipse cx={r1(hx - lado * 18)} cy={r1(y - 7)} rx={7} ry={12} fill={PIEL} transform={`rotate(${lado * 25} ${r1(hx - lado * 18)} ${r1(y - 7)})`} />
            <ellipse cx={r1(hx - 6)} cy={r1(y - 10)} rx={5} ry={7} fill="rgba(255,255,255,.3)" />
          </g>
        );
      default:
        return <g key={`mano${lado}`}>{puno}</g>;
    }
  };

  // ─────────── piernas: medias ciruela y botines granates ───────────
  const botin = (x: number, y: number, lado: number) => (
    <g transform={`translate(${r1(x)} ${r1(y + 8)}) scale(${lado} 1)`}>
      <path d="M -24 22 L -24 -32 Q -24 -42 -12 -42 L 10 -42 Q 20 -42 20 -32 L 20 -8 Q 44 -6 48 10 Q 50 22 40 24 L -20 24 Q -24 24 -24 22 Z" fill={BOTA_S} transform="translate(0 6)" />
      <path d="M -24 22 L -24 -32 Q -24 -42 -12 -42 L 10 -42 Q 20 -42 20 -32 L 20 -8 Q 44 -6 48 10 Q 50 22 40 24 L -20 24 Q -24 24 -24 22 Z" fill={BOTA} />
      {/* la suela crema, el tacón y la lengüeta de tirar */}
      <rect x={-28} y={14} width={80} height={13} rx={6.5} fill={CREMA} />
      <rect x={-28} y={14} width={22} height={13} rx={5} fill={CREMA_S} />
      <path d="M -24 -42 L -26 -54 Q -20 -58 -16 -48" stroke={BOTA_S} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* la costura y el elástico lateral */}
      <path d="M -18 -6 Q 10 -6 30 4" stroke={GRANATE_C} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeDasharray="4 5" opacity={0.8} />
      <path d="M -6 -38 Q 0 -24 -6 -12" stroke={BOTA_S} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M -18 -34 L -18 -6" stroke="rgba(255,255,255,.3)" strokeWidth={5} strokeLinecap="round" />
      <circle cx={34} cy={2} r={4} fill="rgba(255,255,255,.35)" />
    </g>
  );
  const pierna = (lado: 1 | -1) => {
    const hx = lado * 40;
    if (P.sentado) {
      // sentada: las rodillas, redondas, asoman bajo la falda y las espinillas cuelgan
      const sw = Math.sin(f / 7 + (lado > 0 ? 0 : Math.PI) + r * 3) * P.balancea;
      const kx = lado * 52;
      const ky = hipY + 74;
      const px = lado * 58 + sw * 14;
      const py = -30 - Math.max(0, sw) * 12;
      return (
        <g key={`pierna${lado}`}>
          <path d={`M ${kx} ${ky} L ${r1(px)} ${r1(py - 30)}`} stroke={MEDIAS_S} strokeWidth={44} strokeLinecap="round" transform="translate(0 5)" />
          <path d={`M ${kx} ${ky} L ${r1(px)} ${r1(py - 30)}`} stroke={MEDIAS} strokeWidth={40} strokeLinecap="round" />
          <ellipse cx={kx} cy={ky + 6} rx={31} ry={27} fill={MEDIAS_S} />
          <ellipse cx={kx} cy={ky} rx={30} ry={26} fill={MEDIAS} />
          <ellipse cx={kx - lado * 8} cy={ky - 8} rx={10} ry={7} fill={MEDIAS_C} opacity={0.7} />
          <path d={`M ${kx - lado * 8} ${ky + 28} L ${r1(px - lado * 8)} ${r1(py - 50)}`} stroke={MEDIAS_C} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          {botin(px, py, lado)}
        </g>
      );
    }
    const alza = (lado < 0 ? alzaI : alzaD) + (lado < 0 ? G.pieI : G.pieD);
    const pieX = lado < 0 ? G.pieIx : G.pieDx;
    const {ex, ey, hx: fxp, hy: fyp} = ik(hx, hipY - bote, lado * 44 + pieX, -30 - alza, 149, 149, lado, 0);
    const d = `M ${hx} ${r1(hipY - bote)} L ${r1(ex)} ${r1(ey)} L ${r1(fxp)} ${r1(fyp - 20)}`;
    return (
      <g key={`pierna${lado}`}>
        <path d={d} stroke={MEDIAS_S} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 6)" />
        <path d={d} stroke={MEDIAS} strokeWidth={42} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* el brillo de la media en la espinilla */}
        <path d={`M ${r1(mix(ex, fxp, 0.1) - lado * 9)} ${r1(mix(ey, fyp, 0.1))} L ${r1(mix(ex, fxp, 0.6) - lado * 9)} ${r1(mix(ey, fyp, 0.6))}`} stroke={MEDIAS_C} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        <circle cx={r1(ex - lado * 6)} cy={r1(ey - 4)} r={6} fill="rgba(255,255,255,.16)" />
        {botin(fxp, fyp, lado)}
      </g>
    );
  };

  // ─────────── el pelo (coordenadas de la cara) ───────────
  const gradPelo = id('pelo');
  const sxP = peloX * 0.9;
  const lyP = peloY * 0.5;
  const abreP = G.mechones;

  /** La masa de detrás: la media melena por detrás de la cara, con las puntas al vaivén. */
  const peloAtras = () => {
    const sx = sxP;
    const ly = lyP - abreP * 10;
    const ab = abreP * 22;
    const masa = `M -102 -20 C -108 -96 -62 -142 0 -142 C 62 -142 108 -96 102 -20 C 102 10 ${r1(104 + sx * 0.5 + ab * 0.5)} 40 ${r1(104 + sx + ab)} ${r1(60 + ly)} Q ${r1(102 + sx + ab)} ${r1(84 + ly)} ${r1(78 + sx)} ${r1(80 + ly)} L ${r1(-78 + sx)} ${r1(80 + ly)} Q ${r1(-102 + sx - ab)} ${r1(84 + ly)} ${r1(-104 + sx - ab)} ${r1(60 + ly)} C ${r1(-104 + sx * 0.5 - ab * 0.5)} 40 -102 10 -102 -20 Z`;
    return (
      <g key="peloAtras">
        <path d={masa} fill={PELO_O} transform="translate(0 8)" />
        <path d={masa} fill={`url(#${gradPelo})`} />
        <path d={`M -86 -40 Q ${r1(-92 + sx * 0.5)} 20 ${r1(-88 + sx)} ${r1(66 + ly)}`} stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.55} />
        <path d={`M 88 -40 Q ${r1(94 + sx * 0.5)} 20 ${r1(90 + sx)} ${r1(66 + ly)}`} stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.55} />
      </g>
    );
  };

  /** El flequillo recto (con su borde de mechones), el lado que le tapa la oreja izquierda y el que va detrás de la derecha. */
  const peloDelante = () => {
    const sx = sxP;
    const ly = lyP - abreP * 10;
    const ab = abreP * 22;
    const lift = G.flequillo;
    const sw = sx * 0.25 + G.viento * 0.1;
    const yb = -50 - lift * 44;
    const n = 7;
    let fleco = 'M -82 -58 C -84 -114 -42 -132 0 -132 C 42 -132 84 -114 82 -58';
    fleco += ` L ${r1(78 + sw)} ${r1(yb - 4)}`;
    for (let i = n; i > 0; i--) {
      const xa = -78 + (156 * i) / n + sw;
      const xb = -78 + (156 * (i - 1)) / n + sw;
      fleco += ` Q ${r1((xa + xb) / 2)} ${r1(yb + 7 - lift * 3 + (i % 2) * 2)} ${r1(xb)} ${r1(yb - 1)}`;
    }
    fleco += ' L -82 -58 Z';
    // el lado izquierdo (de la pantalla): le tapa la oreja y acaba en punta hacia dentro
    const lado = `M -82 -92 C -100 -60 -104 10 ${r1(-104 + sx - ab)} ${r1(56 + ly)} Q ${r1(-102 + sx - ab)} ${r1(86 + ly)} ${r1(-72 + sx * 0.8 - ab * 0.4)} ${r1(80 + ly)} Q ${r1(-82 + sx * 0.6)} 40 -80 -20 Q -78 -62 -66 -86 Z`;
    // el lado derecho, metido detrás de la oreja
    const detras = 'M 70 -98 C 94 -78 100 -40 94 -8 Q 86 -22 80 -48 Q 74 -76 60 -92 Z';
    return (
      <g key="peloDelante">
        {/* sombra del flequillo sobre la frente */}
        <path d={`M -70 ${r1(yb + 6)} Q 0 ${r1(yb + 14)} 70 ${r1(yb + 6)}`} stroke={PIEL_S} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45} />
        <path d={lado} fill={PELO_O} transform="translate(0 6)" />
        <path d={lado} fill={`url(#${gradPelo})`} />
        <path d={`M -88 -40 Q ${r1(-96 + sx * 0.4)} 20 ${r1(-92 + sx - ab)} ${r1(64 + ly)}`} stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d={`M -90 -60 Q -96 -20 ${r1(-96 + sx * 0.3)} 10`} stroke={PELO_B} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
        <path d={detras} fill={PELO_O} transform="translate(0 5)" />
        <path d={detras} fill={PELO_M} />
        <path d={fleco} fill={PELO_O} transform="translate(0 7)" />
        <path d={fleco} fill={`url(#${gradPelo})`} />
        {/* mechones del flequillo y brillo */}
        {[-52, -24, 6, 36, 60].map((x, i) => (
          <path key={`fleco${i}`} d={`M ${x + 4} -112 Q ${r1(x + 2 + sw * 0.4)} ${r1((yb - 112) / 2)} ${r1(x + sw * 0.8)} ${r1(yb - 3)}`} stroke={PELO_S} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
        ))}
        <path d="M -60 -110 Q -14 -128 40 -116" stroke="rgba(255,255,255,.3)" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M -50 -100 Q -30 -108 -10 -110" stroke={PELO_B} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* el pelo encrespado del agobio */}
        {G.encrespa > 0.02 &&
          Array.from({length: 11}, (_, i) => {
            const a = -Math.PI * (0.02 + (i / 10) * 0.96);
            const x0 = Math.cos(a) * 100;
            const y0 = Math.sin(a) * 132 - 6;
            const L = (14 + (i % 3) * 8) * G.encrespa;
            const t = Math.sin(f * 0.9 + i) * 6;
            return <path key={`pelusa${i}`} d={`M ${r1(x0)} ${r1(y0)} q ${r1(Math.cos(a) * L * 0.5 + t)} ${r1(Math.sin(a) * L * 0.5)} ${r1(Math.cos(a) * L)} ${r1(Math.sin(a) * L - 4)}`} stroke={PELO_M} strokeWidth={5} fill="none" strokeLinecap="round" />;
          })}
      </g>
    );
  };

  /** La oreja derecha (la del pelo recogido) con el aro dorado, que se mece. */
  const oreja = () => {
    const aro = cl(-sxP * 0.7 + Math.sin(f / 11 + r * 5) * 4, -28, 28);
    return (
      <g key="oreja">
        <ellipse cx={84} cy={12} rx={13} ry={19} fill={PIEL_S} transform="translate(0 4)" />
        <ellipse cx={84} cy={12} rx={13} ry={19} fill={PIEL} />
        <ellipse cx={86} cy={12} rx={6} ry={10} fill={PIEL_S} />
        <g transform={`rotate(${r1(aro)} 86 28)`}>
          <circle cx={86} cy={39} r={10} fill="none" stroke={ORO_S} strokeWidth={4.5} transform="translate(0 2)" />
          <circle cx={86} cy={39} r={10} fill="none" stroke={ORO} strokeWidth={4} />
          <path d="M 78 34 Q 80 30 84 29" stroke="#fff6c8" strokeWidth={2} fill="none" strokeLinecap="round" />
        </g>
      </g>
    );
  };

  /** Los cascos puestos en la cabeza (coordenadas de la cara). */
  const cascosArriba = () => {
    const copa = G.copa;
    const copaSvg = (l: number) => (
      <g key={`copa${l}`} transform={l > 0 && copa > 0 ? `rotate(${r1(-copa * 34)} 98 -70)` : undefined}>
        <rect x={l * 104 - 18} y={-22} width={36} height={64} rx={16} fill={GRANATE_S} transform="translate(0 5)" />
        <rect x={l * 104 - 18} y={-22} width={36} height={64} rx={16} fill={GRANATE} />
        <rect x={l > 0 ? 86 - 4 : -94 - 6} y={-16} width={10} height={52} rx={5} fill={CREMA} />
        <circle cx={l * 106} cy={2} r={5} fill={GRANATE_C} />
        <path d={`M ${l * 104 - 8} -12 L ${l * 104 - 8} 18`} stroke="rgba(255,255,255,.35)" strokeWidth={4} strokeLinecap="round" />
      </g>
    );
    return (
      <g key="cascosArriba">
        <path d="M -98 -16 C -108 -168 108 -168 98 -16" stroke={CREMA_S} strokeWidth={17} fill="none" strokeLinecap="round" transform="translate(0 4)" />
        <path d="M -98 -16 C -108 -168 108 -168 98 -16" stroke={CREMA} strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M -60 -116 C -30 -136 30 -136 60 -116" stroke={LILA_O} strokeWidth={6} fill="none" strokeLinecap="round" />
        {copaSvg(-1)}
        {copaSvg(1)}
      </g>
    );
  };

  // ─────────── la cara ───────────
  const ojo = (lado: number) => {
    const cx = lado * 32 + fx;
    const cy = -2 + fy;
    if (P.ojos === 'feliz' || (P.ojos === 'guiño' && lado > 0)) {
      return <path key={`ojo${lado}`} d={`M ${r1(cx - 14)} ${r1(cy + 5)} Q ${r1(cx)} ${r1(cy - 12)} ${r1(cx + 14)} ${r1(cy + 5)}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
    if (P.ojos === 'cerrados') {
      return (
        <g key={`ojo${lado}`}>
          <path d={`M ${r1(cx - 14)} ${r1(cy + 1)} Q ${r1(cx)} ${r1(cy + 10)} ${r1(cx + 14)} ${r1(cy + 1)}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M ${r1(cx + lado * 13)} ${r1(cy + 2)} L ${r1(cx + lado * 19)} ${r1(cy + 6)}`} stroke={TINTA} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );
    }
    if (P.ojos === 'apretados') {
      const s2 = -lado;
      return <path key={`ojo${lado}`} d={`M ${r1(cx - s2 * 10)} ${r1(cy - 11)} L ${r1(cx + s2 * 9)} ${r1(cy)} L ${r1(cx - s2 * 10)} ${r1(cy + 11)}`} stroke={TINTA} strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    }
    if (P.ojos === 'espiral') {
      const pts = Array.from({length: 30}, (_, i) => {
        const t = i / 29;
        const a = t * Math.PI * 4.4 + f * 0.45 * lado;
        const rr = 1.5 + t * 12;
        return `${r1(cx + Math.cos(a) * rr)} ${r1(cy + Math.sin(a) * rr * 1.15)}`;
      });
      return (
        <g key={`ojo${lado}`}>
          <ellipse cx={r1(cx)} cy={r1(cy)} rx={16} ry={19} fill="#fff" />
          <path d={`M ${pts.join(' L ')}`} stroke={TINTA} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    const sorpresa = P.ojos === 'sorpresa';
    const rx = sorpresa ? 15.5 : 14;
    const ry = sorpresa ? 20 : 16;
    const y0 = cy - ry + 2 * ry * cl(parpado);
    const ri = sorpresa ? 8 : 10;
    const ix = cx + mx * 4;
    const iy = cy + my * 5 + 2;
    const media = y0 <= cy - ry ? 0 : rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
    const yP = Math.max(y0, cy - ry * 0.55);
    const brilloGrande = P.llora > 0.3 ? 4.4 : 3.2;
    return (
      <g key={`ojo${lado}`}>
        {debajo(cx, cy, rx, ry, y0, '#fff')}
        {debajo(ix, iy, ri, ri, y0, IRIS)}
        {debajo(ix, iy + 3, ri * 0.62, ri * 0.5, y0, IRIS_C)}
        {debajo(ix, iy, ri / 2, ri / 2, y0, TINTA)}
        {iy - 4.5 > y0 + brilloGrande && <circle cx={r1(ix + 4)} cy={r1(iy - 4)} r={brilloGrande} fill="#fff" />}
        {iy + 4 > y0 + 1.6 && <circle cx={r1(ix - 3.6)} cy={r1(iy + 3.6)} r={P.llora > 0.3 ? 2.6 : 1.6} fill="rgba(255,255,255,.8)" />}
        {parpado > 0.08 ? (
          media > 0 && <line x1={r1(cx - media)} y1={r1(y0)} x2={r1(cx + media)} y2={r1(y0)} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        ) : (
          <path d={`M ${r1(cx - rx)} ${r1(cy)} A ${rx} ${ry} 0 0 1 ${r1(cx + rx)} ${r1(cy)}`} stroke={TINTA} strokeWidth={5} fill="none" strokeLinecap="round" />
        )}
        {/* dos pestañas en el rabillo */}
        <path d={`M ${r1(cx + lado * rx * 0.8)} ${r1(yP)} L ${r1(cx + lado * (rx + 6))} ${r1(yP - 6)}`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />
        <path d={`M ${r1(cx + lado * rx * 0.45)} ${r1(yP - (y0 > cy - ry * 0.55 ? 0 : ry * 0.28))} L ${r1(cx + lado * (rx * 0.55 + 3))} ${r1(yP - (y0 > cy - ry * 0.55 ? 0 : ry * 0.28) - 7)}`} stroke={TINTA} strokeWidth={3.5} strokeLinecap="round" />
        {/* ojos húmedos al llorar */}
        {P.llora > 0.01 && <path d={`M ${r1(cx - rx * 0.8)} ${r1(cy + ry * 0.62)} Q ${r1(cx)} ${r1(cy + ry * 1.05)} ${r1(cx + rx * 0.8)} ${r1(cy + ry * 0.62)}`} stroke="#9fe8ff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={op(P.llora)} />}
      </g>
    );
  };
  const ceja = (lado: number) => {
    let alza = P.cejas;
    if (P.boca === 'mueca' && !G.boca) alza += lado > 0 ? 0.35 : -0.15;
    alza += lado > 0 ? P.asim * 0.45 : -P.asim * 0.12;
    const cy = -40 - alza * 10 + fy * 0.6;
    const dentro = P.ceno * 6;
    const x0 = lado * 12 + fx * 1.1;
    const x1 = lado * 50 + fx * 1.1;
    const d = `M ${r1(x0)} ${r1(cy + 2 + dentro)} Q ${r1(lado * 30 + fx * 1.1)} ${r1(cy - 6 - alza * 2 + dentro * 0.3)} ${r1(x1)} ${r1(cy + 3 - dentro * 0.3)}`;
    return (
      <g key={`ceja${lado}`}>
        <path d={d} stroke={PELO_O} strokeWidth={9} fill="none" strokeLinecap="round" transform="translate(0 2)" opacity={0.45} />
        <path d={d} stroke={CEJA} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  const bocaSvg = () => {
    const x = fx * 1.05;
    const y = 48 + fy * 0.5;
    if (hablando) {
      const a = bocaA;
      const alegre = P.expr === 'feliz' || P.expr === 'risa' || P.expr === 'orgullo' ? 1 : P.expr === 'triste' || P.expr === 'miedo' ? -1 : 0;
      const w = 14 + a * 3;
      const h = 4 + a * 17;
      return (
        <g>
          <path d={`M ${r1(x - w)} ${r1(y - alegre * 3)} Q ${r1(x)} ${r1(y + 3)} ${r1(x + w)} ${r1(y - alegre * 3)} Q ${r1(x + w * 0.8)} ${r1(y + h)} ${r1(x)} ${r1(y + h + 2)} Q ${r1(x - w * 0.8)} ${r1(y + h)} ${r1(x - w)} ${r1(y - alegre * 3)} Z`} fill={BOCA} />
          {h > 9 && <path d={`M ${r1(x - w * 0.7)} ${r1(y)} Q ${r1(x)} ${r1(y + 5)} ${r1(x + w * 0.7)} ${r1(y)} L ${r1(x + w * 0.6)} ${r1(y + 4)} Q ${r1(x)} ${r1(y + 8)} ${r1(x - w * 0.6)} ${r1(y + 4)} Z`} fill="#fff" />}
          {h > 12 && <ellipse cx={r1(x)} cy={r1(y + h - 3)} rx={r1(w * 0.45)} ry={r1(h * 0.22)} fill={LENGUA} />}
        </g>
      );
    }
    switch (P.boca) {
      case 'abierta':
      case 'risa': {
        const g = P.boca === 'risa' ? 1.15 : 1;
        return (
          <g>
            <path d={`M ${r1(x - 22 * g)} ${r1(y - 4)} Q ${r1(x)} ${r1(y + 29 * g)} ${r1(x + 22 * g)} ${r1(y - 4)} Q ${r1(x)} ${r1(y + 2)} ${r1(x - 22 * g)} ${r1(y - 4)} Z`} fill={BOCA} />
            <path d={`M ${r1(x - 18 * g)} ${r1(y - 1)} Q ${r1(x)} ${r1(y + 4)} ${r1(x + 18 * g)} ${r1(y - 1)} L ${r1(x + 16 * g)} ${r1(y + 4)} Q ${r1(x)} ${r1(y + 9)} ${r1(x - 16 * g)} ${r1(y + 4)} Z`} fill="#fff" />
            <ellipse cx={r1(x)} cy={r1(y + 15 * g)} rx={r1(9 * g)} ry={r1(5 * g)} fill={LENGUA} />
          </g>
        );
      }
      case 'o':
        return (
          <g>
            <ellipse cx={r1(x)} cy={r1(y + 6)} rx={9.5} ry={12.5} fill={BOCA} />
            <ellipse cx={r1(x)} cy={r1(y + 12)} rx={5} ry={3.6} fill={LENGUA} />
          </g>
        );
      case 'plana':
        return <path d={`M ${r1(x - 12)} ${r1(y + 3)} Q ${r1(x)} ${r1(y + 5)} ${r1(x + 12)} ${r1(y + 3)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'mueca':
        return <path d={`M ${r1(x - 14)} ${r1(y + 6)} Q ${r1(x - 2)} ${r1(y - 1)} ${r1(x + 14)} ${r1(y + 1)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'triste':
        return <path d={`M ${r1(x - 14)} ${r1(y + 8)} Q ${r1(x)} ${r1(y - 2)} ${r1(x + 14)} ${r1(y + 8)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'ladina':
        // media sonrisa irónica
        return (
          <g>
            <path d={`M ${r1(x - 15)} ${r1(y + 4)} Q ${r1(x + 4)} ${r1(y + 12)} ${r1(x + 19)} ${r1(y - 5)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <path d={`M ${r1(x + 19)} ${r1(y - 10)} Q ${r1(x + 24)} ${r1(y - 6)} ${r1(x + 22)} ${r1(y)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'lengua':
        // la lengua asomando por un lado: concentración
        return (
          <g>
            <ellipse cx={r1(x + 12)} cy={r1(y + 8)} rx={8} ry={9} fill={LENGUA} />
            <path d={`M ${r1(x + 12)} ${r1(y + 4)} L ${r1(x + 12)} ${r1(y + 12)}`} stroke="#e85a6c" strokeWidth={2.4} strokeLinecap="round" />
            <path d={`M ${r1(x - 15)} ${r1(y + 4)} Q ${r1(x)} ${r1(y + 6)} ${r1(x + 18)} ${r1(y + 1)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'bostezo':
      case 'grande': {
        const a = cl(G.abre || 1);
        const rx = P.boca === 'bostezo' ? 16 + 9 * a : 21 + 6 * a;
        const ry = P.boca === 'bostezo' ? 7 + 26 * a : 7 + 15 * a;
        const cy = y + 4 + ry * 0.55;
        return (
          <g>
            <ellipse cx={r1(x)} cy={r1(cy)} rx={r1(rx)} ry={r1(ry)} fill={BOCA} />
            <ellipse cx={r1(x)} cy={r1(cy + ry * 0.55)} rx={r1(rx * 0.6)} ry={r1(ry * 0.35)} fill={LENGUA} />
            <path d={`M ${r1(x - rx * 0.62)} ${r1(cy - ry * 0.78)} Q ${r1(x)} ${r1(cy - ry * 1.02)} ${r1(x + rx * 0.62)} ${r1(cy - ry * 0.78)} L ${r1(x + rx * 0.5)} ${r1(cy - ry * 0.62)} Q ${r1(x)} ${r1(cy - ry * 0.74)} ${r1(x - rx * 0.5)} ${r1(cy - ry * 0.62)} Z`} fill="#fff" />
          </g>
        );
      }
      case 'tiembla': {
        const t = Math.sin(f * 2.1) * 2;
        return <path key="tiembla" d={`M ${r1(x - 18)} ${r1(y + 6 + t)} q 4.5 -6 9 0 q 4.5 6 9 0 q 4.5 -6 9 0 q 4.5 6 9 0`} stroke={BOCA} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      }
      case 'silba':
        return (
          <g>
            <ellipse cx={r1(x + 4)} cy={r1(y + 6)} rx={9} ry={9.5} fill={LABIO} />
            <ellipse cx={r1(x + 4)} cy={r1(y + 6)} rx={4} ry={4.6} fill={BOCA} />
          </g>
        );
      case 'pff':
        return (
          <g>
            <ellipse cx={r1(x + 2)} cy={r1(y + 5)} rx={9} ry={7} fill={LABIO} />
            <path d={`M ${r1(x - 5)} ${r1(y + 5)} L ${r1(x + 9)} ${r1(y + 5)}`} stroke={BOCA} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        );
      case 'dientes':
        return (
          <g>
            <rect x={r1(x - 23)} y={r1(y - 6)} width={46} height={22} rx={10} fill={BOCA} />
            <rect x={r1(x - 19)} y={r1(y - 3)} width={38} height={16} rx={7} fill="#fff" />
            <path d={`M ${r1(x - 17)} ${r1(y + 5)} L ${r1(x + 17)} ${r1(y + 5)} M ${r1(x - 6)} ${r1(y - 2)} L ${r1(x - 6)} ${r1(y + 12)} M ${r1(x + 6)} ${r1(y - 2)} L ${r1(x + 6)} ${r1(y + 12)}`} stroke="#d9cfe8" strokeWidth={2.6} strokeLinecap="round" />
          </g>
        );
      default:
        // su sonrisa: cerrada por las comisuras y con los dientes de arriba
        return (
          <g>
            <path d={`M ${r1(x - 20)} ${r1(y - 3)} Q ${r1(x)} ${r1(y + 19)} ${r1(x + 20)} ${r1(y - 3)} Q ${r1(x)} ${r1(y + 4)} ${r1(x - 20)} ${r1(y - 3)} Z`} fill={BOCA} />
            <path d={`M ${r1(x - 16)} ${r1(y)} Q ${r1(x)} ${r1(y + 5)} ${r1(x + 16)} ${r1(y)} L ${r1(x + 14)} ${r1(y + 4)} Q ${r1(x)} ${r1(y + 9)} ${r1(x - 14)} ${r1(y + 4)} Z`} fill="#fff" />
            <path d={`M ${r1(x - 24)} ${r1(y - 6)} Q ${r1(x - 21)} ${r1(y - 1)} ${r1(x - 22)} ${r1(y + 3)}`} stroke={PIEL_S} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d={`M ${r1(x + 24)} ${r1(y - 6)} Q ${r1(x + 21)} ${r1(y - 1)} ${r1(x + 22)} ${r1(y + 3)}`} stroke={PIEL_S} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        );
    }
  };

  // ─────────── efectos ───────────
  /** Gota con volumen (sudor, lagrimita): punta arriba, brillo y copia oscura detrás. */
  const gota = (x: number, y: number, sc: number, clave: string, color = '#9fe8ff') => {
    const d = 'M 0 -22 Q 15 -2 13 9 Q 11 22 0 22 Q -11 22 -13 9 Q -15 -2 0 -22 Z';
    return (
      <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(sc * 100) / 100})`}>
        <path d={d} fill={oscurece(color, 0.78)} transform="translate(0 4)" />
        <path d={d} fill={color} />
        <ellipse cx={-4} cy={6} rx={3.5} ry={6} fill="rgba(255,255,255,.75)" />
      </g>
    );
  };
  /** Nota musical. */
  const nota = (x: number, y: number, rot: number, sc: number, c: string, opac: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${r1(sc * 100) / 100})`} opacity={op(opac)}>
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
  /** Texto que no se refleja al voltearse. */
  const texto = (txt: string, x: number, y: number, tam: number, color: string, clave: string, sombra = '') => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) scale(${esp} 1)`}>
      {sombra && <text x={0} y={tam * 0.35 + 5} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={tam} fill={sombra} stroke={sombra} strokeWidth={10} strokeLinejoin="round">{txt}</text>}
      <text x={0} y={tam * 0.35} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={tam} fill={color}>{txt}</text>
    </g>
  );
  /** Nubecita (centro en 0, 0; unos 150 × 80). */
  const nubeD = 'M -62 22 Q -84 22 -82 2 Q -80 -18 -58 -16 Q -54 -46 -22 -44 Q -4 -64 22 -48 Q 50 -56 58 -28 Q 84 -26 82 0 Q 80 22 58 22 Z';

  /** Lo que va pegado a la cara (coordenadas de la cara). */
  const efCara = () => (
    <g key="efCara">
      {P.rubor > 0.01 &&
        [-1, 1].map((l) => (
          <g key={`rubor${l}`} opacity={op(P.rubor)}>
            <ellipse cx={r1(l * 52 + fx)} cy={r1(30 + fy * 0.5)} rx={21} ry={11} fill="#ff4f78" opacity={0.55} />
            {[-8, 0, 8].map((d) => (
              <line key={`ruborR${l}${d}`} x1={r1(l * 52 + fx + d - 4)} y1={r1(36 + fy * 0.5)} x2={r1(l * 52 + fx + d + 4)} y2={r1(24 + fy * 0.5)} stroke="#e02d5a" strokeWidth={3} strokeLinecap="round" />
            ))}
          </g>
        ))}
      {P.sudor > 0.01 && (
        <g key="sudor" opacity={op(P.sudor * 1.5)}>
          {gota(76, -40 + ((f % 50) / 50) * 16, 0.95 * cl(0.5 + P.sudor * 0.5), 'sudor1')}
          {P.sudor > 0.5 && gota(-74, -20 + (((f + 23) % 50) / 50) * 12, 0.7, 'sudor2')}
        </g>
      )}
      {G.humo > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1, 2].map((i) => {
            const u = ((f + i * 8 + (l > 0 ? 4 : 0)) % 24) / 24;
            const x = l * (116 + u * 30 + Math.sin(u * 7 + i) * 6);
            const y = -40 - u * 110;
            const rr = 9 + u * 18;
            return (
              <g key={`humo${l}${i}`} opacity={op(G.humo * (1 - u * 0.75))}>
                <circle cx={r1(x)} cy={r1(y + 5)} r={r1(rr)} fill="#b9b0e6" />
                <circle cx={r1(x)} cy={r1(y)} r={r1(rr)} fill="#efeaff" />
              </g>
            );
          }),
        )}
      {G.lagrima > 0.01 && gota(48 + fx, 12 + G.lagrima * 10, 0.5 * cl(G.lagrima * 1.4), 'lagrima')}
      {/* la lágrima contenida que cae de vez en cuando */}
      {P.llora > 0.5 && (() => {
        const u = ((f + Math.floor(r * 40)) % 80) / 80;
        if (u > 0.7) return null;
        const t = u / 0.7;
        return gota(-40 + fx + t * 4, 16 + fy + t * 66, 0.42 + t * 0.06, 'llora', '#bdefff');
      })()}
      {/* ondas de música en los cascos */}
      {G.ondas > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1, 2].map((i) => {
            const u = ((f + i * 9) % 27) / 27;
            const x = l * (122 + u * 50);
            return <path key={`onda${l}${i}`} d={`M ${r1(x)} ${r1(-24 - u * 10)} Q ${r1(x + l * (14 + u * 10))} 8 ${r1(x)} ${r1(40 + u * 10)}`} stroke={i % 2 ? LILA_C : '#ffffff'} strokeWidth={5} fill="none" strokeLinecap="round" opacity={op(G.ondas * (1 - u) * 0.9)} />;
          }),
        )}
    </g>
  );

  /** Las hojas de apuntes de «estornudo» (px del dibujo). */
  const hoja = (x: number, y: number, rot: number, opac: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})`} opacity={op(opac)}>
      <rect x={-22} y={-28} width={44} height={56} rx={5} fill={CREMA_S} transform="translate(0 4)" />
      <rect x={-22} y={-28} width={44} height={56} rx={5} fill="#fffdf5" />
      <path d="M -14 -16 L 14 -16 M -14 -6 L 10 -6 M -14 4 L 14 4 M -14 14 L 4 14" stroke="#b9b0e6" strokeWidth={3} strokeLinecap="round" />
      <path d="M -14 -16 L 6 -16" stroke={FLUOR} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    </g>
  );

  /** La torre de libros de «torre»: en las manos (antes de que salgan volando). */
  const torreEnManos = () => {
    const k = G.kg;
    if (!enGag('torre') || k >= 44) return null;
    const bal = torreBal(k);
    const baseX = (bi.hx + bd.hx) / 2;
    const baseY = (bi.hy + bd.hy) / 2 - 14;
    return (
      <g key="torreManos">
        {Array.from({length: TORRE_N}, (_, i) => {
          const aparece = 2 + i * 1.7;
          if (k < aparece) return null;
          const cae = cl((k - aparece) / 3);
          const h = (i / (TORRE_N - 1)) ** 1.5;
          const x = baseX + bal * h;
          const y = baseY - i * 22 - (1 - cae) * 120;
          return tumbado(x, y, 150 - (i % 3) * 14, LIBROS[i % LIBROS.length][0], bal * 0.3 * h + (i % 2 ? 2 : -2), `torreL${i}`, cae);
        })}
      </g>
    );
  };
  /** Dónde está el libro i de la torre en vuelo (px del dibujo). */
  const libroVuela = (i: number, k: number) => {
    const bal = torreBal(44);
    const h = (i / (TORRE_N - 1)) ** 1.5;
    const x0 = bal * h;
    const y0 = -340 - i * 22;
    // salen hacia fuera enseguida (sin cruzarle la cara) y caen en arco
    if (i === TORRE_N - 1) {
      const u = lin(k, 44, 70);
      return {x: mix(x0, 0, u) + Math.sin(Math.PI * Math.min(1, u * 1.15)) * 230, y: mix(y0, -838, u) - 420 * 4 * u * (1 - u), rot: u * 720, u};
    }
    const u = lin(k, 44, 62 + i * 0.8);
    const H = 300 + i * 22;
    const giros = (i % 2 ? 1 : -1) * (1 + (i % 3));
    return {x: mix(x0, TORRE_SUELO[i], 1 - (1 - u) ** 3), y: mix(y0, -11, u) - H * 4 * u * (1 - u), rot: u * 360 * giros, u};
  };

  /** Los efectos sueltos (px del dibujo, las mismas coordenadas que las manos). */
  const efectos = () => {
    const bocaX = fx * CAB;
    const bocaY = caraY + 50 * CAB;
    const cimaY = caraY - 112 * CAB;
    const kg = G.kg;
    return (
      <g key="efectos">
        {G.spray > 0.001 && G.spray < 1 && (
          <g key="spray">
            {Array.from({length: 7}, (_, i) => {
              const a = (i / 7) * Math.PI * 2 + 0.3;
              const d = 62 + G.spray * 120;
              return <circle key={`nube${i}`} cx={r1(bocaX + Math.cos(a) * d * 0.9)} cy={r1(bocaY + 20 + Math.sin(a) * d * 0.6)} r={r1(14 + G.spray * 26)} fill="#efeaff" opacity={op(0.75 * (1 - G.spray))} />;
            })}
            {Array.from({length: 12}, (_, i) => {
              const a = (i / 12) * Math.PI * 2 + (i % 2) * 0.2;
              const d = 50 + G.spray * (190 + (i % 3) * 40);
              return <circle key={`gotita${i}`} cx={r1(bocaX + Math.cos(a) * d)} cy={r1(bocaY + Math.sin(a) * d * 0.8 + G.spray * G.spray * 60)} r={r1(9 - G.spray * 4)} fill="#bfeeff" opacity={op(1 - G.spray * 0.8)} />;
            })}
          </g>
        )}
        {/* «estornudo»: tres hojas de apuntes salen de los libros; la del medio la caza */}
        {G.papeles > 0.5 &&
          [0, 1, 2].map((j) => {
            const u = cl((kg - 28) / 42);
            let x: number;
            let y: number;
            let rot: number;
            let opac = u > 0.8 ? (1 - u) / 0.2 : 1;
            if (j === 1) {
              if (kg < 46) {
                x = kf(kg, [[28, -60], [46, bd.hx]]);
                y = kf(kg, [[28, -480], [36, -800, 'o'], [46, bd.hy - 40]]);
                rot = kf(kg, [[28, 0], [46, 380]]);
              } else {
                x = bd.hx + 4;
                y = bd.hy - 40;
                rot = 20;
                opac = kg < 62 ? 1 : 1 - lin(kg, 62, 68);
              }
            } else {
              const l = j === 0 ? -1 : 1;
              x = -60 + l * (90 + u * 160) + Math.sin(u * 9 + j) * 30;
              y = -480 - Math.sin(Math.PI * Math.min(1, u * 1.6)) * (j === 0 ? 300 : 240) + Math.max(0, u - 0.6) * 500;
              rot = Math.sin(u * 8 + j) * 40 + u * 90 * l;
            }
            return hoja(x, y, rot, opac, `hoja${j}`);
          })}
        {G.resopla > 0.001 && G.resopla < 1 &&
          [0, 1, 2].map((i) => {
            const u = cl(G.resopla * 1.3 - i * 0.12);
            const arriba = enGag('suspiro') && kg >= 56;
            const x = bocaX + (arriba ? 10 + i * 8 : 24 + u * (70 + i * 34));
            const y = bocaY + 6 - u * (arriba ? 110 + i * 50 : 20 + i * 22);
            return (
              <g key={`uf${i}`} opacity={u > 0 ? op(1 - G.resopla) : 0}>
                <circle cx={r1(x)} cy={r1(y + 5)} r={r1((12 + i * 5) * (0.5 + u))} fill="#b9b0e6" />
                <circle cx={r1(x)} cy={r1(y)} r={r1((12 + i * 5) * (0.5 + u))} fill="#efeaff" />
              </g>
            );
          })}
        {G.notas > 0.01 &&
          [0, 1, 2, 3].map((i) => {
            const u = ((f + i * 11) % 44) / 44;
            const l = i % 2 ? 1 : -1;
            return nota(l * (160 + u * 70) + Math.sin(u * 9 + i) * 12, caraY - 40 - u * 190, Math.sin(u * 8 + i) * 16, 0.8 + 0.4 * Math.sin(Math.PI * u), [LILA, GRANATE_C, '#59e1ff', '#ffd23f'][i], G.notas * Math.min(1, Math.sin(Math.PI * u) * 2.2), `nota${i}`);
          })}
        {G.chispas > 0.001 && G.chispas < 1 && (
          <g key="chispas">
            {G.chispas < 0.16 && <circle cx={r1(G.chX)} cy={r1(G.chY)} r={r1(16 + G.chispas * 90)} fill="#fff6c8" opacity={0.9} />}
            {G.chispas < 0.6 &&
              [0, 1, 2, 3, 4].map((i) => {
                const a = (i / 5) * Math.PI * 2 + 0.6;
                const r0 = 30 + G.chispas * 50;
                return <line key={`golpe${i}`} x1={r1(G.chX + Math.cos(a) * r0)} y1={r1(G.chY + Math.sin(a) * r0)} x2={r1(G.chX + Math.cos(a) * (r0 + 22))} y2={r1(G.chY + Math.sin(a) * (r0 + 22))} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={op(1 - G.chispas / 0.6)} />;
              })}
            {Array.from({length: 7}, (_, i) => {
              const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
              const d = 26 + G.chispas * (80 + (i % 2) * 30);
              return estrella4(G.chX + Math.cos(a) * d, G.chY + Math.sin(a) * d, (8 + (i % 2) * 4) * Math.sin(Math.PI * Math.min(1, G.chispas * 1.1)), COLORES[i % 4], `chispa${i}`);
            })}
          </g>
        )}
        {G.gotas > 0.01 &&
          [0, 1, 2, 3].map((i) => {
            const u = ((f + i * 5) % 20) / 20;
            const l = i % 2 ? 1 : -1;
            return (
              <g key={`salta${i}`} opacity={op(G.gotas * (1 - u))}>
                {gota(l * (130 + u * 110), caraY - 80 - Math.sin(u * Math.PI) * 70 + u * 60, 0.7, `saltaG${i}`)}
              </g>
            );
          })}
        {G.lineas > 0.01 &&
          [-1, 1].map((l) =>
            [0, 1].map((i) => (
              <path key={`raya${l}${i}`} d={`M ${l * (170 + i * 26)} ${r1(caraY - 50 + i * 14)} Q ${l * (186 + i * 26)} ${r1(caraY + 10)} ${l * (170 + i * 26)} ${r1(caraY + 70 - i * 14)}`}
                stroke="#fff" strokeWidth={7 - i * 2} fill="none" strokeLinecap="round" opacity={op(G.lineas * (0.8 - i * 0.25))} />
            )),
          )}
        {G.zzz > 0.01 &&
          [0, 1, 2].map((i) => {
            const u = ((f + i * 12) % 36) / 36;
            const t = 9 + i * 4 + u * 6;
            const x = 140 + i * 30 + u * 40;
            const y = cimaY + 40 - i * 34 - u * 60;
            return (
              <path key={`zeta${i}`} d={`M ${r1(x - t)} ${r1(y - t)} L ${r1(x + t)} ${r1(y - t)} L ${r1(x - t)} ${r1(y + t)} L ${r1(x + t)} ${r1(y + t)}`}
                stroke={i % 2 ? '#c9bff2' : '#ffffff'} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={op(G.zzz * Math.sin(Math.PI * u))} />
            );
          })}
        {/* agobio: notas de corte, «PAU» e interrogantes le dan vueltas a la cabeza */}
        {G.orbita > 0.01 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const a = f * 0.13 + (i / 6) * Math.PI * 2;
            const x = Math.cos(a) * 220 * G.orbita;
            const y = caraY - 170 + Math.sin(a) * 50 - Math.sin(f / 6 + i) * 10;
            const delante = Math.sin(a) > 0;
            const rot = Math.sin(a * 1.3 + i) * 20;
            const txt = ['12,8', 'PAU', '13,1', '?', '11,9', '!'][i];
            return (
              <g key={`orbita${i}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${delante ? 1 : 0.8})`} opacity={op(G.orbita * 1.5)}>
                {i % 2 === 0 ? (
                  <g>
                    <rect x={-36} y={-26} width={72} height={52} rx={10} fill="#c9bff2" transform="translate(0 5)" />
                    <rect x={-36} y={-26} width={72} height={52} rx={10} fill="#fffdf5" />
                    {texto(txt, 0, 0, 26, i === 2 ? '#ff4d5e' : GRANATE, `orbitaT${i}`)}
                  </g>
                ) : (
                  <g>
                    {tumbado(0, 18, 70, LIBROS[i % LIBROS.length][0], 0, `orbitaL${i}`)}
                    {texto(txt, 0, -14, txt === 'PAU' ? 26 : 38, '#ffffff', `orbitaLT${i}`, TINTA)}
                  </g>
                )}
              </g>
            );
          })}
        {/* «torre»: los libros en vuelo y en el suelo */}
        {enGag('torre') && kg >= 44 &&
          Array.from({length: TORRE_N - 1}, (_, i) => {
            const v = libroVuela(i, kg);
            const bote = v.u >= 1 ? kf(kg, [[62 + i * 0.8, 0], [64 + i * 0.8, 12, 'o'], [67 + i * 0.8, 0, 'i']]) : 0;
            return tumbado(v.x, v.y - bote, 150 - (i % 3) * 14, LIBROS[i % LIBROS.length][0], v.u >= 1 ? 0 : v.rot, `vuela${i}`, G.suelo);
          })}
        {enGag('torre') && kg >= 44 && kg < 70 && (() => {
          const v = libroVuela(TORRE_N - 1, kg);
          return tumbado(v.x, v.y, 150 - ((TORRE_N - 1) % 3) * 14, LIBROS[(TORRE_N - 1) % LIBROS.length][0], v.rot, 'vuelaUltimo');
        })()}
        {/* «aplauso»: el libro que deja en el suelo */}
        {G.suelo > 0.01 && enGag('aplauso') && tumbado(-170, -11 + G.sueloY, 140, LIBROS[2][0], G.sueloR, 'sueloAplauso', G.suelo)}
        {/* «fosforito»: el trazo de neón, el lazo y la nota */}
        {G.numero > 0.01 && (
          <g key="nota" transform={`translate(${NOTA_C[0]} ${NOTA_C[1]}) scale(${r1(G.numero * 100) / 100}) translate(${-NOTA_C[0]} ${-NOTA_C[1]})`}>
            {texto('12,8', NOTA_C[0], NOTA_C[1], 66, '#ffffff', 'notaCorte', TINTA)}
          </g>
        )}
        {G.estela > 0.01 && (G.trazo > 0 || G.lazo > 0) && (
          <g key="estela" opacity={op(G.estela)}>
            {[[subrayado, G.trazo, 'sub'], [lazoPt, G.lazo, 'lazo']].map(([fn, t, n]) => {
              const tt = t as number;
              if (tt <= 0) return null;
              const N = 30;
              const pts = Array.from({length: N + 1}, (_, i) => (fn as (u: number) => number[])((i / N) * tt));
              const d = `M ${pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join(' L ')}`;
              return (
                <g key={`trazo${n}`}>
                  <path d={d} stroke={FLUOR_G} strokeWidth={62} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.22} />
                  <path d={d} stroke={FLUOR} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
                  <path d={d} stroke="#ffffff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
                </g>
              );
            })}
          </g>
        )}
        {/* «fosforito»: el ¡puf! al desaparecer */}
        {enGag('fosforito') && kg > 66 && kg < 78 &&
          Array.from({length: 6}, (_, i) => {
            const u = (kg - 66) / 12;
            const a = (i / 6) * Math.PI * 2;
            const cx = bd.hx + 40;
            const cy = bd.hy - 90;
            return <circle key={`puf${i}`} cx={r1(cx + Math.cos(a) * (20 + u * 60))} cy={r1(cy + Math.sin(a) * (20 + u * 50))} r={r1(18 + u * 14)} fill={i % 2 ? '#efeaff' : FLUOR_G} opacity={op(1 - u)} />;
          })}
        {/* «suspiro»: la nubecita de lluvia y el solecito */}
        {G.nube > 0.01 && (
          <g key="nube" transform={`translate(${r1(G.nubeX)} ${r1(G.nubeY)}) scale(${r1(G.nube * 100) / 100})`}>
            {G.kg < 64 &&
              Array.from({length: 6}, (_, i) => {
                const u = ((f + i * 7) % 18) / 18;
                const x = -48 + i * 19;
                const y = 30 + u * 110;
                return <path key={`lluvia${i}`} d={`M ${x} ${r1(y)} L ${x - 4} ${r1(y + 18)}`} stroke="#9fe8ff" strokeWidth={5} strokeLinecap="round" opacity={op(1 - u)} />;
              })}
            <path d={nubeD} fill="#7f78b8" transform="translate(0 8)" />
            <path d={nubeD} fill="#b4add9" />
            <path d="M -50 -12 Q -40 -30 -20 -30" stroke="rgba(255,255,255,.5)" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        )}
        {G.sol > 0.01 && (
          <g key="sol" transform={`translate(40 -930) scale(${r1(G.sol * 100) / 100}) rotate(${r1(f * 3)})`}>
            {Array.from({length: 10}, (_, i) => {
              const a = (i / 10) * Math.PI * 2;
              return <line key={`rayoSol${i}`} x1={r1(Math.cos(a) * 46)} y1={r1(Math.sin(a) * 46)} x2={r1(Math.cos(a) * (62 + (i % 2) * 10))} y2={r1(Math.sin(a) * (62 + (i % 2) * 10))} stroke={ORO} strokeWidth={8} strokeLinecap="round" />;
            })}
            <circle cx={0} cy={0} r={60} fill={ORO} opacity={0.25} />
            <circle cx={0} cy={4} r={36} fill={ORO_S} />
            <circle cx={0} cy={0} r={36} fill={ORO} />
            <g transform={`rotate(${r1(-f * 3)})`}>
              <path d="M -14 -4 Q -10 -10 -6 -4 M 6 -4 Q 10 -10 14 -4" stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />
              <path d="M -10 8 Q 0 18 10 8" stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />
              <path d="M -24 -16 Q -16 -26 -4 -28" stroke="rgba(255,255,255,.6)" strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          </g>
        )}
      </g>
    );
  };

  /** Lo que flota sin girar con el cuerpo: el rótulo de cómic. */
  const efFijos = () => {
    const rt = G.rotT;
    return (
      <g key="efFijos">
        {G.rotulo && rt > 0.001 && rt < 1 && (
          <g key="rotulo" transform={`translate(${r1(G.rotX)} ${r1(G.rotY - rt * 24)}) rotate(-6) scale(${r1((rt < 0.2 ? reboteC(rt / 0.2) : 1) * 100) / 100})`} opacity={op(rt > 0.8 ? (1 - rt) / 0.2 : 1)}>
            <g transform={`scale(${esp} 1)`}>
              <text x={0} y={8} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={G.rotTam} fill={oscurece(G.rotC, 0.45)} stroke={oscurece(G.rotC, 0.45)} strokeWidth={14} strokeLinejoin="round">{G.rotulo}</text>
              <text x={0} y={0} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={G.rotTam} fill={G.rotC}>{G.rotulo}</text>
            </g>
          </g>
        )}
      </g>
    );
  };

  // ─────────── el cuerpo: jersey grande de punto lila y falda granate de pana ───────────
  const torso = `M -100 ${r1(hem)} C -108 ${r1(hem - 60)} -112 ${r1(sy + 100)} -110 ${r1(sy + 44)} Q -106 ${r1(sy + 2)} -62 ${r1(sy - 8)} L 62 ${r1(sy - 8)} Q 106 ${r1(sy + 2)} 110 ${r1(sy + 44)} C 112 ${r1(sy + 100)} 108 ${r1(hem - 60)} 100 ${r1(hem)} Q 0 ${r1(hem + 12)} -100 ${r1(hem)} Z`;
  const canale = `M -102 ${r1(hem - 26)} Q 0 ${r1(hem - 16)} 102 ${r1(hem - 26)} L 100 ${r1(hem)} Q 0 ${r1(hem + 12)} -100 ${r1(hem)} Z`;
  // la falda: de debajo del jersey a por encima de la rodilla, acampanada, con vuelo
  const fTop = hipY + 10;
  const fHem = P.sentado ? hipY + 58 : hipY + 136;
  const fAncho = P.sentado ? 134 : 122;
  const vuelo = G.falda;
  const swF = cl(-bal * 0.25, -14, 14) + vuelo * 0.4;
  const falda = `M -94 ${r1(fTop)} L 94 ${r1(fTop)} L ${r1(fAncho + Math.abs(vuelo) * 0.6 + swF)} ${r1(fHem - Math.abs(vuelo) * 0.4)} Q 0 ${r1(fHem + 14)} ${r1(-fAncho - Math.abs(vuelo) * 0.6 + swF)} ${r1(fHem - Math.abs(vuelo) * 0.4)} Z`;
  const x0 = q.x + G.dx * sE * esp;
  const y0 = q.y - q.salto - G.salto * sE;
  const gx = Math.cos(2 * Math.PI * G.giro);
  const giroX = (gx < 0 ? -1 : 1) * Math.max(0.12, Math.abs(gx));
  const cupY = G.cascoY;
  const cupR = cl(bal * 0.12, -10, 10);

  return (
    <g transform={`translate(${r1(x0)} ${r1(y0)}) scale(${r1(esp * sE * sqX * giroX * 1000) / 1000} ${r1(sE * sqY * 1000) / 1000})`}>
      <defs>
        <linearGradient id={gradPelo} gradientUnits="userSpaceOnUse" x1={0} y1={-140} x2={0} y2={80}>
          <stop offset="0%" stopColor={PELO_C} />
          <stop offset="45%" stopColor={PELO} />
          <stop offset="100%" stopColor={PELO_M} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={r1(120 - (q.salto / sE + G.salto) * 0.35)} ry={18} fill="rgba(0,0,0,.22)" />
      {pierna(-1)}
      {pierna(1)}
      <g transform={`translate(0 ${r1(-bote)}) rotate(${r1(P.inclina)} 0 ${hipY})`}>
        {/* la falda granate de pana */}
        <path d={falda} fill={GRANATE_S} stroke={GRANATE_S} strokeWidth={12} strokeLinejoin="round" transform="translate(0 8)" />
        <path d={falda} fill={GRANATE} stroke={GRANATE} strokeWidth={12} strokeLinejoin="round" />
        {Array.from({length: 11}, (_, i) => {
          const xt = -80 + i * 16;
          const xb = xt * ((fAncho + Math.abs(vuelo) * 0.6) / 94) + swF * (0.5 + xt / 200);
          return <path key={`pana${i}`} d={`M ${xt} ${r1(fTop + 14)} L ${r1(xb)} ${r1(fHem - 8 - Math.abs(vuelo) * 0.4)}`} stroke={i % 2 ? GRANATE_S : GRANATE_C} strokeWidth={i % 2 ? 3 : 2.4} strokeLinecap="round" opacity={i % 2 ? 0.55 : 0.4} />;
        })}
        <path d={`M ${r1(-fAncho + 12 + swF)} ${r1(fHem - 10)} Q 0 ${r1(fHem + 2)} ${r1(fAncho - 12 + swF)} ${r1(fHem - 10)}`} stroke={GRANATE_S} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* el jersey lila */}
        <path d={torso} fill={LILA_S} transform="translate(0 12)" />
        <path d={torso} fill={LILA} />
        {/* los puntos del punto (uves en columnas) */}
        {Array.from({length: 8}, (_, c) =>
          Array.from({length: 9}, (_, w) => {
            const x = -84 + c * 24 + (w % 2) * 12;
            const y = sy + 24 + w * 24;
            if (y > hem - 34 || (y > sy + 56 && y < sy + 122) || x > 96) return null;
            return <path key={`punto${c}-${w}`} d={`M ${x - 5} ${r1(y - 3)} L ${x} ${r1(y + 3)} L ${x + 5} ${r1(y - 3)}`} stroke={LILA_S} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />;
          }),
        )}
        {/* la franja del pecho: crema, granate y crema */}
        <rect x={-108} y={r1(sy + 64)} width={216} height={18} rx={4} fill={CREMA} />
        <rect x={-108} y={r1(sy + 88)} width={216} height={9} rx={3} fill={GRANATE} />
        <rect x={-108} y={r1(sy + 103)} width={216} height={12} rx={4} fill={CREMA} />
        {Array.from({length: 10}, (_, i) => (
          <path key={`rombo${i}`} d={`M ${-90 + i * 20} ${r1(sy + 73)} l 5 -5 l 5 5 l -5 5 Z`} fill={LILA_O} />
        ))}
        <path d={`M -108 ${r1(sy + 84)} L 108 ${r1(sy + 84)}`} stroke={CREMA_S} strokeWidth={2} opacity={0.6} />
        {/* el canalé del bajo */}
        <path d={canale} fill={LILA_O} />
        {Array.from({length: 17}, (_, i) => (
          <path key={`bajo${i}`} d={`M ${-92 + i * 11.5} ${r1(hem - 22)} L ${-92 + i * 11.5} ${r1(hem + 2 - Math.abs(i - 8) * 0.4)}`} stroke={LILA_S} strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />
        ))}
        <path d={`M -102 ${r1(sy + 36)} Q -92 ${r1(sy + 4)} -54 ${r1(sy - 2)}`} stroke="rgba(255,255,255,.32)" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* los cascos: la diadema por detrás del cuello */}
        {!cascosCabeza && <path d={`M -44 ${r1(sy + cupY)} C -48 ${r1(cuello - 44 + cupY)} 48 ${r1(cuello - 44 + cupY)} 44 ${r1(sy + cupY)}`} stroke={CREMA_S} strokeWidth={14} fill="none" strokeLinecap="round" />}
        {/* cuello */}
        <rect x={-18} y={r1(cuello - 30)} width={36} height={r1(Math.max(0, sy - cuello + 34))} fill={PIEL} />
        <ellipse cx={0} cy={r1(cuello + 4)} rx={24} ry={10} fill={PIEL_S} opacity={0.8} />
        {/* el cuello de canalé y el cuello bebé crema que asoma */}
        <path d={`M -38 ${r1(sy - 8)} Q 0 ${r1(sy + 18)} 38 ${r1(sy - 8)}`} stroke={LILA_O} strokeWidth={12} fill="none" strokeLinecap="round" />
        {[-1, 1].map((l) => (
          <g key={`cuelloBebe${l}`}>
            <path d={`M 0 ${r1(sy + 4)} Q ${l * 30} ${r1(sy - 2)} ${l * 34} ${r1(sy + 12)} Q ${l * 30} ${r1(sy + 28)} ${l * 4} ${r1(sy + 20)} Z`} fill={CREMA_S} transform="translate(0 3)" />
            <path d={`M 0 ${r1(sy + 4)} Q ${l * 30} ${r1(sy - 2)} ${l * 34} ${r1(sy + 12)} Q ${l * 30} ${r1(sy + 28)} ${l * 4} ${r1(sy + 20)} Z`} fill={CREMA} />
          </g>
        ))}
        {/* los cascos al cuello: las dos copas, con inercia */}
        {!cascosCabeza &&
          [-1, 1].map((l) => (
            <g key={`copaCuello${l}`} transform={`translate(${l * 50} ${r1(sy + 4 + cupY)}) rotate(${r1(l * 28 + cupR)})`}>
              <rect x={-16} y={-24} width={32} height={46} rx={14} fill={GRANATE_S} transform="translate(0 5)" />
              <rect x={-16} y={-24} width={32} height={46} rx={14} fill={GRANATE} />
              <rect x={-16} y={-26} width={32} height={10} rx={5} fill={CREMA} />
              <circle cx={0} cy={4} r={5} fill={GRANATE_C} />
              <path d="M -9 -10 L -9 12" stroke="rgba(255,255,255,.35)" strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
        {/* la cabeza */}
        <g transform={cabT}>
          {peloAtras()}
          {oreja()}
          <path d={CARA_D} fill={PIEL_S} transform="translate(0 9)" />
          <path d={CARA_D} fill={PIEL} />
          <path d="M 52 -72 Q 92 -20 72 44 Q 54 82 16 96 Q 60 60 66 0 Q 68 -42 52 -72 Z" fill={PIEL_S} opacity={0.24} />
          {[-1, 1].map((l) => (
            <ellipse key={`mejilla${l}`} cx={r1(l * 50 + fx)} cy={r1(32 + fy * 0.5)} rx={r1(12 + G.mofletes * 9)} ry={r1(6 + G.mofletes * 6)} fill={MEJILLA} opacity={r1((0.26 + G.mofletes * 0.2) * 100) / 100} />
          ))}
          {G.mofletes > 0.05 && [-1, 1].map((l) => (
            <path key={`moflete${l}`} d={`M ${r1(l * 66 + fx)} ${r1(20 + fy * 0.5)} Q ${r1(l * (78 + G.mofletes * 6) + fx)} ${r1(44 + fy * 0.5)} ${r1(l * 58 + fx)} ${r1(66 + fy * 0.5)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={op(G.mofletes)} />
          ))}
          {PECAS_P.map(([px, py], i) => (
            <circle key={`peca${i}`} cx={r1(px + fx)} cy={r1(py + fy * 0.5)} r={i % 3 ? 2.2 : 2.8} fill={PECAS} opacity={0.75} />
          ))}
          {ojo(-1)}
          {ojo(1)}
          <path d={`M ${r1(fx * 1.2 - 4)} ${r1(16 + fy * 0.7)} Q ${r1(fx * 1.2 + 4)} ${r1(30 + fy * 0.7)} ${r1(fx * 1.2 + 10)} ${r1(23 + fy * 0.7)}`} stroke={PIEL_S} strokeWidth={5} fill="none" strokeLinecap="round" />
          <circle cx={r1(fx * 1.2)} cy={r1(18 + fy * 0.7)} r={2.6} fill="rgba(255,255,255,.55)" />
          {bocaSvg()}
          {peloDelante()}
          {ceja(-1)}
          {ceja(1)}
          {cascosCabeza && cascosArriba()}
          {/* el libro que le cae en la cabeza en «torre» */}
          {enGag('torre') && G.kg >= 70 && tumbado(0, -152 + Math.sin((G.kg - 70) * 0.9) * 2 * (1 - lin(G.kg, 70, 84)), 132 / CAB, LIBROS[(TORRE_N - 1) % LIBROS.length][0], Math.sin((G.kg - 70) * 0.7) * 6 * (1 - lin(G.kg, 70, 86)), 'libroCabeza', G.suelo)}
          {/* estrellitas de mareo */}
          {G.estrellas > 0.01 &&
            [0, 1, 2].map((i) => {
              const a = f * 0.25 + (i / 3) * Math.PI * 2;
              return estrella4(Math.cos(a) * 96, -120 + Math.sin(a) * 22, 9 * G.estrellas, i % 2 ? '#ffe45c' : '#ffffff', `mareo${i}`);
            })}
          {efCara()}
        </g>
        {/* los libros: bajo el brazo, por detrás de él; la torre y los platillos, en las manos */}
        {conLibros && G.pila < 0.5 && !G.platillos && pilaSvg(bi.hx - 36, bi.hy + 14, (P.manoIzq === 'libros' && Math.abs(bi.hx - LIB[0]) < 40 && Math.abs(bi.hy - LIB[1] - dyT) < 60 ? 5 : 0) + G.pR + Math.sin(fa) * 2 * P.anda)}
        {torreEnManos()}
        {G.platillos > 0.5 && (
          <g key="platillos">
            {tapa(bi.hx + 30, bi.hy - 20, GRANATE, 'PAU', -(bd.hx - bi.hx - 156) * 0.08, true, 'platilloI')}
            {tapa(bd.hx - 30, bd.hy - 20, TEAL, 'MATES', (bd.hx - bi.hx - 156) * 0.08, false, 'platilloD')}
          </g>
        )}
        {/* brazos: el izquierdo y luego el derecho (que cruza por delante al abrazar) */}
        {brazos.map((b) => (
          <g key={`brazoMano${b.lado}`}>
            {brazoSvg(b)}
            {manoSvg(b)}
            {mangaSobre(b)}
          </g>
        ))}
        {efectos()}
      </g>
      {efFijos()}
    </g>
  );
};
