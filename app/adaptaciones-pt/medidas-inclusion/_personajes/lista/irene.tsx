/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Irene: 15 años, 4.º de ESO. Responsable, perfeccionista y muy organizada: se agobia con los exámenes y lo disimula
// con humor. Personaje FICTICIO (no se parece a nadie real), para la serie «Caso de aula» de OposicionesIA: tiene que
// poder estar seria, triste, preocupada o agobiada con dignidad, sin que su aspecto sea el chiste.
// Melena oscura recogida en una COLETA ALTA (con inercia de látigo) con una pinza amarilla, flequillo de lado y dos
// mechones sueltos junto a la cara; gafas de pasta finas granates; cara juvenil (sin mofletes de bebé) con un lunar
// junto al ojo y pendientes de botón mostaza. CHAQUETA VAQUERA con pespuntes mostaza, bolsillos de solapa y chapas
// (estrella, corazón, átomo y hoja); camiseta VERDE SALVIA; pantalón ancho BEIGE; zapatillas de lona MOSTAZA con
// puntera blanca. Abraza su CARPETA DE GOMAS coral llena de pósits (en la mano izquierda en todos los gestos).
// Mismo esqueleto e interfaz que el humano de serie (persona.tsx + rigs.tsx: IK de brazos y piernas, sentado, manos,
// claves y extras), dibujado con medidas de adulto y escalado a sus 15 años (K = 0,83, cabeza ×1,13): pies en (0, 0),
// hombros en (±80, −433), manos en reposo en (±95, −241), cara en (0, −565), lo alto de la coleta en −730.
// Los 6 gags comunes a su manera y cuatro propios: posits, brillo, respira y lista.
import React from 'react';
import {Easing, random, useCurrentFrame} from '../remotion';
import {POSE_P, aclara, bocaHabla, oscurece, vida, type Expresion, type Ficha, type Gesto, type PoseP, type PropsPersonaje} from '../nucleo';
import {F} from '../tema';

/** Se dibuja con las medidas del humano de serie y se encoge a sus 15 años. */
const K = 0.83;
/** La cabeza, algo más grande que la del adulto (adolescente, no niña). */
const CAB = 1.13;
/** De px del dibujo a px de Irene (lo que ven las escenas). */
const e = (v: number) => Math.round(v * K);

export const FICHA: Ficha = {
  nombre: 'Irene',
  alto: 730,
  ancho: 290,
  extras: {
    sentado: 'true: sentada (silla, banco, escalón), con las piernas colgando',
    balancea: '0..1: balancea las piernas (sentada)',
    sinCarpeta: 'true: sin la carpeta (por defecto la abraza con el brazo izquierdo)',
    abraza: '0..1: abraza la carpeta contra el pecho con los dos brazos (nervios, inseguridad; con miedo lo hace sola)',
    encorva: '0..1: hombros caídos y cabeza baja (preocupada o triste con dignidad; con triste lo hace sola)',
    sinGafas: 'true: sin gafas',
    manoIzq: 'carpeta|abierta|puño|pulgar|saluda|dedo|cuenta|boli|posit|helado|saco',
    manoDer: 'abierta|puño|pulgar|saluda|dedo|cuenta|boli|posit|helado|saco',
    dedos: '0..5: cuántos dedos levanta con la mano "cuenta" (cuenta con los dedos)',
    mDx: 'px locales: dónde va la mano derecha (y mDy, mIx, mIy; hombros en ±80, −433; manos en reposo en ±95, −241; cara en 0, −565; pies en 0, 0): la mano llega justo ahí y el codo se dobla solo',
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
    estornudo: {descripcion: 'a… a… ¡ACHÍS!: la coleta se le dispara hacia arriba y las gafas salen volando dando vueltas; las busca a tientas con los ojos entornados, las caza al vuelo y se las vuelve a poner, colorada', dur: 72, pico: 30},
    baile: {descripcion: 'bailecito con la carpeta en alto como una pandereta, el dedo arriba y abajo y la coleta de lado a lado como un péndulo; notas y remate con guiño y lengua', dur: 84, pico: 26},
    aplauso: {descripcion: 'lanza la carpeta al aire, le aterriza en la cabeza ¡plof! y aplaude con ella en equilibrio y chispitas; al final la deja resbalar y la caza a dos manos', dur: 70, pico: 40},
    reverencia: {descripcion: 'reverencia con la carpeta al pecho: al agacharse la coleta se le queda de punta y las gafas le resbalan; se incorpora con un latigazo de coleta, guiña y se sube las gafas por la patilla con un destellito', dur: 78, pico: 30},
    bostezo: {descripcion: 'se estira con la carpeta por encima de la cabeza y bosteza enorme con lagrimita; las gafas se le escurren nariz abajo y se las sube con un dedo; zetas de sueño', dur: 84, pico: 24},
    agobio: {descripcion: 'semana de exámenes: le dan vueltas a la cabeza folios con «10», «π» y «?» y pósits con exclamaciones; manos a la cabeza con la carpeta, ojos en espiral, gafas torcidas, el pelo encrespado, sudor y humo; se sacude y resopla', dur: 84, pico: 34},
    posits: {descripcion: '¡MIS PÓSITS!: una ráfaga le abre la carpeta y TODOS los pósits salen en remolino de colores a su alrededor; los persigue a manotazos y saltitos con la coleta al viento… y el último se le pega en la frente; lo sopla, pff, ¡pfff!, y sale volando', dur: 96, pico: 40},
    brillo: {descripcion: 'modo empollona: se sube las gafas con un dedo por el puente y los cristales se vuelven blancos con un destello y rayos de luz, ¡TING!, coleta al viento y media sonrisa de «me lo sé»; guiña al final', dur: 80, pico: 33},
    respira: {descripcion: 'respira hondo contando con los dedos: cierra los ojos, se hincha mientras cuenta 1, 2, 3, 4 (los números suben en burbujas), aguanta con los mofletes llenos y suelta el aire con ondas de calma y hojitas; abre los ojos serena y pulgar arriba', dur: 100, pico: 56},
    lista: {descripcion: 'saca una lista de tareas de la carpeta y la tacha con el boli, ✓ ✓ ✓, con la lengua fuera de concentración; la lista estalla en confeti y sale un sello de «¡HECHO!»; puño de victoria', dur: 100, pico: 61},
  },
  muestras: {
    sentada: {extra: {sentado: true}},
    'abraza la carpeta': {extra: {abraza: 1}, expresion: 'triste', miraY: 0.5},
    'preocupada, encogida': {extra: {encorva: 0.8, abraza: 0.6}, expresion: 'duda', miraX: -0.4, miraY: 0.4},
    'sin carpeta': {extra: {sinCarpeta: true}, gesto: 'explica', expresion: 'feliz'},
    'sin gafas': {extra: {sinGafas: true}, expresion: 'neutra'},
    'cuenta con los dedos': {extra: {manoDer: 'cuenta', dedos: 3, mDx: e(150), mDy: e(-540)}, expresion: 'piensa'},
    'con un boli': {extra: {manoDer: 'boli', mDx: e(130), mDy: e(-470)}, expresion: 'piensa', miraX: 0.5, miraY: 0.4},
    'con un pósit': {extra: {manoDer: 'posit', mDx: e(170), mDy: e(-600)}, expresion: 'feliz', miraX: 0.6},
    'se rasca la cabeza': {extra: {rasca: 1, mDx: e(96), mDy: e(-790), manoDer: 'abierta'}, expresion: 'duda', miraY: -0.6},
    sonrojada: {extra: {rubor: 1}, miraX: -0.7, miraY: 0.6},
    sudando: {extra: {sudor: 1}, expresion: 'miedo'},
  },
};

// ─────────────────────────── paleta ───────────────────────────

const TINTA = '#23103f';
const BOCA = '#5a1f2e';
const LENGUA = '#ff7b8a';
const LABIO = '#e07f80';
const PIEL = '#e9b48e';
const PIEL_S = '#c98a68';
const MEJILLA = '#ff8f8a';
const LUNAR = '#8a4a34';
const PELO = '#33201f';
const PELO_O = '#1e100d';
const PELO_M = '#432825';
const PELO_C = '#5c382e';
const PELO_B = '#9a6a56';
const PELO_S = oscurece(PELO, 0.65);
const CEJA = '#2a1714';
const IRIS = '#6b3f1f';
const IRIS_C = '#b37a3e';
const GAFAS = '#8e2f4c';
const GAFAS_S = oscurece(GAFAS, 0.75);
const VAQUERO = '#4f7fd1';
const VAQUERO_S = '#3a60a8';
const VAQUERO_C = aclara(VAQUERO, 0.32);
const VAQUERO_O = '#2c4a86';
const PESPUNTE = '#f2b53c';
const SALVIA = '#8fc9a0';
const SALVIA_S = '#69a67d';
const BEIGE = '#ead2a2';
const BEIGE_S = '#c5a878';
const BEIGE_C = aclara(BEIGE, 0.35);
const LONA = '#f0b43a';
const LONA_S = oscurece(LONA, 0.74);
const SUELA = '#f6f2ea';
const SUELA_S = '#d4ccbd';
const MOSTAZA = '#e8a92e';
const PINZA = '#ffd23f';
const PINZA_S = oscurece(PINZA, 0.72);
const CARPETA = '#ff7a5c';
const CARPETA_S = oscurece(CARPETA, 0.72);
const CARPETA_C = aclara(CARPETA, 0.35);
const GOMA = '#2b1a4a';
const VERDE_OK = '#2ef0a4';
const COLORES = ['#ffd23f', '#59e1ff', '#ff7ac6', '#2ef0a4', '#b592ff', '#ff8a3d'];
const COLORES_POSIT = ['#ffe45c', '#ff8fc8', '#7fe8ff', '#8ff0a8', '#ffb35c', '#c7a8ff'];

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

/** Mechón afilado: raíz (x0, y0) de ancho w, panza en (cx, cy), punta en (x1, y1). */
const mechonD = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, w: number) => {
  const dx = cx - x0;
  const dy = cy - y0;
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  const ex = x1 - x0;
  const ey = y1 - y0;
  const Le = Math.hypot(ex, ey) || 1;
  const mx = -ey / Le;
  const my = ex / Le;
  const h = w / 2;
  return `M ${r1(x0 + nx * h)} ${r1(y0 + ny * h)} Q ${r1(cx + mx * h)} ${r1(cy + my * h)} ${r1(x1)} ${r1(y1)} Q ${r1(cx - mx * h)} ${r1(cy - my * h)} ${r1(x0 - nx * h)} ${r1(y0 - ny * h)} Z`;
};

/** Corazón (centro en 0, 0; unos 40 px). */
const CORAZON = 'M 0 16 C -26 -2 -22 -22 -10 -22 C -4 -22 0 -17 0 -12 C 0 -17 4 -22 10 -22 C 22 -22 26 -2 0 16 Z';

/** Contorno cerrado y suave que pasa cerca de los puntos (curvas por los puntos medios). */
const suave = (q: number[][]) => {
  const n = q.length;
  const m = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = m(q[0], q[1]);
  let d = `M ${r1(m0[0])} ${r1(m0[1])}`;
  for (let i = 1; i <= n; i++) {
    const p = q[i % n];
    const mm = m(p, q[(i + 1) % n]);
    d += ` Q ${r1(p[0])} ${r1(p[1])} ${r1(mm[0])} ${r1(mm[1])}`;
  }
  return `${d} Z`;
};

/** Ancho de la coleta a lo largo (0 en la pinza, 1 en la punta). */
const W_COLA: number[][] = [[0, 30], [0.1, 44], [0.3, 64], [0.5, 62], [0.7, 50], [0.88, 26], [1, 4]];
const anchoCola = (t: number) => {
  for (let i = 1; i < W_COLA.length; i++) {
    if (t <= W_COLA[i][0]) {
      const [t0, w0] = W_COLA[i - 1];
      const [t1, w1] = W_COLA[i];
      return w0 + ((w1 - w0) * (t - t0)) / (t1 - t0);
    }
  }
  return 4;
};
/** Bézier cúbica en t. */
const cubica = (p0: number[], p1: number[], p2: number[], p3: number[], t: number) => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

// ─────────────────────────── pose (la del humano de serie) ───────────────────────────

type Boca = 'sonrisa' | 'abierta' | 'risa' | 'o' | 'plana' | 'mueca' | 'lengua' | 'triste' | 'ladina' | 'dientes' | 'silba' | 'tiembla' | 'bostezo' | 'grande' | 'pff';
type Ojos = 'normal' | 'feliz' | 'sorpresa' | 'cerrados' | 'apretados' | 'espiral' | 'guiño';
/** Las manos del humano de serie y las suyas: la carpeta, contar con los dedos, el boli, un pósit y subirse las gafas. */
type Mano = 'abierta' | 'puño' | 'pulgar' | 'saluda' | 'dedo' | 'carpeta' | 'cuenta' | 'boli' | 'posit' | 'helado' | 'saco' | 'empuja';

type Pose = {
  x: number; y: number; s: number; salto: number; inclina: number; cabeza: number; miraX: number; miraY: number;
  cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number;
  mIx: number; mIy: number; mDx: number; mDy: number;
  anda: number; balancea: number; ondea: number; rasca: number; asiente: number;
  rubor: number; sudor: number; habla: number; bocaFija: number; abraza: number; encorva: number; dedos: number;
  boca: Boca; ojos: Ojos; manoIzq: Mano; manoDer: Mano; sentado: boolean; voltea: boolean;
  sinCarpeta: boolean; sinGafas: boolean;
  expr: Expresion; // la expresión que pide la escena (las micro-manías no la pisan)
};

const NUM: (keyof Pose)[] = ['x', 'y', 's', 'salto', 'inclina', 'cabeza', 'miraX', 'miraY', 'cejas', 'parpado', 'ceno', 'asim', 'emx', 'emy',
  'mIx', 'mIy', 'mDx', 'mDy', 'anda', 'balancea', 'ondea', 'rasca', 'asiente', 'rubor', 'sudor', 'habla', 'bocaFija', 'abraza', 'encorva', 'dedos'];

/** Dónde abraza la carpeta la mano izquierda (px del dibujo). */
const ABRAZO = [26, -404];

// (en px del dibujo: hombros en ±96, −522; manos en reposo en ±114, −290)
const POSE_BASE: Pose = {
  x: 0, y: 0, s: 1, salto: 0, inclina: 0, cabeza: 0, miraX: 0, miraY: 0, cejas: 0, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0,
  mIx: ABRAZO[0], mIy: ABRAZO[1], mDx: 114, mDy: -290, anda: 0, balancea: 0, ondea: 0, rasca: 0, asiente: 0,
  rubor: 0, sudor: 0, habla: 0, bocaFija: 0, abraza: 0, encorva: 0, dedos: 2,
  boca: 'sonrisa', ojos: 'normal', manoIzq: 'carpeta', manoDer: 'abierta', sentado: false, voltea: false,
  sinCarpeta: false, sinGafas: false,
  expr: 'feliz',
};
const CAMPOS = Object.keys(POSE_BASE);
/** Los que no se copian tal cual de `extra` (booleanos con nombre propio). */
const APARTE = ['sentado', 'sinCarpeta', 'sinGafas', 'expr', 'bocaFija'];
/** Los extras que llegan en px de Irene y se pasan a px del dibujo. */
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

// Expresiones: claras de lejos y con dignidad (la tristeza y la preocupación, contenidas). emx/emy: hacia dónde mira
// si nadie le dice nada.
const EXPR: Record<Expresion, {boca: Boca; ojos: Ojos; cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number}> = {
  neutra: {boca: 'plana', ojos: 'normal', cejas: 0, parpado: 0.15, ceno: 0, asim: 0, emx: 0, emy: 0},
  feliz: {boca: 'sonrisa', ojos: 'normal', cejas: 0.25, parpado: 0.05, ceno: 0, asim: 0, emx: 0, emy: 0},
  risa: {boca: 'risa', ojos: 'feliz', cejas: 0.45, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0},
  sorpresa: {boca: 'o', ojos: 'sorpresa', cejas: 1.2, parpado: 0, ceno: -0.2, asim: 0, emx: 0, emy: 0},
  piensa: {boca: 'mueca', ojos: 'normal', cejas: 0.3, parpado: 0.15, ceno: 0.2, asim: 0.7, emx: 0.5, emy: -0.8},
  duda: {boca: 'mueca', ojos: 'normal', cejas: -0.1, parpado: 0.38, ceno: 0.45, asim: 1.4, emx: -0.55, emy: 0},
  triste: {boca: 'triste', ojos: 'normal', cejas: 0.1, parpado: 0.45, ceno: -1, asim: 0, emx: 0, emy: 0.6},
  orgullo: {boca: 'ladina', ojos: 'normal', cejas: 0.35, parpado: 0.35, ceno: -0.1, asim: 0.8, emx: 0, emy: 0},
  enfado: {boca: 'dientes', ojos: 'normal', cejas: -0.5, parpado: 0.3, ceno: 1.3, asim: 0, emx: 0, emy: 0},
  miedo: {boca: 'tiembla', ojos: 'sorpresa', cejas: 1, parpado: 0, ceno: -1.1, asim: 0, emx: 0, emy: 0},
};

// Gestos: los destinos de mano del humano de serie (px del dibujo). La carpeta va en la mano izquierda: la abraza
// contra el pecho, y al celebrar, explicar o encogerse la lleva en la mano. La derecha saluda, señala y hace el pulgar.
const GESTO: Record<Gesto, Partial<Pose>> = {
  reposo: {mIx: ABRAZO[0], mIy: ABRAZO[1], mDx: 114, mDy: -290, manoIzq: 'carpeta', manoDer: 'abierta', ondea: 0, rasca: 0},
  saluda: {mIx: ABRAZO[0], mIy: ABRAZO[1], mDx: 178, mDy: -700, manoIzq: 'carpeta', manoDer: 'saluda', ondea: 1, rasca: 0},
  senala: {mIx: ABRAZO[0], mIy: ABRAZO[1], mDx: 330, mDy: -560, manoIzq: 'carpeta', manoDer: 'dedo', ondea: 0, rasca: 0},
  pulgar: {mIx: ABRAZO[0], mIy: ABRAZO[1], mDx: 172, mDy: -470, manoIzq: 'carpeta', manoDer: 'pulgar', ondea: 0, rasca: 0},
  celebra: {mIx: -172, mIy: -760, mDx: 172, mDy: -760, manoIzq: 'carpeta', manoDer: 'puño', ondea: 0, rasca: 0},
  explica: {mIx: -150, mIy: -420, mDx: 150, mDy: -400, manoIzq: 'carpeta', manoDer: 'abierta', ondea: 0, rasca: 0},
  encoge: {mIx: -212, mIy: -440, mDx: 212, mDy: -440, manoIzq: 'carpeta', manoDer: 'abierta', ondea: 0, rasca: 0},
  piensa: {mIx: ABRAZO[0], mIy: ABRAZO[1], mDx: 34, mDy: -560, manoIzq: 'carpeta', manoDer: 'dedo', ondea: 0, rasca: 0},
};
/** Sin carpeta, la mano izquierda hace lo del humano de serie. */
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
const aIrene = (p: PoseP): Partial<Pose> => {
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
  if ('sinCarpeta' in x) propios.sinCarpeta = !!x.sinCarpeta && !no(x.sinCarpeta);
  if ('sinGafas' in x) propios.sinGafas = !!x.sinGafas && !no(x.sinGafas);
  if (propios.sinCarpeta) Object.assign(g, GESTO_LIBRE[gesto]);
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
  // cuerpo: desplazamiento, salto, inclinación, estirón (+ estira, − aplasta), rodillas, hombros, cabeza
  dx: number; salto: number; rot: number; estira: number; agacha: number; hunde: number; cabY: number; cab: number;
  // brazos: peso hacia el destino de cada mano, qué mano pone y cuántos dedos cuenta
  bI: number; iX: number; iY: number; bD: number; dX: number; dY: number; manoI: Mano | ''; manoD: Mano | ''; dedos: number;
  pieI: number; pieD: number; pieIx: number; pieDx: number;
  // cara (con su peso)
  mK: number; mX: number; mY: number; cK: number; cejas: number; ceno: number; asim: number; pK: number; parpado: number;
  ojos: Ojos | ''; boca: Boca | ''; abre: number; rubor: number; sudor: number; mofletes: number;
  // pelo: viento (px), latigazo de la coleta (°), coleta de punta (0..1), mechones abiertos, pelo encrespado
  viento: number; latigo: number; colaArriba: number; mechones: number; encrespa: number;
  // gafas: 0 puestas, 1 en la mano derecha, 2 volando (gfX/gfY/gfR); resbalan (px de la cara), torcidas (°),
  // cristales blancos, destello que cruza los cristales y rayos de luz
  gafas: number; gfX: number; gfY: number; gfR: number; gafasY: number; gafasR: number; opaca: number; destello: number; rayos: number;
  // carpeta: 0 en la mano, 1 volando (cvX/cvY/cvR, cvS = escala vertical: de frente 1, de canto 0,2), 2 en la cabeza
  carpeta: number; cvX: number; cvY: number; cvR: number; cvS: number; sinPosits: number; alisa: number;
  // fotograma del gag (para los efectos que lo necesitan) y qué efectos propios van: pósits en remolino, pósit en la
  // frente (pegado 0..1 y saliendo volando 0..1), la lista (0..1, tachados), números al contar, calma
  kg: number; remolino: number; frente: number; frenteV: number; lista: number; ticks: number; confeti: number;
  numeros: number; aura: number; anillos: number; hojas: number; orbita: number;
  // efectos
  spray: number; notas: number; chispas: number; chX: number; chY: number; humo: number; lagrima: number; gotas: number;
  lineas: number; zzz: number; resopla: number;
  // un rótulo de cómic (texto, avance 0..1, posición, tamaño y color)
  rotulo: string; rotT: number; rotX: number; rotY: number; rotTam: number; rotC: string;
};

const G0: GL = {
  dx: 0, salto: 0, rot: 0, estira: 0, agacha: 0, hunde: 0, cabY: 0, cab: 0,
  bI: 0, iX: ABRAZO[0], iY: ABRAZO[1], bD: 0, dX: 114, dY: -290, manoI: '', manoD: '', dedos: 0,
  pieI: 0, pieD: 0, pieIx: 0, pieDx: 0,
  mK: 0, mX: 0, mY: 0, cK: 0, cejas: 0, ceno: 0, asim: 0, pK: 0, parpado: 0, ojos: '', boca: '', abre: 0, rubor: 0, sudor: 0, mofletes: 0,
  viento: 0, latigo: 0, colaArriba: 0, mechones: 0, encrespa: 0,
  gafas: 0, gfX: 0, gfY: 0, gfR: 0, gafasY: 0, gafasR: 0, opaca: 0, destello: 0, rayos: 0,
  carpeta: 0, cvX: 0, cvY: 0, cvR: 0, cvS: 1, sinPosits: 0, alisa: 0,
  kg: 0, remolino: 0, frente: 0, frenteV: 0, lista: 0, ticks: 0, confeti: 0, numeros: 0, aura: 0, anillos: 0, hojas: 0, orbita: 0,
  spray: 0, notas: 0, chispas: 0, chX: 0, chY: 0, humo: 0, lagrima: 0, gotas: 0, lineas: 0, zzz: 0, resopla: 0,
  rotulo: '', rotT: 0, rotX: 0, rotY: 0, rotTam: 60, rotC: '#ffe45c',
};

/** Donde se ponen las gafas, en px del dibujo y en reposo (el puente de la nariz). */
const PUENTE = [0, -686];
/** Lo alto de la cabeza en reposo (donde aterriza la carpeta). */
const CORONILLA = -846;
/** Los cuadraditos de la lista (donde toca la punta del boli). */
const CASILLAS = [[154, -750], [154, -690], [154, -630]];

const gagL = (nombre: string, k: number): GL => {
  const g: GL = {...G0, kg: k};
  switch (nombre) {
    case 'estornudo': {
      // a… (0-8) a… (11-25) ¡ACHÍS! (27): la coleta se dispara y las gafas salen volando (27-46); las busca a tientas
      // con los ojos entornados, las caza al vuelo (46) y se las vuelve a poner (52-56), colorada
      const mareo = k > 32 && k < 46 ? Math.sin((k - 32) * 0.8) * 5 * (1 - (k - 32) / 14) : 0;
      g.estira = kf(k, [[0, 0], [8, 0.04], [11, 0.02], [25, 0.09], [28, -0.14, 'o'], [33, 0.05], [38, -0.04], [43, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -8], [11, -5], [25, -14], [28, 12, 'o'], [34, 4], [42, 0]]);
      g.cab = kf(k, [[0, 0], [8, -8], [11, -4], [25, -15], [28, 10, 'o'], [36, 2], [46, 0]]) + mareo;
      g.rot = kf(k, [[0, 0], [25, -6], [28, 7, 'o'], [35, -2], [42, 0]]) + mareo * 0.4;
      g.dx = kf(k, [[25, 0], [29, -30, 'o'], [40, -20], [54, 0]]);
      g.salto = kf(k, [[27, 0], [31, 34, 'o'], [36, 0, 'i'], [39, 8, 'o'], [42, 0, 'i']]);
      g.pieD = kf(k, [[27, 0], [30, 28, 'o'], [36, 0]]);
      g.gafas = k >= 27 && k < 46 ? 2 : k >= 46 && k < 55 ? 1 : 0;
      g.gfX = kf(k, [[27, PUENTE[0]], [37, 40], [46, 172]]);
      g.gfY = k < 37 ? kf(k, [[27, PUENTE[1]], [37, -1010, 'o']]) : kf(k, [[37, -1010], [46, -790, 'i']]);
      g.gfR = kf(k, [[27, 0], [46, 720]]);
      const busca = k >= 33 && k < 50;
      g.mK = kf(k, [[0, 0], [5, 1], [60, 1], [66, 0]]);
      g.mX = busca ? cl(g.gfX / 200, -1, 1) : 0;
      g.mY = k < 27 ? -0.9 : busca ? cl((g.gfY + 690) / 200, -1, 1) : 0;
      g.pK = k < 27 ? kf(k, [[0, 0], [8, 0.5], [11, 0.35], [25, 0.8]]) : k < 46 ? 0.55 : 0;
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [6, 1], [62, 1], [68, 0]]);
      g.cejas = k < 27 ? 1.1 : k < 46 ? 0.5 : 0.4;
      g.ceno = k < 27 ? -0.5 : k < 46 ? 0.6 : 0;
      g.asim = k >= 50 ? 0.8 : 0;
      g.ojos = k < 27 ? '' : k < 33 ? 'apretados' : k < 46 ? '' : k < 52 ? 'sorpresa' : '';
      g.boca = k < 11 ? 'o' : k < 34 ? 'grande' : k < 46 ? 'mueca' : k < 52 ? 'o' : k < 66 ? 'ladina' : '';
      g.abre = k < 27 ? kf(k, [[11, 0.15], [25, 0.8]]) : kf(k, [[27, 1], [32, 1], [35, 0.4]]);
      g.spray = tramo(k, 27, 46);
      g.colaArriba = kf(k, [[25, 0], [28, 0.85, 'o'], [36, 0.25], [46, 0]]);
      g.latigo = kf(k, [[0, 0], [25, -12], [28, 26, 'o'], [36, -14], [44, 6], [52, 0]]);
      g.mechones = kf(k, [[27, 0], [29, 1, 'o'], [40, 0.2], [48, 0]]);
      g.lineas = kf(k, [[27, 0], [28, 1], [34, 1], [37, 0]]);
      g.bD = kf(k, [[0, 0], [8, 1], [60, 1], [68, 0]]);
      g.dX = kf(k, [[0, 114], [25, 150], [28, 215, 'o'], [36, 200], [44, 176], [46, 172], [50, 150], [54, 46], [57, 46], [64, 114]]);
      g.dY = kf(k, [[0, -290], [25, -390], [28, -480, 'o'], [36, -600], [44, -770], [46, -790], [50, -740], [54, -650], [57, -650], [64, -290]]);
      g.manoD = k < 44 ? 'abierta' : k < 55 ? 'puño' : 'abierta';
      g.chispas = tramo(k, 46, 60);
      g.chX = 172;
      g.chY = -800;
      g.rubor = kf(k, [[50, 0], [54, 0.6], [64, 0.6], [70, 0]]);
      g.rotulo = '¡ACHÍS!';
      g.rotT = tramo(k, 26, 48);
      g.rotX = -230;
      g.rotY = -940;
      g.rotTam = 64;
      g.rotC = '#9fe8ff';
      break;
    }
    case 'baile': {
      // coge impulso (0-8), baila a 3 tiempos por segundo con la carpeta en alto como una pandereta y la coleta de
      // péndulo (8-62); pose con guiño y lengua (62-78)
      const on = kf(k, [[0, 0], [8, 1], [62, 1], [66, 0]]);
      const b = Math.max(0, k - 8);
      const sw = Math.sin((Math.PI * b) / 10);
      const d = Math.sin((Math.PI * b) / 20);
      const arriba = 0.5 + 0.5 * Math.sign(d) * Math.abs(d) ** 0.4;
      const fin = kf(k, [[60, 0], [64, 1], [76, 1], [82, 0]]);
      g.rot = sw * 8 * on;
      g.cab = -sw * 12 * on + kf(k, [[64, 0], [68, 8], [76, 8], [82, 0]]);
      g.salto = Math.abs(sw) * 16 * on + kf(k, [[60, 0], [64, 30, 'o'], [68, 0, 'i']]);
      g.agacha = kf(k, [[0, 0], [5, 24], [8, 0]]) + (1 - Math.abs(sw)) * 12 * on + kf(k, [[66, 0], [68, 16], [72, 0]]);
      g.estira = kf(k, [[0, 0], [5, -0.05], [8, 0]]) + (Math.abs(sw) - 0.5) * 0.06 * on;
      g.pieI = Math.max(0, sw) * 40 * on;
      g.pieD = Math.max(0, -sw) * 40 * on;
      g.pieIx = -Math.max(0, sw) * 16 * on;
      g.pieDx = Math.max(0, -sw) * 16 * on;
      g.bD = kf(k, [[0, 0], [8, 1], [76, 1], [84, 0]]);
      g.dX = mix(mix(-20, 180, arriba), 200, fin);
      g.dY = mix(mix(-360, -850, arriba), -560, fin);
      g.bI = g.bD;
      g.iX = mix(-170 + sw * 26, -60, fin);
      g.iY = mix(-700 - Math.abs(sw) * 50, -470, fin);
      g.manoD = fin > 0.5 ? 'pulgar' : arriba > 0.45 ? 'dedo' : 'puño';
      g.manoI = 'carpeta';
      g.cvR = sw * 14 * on;
      g.viento = -sw * 30 * on;
      g.latigo = -sw * 30 * on;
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
      // amaga (0-4), lanza la carpeta al aire (4-14), ¡plof!, le aterriza en la cabeza (14) y aplaude con ella en
      // equilibrio (18-52); inclina la cabeza, la carpeta resbala (54-60) y la caza a dos manos (60); vuelve (70)
      const P = 7;
      const c = k - 18;
      const palmas = c >= 0 && k < 53;
      const u = palmas ? (c % P) / P : 0;
      const sep = palmas ? 100 * Math.sin(Math.PI * u) : k < 18 ? kf(k, [[12, 40], [18, 0]]) : 0;
      const cy = kf(k, [[14, -470], [38, -480], [44, -560, 'o'], [52, -560]]);
      g.carpeta = k >= 4 && k < 14 ? 1 : k >= 14 && k < 54 ? 2 : k >= 54 && k < 60 ? 1 : 0;
      if (k < 14) {
        g.cvX = kf(k, [[4, -14], [14, 0]]);
        g.cvY = k < 9 ? kf(k, [[4, -428], [9, -1010, 'o']]) : kf(k, [[9, -1010], [14, CORONILLA, 'i']]);
        g.cvR = kf(k, [[4, 0], [14, 360]]);
        g.cvS = kf(k, [[4, 1], [14, 0.2]]);
      } else if (k < 54) {
        g.cvR = Math.sin((k - 14) * 0.45) * 7 * (1 - lin(k, 14, 60) * 0.4) + kf(k, [[14, -10], [17, 6, 'o'], [22, 0]]);
      } else {
        g.cvX = kf(k, [[54, 0], [60, 0]]);
        g.cvY = kf(k, [[54, CORONILLA], [57, -800, 'o'], [60, -500, 'i']]);
        g.cvR = kf(k, [[54, 10], [60, 0]]);
        g.cvS = kf(k, [[54, 0.2], [60, 1]]);
      }
      g.bI = kf(k, [[0, 0], [4, 1], [62, 1], [70, 0]]);
      g.bD = kf(k, [[8, 0], [14, 1], [62, 1], [70, 0]]);
      if (k < 14) {
        g.iX = kf(k, [[0, ABRAZO[0]], [3, 10], [6, -40], [12, -60], [14, -40]]);
        g.iY = kf(k, [[0, ABRAZO[1]], [3, -380], [6, -620, 'o'], [12, -500], [14, -470]]);
        g.dX = 114;
        g.dY = -290;
      } else if (k < 54) {
        g.iX = -22 - sep + kf(k, [[38, 0], [44, 6]]);
        g.dX = 22 + sep + kf(k, [[38, 0], [44, 6]]);
        g.iY = cy;
        g.dY = cy;
      } else {
        g.iX = kf(k, [[54, -30], [60, -40], [64, -40], [70, ABRAZO[0]]]);
        g.iY = kf(k, [[54, -560], [60, -470], [64, -470], [70, ABRAZO[1]]]);
        g.dX = kf(k, [[54, 30], [60, 40], [64, 40], [70, 114]]);
        g.dY = kf(k, [[54, -560], [60, -470], [64, -470], [70, -290]]);
      }
      g.manoI = k < 4 || k >= 60 ? 'carpeta' : 'abierta';
      g.manoD = 'abierta';
      g.cab = kf(k, [[12, 0], [14, 6, 'o'], [18, 0]]) + kf(k, [[50, 0], [54, 12, 'o'], [58, 4], [64, 0]]);
      g.cabY = kf(k, [[13, 0], [15, 10, 'o'], [20, 0]]);
      g.estira = kf(k, [[13, 0], [15, -0.07, 'o'], [20, 0.02], [24, 0]]) + (palmas && u < 0.25 ? -0.03 : 0);
      g.agacha = kf(k, [[0, 0], [3, 18], [6, 0]]) + kf(k, [[13, 0], [15, 14], [20, 0]]);
      g.salto = palmas ? Math.sin(Math.PI * u) * 12 : kf(k, [[3, 0], [6, 14, 'o'], [10, 0, 'i']]);
      g.colaArriba = kf(k, [[13, 0], [15, 0.4, 'o'], [22, 0]]);
      g.chispas = palmas ? Math.min(0.99, (c % P) / 9) : 0;
      g.chX = 6;
      g.chY = cy - 20;
      g.mK = kf(k, [[0, 0], [4, 1], [24, 1], [30, 0], [52, 0], [56, 1], [64, 1], [68, 0]]);
      g.mX = 0;
      g.mY = -1;
      g.ojos = k < 14 ? '' : k < 20 ? 'sorpresa' : k < 54 ? 'feliz' : k < 60 ? 'sorpresa' : '';
      g.boca = k < 14 ? 'o' : k < 20 ? 'o' : k < 54 ? 'risa' : k < 60 ? 'o' : k < 68 ? 'ladina' : '';
      g.cK = kf(k, [[0, 0], [4, 1], [62, 1], [68, 0]]);
      g.cejas = 1;
      g.rubor = kf(k, [[18, 0], [24, 0.4], [52, 0.4], [60, 0]]);
      g.rotulo = '¡PLOF!';
      g.rotT = tramo(k, 13, 30);
      g.rotX = -220;
      g.rotY = -980;
      g.rotTam = 54;
      g.rotC = '#ffb35c';
      break;
    }
    case 'reverencia': {
      // floritura (0-13), reverencia con la carpeta al pecho: la coleta se queda de punta y las gafas resbalan (13-44);
      // sube con un latigazo de coleta (44-54), guiña y se sube las gafas por la patilla con un destellito (54-72)
      g.estira = kf(k, [[0, 0], [8, 0.05], [16, -0.03], [22, 0], [44, 0], [50, 0.06], [56, -0.02], [60, 0]]);
      g.salto = kf(k, [[0, 0], [8, 12], [14, 0]]) + kf(k, [[46, 0], [50, 16, 'o'], [55, 0, 'i']]);
      g.hunde = kf(k, [[0, 0], [8, -6], [22, 70], [44, 70], [52, -8, 'o'], [58, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -6], [22, 44], [44, 44], [52, -4], [58, 0]]);
      g.cab = kf(k, [[0, 0], [8, -4], [22, 12], [44, 12], [52, -10, 'o'], [60, 0]]);
      g.rot = kf(k, [[0, 0], [8, -3], [22, 6], [44, 6], [52, 0]]);
      g.colaArriba = kf(k, [[10, 0], [20, 1, 'o'], [44, 0.9], [49, 0]]);
      g.latigo = kf(k, [[18, 0], [24, -8], [40, -8], [46, 0], [51, 40, 'o'], [58, -14], [66, 4], [72, 0]]);
      g.gafasY = kf(k, [[14, 0], [24, 10], [44, 10], [50, 3], [56, 3], [60, -3, 'o'], [66, 0]]);
      g.mK = kf(k, [[0, 0], [10, 1], [46, 1], [52, 0]]);
      g.mY = 1;
      g.ojos = k < 12 ? '' : k < 48 ? 'cerrados' : k < 72 ? 'guiño' : '';
      g.boca = k < 48 ? 'sonrisa' : k < 72 ? 'ladina' : '';
      g.cK = kf(k, [[44, 0], [50, 1], [70, 1], [76, 0]]);
      g.asim = 1;
      g.cejas = 0.3;
      g.bD = kf(k, [[0, 0], [6, 1], [64, 1], [74, 0]]);
      g.dX = kf(k, [[0, 114], [8, 240], [13, 205], [22, 0], [44, 0], [52, 90], [56, 74], [66, 74], [72, 110]]);
      g.dY = kf(k, [[0, -290], [8, -720], [13, -660], [22, -480], [44, -480], [52, -620], [56, -632], [66, -632], [72, -420]]);
      g.manoD = k < 48 ? 'abierta' : 'dedo';
      g.pieDx = kf(k, [[10, 0], [20, -34], [44, -34], [52, 0]]);
      g.pieD = kf(k, [[10, 0], [20, 16], [44, 16], [52, 0]]);
      g.destello = ventana(k, 58, 70);
      g.chispas = tramo(k, 57, 72);
      g.chX = 80;
      g.chY = -720;
      break;
    }
    case 'bostezo': {
      // coge aire (0-6), se estira con la carpeta por encima de la cabeza y bosteza (6-30), se tapa la boca (36-46);
      // las gafas se le han escurrido y se las sube con un dedo (48-58); zetas de sueño (42-80)
      g.agacha = kf(k, [[0, 0], [6, 12], [10, 0]]);
      g.estira = kf(k, [[0, 0], [6, -0.04], [14, 0.1, 'o'], [30, 0.1], [36, -0.03], [42, 0]]);
      g.salto = kf(k, [[6, 0], [14, 14, 'o'], [30, 14], [36, 0]]);
      g.rot = k >= 14 && k < 30 ? Math.sin(k * 1.7) * 1.5 : 0;
      g.cabY = kf(k, [[0, 0], [14, -12], [30, -12], [38, 0]]);
      g.cab = kf(k, [[0, 0], [14, -6], [30, -6], [38, 3], [46, 0]]) + (k >= 58 && k < 70 ? Math.sin((k - 58) * 1.3) * 5 * (1 - (k - 58) / 12) : 0);
      g.bI = kf(k, [[0, 0], [6, 1], [36, 1], [46, 0]]);
      g.iX = kf(k, [[0, ABRAZO[0]], [14, -90], [30, -90], [44, ABRAZO[0]]]);
      g.iY = kf(k, [[0, ABRAZO[1]], [6, -430], [14, -900], [30, -900], [44, ABRAZO[1]]]);
      g.manoI = 'carpeta';
      g.cvR = kf(k, [[6, 0], [14, -80], [30, -80], [40, 0]]);
      g.bD = kf(k, [[0, 0], [6, 1], [64, 1], [72, 0]]);
      g.dX = kf(k, [[0, 114], [14, 84], [30, 84], [36, 16], [46, 16], [50, 50], [57, 50], [64, 114]]) + (k >= 36 && k < 46 ? Math.sin((k - 36) * 1.6) * 9 : 0);
      g.dY = kf(k, [[0, -290], [6, -330], [14, -900], [30, -900], [36, -628], [46, -628], [50, -626], [57, -626], [64, -290]]);
      g.manoD = k < 32 ? 'puño' : k < 47 ? 'abierta' : k < 59 ? 'empuja' : 'abierta';
      g.gafasY = kf(k, [[14, 0], [30, 13], [51, 13], [54, -3, 'o'], [58, 0]]);
      g.destello = ventana(k, 53, 62) * 0.7;
      g.ojos = k < 6 ? '' : k < 48 ? 'cerrados' : '';
      g.pK = k < 6 ? kf(k, [[0, 0], [6, 0.5]]) : kf(k, [[48, 0.55], [66, 0.5], [76, 0]]);
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [8, 1], [42, 1], [50, 0]]);
      g.cejas = 0.9;
      g.ceno = -0.4;
      g.boca = k < 6 ? '' : k < 42 ? 'bostezo' : k < 52 ? 'plana' : k < 74 ? 'sonrisa' : '';
      g.abre = kf(k, [[6, 0.1], [18, 1, 'o'], [32, 1], [42, 0.2]]);
      g.lagrima = kf(k, [[24, 0], [32, 1], [60, 1], [66, 0]]);
      g.zzz = kf(k, [[42, 0], [48, 1], [72, 1], [80, 0]]);
      g.colaArriba = kf(k, [[6, 0], [14, 0.3], [30, 0.3], [38, 0]]);
      g.latigo = kf(k, [[30, 0], [36, 14], [44, -6], [50, 0]]);
      break;
    }
    case 'agobio': {
      // se asusta (0-8); semana de exámenes: folios y pósits le dan vueltas a la cabeza, manos a la cabeza con la carpeta,
      // ojos en espiral y gafas torcidas (8-44); SACUDIDA (44-56) con el pelo encrespado; resopla (56-84)
      const tension = kf(k, [[0, 0], [8, 1], [42, 1], [45, 0]]);
      const sac = k >= 44 && k < 57 ? Math.sin((k - 44) * 1.5) * (1 - (k - 44) / 13) : 0;
      g.bI = kf(k, [[0, 0], [8, 1], [60, 1], [70, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, ABRAZO[0]], [8, -118], [44, -118], [48, -200], [56, -200], [66, ABRAZO[0]]]);
      g.iY = kf(k, [[0, ABRAZO[1]], [8, -690], [44, -690], [48, -470], [56, -470], [66, ABRAZO[1]]]);
      g.dX = kf(k, [[0, 114], [8, 112], [44, 112], [48, 210], [56, 210], [66, 114]]);
      g.dY = kf(k, [[0, -290], [8, -690], [44, -690], [48, -440], [56, -440], [66, -290]]);
      g.manoI = 'carpeta';
      g.manoD = 'abierta';
      g.cvR = -20 * tension;
      g.cab = Math.sin(k * 1.9) * 4 * tension + sac * 18;
      g.rot = sac * 6;
      g.agacha = 16 * tension;
      g.hunde = 12 * tension;
      g.estira = -0.03 * tension + kf(k, [[56, 0], [60, 0.05], [64, 0]]);
      g.viento = sac * 50;
      g.latigo = sac * 30 + Math.sin(k * 1.9) * 6 * tension;
      g.encrespa = kf(k, [[8, 0], [16, 1], [50, 1], [62, 0]]);
      g.gafasR = Math.sin(k * 1.1) * 5 * tension + 7 * tension;
      g.gafasY = 6 * tension;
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
    case 'posits': {
      // una ráfaga (4-10) le abre la carpeta y los pósits salen en remolino (8-64): los persigue a manotazos y saltitos
      // con la coleta al viento; llueven (50-70) y el último se le pega en la frente (64); lo sopla (70-78) y sale
      // volando (76-90); media sonrisa y vuelve (82-96)
      const rafaga = kf(k, [[4, 0], [10, 1, 'o'], [48, 1], [60, 0]]);
      g.remolino = k >= 8 && k < 72 ? 1 : 0;
      g.sinPosits = k >= 8 && k < 90 ? 1 : 0;
      // el viento sopla hacia su izquierda (la derecha de la pantalla): la coleta ondea en horizontal
      g.viento = 60 * rafaga + Math.sin(k * 0.9) * 10 * rafaga;
      g.latigo = -42 * rafaga + Math.sin(k * 0.8) * 12 * rafaga;
      g.mechones = 0.5 * rafaga;
      g.rot = kf(k, [[4, 0], [10, -5], [48, -5], [58, 0]]);
      g.cvR = kf(k, [[4, 0], [8, -16, 'o'], [12, 4], [16, 0]]);
      g.salto = kf(k, [[20, 0], [24, 22, 'o'], [28, 0, 'i'], [33, 0], [36, 28, 'o'], [40, 0, 'i'], [44, 0], [47, 16, 'o'], [50, 0, 'i']]);
      g.estira = kf(k, [[21, 0], [23, 0.06], [27, -0.05], [30, 0], [34, 0], [36, 0.07], [39, -0.05], [42, 0]]);
      g.bD = kf(k, [[10, 0], [14, 1], [86, 1], [94, 0]]);
      g.dX = kf(k, [[10, 114], [18, 230], [24, 150], [30, 250], [36, 60], [42, 220], [48, 120], [56, 180], [62, 150], [80, 150], [88, 114]]);
      g.dY = kf(k, [[10, -290], [18, -700], [24, -830], [30, -560], [36, -860], [42, -650], [48, -800], [56, -520], [62, -470], [80, -470], [88, -290]]);
      g.manoD = k < 37 ? 'abierta' : 'posit';
      g.mK = kf(k, [[0, 0], [6, 1], [62, 1], [66, 0]]);
      g.mX = k < 8 ? -0.4 : Math.sin(k * 0.22) * 0.85;
      g.mY = k < 8 ? 0.8 : -0.5 + Math.cos(k * 0.3) * 0.3;
      g.cK = kf(k, [[0, 0], [6, 1], [90, 1], [96, 0]]);
      g.cejas = k < 64 ? 1.1 : k < 82 ? 0.6 : 0.4;
      g.ceno = k < 64 ? -0.4 : k < 82 ? 0.3 : 0;
      g.ojos = k < 8 ? 'sorpresa' : k < 64 ? 'sorpresa' : k < 80 ? 'cerrados' : '';
      g.boca = k < 8 ? 'o' : k < 62 ? 'grande' : k < 70 ? 'mueca' : k < 76 ? 'pff' : k < 80 ? 'silba' : k < 94 ? 'ladina' : '';
      g.abre = 0.75;
      g.mofletes = kf(k, [[68, 0], [72, 0.8], [76, 0.8], [78, 0]]);
      g.frente = k >= 64 && k < 77 ? kf(k, [[64, 0.3], [66, 1, 'o']]) : 0;
      g.frenteV = tramo(k, 76, 92);
      g.resopla = tramo(k, 76, 90);
      g.cab = kf(k, [[62, 0], [65, 6, 'o'], [70, 0], [74, -6], [78, -10], [84, 0]]);
      g.rubor = kf(k, [[78, 0], [82, 0.5], [92, 0.5], [96, 0]]);
      g.sudor = kf(k, [[30, 0], [36, 0.7], [60, 0.7], [66, 0]]);
      g.rotulo = '¡MIS PÓSITS!';
      g.rotT = tramo(k, 9, 52);
      g.rotX = -60;
      g.rotY = -1010;
      g.rotTam = 52;
      g.rotC = '#ffe45c';
      break;
    }
    case 'brillo': {
      // se crece (0-10), sube la mano (10-22) y se empuja las gafas por el puente (24-30): ¡TING!, cristales blancos con
      // destello y rayos (30-58), coleta al viento y media sonrisa; baja la mano (40-50) y guiña (62-76)
      g.bD = kf(k, [[6, 0], [12, 1], [42, 1], [52, 0]]);
      g.dX = kf(k, [[6, 114], [14, 140], [22, 32], [30, 28], [38, 28], [46, 140]]);
      g.dY = kf(k, [[6, -290], [14, -480], [22, -612], [30, -618], [38, -618], [46, -420]]);
      g.manoD = k < 16 ? 'abierta' : k < 42 ? 'empuja' : 'abierta';
      g.gafasY = kf(k, [[18, 0], [24, 5], [29, -5, 'o'], [34, 0]]);
      g.opaca = kf(k, [[28, 0], [31, 1, 'o'], [56, 1], [62, 0]]);
      g.destello = tramo(k, 30, 58);
      g.rayos = kf(k, [[29, 0], [32, 1, 'o'], [52, 1], [58, 0]]);
      g.estira = kf(k, [[0, 0], [8, 0.04], [26, 0.03], [30, 0.06, 'o'], [36, 0.03], [56, 0.03], [64, 0]]);
      g.hunde = kf(k, [[0, 0], [8, -8], [56, -8], [64, 0]]);
      g.cab = kf(k, [[0, 0], [8, -5], [28, -5], [32, -9, 'o'], [56, -8], [66, 4], [74, 0]]);
      g.salto = kf(k, [[28, 0], [31, 10, 'o'], [35, 0, 'i']]);
      g.latigo = kf(k, [[28, 0], [32, 30, 'o'], [40, -12], [48, 4], [54, 0]]);
      g.colaArriba = kf(k, [[29, 0], [32, 0.35, 'o'], [42, 0]]);
      g.viento = kf(k, [[29, 0], [32, 26, 'o'], [40, -8], [46, 0]]);
      g.mK = kf(k, [[0, 0], [6, 1], [70, 1], [76, 0]]);
      g.mX = 0;
      g.mY = 0;
      g.cK = kf(k, [[0, 0], [6, 1], [74, 1], [80, 0]]);
      g.cejas = k < 30 ? 0.2 : 0.6;
      g.asim = kf(k, [[0, 0], [8, 1.2], [60, 1.2], [70, 0.6]]);
      g.ceno = k < 30 ? 0.3 : 0;
      g.pK = kf(k, [[0, 0], [8, 1], [28, 1], [32, 0]]);
      g.parpado = 0.4;
      g.ojos = k >= 62 && k < 76 ? 'guiño' : '';
      g.boca = k < 8 ? '' : k < 76 ? 'ladina' : '';
      g.chispas = tramo(k, 62, 76);
      g.chX = 120;
      g.chY = -760;
      g.rotulo = '¡TING!';
      g.rotT = tramo(k, 29, 60);
      g.rotX = 220;
      g.rotY = -900;
      g.rotTam = 60;
      g.rotC = '#fff6c8';
      break;
    }
    case 'respira': {
      // cierra los ojos (4-10) y cuenta con los dedos mientras se hincha: 1 (14), 2 (24), 3 (34), 4 (44); aguanta con
      // los mofletes llenos (44-54); suelta el aire con ondas de calma y hojitas (54-72); abre los ojos y pulgar (72-100)
      const cuenta = k < 14 ? 0 : k < 24 ? 1 : k < 34 ? 2 : k < 44 ? 3 : 4;
      const pop = [14, 24, 34, 44].reduce((s, t) => s + ventana(k, t, t + 6), 0);
      g.bD = kf(k, [[4, 0], [10, 1], [90, 1], [98, 0]]);
      g.dX = kf(k, [[4, 114], [10, 150], [62, 150], [74, 172]]);
      g.dY = kf(k, [[4, -290], [10, -540], [62, -540], [74, -470]]) - pop * 12;
      g.manoD = k < 62 ? 'cuenta' : k < 70 ? 'abierta' : 'pulgar';
      g.dedos = cuenta;
      g.numeros = 1;
      g.estira = kf(k, [[10, 0], [50, 0.06], [54, 0.07], [64, -0.04], [72, 0]]);
      g.hunde = kf(k, [[10, 0], [50, -14], [54, -16], [64, 10], [74, 0]]);
      g.agacha = kf(k, [[54, 0], [62, 10], [72, 0]]);
      g.mofletes = kf(k, [[42, 0], [48, 0.75], [54, 0.85], [56, 0]]);
      g.colaArriba = kf(k, [[10, 0], [50, 0.25], [56, 0.25], [64, 0]]);
      g.latigo = kf(k, [[54, 0], [60, -16], [68, 8], [76, 0]]);
      g.cab = kf(k, [[10, 0], [50, -6], [56, -6], [66, 3], [76, 0]]);
      g.mK = kf(k, [[0, 0], [6, 1], [94, 1], [100, 0]]);
      g.mX = 0;
      g.mY = 0;
      g.ojos = k < 6 ? '' : k < 70 ? 'cerrados' : k < 92 ? 'feliz' : '';
      g.boca = k < 8 ? '' : k < 44 ? 'plana' : k < 54 ? 'pff' : k < 68 ? 'silba' : k < 96 ? 'sonrisa' : '';
      g.cK = kf(k, [[0, 0], [8, 1], [92, 1], [100, 0]]);
      g.cejas = 0.35;
      g.ceno = -0.3;
      g.resopla = tramo(k, 54, 74);
      g.aura = kf(k, [[42, 0], [52, 1], [84, 1], [96, 0]]);
      g.anillos = tramo(k, 53, 85);
      g.hojas = tramo(k, 55, 95);
      g.rubor = kf(k, [[44, 0], [50, 0.35], [56, 0]]);
      break;
    }
    case 'lista': {
      // toca la carpeta (0-8) y salta la lista (10-16) con el boli; tacha con la lengua fuera: ✓ (30) ✓ (42) ✓ (54);
      // la lista brilla (56-64) y estalla en confeti con el sello «¡HECHO!» (64); puño de victoria (64-84)
      g.lista = k < 10 ? 0 : k < 64 ? kf(k, [[10, 0], [16, 1, 'o'], [56, 1], [62, 1.06], [64, 1.1]]) : 0;
      g.ticks = k < 30 ? 0 : k < 42 ? 1 : k < 54 ? 2 : 3;
      g.confeti = tramo(k, 64, 98);
      g.bD = kf(k, [[0, 0], [6, 1], [90, 1], [98, 0]]);
      const tic = (t: number) => ventana(k, t - 3, t + 3);
      g.dX = kf(k, [[0, 114], [6, 30], [10, 30], [18, 150], [26, 180], [58, 180], [62, 150], [66, 190], [88, 190], [96, 114]]) + (tic(30) + tic(42) + tic(54)) * 8;
      g.dY = kf(k, [[0, -290], [6, -450], [10, -450], [18, -620], [26, -770], [34, -770], [38, -710], [46, -710], [50, -650], [58, -650], [62, -600], [66, -770], [70, -720], [74, -770], [78, -720], [88, -740], [96, -290]]) - (tic(30) + tic(42) + tic(54)) * 10;
      g.manoD = k < 8 ? 'abierta' : k < 62 ? 'boli' : 'puño';
      g.alisa = ventana(k, 2, 10);
      g.mK = kf(k, [[0, 0], [6, 1], [90, 1], [96, 0]]);
      g.mX = k < 10 ? -0.2 : k < 62 ? 0.85 : 0.2;
      g.mY = k < 10 ? 0.9 : k < 62 ? (k < 38 ? -0.5 : k < 50 ? -0.1 : 0.3) : -0.2;
      g.cab = kf(k, [[10, 0], [18, 6], [58, 6], [64, -6, 'o'], [80, -4], [88, 0]]);
      g.cK = kf(k, [[0, 0], [8, 1], [88, 1], [96, 0]]);
      g.ceno = k < 62 ? 0.35 : 0;
      g.cejas = k < 62 ? 0 : 0.9;
      g.boca = k < 18 ? 'sonrisa' : k < 58 ? 'lengua' : k < 64 ? 'o' : k < 90 ? 'risa' : '';
      g.ojos = k >= 64 && k < 88 ? 'feliz' : '';
      g.salto = kf(k, [[62, 0], [66, 30, 'o'], [71, 0, 'i'], [74, 10, 'o'], [77, 0, 'i']]);
      g.estira = kf(k, [[62, 0], [64, -0.05], [67, 0.08, 'o'], [72, -0.03], [76, 0]]);
      g.latigo = kf(k, [[62, 0], [66, 26, 'o'], [74, -10], [82, 0]]);
      g.chispas = tramo(k, 63, 78);
      g.chX = 245;
      g.chY = -690;
      g.rubor = kf(k, [[64, 0], [68, 0.35], [86, 0.35], [92, 0]]);
      g.rotulo = '¡HECHO!';
      g.rotT = tramo(k, 64, 99);
      g.rotX = 230;
      g.rotY = -900;
      g.rotTam = 62;
      g.rotC = VERDE_OK;
      break;
    }
  }
  return g;
};

// ─────────────────────────── micro-manías (cada 4-7 s, a destiempo según la semilla) ───────────────────────────

type Mania = 'gafas' | 'coleta' | 'posit' | 'mira' | '';
const MANIAS: Mania[] = ['gafas', 'coleta', 'posit', 'mira'];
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

/** Lo que la escena deja tocar a una manía: la mano derecha (libre y en reposo), la carpeta (abrazada), las gafas
 *  (puestas), la mirada (si la escena no la ha fijado y no habla) y la cabeza (quieta). Ninguna toca la cara. */
type Permiso = {manoD: boolean; carpeta: boolean; gafas: boolean; mirada: boolean; quieto: boolean};

/** La manía `tipo` cuando lleva k fotogramas. Si lo que usa está ocupado, se cambia por otra. */
const maniaEn = (tipo: Mania, k: number, ok: Permiso): GL => {
  const g: GL = {...G0};
  if (k < 0 || k > DUR_MANIA || !tipo) return g;
  let t: Mania = tipo;
  if (t === 'gafas' && !(ok.manoD && ok.gafas)) t = 'posit';
  if (t === 'posit' && !(ok.manoD && ok.carpeta)) t = 'coleta';
  if (t === 'coleta' && !ok.quieto) t = 'mira';
  if (t === 'mira' && !(ok.mirada && ok.quieto)) t = '';
  switch (t) {
    case 'gafas': {
      // se sube las gafas por la patilla con un dedo
      g.bD = kf(k, [[0, 0], [10, 1], [28, 1], [38, 0]]);
      g.dX = 74;
      g.dY = -632;
      g.manoD = 'dedo';
      g.gafasY = kf(k, [[10, 0], [15, 4], [19, -3, 'o'], [26, 0]]);
      g.destello = ventana(k, 17, 27) * 0.6;
      break;
    }
    case 'coleta': {
      // un golpe de cabeza para recolocarse la coleta, que da un latigazo
      g.cab = kf(k, [[0, 0], [8, -6], [14, 8, 'o'], [24, -2], [32, 0]]);
      g.latigo = kf(k, [[8, 0], [14, 34, 'o'], [24, -14], [34, 6], [42, 0]]);
      break;
    }
    case 'posit': {
      // alisa con dos toquecitos el pósit de arriba de la carpeta
      g.bD = kf(k, [[0, 0], [10, 1], [32, 1], [42, 0]]);
      g.dX = 10;
      g.dY = kf(k, [[0, -290], [10, -520], [15, -500], [19, -520], [24, -500], [28, -520]]);
      g.manoD = 'abierta';
      g.alisa = ventana(k, 10, 32);
      break;
    }
    case 'mira': {
      // echa un vistazo de reojo a un lado y vuelve
      const v = kf(k, [[2, 0], [8, 1], [30, 1], [38, 0]]);
      g.mK = v;
      g.mX = 0.75;
      g.mY = 0.1;
      g.cab = 3 * v;
      break;
    }
  }
  return g;
};

// ─────────────────────────── la cabeza (coordenadas de la cara: centro en 0, 0; cuello en 0, 86) ───────────────────────────

const CUELLO_C = 86;
const CARA_D = 'M 0 -100 C 53 -100 84 -64 84 -12 C 84 38 62 80 24 97 Q 0 106 -24 97 C -62 80 -84 38 -84 -12 C -84 -64 -53 -100 0 -100 Z';
/** La coleta: raíz, panza y punta en reposo (coordenadas de la cara) y de punta (colaArriba). */
const COLA = {p0: [14, -118], p1: [54, -182], p2: [168, -134], p3: [126, 36]};
const COLA_ARRIBA = {p1: [22, -226], p2: [40, -300], p3: [4, -350]};
/** Centros de los cristales de las gafas. */
const GAF_X = 31;
/** Los pósits que asoman de la carpeta: [x, y, giro, color] (coordenadas de la carpeta). */
const POSITS_C: [number, number, number, string][] = [
  [-34, -92, -8, COLORES_POSIT[0]], [0, -97, 6, COLORES_POSIT[1]], [32, -90, -4, COLORES_POSIT[2]],
  [72, -34, 10, COLORES_POSIT[3]], [70, 18, -6, COLORES_POSIT[4]],
];

// ─────────────────────────── el personaje ───────────────────────────

export const Personaje: React.FC<PropsPersonaje> = (props) => {
  const f = useCurrentFrame();
  const semilla = props.semilla ?? 'irene';
  const sid = semilla.replace(/[^a-zA-Z0-9_-]/g, '_');
  const id = (n: string) => `irene-${n}-${sid}`;

  // claves genéricas → claves de su pose (llevando el estado acumulado, como RigPersona)
  const base: PoseP = {...POSE_P, ...props.base};
  const claves = [...(props.claves ?? [])].sort((a, b) => a.t - b.t);
  let estado = base;
  const cs: Clave[] = claves.map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: aIrene(estado)};
  });
  const b0: Pose = {...POSE_BASE, ...aIrene(base)};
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
    const abrazada = !x.sinCarpeta && x.manoIzq === 'carpeta' && Math.abs(x.mIx - ABRAZO[0]) < 30 && Math.abs(x.mIy - ABRAZO[1]) < 40 && x.abraza < 0.2;
    return {
      quieto,
      manoD: quieto && !x.sentado && x.manoDer === 'abierta' && x.abraza < 0.2 && Math.abs(x.mDx - 114) < 30 && Math.abs(x.mDy + 290) < 40,
      carpeta: abrazada,
      gafas: !x.sinGafas,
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

  // ── inercia de la coleta y los mechones: muelle amortiguado con lo que hizo el cuerpo ──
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
  const conCarpeta = !q.sinCarpeta;
  const abI = conCarpeta ? q.abraza * (1 - G.bI) : 0;
  const abD = conCarpeta ? q.abraza * (1 - G.bD) : 0;
  const P: Pose = {
    ...q,
    mIx: mix(mix(q.mIx, G.iX, G.bI), 40, abI), mIy: mix(mix(q.mIy, G.iY, G.bI), -400, abI),
    mDx: mix(mix(q.mDx, G.dX, G.bD), -40, abD), mDy: mix(mix(q.mDy, G.dY, G.bD), -470, abD),
    manoIzq: abI > 0.5 ? 'carpeta' : G.manoI && G.bI > 0.3 ? G.manoI : q.manoIzq,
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
  const hem = hipY + 34;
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

  // la carpeta: en la mano izquierda (a no ser que vuele o esté en la cabeza)
  const bi = brazos[0];
  const carpetaEnMano = conCarpeta && bi.mano === 'carpeta' && G.carpeta < 0.5;
  const carpetaC = [bi.hx - 40, bi.hy - 24];
  const conPosits = G.sinPosits < 0.5;

  const brazoSvg = (b: Brazo) => {
    // la manga vaquera llega casi a la muñeca, con el puño vuelto (más claro) y pespunte mostaza
    const cu = [b.ex + (b.mu[0] - b.ex) * 0.82, b.ey + (b.mu[1] - b.ey) * 0.82];
    const L = Math.hypot(b.mu[0] - b.ex, b.mu[1] - b.ey) || 1;
    const ux0 = (b.mu[0] - b.ex) / L;
    const uy0 = (b.mu[1] - b.ey) / L;
    const c0 = [cu[0] - ux0 * 18, cu[1] - uy0 * 18];
    const d = `M ${r1(b.sx)} ${r1(b.s0)} L ${r1(b.ex)} ${r1(b.ey)} L ${r1(c0[0])} ${r1(c0[1])}`;
    const L1 = Math.hypot(b.ex - b.sx, b.ey - b.s0) || 1;
    const n1 = [-(b.ey - b.s0) / L1, (b.ex - b.sx) / L1];
    const lf = b.lado;
    return (
      <g key={`brazo${b.lado}`}>
        <path d={`M ${r1(cu[0])} ${r1(cu[1])} L ${r1(b.mu[0])} ${r1(b.mu[1])}`} stroke={PIEL} strokeWidth={28} strokeLinecap="round" />
        <path d={d} stroke={VAQUERO_S} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 6)" />
        <path d={d} stroke={VAQUERO} strokeWidth={42} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* el pespunte de la costura de fuera */}
        <path d={`M ${r1(b.sx + n1[0] * 14 * lf)} ${r1(b.s0 + n1[1] * 14 * lf)} L ${r1(b.ex + n1[0] * 14 * lf)} ${r1(b.ey + n1[1] * 14 * lf)}`} stroke={PESPUNTE} strokeWidth={2.6} strokeLinecap="round" strokeDasharray="5 6" opacity={0.85} />
        {/* el puño vuelto */}
        <path d={`M ${r1(c0[0])} ${r1(c0[1])} L ${r1(cu[0])} ${r1(cu[1])}`} stroke={VAQUERO_C} strokeWidth={44} strokeLinecap="round" />
        <path d={`M ${r1(c0[0] + uy0 * 18)} ${r1(c0[1] - ux0 * 18)} L ${r1(c0[0] - uy0 * 18)} ${r1(c0[1] + ux0 * 18)}`} stroke={PESPUNTE} strokeWidth={2.6} strokeLinecap="round" strokeDasharray="4 5" />
        <path d={`M ${r1(b.sx - b.lado * 12)} ${r1(b.s0 - 8)} Q ${r1((b.sx + b.ex) / 2 - b.lado * 20)} ${r1((b.s0 + b.ey) / 2)} ${r1(b.ex - b.lado * 14)} ${r1(b.ey - 4)}`} stroke="rgba(255,255,255,.3)" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** Un pósit cuadrado con la esquina levantada (centro en x, y; 34 px). */
  const positSvg = (x: number, y: number, rot: number, sc: number, c: string, clave: string, opac = 1) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${r1(sc * 100) / 100})`} opacity={op(opac)}>
      <path d="M -17 -17 L 17 -17 L 17 9 L 9 17 L -17 17 Z" fill={oscurece(c, 0.78)} transform="translate(0 4)" />
      <path d="M -17 -17 L 17 -17 L 17 9 L 9 17 L -17 17 Z" fill={c} />
      <path d="M 17 9 L 9 9 L 9 17 Z" fill={oscurece(c, 0.86)} />
      <path d="M -10 -6 L 8 -6 M -10 2 L 4 2" stroke={oscurece(c, 0.6)} strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />
      <path d="M -13 -13 L 4 -13" stroke="rgba(255,255,255,.55)" strokeWidth={3} strokeLinecap="round" />
    </g>
  );

  /** La carpeta de gomas coral, de frente (centro en x, y; 128 × 166), con sus pósits asomando. */
  const carpetaSvg = (x: number, y: number, rot: number, scy: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(1 ${r1(scy * 100) / 100})`}>
      {conPosits &&
        POSITS_C.map(([px, py, ang, c], i) => {
          const tiembla = i === 0 ? Math.sin(f * 1.1) * 9 * G.alisa : 0;
          return positSvg(px, py, ang + tiembla, 1, c, `${clave}posit${i}`);
        })}
      <rect x={-64} y={-75} width={128} height={166} rx={14} fill={CARPETA_S} />
      <rect x={-64} y={-83} width={128} height={166} rx={14} fill={CARPETA} />
      <path d="M -64 -60 L -64 60" stroke={CARPETA_S} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {/* la etiqueta con renglones y una pegatina de estrella */}
      <rect x={-42} y={-58} width={74} height={42} rx={9} fill="#fffdf5" />
      <path d="M -32 -44 L 20 -44 M -32 -30 L 8 -30" stroke="#b9b0e6" strokeWidth={4} strokeLinecap="round" />
      <g transform="translate(30 44) scale(17)">
        <path d={`M ${ESTRELLA5} Z`} fill={PINZA_S} transform="translate(0 0.12)" />
        <path d={`M ${ESTRELLA5} Z`} fill={PINZA} />
      </g>
      <circle cx={-30} cy={40} r={11} fill="#59e1ff" />
      <path d="M -36 40 Q -30 34 -24 40" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      {/* las gomas de las esquinas */}
      <path d="M 38 -83 L 64 -57" stroke={GOMA} strokeWidth={7} strokeLinecap="round" />
      <path d="M 38 83 L 64 57" stroke={GOMA} strokeWidth={7} strokeLinecap="round" />
      <path d="M -54 -66 Q -58 0 -52 66" stroke="rgba(255,255,255,.3)" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M -50 -79 L 30 -79" stroke={CARPETA_C} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    </g>
  );

  /** La carpeta de canto encima de la cabeza (coordenadas de la cara). */
  const carpetaCabeza = () => (
    <g key="carpetaCabeza" transform={`translate(0 -140) rotate(${r1(G.cvR)})`}>
      {[[-36, 5, '#ffe45c'], [-4, -4, '#ff8fc8'], [28, 6, '#7fe8ff']].map(([px, ang, c], i) => (
        <rect key={`cabPosit${i}`} x={(px as number) - 12} y={-26} width={24} height={20} rx={3} fill={c as string} transform={`rotate(${ang} ${px} -10)`} />
      ))}
      <rect x={-62} y={-10} width={124} height={22} rx={8} fill={CARPETA_S} />
      <rect x={-62} y={-14} width={124} height={20} rx={8} fill={CARPETA} />
      <path d="M -52 -8 L 40 -8" stroke="rgba(255,255,255,.4)" strokeWidth={4} strokeLinecap="round" />
    </g>
  );

  /** Las gafas de pasta finas (coordenadas de la cara; centro en el puente). */
  const gafasSvg = (patillas: boolean, opaca: number, dest: number, clave: string) => (
    <g key={clave}>
      {patillas && [-1, 1].map((l) => (
        <path key={`${clave}patilla${l}`} d={`M ${l * 57} -10 Q ${l * 72} -12 ${l * 85} -6`} stroke={GAFAS_S} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ))}
      {[-1, 1].map((l) => {
        const cx = l * GAF_X;
        const p = cl(dest);
        const bx = cx - 14 + p * 28;
        return (
          <g key={`${clave}lente${l}`}>
            <rect x={cx - 27} y={-25} width={54} height={46} rx={17} fill={opaca > 0.02 ? '#f4fbff' : '#dff4ff'} opacity={opaca > 0.02 ? op(0.14 + opaca * 0.84) : 0.13} />
            <rect x={cx - 27} y={-25} width={54} height={46} rx={17} fill="none" stroke={GAFAS_S} strokeWidth={5} transform="translate(0 2)" />
            <rect x={cx - 27} y={-25} width={54} height={46} rx={17} fill="none" stroke={GAFAS} strokeWidth={4.5} />
            <path d={`M ${cx - 16} 8 L ${cx - 5} -14`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={opaca > 0.5 ? 0.9 : 0.42} />
            <path d={`M ${cx - 5} 12 L ${cx} 2`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.32} />
            {dest > 0.01 && <path d={`M ${r1(bx - 7)} 13 L ${r1(bx + 7)} -15`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={op(Math.sin(Math.PI * p) * 0.95)} />}
          </g>
        );
      })}
      <path d="M -5 -8 Q 0 -14 5 -8" stroke={GAFAS} strokeWidth={4.5} fill="none" strokeLinecap="round" />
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
      case 'empuja':
        // el índice hacia el puente de las gafas
        return (
          <g key={`mano${lado}`}>
            {puno}
            {dedo(0, -lado * 30, 50, 'dedoE')}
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
      case 'boli': {
        // el boli mostaza: la punta abajo, hacia dentro
        const tip = [hx - lado * 26, y + 20];
        const cola = [hx + lado * 20, y - 40];
        return (
          <g key={`mano${lado}`}>
            <path d={`M ${r1(cola[0])} ${r1(cola[1])} L ${r1(tip[0])} ${r1(tip[1])}`} stroke={oscurece(MOSTAZA, 0.75)} strokeWidth={13} strokeLinecap="round" transform="translate(0 3)" />
            <path d={`M ${r1(cola[0])} ${r1(cola[1])} L ${r1(tip[0])} ${r1(tip[1])}`} stroke={MOSTAZA} strokeWidth={11} strokeLinecap="round" />
            <path d={`M ${r1(mix(cola[0], tip[0], 0.86))} ${r1(mix(cola[1], tip[1], 0.86))} L ${r1(tip[0])} ${r1(tip[1])}`} stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
            <circle cx={r1(cola[0])} cy={r1(cola[1])} r={6} fill="#ff7ac6" />
            {puno}
          </g>
        );
      }
      case 'posit':
        return (
          <g key={`mano${lado}`}>
            {positSvg(hx + lado * 6, y - 34, lado * 10, 1.15, COLORES_POSIT[0], 'positMano')}
            {puno}
          </g>
        );
      case 'carpeta':
        // la mano agarra el canto de la carpeta (dibujada aparte, por detrás del brazo)
        return (
          <g key={`mano${lado}`}>
            {puno}
            <path d={`M ${r1(hx - 12)} ${r1(y - 4)} L ${r1(hx - 12)} ${r1(y + 8)} M ${r1(hx - 2)} ${r1(y - 6)} L ${r1(hx - 2)} ${r1(y + 10)} M ${r1(hx + 8)} ${r1(y - 4)} L ${r1(hx + 8)} ${r1(y + 8)}`} stroke={PIEL_S} strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />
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
      case 'helado':
        return (
          <g key={`mano${lado}`}>
            <path d={`M ${r1(hx - 21)} ${r1(y - 38)} L ${r1(hx + 21)} ${r1(y - 38)} L ${r1(hx)} ${r1(y + 16)} Z`} fill="#e3a45a" stroke="#e3a45a" strokeWidth={4} strokeLinejoin="round" />
            <path d={`M ${r1(hx - 13)} ${r1(y - 28)} L ${r1(hx + 7)} ${r1(y - 6)} M ${r1(hx + 13)} ${r1(y - 28)} L ${r1(hx - 7)} ${r1(y - 6)}`} stroke="#c4843e" strokeWidth={3} strokeLinecap="round" />
            <circle cx={r1(hx)} cy={r1(y - 52)} r={23} fill="#ff9ec7" />
            <circle cx={r1(hx - 7)} cy={r1(y - 79)} r={18} fill="#ffe08a" />
            <circle cx={r1(hx - 13)} cy={r1(y - 85)} r={6} fill="rgba(255,255,255,.6)" />
            <circle cx={r1(hx + 11)} cy={r1(y - 38)} r={5} fill="#ff9ec7" />
            {puno}
          </g>
        );
      case 'saco':
        return (
          <g key={`mano${lado}`}>
            <g transform={`translate(${r1(hx + lado * 60)} ${r1(y - 14)}) rotate(${r1(-lado * 14 + Math.sin(f / 5) * 4 * P.anda)})`}>
              <path d="M -70 -60 Q -110 70 -40 92 L 40 92 Q 110 70 70 -60 Z" fill="#b8924e" transform="translate(0 10)" />
              <path d="M -70 -60 Q -110 70 -40 92 L 40 92 Q 110 70 70 -60 Z" fill="#d8b36a" />
              <path d="M -40 -60 L -52 -96 L 52 -96 L 40 -60 Z" fill="#c29a4e" />
              <rect x={-46} y={-72} width={92} height={18} rx={7} fill="#8a5a1d" />
              <path d="M -56 -40 Q -74 10 -60 50" stroke="rgba(255,255,255,.3)" strokeWidth={8} fill="none" strokeLinecap="round" />
            </g>
            {puno}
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

  // ─────────── piernas: pantalón ancho beige y zapatillas de lona mostaza ───────────
  const zapatilla = (x: number, y: number, lado: number) => (
    <g transform={`translate(${r1(x)} ${r1(y + 8)}) scale(${lado} 1)`}>
      <path d="M -30 14 Q -34 -16 -4 -19 Q 26 -21 42 2 Q 46 16 34 20 L -26 20 Q -34 20 -30 14 Z" fill={LONA_S} transform="translate(0 6)" />
      <path d="M -30 14 Q -34 -16 -4 -19 Q 26 -21 42 2 Q 46 16 34 20 L -26 20 Q -34 20 -30 14 Z" fill={LONA} />
      {/* la puntera de goma blanca */}
      <path d="M 18 -6 Q 40 -4 44 10 L 44 16 L 16 16 Q 10 4 18 -6 Z" fill={SUELA} />
      <rect x={-34} y={11} width={82} height={14} rx={7} fill={SUELA} />
      <path d="M -30 18 L 44 18" stroke={SUELA_S} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M -28 12 L 40 12" stroke={LONA_S} strokeWidth={2} strokeLinecap="round" strokeDasharray="3 4" opacity={0.6} />
      {/* los cordones blancos y los ojales */}
      <path d="M -6 -14 L 8 -7 M 2 -17 L 15 -9 M -14 -10 L -2 -4" stroke="#fffdf5" strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={-12} cy={-6} r={3.6} fill="rgba(255,255,255,.75)" />
    </g>
  );
  const pierna = (lado: 1 | -1) => {
    const hx = lado * 42;
    if (P.sentado) {
      const sw = Math.sin(f / 7 + (lado > 0 ? 0 : Math.PI) + r * 3) * P.balancea;
      const kx = lado * 62;
      const ky = hipY + 36;
      const px = lado * 62 + sw * 14;
      const py = -30 - Math.max(0, sw) * 12;
      return (
        <g key={`pierna${lado}`}>
          {zapatilla(px, py, lado)}
          <path d={`M ${kx - 30} ${ky} L ${r1(px - 40)} ${r1(py - 6)} L ${r1(px + 40)} ${r1(py - 6)} L ${kx + 30} ${ky} Z`} fill={BEIGE_S} stroke={BEIGE_S} strokeWidth={10} strokeLinejoin="round" transform="translate(0 6)" />
          <path d={`M ${kx - 30} ${ky} L ${r1(px - 40)} ${r1(py - 6)} L ${r1(px + 40)} ${r1(py - 6)} L ${kx + 30} ${ky} Z`} fill={BEIGE} stroke={BEIGE} strokeWidth={10} strokeLinejoin="round" />
          <path d={`M ${r1(px - 42)} ${r1(py - 14)} L ${r1(px + 42)} ${r1(py - 14)}`} stroke={BEIGE_S} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
          <line x1={hx} y1={hipY} x2={kx} y2={ky} stroke={BEIGE} strokeWidth={70} strokeLinecap="round" />
          <circle cx={kx + lado * 6} cy={ky - 6} r={12} fill="rgba(255,255,255,.18)" />
        </g>
      );
    }
    const alza = (lado < 0 ? alzaI : alzaD) + (lado < 0 ? G.pieI : G.pieD);
    const pieX = lado < 0 ? G.pieIx : G.pieDx;
    const {ex, ey, hx: fxp, hy: fyp} = ik(hx, hipY - bote, lado * 46 + pieX, -30 - alza, 149, 149, lado, 0);
    const L = Math.hypot(fxp - ex, fyp - ey) || 1;
    const nx = -(fyp - ey) / L;
    const ny = (fxp - ex) / L;
    // la pernera se ensancha de la rodilla al bajo
    const bajo = [fxp - (fxp - ex) / L * 2, fyp - 4];
    const pernera = `M ${r1(ex + nx * 29)} ${r1(ey + ny * 29)} L ${r1(bajo[0] + nx * 40)} ${r1(bajo[1] + ny * 6)} L ${r1(bajo[0] - nx * 40)} ${r1(bajo[1] - ny * 6)} L ${r1(ex - nx * 29)} ${r1(ey - ny * 29)} Z`;
    const d = `M ${hx} ${r1(hipY - bote)} L ${r1(ex)} ${r1(ey)}`;
    return (
      <g key={`pierna${lado}`}>
        {zapatilla(fxp, fyp, lado)}
        <path d={pernera} fill={BEIGE_S} stroke={BEIGE_S} strokeWidth={10} strokeLinejoin="round" transform="translate(0 6)" />
        <path d={d} stroke={BEIGE_S} strokeWidth={64} fill="none" strokeLinecap="round" />
        <path d={pernera} fill={BEIGE} stroke={BEIGE} strokeWidth={10} strokeLinejoin="round" />
        <path d={`M ${hx + lado * 2} ${r1(hipY - bote)} L ${r1(ex + lado * 2)} ${r1(ey)}`} stroke={BEIGE} strokeWidth={58} fill="none" strokeLinecap="round" />
        {/* la raya del pantalón, el brillo y el dobladillo */}
        <path d={`M ${r1(hx - lado * 8)} ${r1(hipY - bote + 20)} L ${r1(ex - lado * 6)} ${r1(ey)} L ${r1(bajo[0] - lado * 4)} ${r1(bajo[1] - 12)}`} stroke={BEIGE_S} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
        <path d={`M ${r1(ex - lado * 18)} ${r1(ey - 40)} L ${r1(ex - lado * 16)} ${r1(ey + 10)}`} stroke={BEIGE_C} strokeWidth={12} strokeLinecap="round" opacity={0.6} />
        <path d={`M ${r1(bajo[0] - 40)} ${r1(bajo[1] - 12)} L ${r1(bajo[0] + 40)} ${r1(bajo[1] - 12)}`} stroke={BEIGE_S} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>
    );
  };

  // ─────────── el pelo (coordenadas de la cara) ───────────
  const gradPelo = id('pelo');

  /** La coleta alta: sale de la pinza, sube en arco y cae a un lado, con latigazo e inercia. */
  const cola = () => {
    const up = G.colaArriba;
    const p1 = [mix(COLA.p1[0], COLA_ARRIBA.p1[0], up), mix(COLA.p1[1], COLA_ARRIBA.p1[1], up)];
    const p2 = [mix(COLA.p2[0], COLA_ARRIBA.p2[0], up), mix(COLA.p2[1], COLA_ARRIBA.p2[1], up)];
    const p3 = [mix(COLA.p3[0], COLA_ARRIBA.p3[0], up), mix(COLA.p3[1], COLA_ARRIBA.p3[1], up)];
    const ox = peloX * 1.3;
    const oy = peloY;
    const P0 = COLA.p0;
    const ang = ((G.latigo + V.mece * 3 + Math.sin(f / 19 + r * 3) * 2) * Math.PI) / 180;
    const gira = (pt: number[], peso: number) => {
      const a = ang * peso;
      const dx = pt[0] - P0[0];
      const dy = pt[1] - P0[1];
      return [P0[0] + dx * Math.cos(a) - dy * Math.sin(a), P0[1] + dx * Math.sin(a) + dy * Math.cos(a)];
    };
    const q1 = gira([p1[0] + ox * 0.25, p1[1] + oy * 0.25], 0.6);
    const q2 = gira([p2[0] + ox * 0.8, p2[1] + oy * 0.7], 0.9);
    const q3 = gira([p3[0] + ox * 1.4, p3[1] + oy * 1.1], 1);
    const N = 18;
    const pts = Array.from({length: N}, (_, i) => cubica(P0, q1, q2, q3, i / (N - 1)));
    const izq: number[][] = [];
    const der: number[][] = [];
    for (let i = 0; i < N; i++) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(N - 1, i + 1)];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const L = Math.hypot(dx, dy) || 1;
      const w = (anchoCola(i / (N - 1)) * (1 - up * 0.15)) / 2;
      izq.push([pts[i][0] - (dy / L) * w, pts[i][1] + (dx / L) * w]);
      der.push([pts[i][0] + (dy / L) * w, pts[i][1] - (dx / L) * w]);
    }
    const contorno = suave([...izq, ...[...der].reverse()]);
    const hebra = (o: number, t0: number, t1: number) => {
      const sel = pts.slice(Math.round(t0 * (N - 1)), Math.round(t1 * (N - 1)) + 1);
      return `M ${sel
        .map((pt, j) => {
          const i = Math.round(t0 * (N - 1)) + j;
          const a = pts[Math.max(0, i - 1)];
          const b = pts[Math.min(N - 1, i + 1)];
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          const w = (anchoCola(i / (N - 1)) / 2) * o;
          return `${r1(pt[0] - ((b[1] - a[1]) / L) * w)} ${r1(pt[1] + ((b[0] - a[0]) / L) * w)}`;
        })
        .join(' L ')}`;
    };
    return (
      <g key="cola">
        <path d={contorno} fill={PELO_O} transform="translate(0 9)" />
        <path d={contorno} fill={`url(#${gradPelo})`} />
        <path d={hebra(-0.45, 0.12, 0.85)} stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
        <path d={hebra(0.2, 0.08, 0.92)} stroke={PELO_S} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
        <path d={hebra(0.6, 0.15, 0.8)} stroke={PELO_O} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
        <path d={hebra(-0.15, 0.14, 0.5)} stroke={PELO_B} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
      </g>
    );
  };

  /** La masa de detrás: pelo tirante hacia la coleta, pegado a la cabeza. */
  const peloAtras = () => {
    const masa = 'M -90 4 C -98 -84 -58 -128 0 -130 C 58 -128 98 -84 90 4 C 88 22 84 30 78 34 L -78 34 C -84 30 -88 22 -90 4 Z';
    return (
      <g key="peloAtras">
        {cola()}
        <path d={masa} fill={PELO_O} transform="translate(0 8)" />
        <path d={masa} fill={`url(#${gradPelo})`} />
      </g>
    );
  };

  /** El casquete tirante, el flequillo de lado, los mechones sueltos y la pinza amarilla. */
  const peloDelante = () => {
    const casquete = 'M -90 -2 C -98 -84 -58 -128 0 -130 C 58 -128 98 -84 90 -2 C 86 -36 80 -58 64 -70 C 30 -80 -30 -80 -64 -70 C -80 -58 -86 -36 -90 -2 Z';
    const abre = G.mechones;
    const sw = peloX * 0.5;
    return (
      <g key="peloDelante">
        {/* sombra del pelo sobre la frente */}
        <path d="M -62 -64 C -30 -72 30 -72 62 -64" stroke={PIEL_S} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
        {/* los mechones sueltos junto a la cara, con inercia */}
        {[-1, 1].map((l) => {
          const tipY = (l < 0 ? 48 : 18) - abre * 24;
          const d = mechonD(l * 72, -82, l * (90 + abre * 24) + sw * 0.6, -26, l * (80 + abre * 40) + sw * 1.2, tipY, 18);
          return (
            <g key={`suelto${l}`}>
              <path d={d} fill={PELO_O} transform="translate(0 5)" />
              <path d={d} fill={PELO_M} />
            </g>
          );
        })}
        <path d={casquete} fill={PELO_O} transform="translate(0 7)" />
        <path d={casquete} fill={`url(#${gradPelo})`} />
        {/* el peinado tirante: líneas que suben hacia la coleta */}
        <path d="M -60 -78 Q -46 -112 -10 -126" stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d="M -24 -82 Q -12 -110 6 -128" stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.55} />
        <path d="M 44 -80 Q 44 -110 22 -128" stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d="M -80 -50 Q -70 -104 -26 -122" stroke="rgba(255,255,255,.26)" strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* el pelo encrespado del agobio */}
        {G.encrespa > 0.02 &&
          Array.from({length: 9}, (_, i) => {
            const a = -Math.PI * (0.08 + (i / 8) * 0.84);
            const x0 = Math.cos(a) * 88;
            const y0 = Math.sin(a) * 120 - 8;
            const L = (14 + (i % 3) * 8) * G.encrespa;
            const t = Math.sin(f * 0.9 + i) * 6;
            return <path key={`pelusa${i}`} d={`M ${r1(x0)} ${r1(y0)} q ${r1(Math.cos(a) * L * 0.5 + t)} ${r1(Math.sin(a) * L * 0.5)} ${r1(Math.cos(a) * L)} ${r1(Math.sin(a) * L - 4)}`} stroke={PELO_M} strokeWidth={5} fill="none" strokeLinecap="round" />;
          })}
        {/* el flequillo de lado */}
        <path d={mechonD(62, -100, 6, -98, -64 + sw * 0.5, -48, 50)} fill={PELO_O} transform="translate(0 6)" />
        <path d={mechonD(62, -100, 6, -98, -64 + sw * 0.5, -48, 50)} fill={PELO} />
        <path d={mechonD(34, -110, -14, -100, -78 + sw * 0.4, -66, 32)} fill={PELO_M} />
        <path d={mechonD(78, -86, 70, -66, 58 + sw * 0.3, -50, 20)} fill={PELO} />
        <path d={`M 40 -98 Q 0 -96 ${r1(-50 + sw * 0.5)} -60`} stroke={PELO_C} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d={`M 30 -106 Q 0 -104 -30 -88`} stroke="rgba(255,255,255,.3)" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** La pinza amarilla que sujeta la coleta (coordenadas de la cara). */
  const pinzaSvg = () => {
    const [x, y] = COLA.p0;
    const giro = -14 + G.latigo * 0.25;
    return (
      <g key="pinza" transform={`translate(${x} ${y - 6}) rotate(${r1(giro)})`}>
        {[-14, -4, 6, 16].map((dx, i) => (
          <rect key={`dienteA${i}`} x={dx - 4} y={-24} width={8} height={18} rx={4} fill={PINZA_S} />
        ))}
        <rect x={-26} y={-10} width={52} height={22} rx={11} fill={PINZA_S} transform="translate(0 4)" />
        <rect x={-26} y={-12} width={52} height={22} rx={11} fill={PINZA} />
        {[-14, -4, 6, 16].map((dx, i) => (
          <rect key={`dienteB${i}`} x={dx - 4} y={4} width={8} height={16} rx={4} fill={PINZA} />
        ))}
        <path d="M -18 -6 L 8 -6" stroke="rgba(255,255,255,.6)" strokeWidth={4} strokeLinecap="round" />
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
    return (
      <g key={`ojo${lado}`}>
        {debajo(cx, cy, rx, ry, y0, '#fff')}
        {debajo(ix, iy, ri, ri, y0, IRIS)}
        {debajo(ix, iy + 3, ri * 0.62, ri * 0.5, y0, IRIS_C)}
        {debajo(ix, iy, ri / 2, ri / 2, y0, TINTA)}
        {iy - 4.5 > y0 + 3.2 && <circle cx={r1(ix + 4)} cy={r1(iy - 4)} r={3.2} fill="#fff" />}
        {iy + 4 > y0 + 1.6 && <circle cx={r1(ix - 3.6)} cy={r1(iy + 3.6)} r={1.6} fill="rgba(255,255,255,.75)" />}
        {parpado > 0.08 ? (
          media > 0 && <line x1={r1(cx - media)} y1={r1(y0)} x2={r1(cx + media)} y2={r1(y0)} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        ) : (
          <path d={`M ${r1(cx - rx)} ${r1(cy)} A ${rx} ${ry} 0 0 1 ${r1(cx + rx)} ${r1(cy)}`} stroke={TINTA} strokeWidth={5} fill="none" strokeLinecap="round" />
        )}
        {/* dos pestañas en el rabillo */}
        <path d={`M ${r1(cx + lado * rx * 0.8)} ${r1(yP)} L ${r1(cx + lado * (rx + 6))} ${r1(yP - 6)}`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />
        <path d={`M ${r1(cx + lado * rx * 0.45)} ${r1(yP - (y0 > cy - ry * 0.55 ? 0 : ry * 0.28))} L ${r1(cx + lado * (rx * 0.55 + 3))} ${r1(yP - (y0 > cy - ry * 0.55 ? 0 : ry * 0.28) - 7)}`} stroke={TINTA} strokeWidth={3.5} strokeLinecap="round" />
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
        // media sonrisa de «me lo sé»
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
  const texto = (txt: string, x: number, y: number, tam: number, color: string, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) scale(${esp} 1)`}>
      <text x={0} y={tam * 0.35} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={tam} fill={color}>{txt}</text>
    </g>
  );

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
          {gota(76, -52 + ((f % 50) / 50) * 16, 0.95 * cl(0.5 + P.sudor * 0.5), 'sudor1')}
          {P.sudor > 0.5 && gota(-78, -24 + (((f + 23) % 50) / 50) * 12, 0.7, 'sudor2')}
        </g>
      )}
      {G.humo > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1, 2].map((i) => {
            const u = ((f + i * 8 + (l > 0 ? 4 : 0)) % 24) / 24;
            const x = l * (110 + u * 30 + Math.sin(u * 7 + i) * 6);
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
    </g>
  );

  /** Las orejas con sus pendientes de botón mostaza (coordenadas de la cara). */
  const oreja = (l: number) => (
    <g key={`oreja${l}`}>
      <ellipse cx={l * 84} cy={12} rx={13} ry={19} fill={PIEL_S} transform="translate(0 4)" />
      <ellipse cx={l * 84} cy={12} rx={13} ry={19} fill={PIEL} />
      <ellipse cx={l * 86} cy={12} rx={6} ry={10} fill={PIEL_S} />
      <circle cx={l * 86} cy={30} r={5.5} fill={oscurece(MOSTAZA, 0.75)} />
      <circle cx={l * 86} cy={29} r={5} fill={MOSTAZA} />
      <circle cx={l * 85 - 1.5} cy={27.5} r={1.6} fill="rgba(255,255,255,.8)" />
    </g>
  );

  /** La lista de tareas de «lista» (px del dibujo): tres casillas donde toca el boli. */
  const listaSvg = () => {
    const v = G.lista;
    if (v < 0.01) return null;
    const pop = reboteC(cl(v));
    const brilla = v > 1.01 ? (v - 1) / 0.1 : 0;
    return (
      <g key="lista" transform={`translate(245 -690) scale(${r1(pop * 100) / 100}) rotate(3) translate(-245 690)`}>
        {brilla > 0 && <rect x={120} y={-830} width={250} height={280} rx={30} fill="#fff6c8" opacity={op(brilla * 0.5)} />}
        <rect x={130} y={-800} width={220} height={236} rx={18} fill="#c9a640" transform="translate(0 8)" />
        <rect x={130} y={-800} width={220} height={236} rx={18} fill="#ffe45c" />
        <path d="M 130 -782 L 350 -782" stroke="#ffd23f" strokeWidth={6} />
        <rect x={210} y={-814} width={60} height={22} rx={8} fill="#ff8fc8" />
        {CASILLAS.map(([cx, cy], i) => (
          <g key={`casilla${i}`}>
            <rect x={cx - 16} y={cy - 16} width={32} height={32} rx={8} fill="#fffdf5" />
            <rect x={cx - 16} y={cy - 16} width={32} height={32} rx={8} fill="none" stroke="#c9a640" strokeWidth={3.5} />
            <path d={`M 188 ${cy - 6} L ${300 - i * 20} ${cy - 6} M 188 ${cy + 8} L ${270 - i * 14} ${cy + 8}`} stroke="#b08a2a" strokeWidth={4.5} strokeLinecap="round" opacity={0.6} />
            {G.ticks > i && (
              <g transform={`translate(${cx} ${cy}) scale(${r1(cl(1.3 - (G.kg - [30, 42, 54][i]) * 0.05, 1, 1.3) * 100) / 100})`}>
                <path d="M -12 0 L -3 10 L 16 -14" stroke={oscurece(VERDE_OK, 0.6)} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 3)" />
                <path d="M -12 0 L -3 10 L 16 -14" stroke="#14b878" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {G.ticks > i && <path d={`M 186 ${cy + 1} L ${304 - i * 20} ${cy + 1}`} stroke="#14b878" strokeWidth={4} strokeLinecap="round" opacity={0.8} />}
          </g>
        ))}
        <path d="M 144 -770 Q 140 -700 146 -620" stroke="rgba(255,255,255,.5)" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** Los efectos sueltos (px del dibujo, las mismas coordenadas que las manos). */
  const efectos = () => {
    const bocaX = fx * CAB;
    const bocaY = caraY + 50 * CAB;
    const cimaY = caraY - 112 * CAB;
    const bd = brazos[1];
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
        {/* las gafas volando o en la mano */}
        {G.gafas > 1.5 && (
          <g key="gafasVuelan" transform={`translate(${r1(G.gfX)} ${r1(G.gfY)}) rotate(${r1(G.gfR)}) scale(${CAB})`}>
            {gafasSvg(true, 0, 0, 'gafasV')}
          </g>
        )}
        {G.gafas > 0.5 && G.gafas < 1.5 && (
          <g key="gafasMano" transform={`translate(${r1(bd.hx - 6)} ${r1(bd.hy - 30)}) rotate(-8) scale(${r1(CAB * 0.95 * 100) / 100})`}>
            {gafasSvg(true, 0, 0, 'gafasM')}
          </g>
        )}
        {G.resopla > 0.001 && G.resopla < 1 &&
          [0, 1, 2].map((i) => {
            const u = cl(G.resopla * 1.3 - i * 0.12);
            const arriba = enGag('posits');
            const x = bocaX + (arriba ? 6 + i * 6 : 24 + u * (70 + i * 34));
            const y = bocaY + 6 - u * (arriba ? 90 + i * 40 : 20 + i * 22);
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
            return nota(l * (150 + u * 70) + Math.sin(u * 9 + i) * 12, caraY - 40 - u * 190, Math.sin(u * 8 + i) * 16, 0.8 + 0.4 * Math.sin(Math.PI * u), COLORES[i % 4], G.notas * Math.min(1, Math.sin(Math.PI * u) * 2.2), `nota${i}`);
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
                {gota(l * (120 + u * 110), caraY - 80 - Math.sin(u * Math.PI) * 70 + u * 60, 0.7, `saltaG${i}`)}
              </g>
            );
          })}
        {G.lineas > 0.01 &&
          [-1, 1].map((l) =>
            [0, 1].map((i) => (
              <path key={`raya${l}${i}`} d={`M ${l * (160 + i * 26)} ${r1(caraY - 50 + i * 14)} Q ${l * (176 + i * 26)} ${r1(caraY + 10)} ${l * (160 + i * 26)} ${r1(caraY + 70 - i * 14)}`}
                stroke="#fff" strokeWidth={7 - i * 2} fill="none" strokeLinecap="round" opacity={op(G.lineas * (0.8 - i * 0.25))} />
            )),
          )}
        {G.zzz > 0.01 &&
          [0, 1, 2].map((i) => {
            const u = ((f + i * 12) % 36) / 36;
            const t = 9 + i * 4 + u * 6;
            const x = 130 + i * 30 + u * 40;
            const y = cimaY + 40 - i * 34 - u * 60;
            return (
              <path key={`zeta${i}`} d={`M ${r1(x - t)} ${r1(y - t)} L ${r1(x + t)} ${r1(y - t)} L ${r1(x - t)} ${r1(y + t)} L ${r1(x + t)} ${r1(y + t)}`}
                stroke={i % 2 ? '#c9bff2' : '#ffffff'} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={op(G.zzz * Math.sin(Math.PI * u))} />
            );
          })}
        {/* agobio: folios de examen y pósits le dan vueltas a la cabeza */}
        {G.orbita > 0.01 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const a = f * 0.13 + (i / 6) * Math.PI * 2;
            const x = Math.cos(a) * 215 * G.orbita;
            const y = caraY - 160 + Math.sin(a) * 50 - Math.sin(f / 6 + i) * 10;
            const delante = Math.sin(a) > 0;
            const rot = Math.sin(a * 1.3 + i) * 20;
            const txt = ['10', '?', 'π', '!', 'x²', '?'][i];
            return (
              <g key={`orbita${i}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${delante ? 1 : 0.8})`} opacity={op(G.orbita * 1.5)}>
                {i % 2 === 0 ? (
                  <g>
                    <rect x={-26} y={-32} width={52} height={66} rx={7} fill="#c9bff2" transform="translate(0 5)" />
                    <rect x={-26} y={-32} width={52} height={66} rx={7} fill="#fffdf5" />
                    <path d="M -16 -16 L 14 -16 M -16 -4 L 8 -4 M -16 8 L 12 8" stroke="#b9b0e6" strokeWidth={3.5} strokeLinecap="round" />
                    <circle cx={10} cy={18} r={13} fill="none" stroke="#ff4d5e" strokeWidth={3.5} />
                    {texto(txt, 10, 18, 15, '#ff4d5e', `orbitaT${i}`)}
                  </g>
                ) : (
                  <g>
                    {positSvg(0, 0, 0, 1.25, COLORES_POSIT[i % 6], `orbitaP${i}`)}
                    {texto(txt, -2, -2, 26, TINTA, `orbitaPT${i}`)}
                  </g>
                )}
              </g>
            );
          })}
        {/* «posits»: el remolino de pósits que sale de la carpeta */}
        {G.remolino > 0.5 &&
          Array.from({length: 10}, (_, i) => {
            const u = cl((kg - 8 - i * 1.4) / 54);
            if (u <= 0) return null;
            const e2 = 1 - (1 - cl(u * 1.6)) ** 3;
            const a = i * ((Math.PI * 2) / 10) + u * 7.5;
            const R = 40 + 230 * e2;
            const caida = Math.max(0, u - 0.72) ** 2 * 2600;
            const x = mix(carpetaC[0], 0, e2) + Math.cos(a) * R;
            const y = mix(carpetaC[1], -650, e2) + Math.sin(a) * R * 0.45 - 170 * Math.sin(Math.PI * Math.min(1, u * 1.2)) + caida;
            const opac = u < 0.9 ? 1 : (1 - u) / 0.1;
            return positSvg(x, y, a * 57 + i * 37, 1.15 + 0.25 * Math.sin(Math.PI * u), COLORES_POSIT[i % 6], `vuela${i}`, opac);
          })}
        {/* la lista de tareas */}
        {listaSvg()}
        {G.confeti > 0.001 && G.confeti < 1 &&
          Array.from({length: 18}, (_, i) => {
            const u = G.confeti;
            const a = (i / 18) * Math.PI * 2 + (i % 3) * 0.3;
            const v = 220 + (i % 4) * 60;
            const x = 245 + Math.cos(a) * v * u;
            const y = -690 + Math.sin(a) * v * u * 0.8 + u * u * 420;
            return <rect key={`confeti${i}`} x={r1(x - 7)} y={r1(y - 4)} width={14} height={8} rx={3} fill={COLORES[i % 6]} transform={`rotate(${r1(u * 720 + i * 40)} ${r1(x)} ${r1(y)})`} opacity={op((1 - u) * 1.4)} />;
          })}
        {/* «respira»: los números suben en burbujas al contar */}
        {G.numeros > 0.5 &&
          [14, 24, 34, 44].map((t, i) => {
            const u = (kg - t) / 24;
            if (u <= 0 || u >= 1) return null;
            const x = bd.hx + 70 + i * 12 + Math.sin(u * 6 + i) * 10;
            const y = bd.hy - 110 - u * 150;
            const sc = u < 0.15 ? reboteC(u / 0.15) : 1;
            return (
              <g key={`num${i}`} transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(sc * 100) / 100})`} opacity={op(u > 0.7 ? (1 - u) / 0.3 : 1)}>
                <circle cx={0} cy={5} r={32} fill={SALVIA_S} />
                <circle cx={0} cy={0} r={32} fill={SALVIA} />
                <ellipse cx={-12} cy={-14} rx={9} ry={5} fill="rgba(255,255,255,.55)" />
                {texto(String(i + 1), 0, 0, 40, '#ffffff', `numT${i}`)}
              </g>
            );
          })}
        {G.hojas > 0.001 && G.hojas < 1 &&
          Array.from({length: 7}, (_, i) => {
            const u = cl(G.hojas * 1.2 - i * 0.04);
            const l = i % 2 ? 1 : -1;
            const x = l * (90 + u * (180 + i * 18)) + Math.sin(u * 8 + i) * 16;
            const y = caraY + 20 - u * (120 + (i % 3) * 50) + Math.sin(u * 5) * 20;
            return (
              <g key={`hoja${i}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(u * 300 * l + i * 50)})`} opacity={op(Math.sin(Math.PI * u) * 1.3)}>
                <path d="M 0 -16 Q 12 -4 0 16 Q -12 -4 0 -16 Z" fill={SALVIA_S} transform="translate(0 3)" />
                <path d="M 0 -16 Q 12 -4 0 16 Q -12 -4 0 -16 Z" fill="#a9e6b6" />
                <path d="M 0 -12 L 0 12" stroke={SALVIA_S} strokeWidth={2} strokeLinecap="round" />
              </g>
            );
          })}
      </g>
    );
  };

  /** Lo que va por detrás de todo: el halo de calma de «respira». */
  const efDetras = () => {
    if (G.aura < 0.01 && G.anillos <= 0) return null;
    return (
      <g key="efDetras">
        {G.aura > 0.01 && <circle cx={0} cy={-460} r={330} fill={SALVIA} opacity={op(0.14 * G.aura)} />}
        {G.aura > 0.01 && <circle cx={0} cy={-460} r={230} fill="#c8f5d4" opacity={op(0.12 * G.aura)} />}
        {G.anillos > 0.001 && G.anillos < 1 &&
          [0, 1, 2].map((i) => {
            const u = cl(G.anillos * 1.4 - i * 0.2);
            if (u <= 0 || u >= 1) return null;
            return <ellipse key={`anillo${i}`} cx={0} cy={-460} rx={r1(150 + u * 300)} ry={r1(150 + u * 300)} fill="none" stroke="#bff5cf" strokeWidth={r1(12 * (1 - u) + 2)} opacity={op((1 - u) * 0.8)} />;
          })}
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

  // ─────────── el cuerpo: camiseta verde salvia y chaqueta vaquera abierta con chapas ───────────
  const torso = `M -96 ${r1(hem)} C -100 ${r1(hem - 60)} -104 ${r1(sy + 100)} -104 ${r1(sy + 44)} Q -102 ${r1(sy + 4)} -62 ${r1(sy - 6)} L 62 ${r1(sy - 6)} Q 102 ${r1(sy + 4)} 104 ${r1(sy + 44)} C 104 ${r1(sy + 100)} 100 ${r1(hem - 60)} 96 ${r1(hem)} Q 0 ${r1(hem + 10)} -96 ${r1(hem)} Z`;
  const panel = (l: number) =>
    `M ${l * 60} ${r1(sy - 6)} Q ${l * 102} ${r1(sy + 4)} ${l * 104} ${r1(sy + 44)} C ${l * 104} ${r1(sy + 100)} ${l * 100} ${r1(hem - 60)} ${l * 96} ${r1(hem)} Q ${l * 60} ${r1(hem + 7)} ${l * 28} ${r1(hem + 5)} L ${l * 26} ${r1(sy + 72)} Q ${l * 30} ${r1(sy + 30)} ${l * 38} ${r1(sy - 2)} Z`;
  const solapa = (l: number) => `M ${l * 22} ${r1(sy - 14)} Q ${l * 50} ${r1(sy - 20)} ${l * 72} ${r1(sy - 6)} L ${l * 46} ${r1(sy + 48)} Q ${l * 34} ${r1(sy + 20)} ${l * 22} ${r1(sy - 14)} Z`;
  /** Una chapa redonda con su dibujo (px del dibujo). */
  const chapa = (x: number, y: number, rr: number, fondo: string, dibujo: React.ReactNode, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)})`}>
      <circle cx={0} cy={3} r={rr} fill={oscurece(fondo, 0.7)} />
      <circle cx={0} cy={0} r={rr} fill={fondo} />
      {dibujo}
      <path d={`M ${r1(-rr * 0.6)} ${r1(-rr * 0.3)} Q ${r1(-rr * 0.5)} ${r1(-rr * 0.7)} ${r1(-rr * 0.1)} ${r1(-rr * 0.75)}`} stroke="rgba(255,255,255,.7)" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </g>
  );
  const x0 = q.x + G.dx * sE * esp;
  const y0 = q.y - q.salto - G.salto * sE;
  const conGafas = !P.sinGafas && G.gafas < 0.5;
  const gx = fx * 0.9;
  const gy = fy * 0.7 + G.gafasY;

  return (
    <g transform={`translate(${r1(x0)} ${r1(y0)}) scale(${r1(esp * sE * sqX * 1000) / 1000} ${r1(sE * sqY * 1000) / 1000})`}>
      <defs>
        <linearGradient id={gradPelo} gradientUnits="userSpaceOnUse" x1={0} y1={-140} x2={0} y2={40}>
          <stop offset="0%" stopColor={PELO_C} />
          <stop offset="40%" stopColor={PELO} />
          <stop offset="100%" stopColor={PELO_M} />
        </linearGradient>
      </defs>
      {efDetras()}
      <ellipse cx={0} cy={4} rx={r1(120 - (q.salto / sE + G.salto) * 0.35)} ry={18} fill="rgba(0,0,0,.22)" />
      {pierna(-1)}
      {pierna(1)}
      <g transform={`translate(0 ${r1(-bote)}) rotate(${r1(P.inclina)} 0 ${hipY})`}>
        {/* la camiseta verde salvia */}
        <path d={torso} fill={SALVIA_S} transform="translate(0 12)" />
        <path d={torso} fill={SALVIA} />
        <path d={`M -20 ${r1(sy + 40)} Q -24 ${r1(sy + 120)} -18 ${r1(hem - 10)}`} stroke={SALVIA_S} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
        {/* la chaqueta vaquera: dos delanteros con pespunte mostaza, bolsillos de solapa y cinturilla */}
        {[-1, 1].map((l) => (
          <g key={`delantero${l}`}>
            <path d={panel(l)} fill={VAQUERO_S} transform="translate(0 8)" />
            <path d={panel(l)} fill={VAQUERO} />
            <path d={`M ${l * 34} ${r1(sy + 70)} L ${l * 36} ${r1(hem - 2)}`} stroke={PESPUNTE} strokeWidth={2.6} strokeLinecap="round" strokeDasharray="5 6" opacity={0.9} />
            <path d={`M ${l * 70} ${r1(sy + 2)} Q ${l * 76} ${r1(sy + 60)} ${l * 70} ${r1(sy + 128)}`} stroke={PESPUNTE} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeDasharray="5 6" opacity={0.75} />
            {/* el bolsillo de pecho con su solapa y el botón */}
            <rect x={l * 62 - 24} y={r1(sy + 82)} width={48} height={40} rx={9} fill={VAQUERO_S} opacity={0.55} />
            <path d={`M ${l * 62 - 26} ${r1(sy + 74)} L ${l * 62 + 26} ${r1(sy + 74)} L ${l * 62 + 24} ${r1(sy + 92)} L ${l * 62} ${r1(sy + 102)} L ${l * 62 - 24} ${r1(sy + 92)} Z`} fill={VAQUERO_C} stroke={VAQUERO_C} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M ${l * 62 - 20} ${r1(sy + 80)} L ${l * 62 + 20} ${r1(sy + 80)}`} stroke={PESPUNTE} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="4 5" />
            <circle cx={l * 62} cy={r1(sy + 94)} r={5.5} fill={oscurece(MOSTAZA, 0.7)} />
            <circle cx={l * 62} cy={r1(sy + 93)} r={4.5} fill={MOSTAZA} />
            {/* la cinturilla */}
            <path d={`M ${l * 98} ${r1(hem - 26)} Q ${l * 60} ${r1(hem - 20)} ${l * 28} ${r1(hem - 22)}`} stroke={VAQUERO_O} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
            <path d={`M ${l * 94} ${r1(hem - 16)} Q ${l * 60} ${r1(hem - 10)} ${l * 32} ${r1(hem - 12)}`} stroke={PESPUNTE} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeDasharray="4 5" opacity={0.8} />
            <circle cx={l * 40} cy={r1(hem - 8)} r={5.5} fill={MOSTAZA} />
          </g>
        ))}
        <path d={`M -96 ${r1(sy + 30)} Q -84 ${r1(sy + 4)} -50 ${r1(sy)}`} stroke="rgba(255,255,255,.3)" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* cuello */}
        <rect x={-18} y={r1(cuello - 30)} width={36} height={r1(Math.max(0, sy - cuello + 34))} fill={PIEL} />
        <ellipse cx={0} cy={r1(cuello + 4)} rx={24} ry={10} fill={PIEL_S} opacity={0.8} />
        <path d={`M -30 ${r1(sy - 4)} Q 0 ${r1(sy + 20)} 30 ${r1(sy - 4)}`} stroke={SALVIA_S} strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* las solapas del cuello vaquero */}
        {[-1, 1].map((l) => (
          <g key={`solapa${l}`}>
            <path d={solapa(l)} fill={VAQUERO_O} transform="translate(0 5)" />
            <path d={solapa(l)} fill={VAQUERO_C} />
            <path d={`M ${l * 28} ${r1(sy - 8)} Q ${l * 50} ${r1(sy - 12)} ${l * 64} ${r1(sy - 2)}`} stroke={PESPUNTE} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeDasharray="4 5" opacity={0.9} />
          </g>
        ))}
        {/* las chapas: estrella, corazón y átomo a su izquierda; una hoja en la solapa */}
        {chapa(56, sy + 52, 13, PINZA, <path d={`M ${ESTRELLA5} Z`} fill="#ff8a3d" transform="scale(8)" />, 'chapaEstrella')}
        {chapa(86, sy + 60, 11, '#ff7ac6', <path d={CORAZON} fill="#fff" transform="scale(0.32)" />, 'chapaCorazon')}
        {chapa(66, sy + 146, 12, '#59e1ff', (
          <g>
            {[0, 60, 120].map((a) => <ellipse key={`atomo${a}`} cx={0} cy={0} rx={8} ry={3.2} fill="none" stroke={TINTA} strokeWidth={1.8} transform={`rotate(${a})`} />)}
            <circle cx={0} cy={0} r={2} fill={TINTA} />
          </g>
        ), 'chapaAtomo')}
        {chapa(-54, sy + 18, 10, '#fffdf5', <path d="M 0 -6 Q 6 0 0 6 Q -6 0 0 -6 Z" fill="#2ebd6a" transform="rotate(35)" />, 'chapaHoja')}
        {/* la cabeza */}
        <g transform={cabT}>
          {peloAtras()}
          {oreja(-1)}
          {oreja(1)}
          <path d={CARA_D} fill={PIEL_S} transform="translate(0 9)" />
          <path d={CARA_D} fill={PIEL} />
          <path d="M 52 -72 Q 92 -20 72 44 Q 54 82 16 96 Q 60 60 66 0 Q 68 -42 52 -72 Z" fill={PIEL_S} opacity={0.28} />
          {[-1, 1].map((l) => (
            <ellipse key={`mejilla${l}`} cx={r1(l * 50 + fx)} cy={r1(32 + fy * 0.5)} rx={r1(13 + G.mofletes * 9)} ry={r1(6.5 + G.mofletes * 6)} fill={MEJILLA} opacity={r1((0.24 + G.mofletes * 0.2) * 100) / 100} />
          ))}
          {G.mofletes > 0.05 && [-1, 1].map((l) => (
            <path key={`moflete${l}`} d={`M ${r1(l * 66 + fx)} ${r1(20 + fy * 0.5)} Q ${r1(l * (78 + G.mofletes * 6) + fx)} ${r1(44 + fy * 0.5)} ${r1(l * 58 + fx)} ${r1(66 + fy * 0.5)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={op(G.mofletes)} />
          ))}
          <circle cx={r1(-50 + fx)} cy={r1(18 + fy * 0.5)} r={2.6} fill={LUNAR} />
          {ojo(-1)}
          {ojo(1)}
          <path d={`M ${r1(fx * 1.2 - 4)} ${r1(16 + fy * 0.7)} Q ${r1(fx * 1.2 + 4)} ${r1(30 + fy * 0.7)} ${r1(fx * 1.2 + 10)} ${r1(23 + fy * 0.7)}`} stroke={PIEL_S} strokeWidth={5} fill="none" strokeLinecap="round" />
          <circle cx={r1(fx * 1.2)} cy={r1(18 + fy * 0.7)} r={2.6} fill="rgba(255,255,255,.5)" />
          {bocaSvg()}
          {conGafas && (
            <g key="gafasCara" transform={`translate(${r1(gx)} ${r1(gy)}) rotate(${r1(G.gafasR)})`}>
              {gafasSvg(true, G.opaca, G.destello, 'gafasC')}
            </g>
          )}
          {peloDelante()}
          {ceja(-1)}
          {ceja(1)}
          {pinzaSvg()}
          {/* el pósit pegado en la frente */}
          {(G.frente > 0.01 || (G.frenteV > 0.001 && G.frenteV < 1)) &&
            positSvg(-8 - G.frenteV * 40, -40 - G.frenteV * 260, -8 + G.frenteV * 220, 2.9 * (G.frente > 0.01 ? reboteC(cl(G.frente)) : 1), COLORES_POSIT[0], 'positFrente', G.frenteV > 0 ? 1 - G.frenteV : 1)}
          {G.carpeta > 1.5 && conCarpeta && carpetaCabeza()}
          {/* rayos y destello de «brillo» */}
          {G.rayos > 0.01 && (
            <g key="rayos" opacity={op(G.rayos)} transform={`translate(${r1(gx)} ${r1(gy)})`}>
              {[-1, 1].map((l) =>
                Array.from({length: 7}, (_, i) => {
                  const a = -Math.PI / 2 + (i - 3) * 0.42 + l * 0.9;
                  const r0 = 34;
                  const L = 40 + ((i + (l > 0 ? 1 : 0)) % 3) * 22 + Math.sin(f * 0.6 + i) * 6;
                  return <line key={`rayo${l}${i}`} x1={r1(l * GAF_X + Math.cos(a) * r0)} y1={r1(Math.sin(a) * r0)} x2={r1(l * GAF_X + Math.cos(a) * (r0 + L))} y2={r1(Math.sin(a) * (r0 + L))} stroke="#fff6c8" strokeWidth={5} strokeLinecap="round" />;
                }),
              )}
              {estrella4(GAF_X + 22, -22, 9 + 5 * Math.sin(f * 0.8), '#ffffff', 'brilloE1')}
              {estrella4(-GAF_X - 18, -18, 6 + 3 * Math.sin(f * 0.8 + 2), '#fff6c8', 'brilloE2')}
            </g>
          )}
          {efCara()}
        </g>
        {/* la carpeta en la mano izquierda, por detrás del brazo (lo abraza) */}
        {carpetaEnMano && carpetaSvg(carpetaC[0], carpetaC[1], -4 + G.cvR + Math.sin(fa) * 2 * P.anda, 1, 'carpetaMano')}
        {conCarpeta && G.carpeta > 0.5 && G.carpeta < 1.5 && carpetaSvg(G.cvX, G.cvY, G.cvR, G.cvS, 'carpetaVuela')}
        {/* brazos: el izquierdo y luego el derecho (que cruza por delante al abrazar) */}
        {brazos.map((b) => (
          <g key={`brazoMano${b.lado}`}>
            {brazoSvg(b)}
            {manoSvg(b)}
          </g>
        ))}
        {efectos()}
      </g>
      {efFijos()}
    </g>
  );
};
