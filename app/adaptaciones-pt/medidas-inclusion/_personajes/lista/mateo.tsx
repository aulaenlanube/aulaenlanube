/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Mateo: unos 30 años, tranquilo y observador, y le pierde el helado. Mismo esqueleto y
// medidas que el humano de serie (persona.tsx + rigs.tsx: IK de brazos y piernas,
// sentado, manos, claves y extras), dibujado a medida: pelo castaño corto bien peinado
// con raya al lado y un REMOLINO rebelde en la coronilla que sigue al cuerpo con retraso
// (un muelle amortiguado con lo que hizo la cabeza en los últimos fotogramas) y se
// levanta con los sustos; barba corta cuidada con bigote; ojos serenos de párpado
// relajado que parpadean despacio; sonrisa de medio lado. Jersey rosa de punto fino con
// el cuello y los puños de una camisa blanca asomando y un cucurucho bordado en el pecho;
// vaqueros azules con costuras naranjas, remaches y el bajo vuelto; calcetines de rayas;
// zapatillas amarillas de lona con puntera blanca; reloj de correa de cuero y una bolsa
// de tela al hombro (con una barra de pan asomando) que se bambolea.
// Coordenadas locales: pies en (0, 0), hombros en (±94, −522), cara en (0, −670).
import React from 'react';
import {random, useCurrentFrame} from '../remotion';
import {POSE_P, bocaHabla, oscurece, aclara, type Expresion, type Ficha, type Gesto, type PoseP, type PropsPersonaje} from '../nucleo';

export const FICHA: Ficha = {
  nombre: 'Mateo',
  alto: 834,
  ancho: 330,
  extras: {
    sentado: 'true: sentado (las piernas cuelgan; con balancea las columpia)',
    balancea: '0..1: columpia las piernas cuando está sentado',
    teclea: '0..1: teclea en el móvil (con manoDer: "movil")',
    manoIzq: 'abierta|puño|pulgar|saluda|movil|helado|dedo|saco',
    manoDer: 'ídem',
    mDx: 'px locales: dónde va la mano derecha (y mDy, mIx, mIy; hombros en ±94, −522; pies en 0, 0): la mano llega justo ahí, con el codo por IK',
    rasca: '0..1: se rasca la cabeza (con la mano izquierda en mIx, mIy)',
    asiente: '0..1: asiente',
    ondea: '0..1: agita la mano de saludar',
    rubor: '0..1: se sonroja (mejillas encendidas con rayitas)',
    sudor: '0..1: suda (gotas en las sienes)',
    cejas: 'número −1..1: sube o baja las cejas (encima de la expresión)',
    parpado: '0..1: cierra los párpados',
    boca: 'sonrisa|medio|abierta|risa|o|plana|mueca|lengua|habla|triste|dientes|silba|relame: fuerza una boca',
    ojos: 'normal|feliz|sorpresa|cerrados|apretados|espiral|guiño: fuerza unos ojos',
    gag: 'nombre de un gag de FICHA.gags para dispararlo',
  },
  gags: {
    // los comunes, a su manera: sin perder la calma
    estornudo: {descripcion: 'a… a… (el remolino se le va poniendo de punta) ¡ACHÍS!: rociada, bote atrás y el remolino da una vuelta entera como una hélice; se suena con el pañuelo de lunares y se aplasta el remolino, que vuelve a saltar', dur: 72, pico: 28},
    baile: {descripcion: 'groove tranquilo con los ojos cerrados: chasquea los dedos a un lado y a otro (chispitas en cada chasquido), hombros y cadera al ritmo y un moonwalk suave hacia atrás; acaba señalando al cielo con un guiño', dur: 84, pico: 34},
    aplauso: {descripcion: 'aplauso de golf, pequeñito y educado, asintiendo; se va animando y remata con tres palmadas enormes por encima de la cabeza que sueltan confeti', dur: 72, pico: 48},
    reverencia: {descripcion: 'mano al pecho y el otro brazo en abanico, reverencia profunda con los ojos cerrados (la bolsa se columpia y el remolino cae); se incorpora con guiño, el remolino rebota y se ajusta el cuello de la camisa', dur: 82, pico: 32},
    bostezo: {descripcion: 'se estira de puntillas con los puños arriba (el remolino también se estira) y bosteza enorme, con lagrimita; palmaditas en la boca y parpadeo lento de sueño', dur: 84, pico: 24},
    agobio: {descripcion: 'demasiada información: manos a la cabeza, ojos en espiral, sudor, humo por las orejas y el remolino girando como una hélice cada vez más rápido; se sacude de golpe, resopla y se ajusta el cuello como si nada', dur: 86, pico: 32},
    // los del humano de serie, reinventados
    movil: {descripcion: 'saca el móvil y apunta con calma, guiñando un ojo… ¡FLASH!: un fogonazo blanco lo ilumina todo; se hace visera con la mano entre lucecitas de deslumbrado y, sereno, mira la foto, que sale flotando del móvil (su helado) y vuelve a entrar', dur: 92, pico: 27},
    tropiezo: {descripcion: 'tropieza con nada y cae a cámara lenta, con estelas de lentitud… y se queda en un equilibrio imposible sobre un pie, inclinadísimo, la otra pierna al aire y cara de absoluta calma (ding: chispitas); se endereza igual de despacio sin despeinarse, salvo el remolino, que rebota, y se ajusta el cuello', dur: 96, pico: 46},
    idea: {descripcion: 'se acaricia la barba mirando arriba; una bombilla se enciende despacio y él asiente sereno… hasta que la bombilla revienta en FUEGOS ARTIFICIALES de colores que le cambian la luz de la cara, mientras él sigue impasible (solo el remolino se le pone de punta)', dur: 96, pico: 72},
    // los suyos
    helado: {descripcion: 'saca un cucurucho y le crecen tres bolas (menta, vainilla y fresa con cereza), ¡pop, pop, pop!; la de arriba se tambalea y se cae: él se lanza en plancha a cámara lenta, la caza con el cucurucho al vuelo a ras de suelo, aterriza tan tranquilo entre estrellitas y se relame', dur: 112, pico: 64},
    congelado: {descripcion: 'muerde el helado a lo bestia y se le congela el cerebro: se pone azul de la cabeza a los pies, escarcha, copos de nieve, un carámbano en la nariz y el remolino tieso; tirita castañeteando los dientes y se descongela de golpe en una nube de vapor', dur: 104, pico: 54},
    zen: {descripcion: 'da un saltito, cruza las piernas en el aire y flota meditando dentro de un aura dorada, con pétalos y hojas girando a su alrededor; abre UN ojo a cámara, levanta la ceja, lo vuelve a cerrar y baja suavemente', dur: 112, pico: 70},
  },
  muestras: {
    sentado: {extra: {sentado: true}},
    'sentado con el móvil': {extra: {sentado: true, balancea: 1, teclea: 1, manoDer: 'movil', mDx: 60, mDy: -450}, miraX: 0.2, miraY: 0.9},
    'teclea en el móvil': {extra: {teclea: 1, manoDer: 'movil', mDx: 72, mDy: -440}, miraX: 0.3, miraY: 0.9},
    'sentado con helado': {extra: {sentado: true, balancea: 1, manoDer: 'helado', mDx: 120, mDy: -500, boca: 'lengua'}, miraX: 0.5, miraY: -0.2},
    'con un saco': {extra: {manoDer: 'saco', mDx: 150, mDy: -330}, expresion: 'orgullo'},
    'manos a un punto': {extra: {mIx: -30, mIy: -560, manoIzq: 'abierta', mDx: 230, mDy: -640, manoDer: 'dedo'}, expresion: 'piensa', miraX: 0.8, miraY: -0.4},
    'se rasca la cabeza': {extra: {rasca: 1, mIx: -104, mIy: -738, manoIzq: 'abierta'}, expresion: 'duda', miraY: -0.6},
    'sonrojado y sudando': {extra: {rubor: 1, sudor: 1}, expresion: 'miedo'},
  },
};

// ─────────────────────────── paleta ───────────────────────────
const PIEL = '#e8a77e';
const PIEL_S = '#c9815a';
const NARIZ = '#e0936a';
const MEJILLA = '#ff8f8f';
const PELO = '#6a3312';
const PELO_S = oscurece(PELO, 0.7);
const PELO_B = '#a8602c';
const BARBA = '#7c4220';
const CEJA = '#4e230b';
const IRIS = '#6b3f1d';
const IRIS_S = '#3a2412';
const JERSEY = '#ff7ac6';
const JERSEY_S = '#d9539c';
const JERSEY_P = oscurece(JERSEY, 0.86);
const CAMISA = '#f7f4ff';
const CAMISA_S = '#cfc6ee';
const VAQUERO = '#3152b8';
const VAQUERO_S = '#22387f';
const VAQUERO_C = aclara(VAQUERO, 0.18);
const COSTURA = '#ff9a3c';
const REMACHE = '#ffc93c';
const CALCETIN_A = '#35d0c0';
const CALCETIN_B = '#fff4dc';
const ZAPA = '#ffd23f';
const ZAPA_S = oscurece(ZAPA, 0.78);
const PUNTERA = '#f7f4ff';
const SUELA = '#fff4dc';
const CUERO = '#a8612b';
const CUERO_S = oscurece(CUERO, 0.72);
const ORO = '#ffc93c';
const LONA = '#f1e3c2';
const LONA_S = oscurece(LONA, 0.8);
const PAN = '#e8a24a';
const PAN_S = oscurece(PAN, 0.78);
const MENTA = '#8ff0c8';
const VAINILLA = '#fff0b8';
const FRESA = '#ff9ec7';
const CEREZA = '#ff3b5c';
const BARQUILLO = '#e3a45a';
const BARQUILLO_S = '#c4843e';
const HIELO = '#8fdcff';
const HIELO_B = '#e9fbff';
const TINTA = '#23103f';
const BOCA = '#5a1f2e';
const LENGUA = '#ff7b8a';
const GOTA = '#9fe8ff';
const COLORES = ['#ffd23f', '#59e1ff', '#ff7ac6', '#2ef0a4', '#ff8a3d', '#b592ff'];
const BOLAS = [MENTA, VAINILLA, FRESA];

// ─────────────────────────── tipos ───────────────────────────
type Boca =
  | 'sonrisa' | 'medio' | 'abierta' | 'risa' | 'o' | 'plana' | 'mueca' | 'lengua' | 'habla' | 'bostezo' | 'grande' | 'tiembla'
  | 'silba' | 'dientes' | 'triste' | 'orgullo' | 'enfado' | 'torcida' | 'castanea' | 'relame' | 'muerde';
type Ojos = 'normal' | 'feliz' | 'sorpresa' | 'cerrados' | 'apretados' | 'espiral' | 'guiño' | 'unojo';
type Mano = 'abierta' | 'puño' | 'pulgar' | 'saluda' | 'movil' | 'helado' | 'dedo' | 'saco';
/** Manos de los gags, además de las 8 del contrato. */
type ManoG = Mano | 'helado3' | 'zen';

type Pose = {
  x: number; y: number; s: number; salto: number; inclina: number; cabeza: number; miraX: number; miraY: number;
  cejas: number; parpado: number; ceno: number; remo: number; habla: number;
  mIx: number; mIy: number; mDx: number; mDy: number;
  anda: number; balancea: number; teclea: number; ondea: number; rasca: number; asiente: number;
  boca: Boca; ojos: Ojos; manoIzq: ManoG; manoDer: ManoG; sentado: boolean; rubor: number; sudor: number;
};
const NUM: (keyof Pose)[] = ['x', 'y', 's', 'salto', 'inclina', 'cabeza', 'miraX', 'miraY', 'cejas', 'parpado', 'ceno', 'remo', 'habla', 'mIx', 'mIy', 'mDx', 'mDy', 'anda', 'balancea', 'teclea', 'ondea', 'rasca', 'asiente', 'rubor', 'sudor'];

const POSE_BASE: Pose = {
  x: 0, y: 0, s: 1, salto: 0, inclina: 0, cabeza: 0, miraX: 0, miraY: 0, cejas: 0, parpado: 0, ceno: 0, remo: 0, habla: 0,
  mIx: -112, mIy: -285, mDx: 112, mDy: -285, anda: 0, balancea: 0, teclea: 0, ondea: 0, rasca: 0, asiente: 0,
  boca: 'medio', ojos: 'normal', manoIzq: 'abierta', manoDer: 'abierta', sentado: false, rubor: 0, sudor: 0,
};
type Clave = {t: number; p: Partial<Pose>; dur?: number; curva?: 'suave' | 'rebote'};

// ─────────────────────────── utilidades ───────────────────────────
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rad = (g: number) => (g * Math.PI) / 180;
/** Avance 0..1 de un efecto entre dos fotogramas (0 fuera de él). */
const tramo = (k: number, a: number, b: number) => (k > a && k < b ? (k - a) / (b - a) : 0);
const suaveE = (u: number) => u * u * (3 - 2 * u);
const suaveC = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2);
const reboteC = (u: number) => {
  const c1 = 1.70158 * 1.7;
  const c3 = c1 + 1;
  return 1 + c3 * (u - 1) ** 3 + c1 * (u - 1) ** 2;
};
/** Claves [fotograma, valor, curva?] (suave; 'o' sale rápido y frena, 'i' arranca lento y acelera). */
type Punto = [number, number, ('o' | 'i')?];
const kf = (k: number, pts: Punto[]) => {
  if (k <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1, c] = pts[i];
    if (k <= t1) {
      const [t0, v0] = pts[i - 1];
      const u = cl((k - t0) / Math.max(1e-6, t1 - t0));
      const e = c === 'o' ? 1 - (1 - u) ** 3 : c === 'i' ? u * u * u : suaveE(u);
      return v0 + (v1 - v0) * e;
    }
  }
  return pts[pts.length - 1][1];
};
const hex = (c: string) => {
  const n = parseInt(c.replace('#', '').slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
/** Mezcla de dos colores hexadecimales. */
const mezclaC = (a: string, b: string, t: number) => {
  if (t <= 0.001) return a;
  const A = hex(a);
  const B = hex(b);
  return `#${A.map((v, i) => Math.round(mix(v, B[i], cl(t))).toString(16).padStart(2, '0')).join('')}`;
};
/** Gira (x, y) g grados alrededor de (cx, cy), como rotate() de SVG. */
const girar = (x: number, y: number, g: number, cx: number, cy: number) => {
  const c = Math.cos(rad(g));
  const s = Math.sin(rad(g));
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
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
  const nota = (e: number[]) => e[0] * lado + e[1] * pesoAbajo;
  const e = nota(e1) >= nota(e2) ? e1 : e2;
  return {ex: e[0], ey: e[1], hx: tx, hy: ty};
};
/** La parte de una elipse que queda por debajo de la recta y = y0 (el párpado corta por arriba, sin clipPath). */
const debajo = (cx: number, cy: number, rx: number, ry: number, y0: number, fill: string) => {
  if (y0 >= cy + ry) return null;
  if (y0 <= cy - ry) return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} />;
  const d = rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
  return <path d={`M ${cx - d} ${y0} L ${cx + d} ${y0} A ${rx} ${ry} 0 ${y0 < cy ? 1 : 0} 1 ${cx - d} ${y0} Z`} fill={fill} />;
};
/** Estrellita de cuatro puntas. */
const estrella4 = (x: number, y: number, t: number, color: string, clave: string, op = 1) => (
  <path key={clave} transform={`translate(${x} ${y})`} fill={color} opacity={op}
    d={`M 0 ${-t * 1.7} Q ${t * 0.3} ${-t * 0.3} ${t * 1.7} 0 Q ${t * 0.3} ${t * 0.3} 0 ${t * 1.7} Q ${-t * 0.3} ${t * 0.3} ${-t * 1.7} 0 Q ${-t * 0.3} ${-t * 0.3} 0 ${-t * 1.7} Z`} />
);
/** Estrella de cinco puntas (path centrado en 0, 0). */
const estrella5 = (R: number) => {
  const pts = Array.from({length: 10}, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? R * 0.46 : R;
    return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  });
  return `M ${pts.join(' L ')} Z`;
};

// ─────────────────────────── de la pose genérica a la suya ───────────────────────────
// Su cara: párpado relajado de serie y sonrisa de medio lado; ceno > 0 junta las cejas (enfado),
// < 0 las levanta por dentro (pena); remo levanta el remolino.
const EXPR: Record<Expresion, {boca: Boca; ojos: Ojos; cejas: number; parpado: number; ceno: number; remo: number; cab: number}> = {
  neutra: {boca: 'plana', ojos: 'normal', cejas: 0, parpado: 0.24, ceno: 0, remo: 0, cab: 0},
  feliz: {boca: 'medio', ojos: 'normal', cejas: 0.15, parpado: 0.16, ceno: 0, remo: 0, cab: 0},
  risa: {boca: 'risa', ojos: 'feliz', cejas: 0.35, parpado: 0, ceno: 0, remo: 0.3, cab: -3},
  sorpresa: {boca: 'o', ojos: 'sorpresa', cejas: 1, parpado: 0, ceno: 0, remo: 1.3, cab: 0},
  piensa: {boca: 'mueca', ojos: 'normal', cejas: 0.4, parpado: 0.32, ceno: 0.1, remo: 0, cab: 0},
  duda: {boca: 'torcida', ojos: 'normal', cejas: 0.5, parpado: 0.12, ceno: 0.6, remo: 0.2, cab: -8},
  triste: {boca: 'triste', ojos: 'normal', cejas: -0.1, parpado: 0.48, ceno: -1, remo: -0.8, cab: 4},
  orgullo: {boca: 'orgullo', ojos: 'normal', cejas: 0.4, parpado: 0.5, ceno: 0, remo: 0.4, cab: -6},
  enfado: {boca: 'enfado', ojos: 'normal', cejas: -0.7, parpado: 0.3, ceno: 1, remo: 0.6, cab: 3},
  miedo: {boca: 'tiembla', ojos: 'sorpresa', cejas: 1, parpado: 0, ceno: -0.8, remo: 1.6, cab: 0},
};

// Las mismas manos que el humano de serie: hombros en (±94, −522), brazo de ~258 px.
const GESTO: Record<Gesto, Partial<Pose>> = {
  reposo: {mIx: -112, mIy: -285, mDx: 112, mDy: -285, manoIzq: 'abierta', manoDer: 'abierta', ondea: 0, rasca: 0},
  saluda: {mIx: -112, mIy: -285, mDx: 175, mDy: -700, manoIzq: 'abierta', manoDer: 'saluda', ondea: 1, rasca: 0},
  senala: {mIx: -112, mIy: -285, mDx: 330, mDy: -560, manoIzq: 'abierta', manoDer: 'dedo', ondea: 0, rasca: 0},
  pulgar: {mIx: -112, mIy: -285, mDx: 170, mDy: -470, manoIzq: 'abierta', manoDer: 'pulgar', ondea: 0, rasca: 0},
  celebra: {mIx: -170, mIy: -760, mDx: 170, mDy: -760, manoIzq: 'puño', manoDer: 'puño', ondea: 0, rasca: 0},
  explica: {mIx: -150, mIy: -400, mDx: 150, mDy: -400, manoIzq: 'abierta', manoDer: 'abierta', ondea: 0, rasca: 0},
  encoge: {mIx: -210, mIy: -440, mDx: 210, mDy: -440, manoIzq: 'abierta', manoDer: 'abierta', ondea: 0, rasca: 0},
  piensa: {mIx: -28, mIy: -566, mDx: 112, mDy: -285, manoIzq: 'dedo', manoDer: 'abierta', ondea: 0, rasca: 0},
};

/** Como aPersona de rigs.tsx: la pose genérica (y su `extra`) sobre la pose del humano. */
const aPose = (p: PoseP): Partial<Pose> => {
  const e = EXPR[p.expresion] ?? EXPR.feliz;
  const g = GESTO[p.gesto] ?? GESTO.reposo;
  const {cab, ...cara} = e;
  const x = (p.extra ?? {}) as Record<string, unknown>;
  const extra = Object.fromEntries(Object.entries(x).filter(([k]) => k !== 'gag')) as Partial<Pose>;
  return {
    x: p.x, y: p.y, s: p.s, salto: p.salto, inclina: p.inclina, miraX: p.miraX, miraY: p.miraY, anda: p.anda, habla: p.habla,
    cabeza: p.cabeza + cab + (p.gesto === 'piensa' ? 9 : p.gesto === 'encoge' ? 6 : 0),
    ...cara, ...g,
    boca: p.habla > 0.5 ? 'habla' : e.boca,
    ...extra,
  };
};

const mezclaP = (a: Pose, b: Pose, k: number): Pose => {
  const o = {...b};
  for (const c of NUM) (o as Record<string, unknown>)[c] = (a[c] as number) + ((b[c] as number) - (a[c] as number)) * k;
  return o;
};
/** Pose en el fotograma f: cada clave arranca desde donde iba la anterior. */
const poseEn = (f: number, base: Pose, cs: Clave[]): Pose => {
  let desde = base;
  let objetivo = base;
  let t0 = -1e9;
  let dur = 1;
  let curva = suaveC;
  for (const c of cs) {
    if (c.t > f) break;
    desde = mezclaP(desde, objetivo, curva(cl((c.t - t0) / dur)));
    objetivo = {...objetivo, ...c.p};
    t0 = c.t;
    dur = c.dur ?? 10;
    curva = c.curva === 'rebote' ? reboteC : suaveC;
  }
  return mezclaP(desde, objetivo, curva(cl((f - t0) / dur)));
};

// ─────────────────────────── gags ───────────────────────────
/** Un gag (o una micro-manía) en un fotograma: lo que cambia de la pose y lo que se dibuja encima.
 *  px en coordenadas locales (pies en 0, 0); pesos 0..1. */
type GagM = {
  /** cuerpo: desplazamiento, salto, inclinación del tronco, estirón (+ estira, − aplasta), flexión de rodillas,
   *  hombros que bajan, cabeza que baja y gira; giro de TODO el cuerpo alrededor de (pvX, pvY) */
  dx: number; salto: number; rot: number; estira: number; agacha: number; hunde: number; cabY: number; cab: number;
  giro: number; pvX: number; pvY: number;
  /** brazos: peso hacia el destino de cada mano y qué mano pone */
  bI: number; iX: number; iY: number; bD: number; dX: number; dY: number; manoI: ManoG | ''; manoD: ManoG | '';
  /** pies: cuánto sube cada uno y cuánto se aparta */
  pieI: number; pieD: number; pieIx: number; pieDx: number;
  /** cara */
  mK: number; mX: number; mY: number; cK: number; cejas: number; pK: number; parpado: number;
  ojos: Ojos | ''; boca: Boca | ''; abre: number; rubor: number; sudor: number;
  /** remolino (levanta, gira en grados), tirón del cuello de la camisa, columpio extra de la bolsa */
  remo: number; remoG: number; cuello: number; bolsa: number;
  /** efectos de siempre */
  panuelo: number; spray: number; notas: number; chispas: number; chX: number; chY: number; humo: number; lagrima: number;
  bombilla: number; luz: number; puntos: number; lineas: number; gotas: number; resopla: number;
  /** móvil: fogonazo, deslumbrado, la foto que sale flotando */
  flash: number; deslumbra: number; foto: number;
  /** idea: fotogramas desde que despegan los cohetes (0 = nada) */
  fuegos: number;
  /** helado: cucurucho (tamaño), bolas (0..3), vuelo de la bola de arriba (0..1), tambaleo, mordisco, estela, estrellas */
  cono: number; bolas: number; bolaT: number; tambalea: number; bocado: number; estela: number; estrellas: number; atrapa: number;
  /** congelado: frente de hielo (0 nada .. 1 hasta los pies), carámbano, tiritona, copos (fotogramas), vapor (avance) */
  hielo: number; carambano: number; tirita: number; copos: number; vapor: number;
  /** zen: piernas cruzadas, aura, pétalos, nubecita al cruzarlas */
  zen: number; aura: number; petalos: number; puf: number;
  /** aplauso y baile: confeti (fotogramas), chasquido (avance) y dónde */
  confeti: number; chasquido: number; chsX: number; chsY: number;
  /** estela de cámara lenta del tropiezo (avance 0..1 y ángulo de antes) */
  lento: number; giroAntes: number;
  /** manía: la mosca que solo él ve (avance 0..1) */
  mosca: number;
};

const SIN_GAG: GagM = {
  dx: 0, salto: 0, rot: 0, estira: 0, agacha: 0, hunde: 0, cabY: 0, cab: 0, giro: 0, pvX: 0, pvY: -420,
  bI: 0, iX: 0, iY: 0, bD: 0, dX: 0, dY: 0, manoI: '', manoD: '', pieI: 0, pieD: 0, pieIx: 0, pieDx: 0,
  mK: 0, mX: 0, mY: 0, cK: 0, cejas: 0, pK: 0, parpado: 0, ojos: '', boca: '', abre: 0, rubor: 0, sudor: 0,
  remo: 0, remoG: 0, cuello: 0, bolsa: 0,
  panuelo: 0, spray: 0, notas: 0, chispas: 0, chX: 0, chY: 0, humo: 0, lagrima: 0, bombilla: 0, luz: 0, puntos: 0, lineas: 0, gotas: 0, resopla: 0,
  flash: 0, deslumbra: 0, foto: 0, fuegos: 0,
  cono: 0, bolas: 0, bolaT: 0, tambalea: 0, bocado: 0, estela: 0, estrellas: 0, atrapa: 0,
  hielo: 0, carambano: 0, tirita: 0, copos: 0, vapor: 0, zen: 0, aura: 0, petalos: 0, puf: 0,
  confeti: 0, chasquido: 0, chsX: 0, chsY: 0, lento: 0, giroAntes: 0, mosca: 0,
};

/** La pose con el gag encima (sin gag, la misma pose). */
const conGag = (q: Pose, g?: GagM): Pose => {
  if (!g) return q;
  return {
    ...q,
    x: q.x + g.dx * q.s, salto: q.salto + g.salto * q.s, inclina: q.inclina + g.rot, cabeza: q.cabeza + g.cab,
    mIx: mix(q.mIx, g.iX, g.bI), mIy: mix(q.mIy, g.iY, g.bI), mDx: mix(q.mDx, g.dX, g.bD), mDy: mix(q.mDy, g.dY, g.bD),
    manoIzq: g.manoI && g.bI > 0.3 ? g.manoI : q.manoIzq, manoDer: g.manoD && g.bD > 0.3 ? g.manoD : q.manoDer,
    ondea: q.ondea * (1 - g.bD), teclea: q.teclea * (1 - g.bD), rasca: q.rasca * (1 - g.bI),
    miraX: mix(q.miraX, g.mX, g.mK), miraY: mix(q.miraY, g.mY, g.mK),
    cejas: mix(q.cejas, g.cejas, g.cK), parpado: mix(q.parpado, g.parpado, g.pK),
    ojos: g.ojos || q.ojos, boca: g.boca || q.boca, remo: q.remo + g.remo,
    rubor: Math.max(q.rubor, g.rubor), sudor: Math.max(q.sudor, g.sudor),
  };
};

/** El gag `nombre` cuando lleva k fotogramas; undefined si no hay gag en curso. */
const gagEn = (nombre: string, k: number): GagM | undefined => {
  const def = FICHA.gags?.[nombre];
  if (!def || !(k >= 0 && k <= def.dur)) return undefined;
  const g: GagM = {...SIN_GAG};
  switch (nombre) {
    case 'estornudo': {
      // a… (0-8) a… (11-24, el remolino se pone de punta) ¡ACHÍS! (26) → bote y hélice (27-40) → se suena (40-54)
      // → se aplasta el remolino con la mano y vuelve a saltar (52-66)
      g.estira = kf(k, [[0, 0], [8, 0.03], [11, 0.02], [24, 0.08], [27, -0.13, 'o'], [32, 0.04], [37, -0.06], [42, 0.02], [47, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -6], [11, -4], [24, -12], [27, 10, 'o'], [33, 4], [41, 0]]);
      g.cab = kf(k, [[0, 0], [8, -6], [11, -3], [24, -14], [27, 9, 'o'], [35, 2], [45, 0]]);
      g.rot = kf(k, [[0, 0], [24, -6], [27, 6, 'o'], [34, -2], [41, 0]]);
      g.salto = kf(k, [[0, 0], [27, 0], [31, 36, 'o'], [36, 0, 'i'], [39, 7, 'o'], [42, 0, 'i']]);
      g.remo = kf(k, [[0, 0], [8, 0.5], [11, 0.3], [24, 1.2], [27, 1.8, 'o'], [44, 1], [54, 1], [57, -1.1], [62, -1.1], [65, 1.4, 'o'], [69, -0.2], [72, 0]]);
      g.remoG = kf(k, [[26, 0], [38, 360, 'o']]);
      g.mK = kf(k, [[0, 0], [5, 1], [25, 1], [27, 0], [52, 0], [55, 1], [64, 1], [68, 0]]);
      g.mY = k < 30 ? -0.9 : -1;
      g.pK = k < 26 ? kf(k, [[0, 0], [8, 0.5], [11, 0.35], [24, 0.75]]) : 0;
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [6, 1], [64, 1], [70, 0]]);
      g.cejas = k < 42 ? 1 : 0.3;
      g.ojos = k < 26 ? '' : k < 35 ? 'apretados' : k < 42 ? 'sorpresa' : k < 54 ? 'cerrados' : '';
      g.boca = k < 11 ? 'o' : k < 35 ? 'grande' : k < 42 ? 'o' : k < 54 ? 'plana' : 'medio';
      g.abre = k < 26 ? kf(k, [[11, 0.1], [24, 0.7]]) : kf(k, [[26, 1], [32, 1], [35, 0.5]]);
      g.spray = tramo(k, 26, 43);
      g.bI = kf(k, [[0, 0], [8, 1], [64, 1], [70, 0]]);
      g.iX = kf(k, [[0, -112], [23, -150], [27, -200, 'o'], [37, -150], [46, -112], [53, -10], [63, -10], [68, -112]]);
      g.iY = kf(k, [[0, -285], [23, -360], [27, -470, 'o'], [37, -360], [46, -300], [53, -800], [57, -776], [60, -792], [63, -800], [68, -285]]);
      g.bD = kf(k, [[0, 0], [8, 1], [56, 1], [62, 0]]);
      g.dX = kf(k, [[0, 112], [23, 150], [27, 200, 'o'], [37, 150], [42, 22], [45, 26], [47, -8], [50, 24], [53, 14], [58, 112]]);
      g.dY = kf(k, [[0, -285], [23, -360], [27, -470, 'o'], [37, -400], [42, -630], [53, -630], [58, -300]]);
      g.manoI = 'abierta';
      g.manoD = 'abierta';
      g.panuelo = kf(k, [[37, 0], [41, 1, 'o'], [53, 1], [57, 0]]);
      g.rubor = kf(k, [[42, 0], [46, 0.45], [58, 0.45], [64, 0]]);
      break;
    }
    case 'baile': {
      // coge impulso (0-8), groove con chasquidos a 2,5 tiempos por segundo y moonwalk (8-58),
      // pose final señalando al cielo con guiño (58-76), vuelve
      const on = kf(k, [[0, 0], [8, 1], [56, 1], [60, 0]]);
      const b = Math.max(0, k - 8);
      const sw = Math.sin((Math.PI * b) / 12);
      const fin = kf(k, [[56, 0], [61, 1], [74, 1], [80, 0]]);
      g.rot = sw * 5 * on;
      g.cab = -sw * 7 * on;
      g.cabY = Math.abs(Math.sin((Math.PI * b) / 6)) * 5 * on;
      g.salto = Math.abs(sw) * 10 * on + kf(k, [[56, 0], [60, 24, 'o'], [64, 0, 'i']]);
      g.agacha = kf(k, [[0, 0], [5, 22], [8, 0]]) + (1 - Math.abs(sw)) * 10 * on + kf(k, [[64, 0], [66, 14], [70, 0]]);
      g.dx = kf(k, [[24, 0], [54, -80], [58, -80], [66, 0]]);
      g.pieI = Math.max(0, sw) * 20 * on;
      g.pieD = Math.max(0, -sw) * 20 * on;
      g.pieIx = Math.max(0, sw) * 10 * on;
      g.pieDx = -Math.max(0, -sw) * 10 * on;
      g.bD = kf(k, [[0, 0], [8, 1], [76, 1], [84, 0]]);
      g.bI = g.bD;
      g.dX = mix(150 + sw * 18, 190, fin);
      g.dY = mix(-460 - Math.max(0, sw) * 60, -820, fin);
      g.iX = mix(-150 + sw * 18, -150, fin);
      g.iY = mix(-460 - Math.max(0, -sw) * 60, -335, fin);
      g.manoD = fin > 0.5 ? 'dedo' : 'puño';
      g.manoI = 'puño';
      // chasquido en lo alto de cada tiempo, con la mano que está arriba
      if (on > 0.5 && fin < 0.3) {
        g.chasquido = ((b + 6) % 12) / 12;
        const derecha = Math.floor((b + 6) / 12) % 2 === 1;
        g.chsX = derecha ? g.dX + 10 : g.iX - 10;
        g.chsY = (derecha ? g.dY : g.iY) - 34;
      }
      g.notas = kf(k, [[6, 0], [12, 1], [60, 1], [68, 0]]);
      g.ojos = k < 6 ? '' : k < 58 ? 'cerrados' : k < 76 ? 'guiño' : '';
      g.boca = k < 6 ? '' : k < 58 ? 'medio' : k < 76 ? 'orgullo' : '';
      g.cK = kf(k, [[0, 0], [6, 1], [74, 1], [80, 0]]);
      g.cejas = 0.35;
      g.chispas = tramo(k, 61, 76);
      g.chX = 196;
      g.chY = -900;
      g.remo = sw * 0.4 * on + kf(k, [[58, 0], [61, 1], [70, 0]]);
      g.rubor = 0.2 * on;
      break;
    }
    case 'aplauso': {
      // aplauso de golf, pequeñito y rápido delante del pecho (8-32), coge carrerilla (32-36) y tres palmadas
      // enormes por encima de la cabeza con confeti (36-60), vuelve (60-72)
      const chica = k >= 8 && k < 32;
      const grande = k >= 36 && k < 60;
      let sep: number;
      if (k < 8) sep = kf(k, [[0, 110], [8, 36]]);
      else if (chica) sep = 30 * Math.abs(Math.sin((Math.PI * (k - 8)) / 6));
      else if (k < 36) sep = kf(k, [[32, 0], [34, 150], [36, 120]]);
      else if (grande) sep = 130 * Math.abs(Math.sin((Math.PI * (k - 36)) / 8 + Math.PI / 2));
      else sep = kf(k, [[60, 0], [68, 110]]);
      const cy = kf(k, [[0, -400], [8, -470], [32, -470], [36, -800, 'o'], [60, -800], [68, -400]]);
      g.bI = kf(k, [[0, 0], [6, 1], [62, 1], [70, 0]]);
      g.bD = g.bI;
      g.iX = -24 - sep;
      g.dX = 24 + sep;
      g.iY = cy;
      g.dY = cy;
      g.manoI = 'abierta';
      g.manoD = 'abierta';
      g.cabY = chica ? Math.abs(Math.sin((Math.PI * (k - 8)) / 6)) * 5 : 0;
      g.cab = chica ? Math.sin(k * 0.26) * 3 : grande ? -4 : 0;
      const u = grande ? ((k - 36) % 8) / 8 : 0;
      g.salto = grande ? Math.sin(Math.PI * u) * 16 : kf(k, [[32, 0], [35, 12, 'o'], [37, 0]]);
      g.estira = grande && u < 0.25 ? -0.035 : 0;
      g.rot = kf(k, [[32, 0], [38, -3], [58, -3], [62, 0]]);
      g.chispas = chica ? Math.min(0.99, ((k - 8) % 6) / 7) : 0;
      g.chX = 0;
      g.chY = -490;
      g.confeti = k >= 38 ? k - 37 : 0;
      g.ojos = k < 32 ? '' : k < 62 ? 'feliz' : '';
      g.pK = kf(k, [[0, 0], [6, 1], [30, 1], [34, 0]]);
      g.parpado = 0.35;
      g.boca = k < 32 ? 'medio' : k < 62 ? 'risa' : '';
      g.cK = kf(k, [[30, 0], [36, 1], [60, 1], [66, 0]]);
      g.cejas = 0.8;
      g.remo = grande ? 0.8 + Math.sin(Math.PI * u) * 0.6 : 0;
      g.rubor = kf(k, [[32, 0], [38, 0.4], [58, 0.4], [66, 0]]);
      break;
    }
    case 'reverencia': {
      // floritura (0-8), baja (8-20), aguanta con los ojos cerrados (20-44), sube con rebote (44-54),
      // guiño (50-66) y se ajusta el cuello de la camisa (58-76)
      g.estira = kf(k, [[0, 0], [8, 0.05], [16, -0.03], [22, 0], [44, 0], [50, 0.05], [56, -0.02], [60, 0]]);
      g.salto = kf(k, [[0, 0], [8, 10], [14, 0]]) + kf(k, [[46, 0], [50, 14, 'o'], [55, 0, 'i']]);
      g.hunde = kf(k, [[0, 0], [8, -6], [20, 64], [44, 64], [52, -8, 'o'], [58, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -6], [20, 40], [44, 40], [52, -4], [58, 0]]);
      g.cab = kf(k, [[0, 0], [8, -4], [20, 12], [44, 12], [52, -6], [60, -6], [70, -4], [76, 0]]);
      g.rot = kf(k, [[0, 0], [8, -3], [20, 5], [44, 5], [52, 0]]);
      g.mK = kf(k, [[0, 0], [10, 1], [46, 1], [52, 0]]);
      g.mY = 1;
      g.ojos = k < 12 ? '' : k < 48 ? 'cerrados' : k < 62 ? 'guiño' : '';
      g.boca = k < 60 ? 'medio' : k < 76 ? 'orgullo' : '';
      g.bD = kf(k, [[0, 0], [6, 1], [74, 1], [82, 0]]);
      g.dX = kf(k, [[0, 112], [8, 235], [13, 200], [22, -12], [44, -12], [54, 150], [60, 36], [74, 36]]) + (k > 60 && k < 74 ? Math.sin((k - 60) * 0.9) * 4 : 0);
      g.dY = kf(k, [[0, -285], [8, -720], [13, -660], [22, -420], [44, -420], [54, -520], [60, -552], [74, -552]]);
      g.manoD = k < 56 ? 'abierta' : 'puño';
      g.cuello = tramo(k, 60, 76);
      g.bI = kf(k, [[0, 0], [8, 1], [50, 1], [58, 0]]);
      g.iX = kf(k, [[0, -112], [10, -170], [22, -255], [44, -255], [52, -150]]);
      g.iY = kf(k, [[0, -285], [10, -400], [22, -350], [44, -350], [52, -300]]);
      g.manoI = 'abierta';
      g.pieDx = kf(k, [[10, 0], [20, -34], [44, -34], [52, 0]]);
      g.pieD = kf(k, [[10, 0], [20, 16], [44, 16], [52, 0]]);
      g.bolsa = kf(k, [[10, 0], [22, 30, 'o'], [30, -14], [38, 6], [44, 0], [51, -24, 'o'], [58, 12], [64, -4], [68, 0]]);
      g.remo = kf(k, [[8, 0], [20, -1], [44, -1], [50, 1.5, 'o'], [55, -0.4], [60, 0.4], [66, 0]]);
      g.chispas = tramo(k, 50, 64);
      g.chX = 60;
      g.chY = -760;
      break;
    }
    case 'bostezo': {
      // coge aire (0-6), se estira de puntillas y bosteza (6-28), palmaditas (30-44), cabecea de sueño y
      // se recompone con un parpadeo lento (44-84)
      g.agacha = kf(k, [[0, 0], [6, 12], [10, 0]]);
      g.estira = kf(k, [[0, 0], [6, -0.04], [14, 0.1, 'o'], [28, 0.1], [34, -0.03], [40, 0]]);
      g.salto = kf(k, [[6, 0], [14, 14, 'o'], [28, 14], [34, 0]]);
      g.rot = k >= 14 && k < 28 ? Math.sin(k * 1.7) * 1.5 : 0;
      g.cabY = kf(k, [[0, 0], [14, -12], [28, -12], [36, 0]]) + kf(k, [[50, 0], [58, 16], [62, 16], [64, -4, 'o'], [68, 0]]);
      g.cab = kf(k, [[0, 0], [14, -5], [28, -5], [36, 3], [44, 0], [50, 0], [58, 10], [62, 10], [64, -3, 'o'], [70, 0]]);
      g.bI = kf(k, [[0, 0], [6, 1], [64, 1], [74, 0]]);
      g.iX = kf(k, [[0, -112], [14, -84], [28, -84], [38, -112]]);
      g.iY = kf(k, [[0, -285], [6, -330], [14, -900], [28, -900], [38, -285]]);
      g.bD = g.bI;
      g.dX = kf(k, [[0, 112], [14, 84], [28, 84], [34, 14], [44, 14], [54, 112]]) + (k >= 34 && k < 44 ? Math.sin((k - 34) * 1.6) * 9 : 0);
      g.dY = kf(k, [[0, -285], [6, -330], [14, -900], [28, -900], [34, -612], [44, -612], [54, -285]]);
      g.manoI = k < 30 ? 'puño' : 'abierta';
      g.manoD = k < 30 ? 'puño' : 'abierta';
      g.ojos = k < 6 ? '' : k < 44 ? 'cerrados' : '';
      g.pK = k < 6 ? kf(k, [[0, 0], [6, 0.5]]) : kf(k, [[44, 0.6], [56, 0.85], [62, 0.9], [65, 0.2], [72, 0.5], [84, 0]]);
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [8, 1], [40, 1], [48, 0]]);
      g.cejas = 0.9;
      g.boca = k < 6 ? '' : k < 40 ? 'bostezo' : k < 50 ? 'plana' : k < 80 ? 'medio' : '';
      g.abre = kf(k, [[6, 0.1], [16, 1, 'o'], [30, 1], [40, 0.2]]);
      g.lagrima = kf(k, [[22, 0], [30, 1], [58, 1], [64, 0]]);
      g.remo = kf(k, [[6, 0], [14, 1.8, 'o'], [28, 1.8], [34, 0], [58, -0.8], [62, -0.8], [65, 1, 'o'], [72, 0]]);
      break;
    }
    case 'agobio': {
      // se asusta (0-8), agobio con las manos en la cabeza y el remolino en hélice (8-44), SACUDIDA (44-56),
      // resopla (56-66) y se ajusta el cuello como si nada (60-80)
      const tension = kf(k, [[0, 0], [8, 1], [42, 1], [45, 0]]);
      const sac = k >= 44 && k < 57 ? Math.sin((k - 44) * 1.5) * (1 - (k - 44) / 13) : 0;
      g.bI = kf(k, [[0, 0], [8, 1], [78, 1], [86, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, -112], [8, -92], [44, -92], [48, -210], [56, -210], [62, -36], [78, -36]]);
      g.iY = kf(k, [[0, -285], [8, -752], [44, -752], [48, -440], [56, -440], [62, -552], [78, -552]]);
      g.dX = -g.iX;
      g.dY = g.iY;
      g.manoI = k < 58 ? 'abierta' : 'puño';
      g.manoD = g.manoI;
      g.cuello = tramo(k, 62, 78);
      g.cab = Math.sin(k * 1.9) * 4 * tension + sac * 18 + kf(k, [[60, 0], [66, -6], [76, -6], [82, 0]]);
      g.rot = sac * 6;
      g.agacha = 16 * tension;
      g.hunde = 12 * tension;
      g.estira = -0.03 * tension + kf(k, [[56, 0], [60, 0.05], [64, 0]]);
      g.ojos = k < 8 ? 'sorpresa' : k < 44 ? 'espiral' : k < 56 ? 'apretados' : k < 64 ? 'cerrados' : '';
      g.boca = k < 8 ? 'o' : k < 44 ? 'tiembla' : k < 56 ? 'dientes' : k < 64 ? 'o' : k < 82 ? 'medio' : '';
      g.pK = kf(k, [[64, 0], [68, 1], [80, 1], [86, 0]]);
      g.parpado = 0.4;
      g.cK = kf(k, [[0, 0], [6, 1], [60, 1], [68, 0]]);
      g.cejas = k < 44 ? 1 : k < 56 ? -0.6 : 0.4;
      g.sudor = kf(k, [[4, 0], [10, 1], [60, 1], [68, 0]]);
      g.gotas = kf(k, [[10, 0], [14, 1], [54, 1], [58, 0]]);
      g.humo = kf(k, [[12, 0], [18, 1], [42, 1], [48, 0]]);
      g.lineas = kf(k, [[43, 0], [45, 1], [54, 1], [57, 0]]);
      g.resopla = tramo(k, 57, 72);
      g.remo = kf(k, [[0, 0], [8, 1.6], [44, 1.6], [48, 0.4], [56, 1], [60, 0]]);
      g.remoG = k < 10 ? 0 : k < 44 ? (k - 10) * (k - 10) * 0.6 : kf(k, [[44, 693.6], [52, 720, 'o']]);
      break;
    }
    case 'movil': {
      // saca el móvil (0-12), apunta alto guiñando un ojo (12-25), ¡FLASH! (26), visera con la mano entre
      // lucecitas (28-46), la foto sale flotando del móvil y la mira sereno asintiendo (46-74), vuelve dentro (74-82)
      g.bD = kf(k, [[0, 0], [8, 1], [84, 1], [92, 0]]);
      g.dX = kf(k, [[0, 112], [8, 110], [12, 110], [20, 236], [38, 236], [48, 86], [72, 86], [82, 112]]);
      g.dY = kf(k, [[0, -285], [8, -520], [12, -520], [20, -760], [38, -760], [48, -548], [72, -548], [82, -420]]);
      g.manoD = k < 84 ? 'movil' : '';
      g.bI = kf(k, [[24, 0], [29, 1, 'o'], [42, 1], [48, 0]]);
      g.iX = -58;
      g.iY = -756;
      g.manoI = 'abierta';
      g.mK = kf(k, [[0, 0], [6, 1], [86, 1], [92, 0]]);
      g.mX = k < 12 ? 0.4 : k < 26 ? 0.9 : k < 46 ? 0 : k < 58 ? 0.5 : k < 78 ? 0.9 : 0.4;
      g.mY = k < 12 ? 0.7 : k < 26 ? -0.8 : k < 46 ? 0.1 : k < 58 ? 0.6 : k < 78 ? -0.8 : 0.6;
      g.flash = k >= 25 ? kf(k, [[25, 0], [26, 1], [29, 0.8], [40, 0]]) : 0;
      g.deslumbra = kf(k, [[28, 0], [31, 1], [44, 1], [52, 0]]);
      g.foto = kf(k, [[46, 0], [56, 1, 'o'], [74, 1], [82, 0, 'i']]);
      g.ojos = k < 16 ? '' : k < 26 ? 'guiño' : k < 33 ? 'apretados' : '';
      g.pK = kf(k, [[32, 0], [34, 1], [80, 1], [86, 0]]);
      g.parpado = k < 44 ? 0.55 : 0.32;
      g.boca = k < 26 ? 'medio' : k < 38 ? 'plana' : k < 84 ? 'medio' : '';
      g.rot = kf(k, [[12, 0], [20, -4], [38, -4], [48, 0]]);
      g.cab = kf(k, [[12, 0], [20, -8], [38, -8], [48, 4], [56, -6], [76, -6], [84, 0]]);
      g.cabY = k > 60 && k < 74 ? Math.sin((k - 60) * 0.9) * 5 : 0;
      g.estira = kf(k, [[24, 0], [26, -0.03], [30, 0.02], [34, 0]]);
      g.remo = kf(k, [[25, 0], [27, 1.5, 'o'], [34, 0.3], [40, 0]]);
      g.cK = kf(k, [[24, 0], [27, 1], [40, 1], [46, 0]]);
      g.cejas = 0.8;
      break;
    }
    case 'tropiezo': {
      // un paso (0-8), tropieza y cae a cámara lenta girando sobre el pie derecho (10-40), equilibrio imposible
      // con cara de calma (40-60), se endereza igual de despacio (60-82); el remolino rebota y se ajusta el cuello
      const giro = (t: number) => kf(t, [[6, 0], [10, -3], [14, 3], [40, 24, 'o'], [60, 24], [82, 0, 'i'], [87, -2], [92, 0]]);
      const quieto = k >= 40 && k < 60 ? Math.sin((k - 40) * 0.45) * 1.6 : 0;
      g.pvX = 50;
      g.pvY = 0;
      g.giro = giro(k) + quieto;
      g.giroAntes = giro(k - 9);
      g.rot = kf(k, [[10, 0], [40, 16], [60, 16], [82, 0, 'i']]);
      g.pieD = kf(k, [[0, 0], [4, 30], [8, 4], [10, 0]]);
      g.pieI = kf(k, [[10, 0], [40, 150, 'o'], [60, 150], [80, 0, 'i']]);
      g.pieIx = kf(k, [[10, 0], [40, -120, 'o'], [60, -120], [80, 0, 'i']]);
      g.bI = kf(k, [[8, 0], [20, 1], [76, 1], [84, 0]]);
      g.iX = kf(k, [[8, -112], [40, -285], [60, -285], [80, -112]]) + quieto * 6;
      g.iY = kf(k, [[8, -285], [40, -390], [60, -390], [80, -285]]);
      g.bD = kf(k, [[8, 0], [20, 1], [90, 1], [96, 0]]);
      g.dX = kf(k, [[8, 112], [40, 60], [60, 60], [78, 112], [84, 36], [92, 36]]) + (k > 84 && k < 92 ? Math.sin((k - 84) * 0.9) * 4 : 0);
      g.dY = kf(k, [[8, -285], [40, -770], [60, -770], [78, -400], [84, -552], [92, -552]]);
      g.manoI = 'abierta';
      g.manoD = k < 80 ? 'abierta' : 'puño';
      g.cuello = tramo(k, 82, 95);
      g.pK = kf(k, [[8, 0], [16, 1], [80, 1], [86, 0]]);
      g.parpado = 0.5;
      g.boca = k < 10 ? '' : k < 90 ? 'medio' : '';
      g.cK = kf(k, [[36, 0], [42, 1], [60, 1], [66, 0]]);
      g.cejas = 0.5;
      g.lento = Math.max(k > 10 && k < 44 ? Math.sin((Math.PI * (k - 10)) / 34) : 0, k > 58 && k < 84 ? Math.sin((Math.PI * (k - 58)) / 26) : 0);
      g.chispas = tramo(k, 40, 56);
      g.chX = -300;
      g.chY = -700;
      g.remo = kf(k, [[10, 0], [40, -0.6], [60, -0.6], [80, 0], [84, 1.9, 'o'], [88, -0.5], [92, 0.4], [96, 0]]);
      g.remoG = k >= 82 ? Math.sin((k - 82) * 1.1) * 30 * Math.max(0, 1 - (k - 82) / 14) : 0;
      break;
    }
    case 'idea': {
      // se acaricia la barba mirando arriba (0-32), la bombilla se enciende despacio (16-46), asiente (42-56),
      // la bombilla se hincha y revienta en fuegos artificiales (58-96); él, impasible
      g.bI = kf(k, [[0, 0], [8, 1], [32, 1], [40, 0]]);
      g.iX = -34 + (k > 8 && k < 32 ? Math.sin((k - 8) * 0.55) * 8 : 0);
      g.iY = -574 + (k > 8 && k < 32 ? Math.sin((k - 8) * 0.55 + 1.6) * 14 : 0);
      g.manoI = 'abierta';
      g.cab = kf(k, [[0, 0], [8, 8], [32, 8], [38, -3], [46, -3], [56, 0]]);
      g.cabY = k > 42 && k < 56 ? Math.sin((k - 42) * 0.9) * 7 : 0;
      g.mK = kf(k, [[0, 0], [6, 1], [90, 1], [96, 0]]);
      g.mX = k < 36 ? 0.5 : k < 58 ? 0.1 : 0;
      g.mY = k < 36 ? -0.8 : k < 58 ? -1 : 0.05;
      g.puntos = k < 24 ? kf(k, [[4, 0], [20, 3]]) : 0;
      g.bombilla = kf(k, [[16, 0], [32, 1, 'o'], [56, 1], [59, 1.4, 'o'], [61, 0]]);
      g.luz = k < 61 ? kf(k, [[26, 0], [46, 0.9], [56, 1]]) : 0;
      g.fuegos = k >= 58 ? k - 57 : 0;
      g.boca = k < 36 ? 'mueca' : k < 58 ? 'medio' : k < 90 ? 'plana' : '';
      g.pK = kf(k, [[54, 0], [60, 1], [90, 1], [96, 0]]);
      g.parpado = 0.42;
      g.cK = kf(k, [[0, 0], [6, 1], [90, 1], [96, 0]]);
      g.cejas = k < 58 ? 0.4 : 0;
      g.remo = kf(k, [[58, 0], [61, 2.2, 'o'], [70, 1.4], [86, 1.4], [94, 0]]);
      g.estira = kf(k, [[58, 0], [60, -0.03], [64, 0.02], [68, 0]]);
      break;
    }
    case 'helado': {
      // cucurucho (0-8) y tres bolas, ¡pop, pop, pop! (8-28); la de arriba se tambalea (28-40) y se cae; se agacha
      // (40-48) y se lanza en plancha a cámara lenta (48-62): ¡la caza a ras de suelo! (62), se levanta rodando y
      // aterriza tan tranquilo entre estrellitas (62-84), vuelve a su sitio y se relame (84-112)
      g.bD = kf(k, [[0, 0], [6, 1], [104, 1], [112, 0]]);
      g.manoD = k < 108 ? 'helado3' : '';
      g.cono = kf(k, [[0, 0], [5, 1.2, 'o'], [8, 1], [100, 1], [104, 1.15], [108, 0, 'i']]);
      g.bolas = k < 40 ? kf(k, [[8, 0], [14, 1], [15, 1], [21, 2], [22, 2], [28, 3]]) : k < 62 ? 2 : 3;
      g.bolaT = k >= 40 && k < 62 ? (k - 40) / 22 : 0;
      g.tambalea = k >= 28 && k < 40 ? Math.sin((k - 28) * 1.3) * ((k - 28) / 12) : 0;
      g.dX = kf(k, [[0, 112], [6, 150], [40, 150], [44, 130], [48, 130], [55, 60], [74, 60], [80, 150], [100, 150], [108, 112]]);
      g.dY = kf(k, [[0, -285], [6, -540], [40, -540], [44, -500], [48, -500], [55, -770], [74, -770], [80, -560], [100, -560], [108, -285]]);
      g.bI = kf(k, [[42, 0], [50, 1], [72, 1], [80, 0]]);
      g.iX = -190;
      g.iY = -340;
      g.manoI = 'abierta';
      g.agacha = kf(k, [[40, 0], [46, 40], [49, 0, 'i']]) + kf(k, [[74, 0], [77, 34, 'o'], [84, 0]]);
      g.salto = kf(k, [[46, 0], [54, 70, 'o'], [62, -225, 'i'], [64, -225], [70, -60, 'o'], [76, 0]]);
      g.giro = kf(k, [[46, 0], [54, -40], [62, -82, 'i'], [64, -82], [76, 0, 'o']]);
      g.pvX = 0;
      g.pvY = -420;
      g.dx = kf(k, [[46, 0], [62, -40], [76, -40], [84, -20], [92, 0]]);
      g.pieI = (k >= 78 && k < 92 ? Math.max(0, Math.sin((k - 78) * 0.45)) * 22 : 0) + kf(k, [[48, 0], [56, 40], [62, 16], [70, 0]]);
      g.pieD = k >= 78 && k < 92 ? Math.max(0, -Math.sin((k - 78) * 0.45)) * 22 : 0;
      g.estira = kf(k, [[44, 0], [46, -0.06], [50, 0.08], [56, 0]]) + kf(k, [[74, 0], [77, -0.1, 'o'], [82, 0.03], [86, 0]]);
      g.estela = k >= 48 && k < 66 ? (k - 48) / 18 : 0;
      g.atrapa = tramo(k, 62, 78);
      g.estrellas = k >= 76 && k < 104 ? (k - 76) / 28 : 0;
      g.boca = k < 28 ? 'medio' : k < 40 ? 'o' : k < 62 ? 'plana' : k < 86 ? 'medio' : k < 102 ? 'relame' : '';
      g.ojos = k < 8 ? '' : k < 28 ? 'feliz' : '';
      g.pK = kf(k, [[40, 0], [46, 1], [62, 1], [70, 0]]);
      g.parpado = 0.35;
      g.mK = kf(k, [[0, 0], [6, 1], [104, 1], [112, 0]]);
      g.mX = k < 28 ? 0.6 : k < 40 ? 0.5 : k < 62 ? 0 : 0.5;
      g.mY = k < 28 ? -0.4 : k < 40 ? -1 : k < 62 ? -1 : -0.5;
      g.cK = kf(k, [[28, 0], [32, 1], [40, 1], [46, 0]]);
      g.cejas = 0.9;
      g.rubor = kf(k, [[8, 0], [14, 0.3], [28, 0.3], [34, 0]]) + kf(k, [[80, 0], [86, 0.5], [100, 0.5], [108, 0]]);
      g.remo = kf(k, [[48, 0], [56, 1.2], [64, 1.2], [76, -0.3], [82, 0.6], [88, 0]]);
      break;
    }
    case 'congelado': {
      // saca un helado (0-8) y le pega un mordisco enorme (10-22); se le congela el cerebro: azul de la cabeza a los
      // pies, escarcha, copos y carámbano, tiritando (24-72); ¡se descongela de golpe! en una nube de vapor (72-100)
      g.bD = kf(k, [[0, 0], [6, 1], [92, 1], [100, 0]]);
      g.manoD = k < 94 ? 'helado3' : '';
      g.cono = kf(k, [[0, 0], [5, 1.2, 'o'], [8, 1], [88, 1], [92, 1.15], [96, 0, 'i']]);
      g.bolas = 2;
      g.bocado = k >= 15 ? 1 : 0;
      g.dX = kf(k, [[0, 112], [6, 150], [10, 150], [14, 34], [19, 34], [25, 130], [88, 130], [92, 150], [100, 112]]);
      g.dY = kf(k, [[0, -285], [6, -500], [10, -500], [14, -512], [19, -512], [25, -470], [92, -470], [100, -285]]);
      g.boca = k < 10 ? 'medio' : k < 14 ? 'grande' : k < 22 ? 'muerde' : k < 28 ? 'o' : k < 72 ? 'castanea' : k < 78 ? 'o' : k < 94 ? 'relame' : '';
      g.abre = 1;
      g.ojos = k < 10 ? '' : k < 22 ? 'cerrados' : k < 72 ? 'sorpresa' : k < 77 ? 'apretados' : '';
      g.hielo = k < 72 ? kf(k, [[24, 0], [42, 1]]) : 0;
      g.carambano = k < 72 ? kf(k, [[32, 0], [50, 1, 'o']]) : 0;
      g.tirita = k >= 30 && k < 72 ? 1 : 0;
      g.copos = k >= 26 && k < 86 ? k - 25 : 0;
      g.vapor = tramo(k, 72, 100);
      g.remo = k < 72 ? kf(k, [[22, 0], [30, 1.7, 'o']]) : kf(k, [[72, 1.7], [76, -0.4], [80, 0.4], [86, 0]]);
      g.bI = kf(k, [[26, 0], [32, 1], [70, 1], [76, 0]]);
      g.iX = -170;
      g.iY = -430;
      g.manoI = 'abierta';
      g.hunde = k >= 30 && k < 72 ? -10 : 0;
      g.estira = kf(k, [[70, 0], [72, -0.06], [75, 0.08, 'o'], [80, 0]]);
      g.salto = kf(k, [[72, 0], [75, 26, 'o'], [80, 0, 'i']]);
      g.cab = k >= 14 && k < 22 ? Math.sin((k - 14) * 1.6) * 3 : 0;
      g.mK = kf(k, [[22, 0], [26, 1], [40, 1], [46, 0]]);
      g.mY = -1;
      g.cK = kf(k, [[20, 0], [26, 1], [76, 1], [82, 0]]);
      g.cejas = k < 72 ? 1 : 0.6;
      g.rubor = kf(k, [[74, 0], [78, 0.8], [92, 0.5], [100, 0]]);
      break;
    }
    case 'zen': {
      // se agacha (0-9), salta y cruza las piernas en el aire (9-20), flota meditando con aura y pétalos (20-90),
      // abre UN ojo a cámara (58-80), baja y descruza las piernas (90-112)
      g.agacha = kf(k, [[0, 0], [8, 30], [11, 0]]) + kf(k, [[100, 0], [104, 26], [110, 0]]);
      g.salto = kf(k, [[9, 0], [20, 150, 'o'], [90, 150], [100, 0, 'i']]) + (k > 20 && k < 92 ? Math.sin((k - 20) * 0.15) * 12 : 0);
      g.zen = k >= 15 && k < 97 ? 1 : 0;
      g.puf = Math.max(tramo(k, 14, 28), tramo(k, 96, 110));
      g.aura = kf(k, [[18, 0], [34, 1], [88, 1], [100, 0]]);
      g.petalos = kf(k, [[20, 0], [36, 1], [88, 1], [104, 0]]);
      g.bI = kf(k, [[8, 0], [16, 1], [96, 1], [104, 0]]);
      g.bD = g.bI;
      g.iX = -150;
      g.iY = -270;
      g.dX = 150;
      g.dY = -270;
      g.manoI = 'zen';
      g.manoD = 'zen';
      g.ojos = k < 8 ? '' : k < 58 ? 'cerrados' : k < 80 ? 'unojo' : k < 97 ? 'cerrados' : '';
      g.boca = k < 8 ? '' : k < 97 ? 'medio' : '';
      g.mK = kf(k, [[56, 0], [60, 1], [78, 1], [82, 0]]);
      g.mX = 0.1;
      g.mY = 0.1;
      g.cab = kf(k, [[56, 0], [62, -5], [78, -5], [84, 0]]);
      g.remo = k > 20 && k < 92 ? Math.sin((k - 20) * 0.2) * 0.4 + 0.3 : 0;
      g.estira = kf(k, [[8, 0], [10, -0.05], [14, 0.06], [20, 0]]) + kf(k, [[100, 0], [103, -0.06], [108, 0]]);
      break;
    }
  }
  return g;
};

// ─────────────────────────── micro-manías ───────────────────────────
type Mania = 'reloj' | 'cuello' | 'mosca' | 'relame' | 'remolino';
const MANIAS: Mania[] = ['reloj', 'cuello', 'mosca', 'relame', 'remolino'];
const DUR_MANIA: Record<Mania, number> = {reloj: 56, cuello: 42, mosca: 72, relame: 38, remolino: 48};

/** Cada 4-7 s, a destiempo según la semilla, una manía tranquila. */
const calendario = (f: number, semilla: string) => {
  let t = 50 + random(`${semilla}-m0`) * 80;
  if (f < t) return {k: -1, tipo: 'reloj' as Mania};
  let i = 0;
  for (;;) {
    const sig = t + 120 + random(`${semilla}-m${i + 1}`) * 90;
    if (sig > f) break;
    t = sig;
    i++;
  }
  return {k: f - t, tipo: MANIAS[Math.floor(random(`${semilla}-mt${i}`) * MANIAS.length)]};
};

/** La mosca que solo él ve: da vueltas alrededor de la cabeza y se va (px locales). */
const moscaEn = (u: number) => {
  const a = u * Math.PI * 2;
  const sale = cl((u - 0.8) / 0.2);
  return [Math.sin(a * 1.5) * 160 + sale * sale * 260, -770 + Math.sin(a * 3) * 55 - sale * sale * 200];
};

/** Las únicas expresiones con las que una manía puede tocarle la cara (cejas, párpados, ojos, boca). */
const CARA_MANIA: Expresion[] = ['neutra', 'piensa', 'duda'];

/** La manía en curso. No pisa la escena: con una mano ocupada o colocada, la de esa mano se cambia por la mosca
 *  (solo mirada); sin permiso para la cara (`cara`) se queda en mirada, cabeza y remolino, y la boca solo se
 *  mueve si además no está hablando (`boca`). */
const maniaEn = (tipo: Mania, k: number, manos: {izq: boolean; der: boolean}, cara: boolean, boca: boolean): GagM | undefined => {
  if (((tipo === 'reloj' || tipo === 'remolino') && !manos.izq) || (tipo === 'cuello' && !(manos.izq && manos.der))) tipo = 'mosca';
  if (tipo === 'relame' && !(cara && boca)) tipo = manos.izq ? 'remolino' : 'mosca';
  if (k < 0 || k > DUR_MANIA[tipo]) return undefined;
  const g: GagM = {...SIN_GAG};
  switch (tipo) {
    case 'reloj': {
      // mira el reloj sin prisa, asiente «mm, bien de tiempo»
      const v = kf(k, [[0, 0], [10, 1], [44, 1], [54, 0]]);
      g.bI = v;
      g.iX = -30;
      g.iY = -480;
      g.manoI = 'puño';
      g.mK = v;
      g.mX = -0.35;
      g.mY = 1;
      g.cab = -7 * v;
      g.cabY = k > 22 && k < 36 ? Math.sin((k - 22) * 0.9) * 4 : 0;
      g.pK = v;
      g.parpado = 0.42;
      break;
    }
    case 'cuello': {
      // se ajusta el cuello de la camisa con las dos manos, barbilla arriba
      const v = kf(k, [[0, 0], [8, 1], [30, 1], [40, 0]]);
      g.bI = v;
      g.bD = v;
      g.iX = -36;
      g.iY = -552;
      g.dX = 36;
      g.dY = -552;
      g.manoI = 'puño';
      g.manoD = 'puño';
      g.cuello = tramo(k, 8, 32);
      g.cab = -6 * v;
      g.pK = v;
      g.parpado = 0.55;
      break;
    }
    case 'mosca': {
      // sigue con la mirada una mosca que solo él ve
      const u = k / DUR_MANIA.mosca;
      const [mx, my] = moscaEn(u);
      g.mosca = u;
      g.mK = kf(k, [[0, 0], [5, 1], [64, 1], [72, 0]]);
      g.mX = cl(mx / 150, -1, 1);
      g.mY = cl((my + 690) / 110, -1, 1);
      g.cab = g.mX * 5 * g.mK;
      g.cK = g.mK;
      g.cejas = 0.35;
      break;
    }
    case 'relame':
      // se relame pensando en helado
      g.boca = k > 4 && k < 34 ? 'relame' : '';
      g.ojos = k > 8 && k < 30 ? 'cerrados' : '';
      g.rubor = kf(k, [[4, 0], [10, 0.25], [30, 0.25], [36, 0]]);
      break;
    case 'remolino':
      // se aplasta el remolino con la mano… y vuelve a saltar
      g.bI = kf(k, [[0, 0], [8, 1], [26, 1], [34, 0]]);
      g.iX = -6;
      g.iY = -812;
      g.manoI = 'abierta';
      g.remo = kf(k, [[8, 0], [12, -1.2], [26, -1.2], [29, 1.8, 'o'], [34, -0.4], [40, 0.3], [46, 0]]);
      g.mK = kf(k, [[0, 0], [6, 1], [40, 1], [46, 0]]);
      g.mY = -1;
      g.mX = 0.2;
      g.cK = g.mK;
      g.cejas = 0.6;
      g.boca = k > 30 && k < 44 ? 'plana' : '';
      break;
  }
  if (!cara) {
    g.cK = 0;
    g.pK = 0;
    g.ojos = '';
    g.rubor = 0;
  }
  if (!cara || !boca) g.boca = '';
  return g;
};

// ─────────────────────────── piezas de dibujo ───────────────────────────
const ZAPATILLA = 'M -32 12 Q -36 -16 -4 -20 Q 20 -22 34 -6 Q 46 4 47 12 Z';
const PUNTERA_D = 'M 20 -11 Q 42 -6 47 8 L 47 12 L 16 12 Q 12 0 20 -11 Z';
const GOTA_D = 'M 0 -22 Q 15 -2 13 9 Q 11 22 0 22 Q -11 22 -13 9 Q -15 -2 0 -22 Z';

/** Gota con volumen (sudor, lagrimita). */
const gota = (x: number, y: number, s: number, clave: string, color = GOTA) => (
  <g key={clave} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={GOTA_D} fill={oscurece(color, 0.78)} transform="translate(0 4)" />
    <path d={GOTA_D} fill={color} />
    <ellipse cx={-4} cy={6} rx={3.5} ry={6} fill="rgba(255,255,255,.75)" />
  </g>
);

/** Una bola de helado con volumen, chorretones y brillo (y, si `mordida`, un mordisco arriba a la derecha). */
const bola = (x: number, y: number, r: number, color: string, clave: string, mordida = false, cereza = false) => {
  const cuerpo = mordida
    ? (() => {
        const A = [x + r * Math.cos(rad(-8)), y + r * Math.sin(rad(-8))];
        const B = [x + r * Math.cos(rad(-82)), y + r * Math.sin(rad(-82))];
        const M = [x + r * 0.62 * Math.cos(rad(-45)), y + r * 0.62 * Math.sin(rad(-45))];
        const rb = r * 0.3;
        return `M ${A[0]} ${A[1]} A ${r} ${r} 0 1 1 ${B[0]} ${B[1]} A ${rb} ${rb} 0 0 0 ${M[0]} ${M[1]} A ${rb} ${rb} 0 0 0 ${A[0]} ${A[1]} Z`;
      })()
    : `M ${x - r} ${y} A ${r} ${r} 0 1 1 ${x + r} ${y} A ${r} ${r} 0 1 1 ${x - r} ${y} Z`;
  return (
    <g key={clave}>
      <path d={cuerpo} fill={oscurece(color, 0.82)} transform="translate(0 5)" />
      <path d={cuerpo} fill={color} />
      {[-0.62, -0.1, 0.5].map((d, i) => (
        <ellipse key={`${clave}ch${i}`} cx={x + d * r} cy={y + r * (0.86 - Math.abs(d) * 0.3) + (i === 1 ? 6 : 2)} rx={r * 0.2} ry={r * (i === 1 ? 0.3 : 0.2)} fill={color} />
      ))}
      <path d={`M ${x - r * 0.62} ${y - r * 0.3} Q ${x - r * 0.45} ${y - r * 0.7} ${x - r * 0.05} ${y - r * 0.78}`} stroke="rgba(255,255,255,.7)" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" />
      {mordida && [0, 1, 2].map((i) => <circle key={`${clave}m${i}`} cx={x + r * (0.35 + i * 0.16)} cy={y - r * (0.72 - i * 0.2)} r={2.2} fill={oscurece(color, 0.7)} />)}
      {cereza && (
        <g key={`${clave}cer`}>
          <path d={`M ${x + 2} ${y - r - 8} Q ${x + 6} ${y - r - 26} ${x + 16} ${y - r - 30}`} stroke="#3aa35a" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <circle cx={x + 1} cy={y - r - 3} r={9.5} fill={oscurece(CEREZA, 0.75)} />
          <circle cx={x} cy={y - r - 6} r={9} fill={CEREZA} />
          <circle cx={x - 3} cy={y - r - 9} r={3} fill="rgba(255,255,255,.8)" />
        </g>
      )}
    </g>
  );
};
const CENTRO_BOLA = [[0, -64], [-2, -96], [2, -126]];
const RADIO_BOLA = [28, 26, 23];

/** Cucurucho con n bolas (fraccionario: la última crece con rebote); `tamb` tambalea la de arriba. */
const cucurucho = (x: number, y: number, n: number, tamb: number, mordida: boolean, clave: string) => {
  const conoD = `M ${x - 26} ${y - 42} Q ${x} ${y - 50} ${x + 26} ${y - 42} L ${x + 3} ${y + 24} Q ${x} ${y + 30} ${x - 3} ${y + 24} Z`;
  const tope = Math.ceil(n - 0.001) - 1;
  return (
    <g key={clave}>
      <path d={conoD} fill={BARQUILLO_S} transform="translate(0 5)" />
      <path d={conoD} fill={BARQUILLO} />
      <path d={`M ${x - 18} ${y - 34} L ${x + 5} ${y + 8} M ${x - 4} ${y - 40} L ${x + 13} ${y - 12} M ${x + 18} ${y - 34} L ${x - 5} ${y + 8} M ${x + 4} ${y - 40} L ${x - 13} ${y - 12}`} stroke={BARQUILLO_S} strokeWidth={3} strokeLinecap="round" />
      {[0, 1, 2].map((i) => {
        const sc = n >= i + 1 ? 1 : reboteC(cl(n - i));
        if (n - i <= 0.02) return null;
        const [cx0, cy0] = CENTRO_BOLA[i];
        const r = RADIO_BOLA[i];
        const cx = x + cx0;
        const cy = y + cy0;
        const giro = i === tope ? tamb * 28 : 0;
        return (
          <g key={`${clave}b${i}`} transform={`rotate(${giro} ${cx} ${cy + r}) translate(${cx} ${cy + r}) scale(${Math.max(0.01, sc)}) translate(${-cx} ${-(cy + r)})`}>
            {bola(cx, cy, r, BOLAS[i], `${clave}bola${i}`, mordida && i === tope, i === tope)}
          </g>
        );
      })}
      <rect x={x - 28} y={y - 52} width={56} height={13} rx={6.5} fill={aclara(BARQUILLO, 0.28)} />
      <path d={`M ${x - 22} ${y - 48} L ${x - 6} ${y - 48}`} stroke="rgba(255,255,255,.6)" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

// ─────────────────────────── el personaje ───────────────────────────

export const Personaje: React.FC<PropsPersonaje> = ({base = {}, claves = [], semilla = 'mateo'}) => {
  const f = useCurrentFrame();
  const sid = semilla.replace(/[^a-zA-Z0-9_-]/g, '_');
  const b: PoseP = {...POSE_P, ...base};
  const ordenadas = [...claves].sort((x, y) => x.t - y.t);
  let estado = b;
  const cs: Clave[] = ordenadas.map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: aPose(estado)};
  });
  const b0: Pose = {...POSE_BASE, ...aPose(b)};

  // el gag en curso en el fotograma t (el de la última clave con extra.gag) o, si no hay, una micro-manía
  const gagT = (t: number) => {
    let tg = -Infinity;
    let ng = '';
    for (const c of ordenadas) {
      if (c.t > t) break;
      if (c.p.extra && 'gag' in c.p.extra) {
        tg = c.t;
        ng = String(c.p.extra.gag);
      }
    }
    return gagEn(ng, t - tg);
  };
  // lo que la escena ha pedido hasta el fotograma t: la expresión y si ha colocado alguna mano (mIx… en extra)
  const pedidoT = (t: number) => {
    let expresion = b.expresion;
    const x: Record<string, unknown> = {...(b.extra ?? {})};
    for (const c of ordenadas) {
      if (c.t > t) break;
      if (c.p.expresion !== undefined) expresion = c.p.expresion;
      Object.assign(x, c.p.extra ?? {});
    }
    return {expresion, izq: 'mIx' in x || 'mIy' in x, der: 'mDx' in x || 'mDy' in x};
  };
  // una mano está libre si la escena no la ha colocado, no sujeta nada y está en reposo, de pie y en el suelo
  const libres = (q: Pose, pide: {izq: boolean; der: boolean}) => {
    const cuerpo = !q.sentado && Math.abs(q.salto) < 4;
    return {
      izq: cuerpo && !pide.izq && q.manoIzq === 'abierta' && q.rasca < 0.05 && Math.abs(q.mIx + 112) < 16 && Math.abs(q.mIy + 285) < 16,
      der: cuerpo && !pide.der && q.manoDer === 'abierta' && q.ondea < 0.05 && Math.abs(q.mDx - 112) < 16 && Math.abs(q.mDy + 285) < 16,
    };
  };
  const en = (t: number) => {
    const q = poseEn(t, b0, cs);
    let g = gagT(t);
    if (!g && q.habla < 0.3 && q.anda < 0.1 && q.teclea < 0.05) {
      const c = calendario(t, semilla);
      const pide = pedidoT(t);
      g = maniaEn(c.tipo, c.k, libres(q, pide), CARA_MANIA.includes(pide.expresion), q.habla <= 0);
    }
    return {q, g, p: conGag(q, g)};
  };
  const {q, g: G, p} = en(f);
  const g0 = G ?? SIN_GAG;
  const s = Math.max(0.01, q.s);
  let volt = b.voltea;
  for (const c of ordenadas) {
    if (c.t > f) break;
    if (c.p.voltea !== undefined) volt = c.p.voltea;
  }

  // ── inercias: el remolino y la bolsa son muelles amortiguados de lo que ha hecho el cuerpo ──
  const NM = 22;
  const H = Array.from({length: NM + 2}, (_, i) => {
    const e = en(f - i);
    return [e.p.x / s, e.p.salto / s, e.p.inclina + e.p.cabeza + (e.g?.giro ?? 0)];
  });
  let ux = 0;
  let uy = 0;
  let ua = 0;
  for (let i = 0; i < NM; i++) {
    const k = (Math.exp(-0.13 * i) * Math.sin(0.42 * (i + 1))) / 0.42;
    const acc = (j: number) => H[i][j] - 2 * H[i + 1][j] + H[i + 2][j];
    ux -= k * acc(0);
    uy -= k * acc(1);
    ua -= k * acc(2);
  }
  const vx = H[0][0] - H[1][0];

  // ── vida propia: respira, parpadea DESPACIO, se mece ──
  const r = random(semilla);
  const resp = Math.sin(f / 15 + r * 6);
  const periodo = 110 + Math.floor(r * 70);
  const fase = (f + Math.floor(r * 300)) % periodo;
  const parpadeo = fase < 11 ? Math.sin((Math.PI * fase) / 11) : 0;
  const parpado = Math.max(p.parpado, parpadeo);
  const fa = f / 4.2 + r * 6;
  const alzaI = Math.max(0, Math.sin(fa)) * 46 * p.anda;
  const alzaD = Math.max(0, Math.sin(fa + Math.PI)) * 46 * p.anda;
  const bote = Math.abs(Math.sin(fa)) * 10 * p.anda - g0.agacha;
  const nod = p.asiente * Math.sin(f / 3.6) * 6;
  const inclCabeza = p.cabeza + Math.sin(f / 29 + r * 5) * 1.6;
  const zen = g0.zen > 0.5;
  const dyT = p.sentado || zen ? 85 : 0;
  const hombro = resp * 2.6;
  const hunde = g0.hunde;
  const hipY = -330 + dyT;
  const sy = -548 + dyT - hombro + hunde;
  const wy = hipY + 12;
  const hy = -668 + dyT - hombro * 0.8 + nod + hunde + g0.cabY;
  const mx = cl(p.miraX, -1, 1);
  const my = cl(p.miraY, -1, 1);
  const fx = mx * 12;
  const fy = my * 8;
  const tirita = g0.tirita ? Math.sin(f * 2.9) * 3.5 : 0;
  const giroT = g0.giro + p.inclina;
  const remoAng = cl(ux * 1.5 + ua * 1.8 - vx * 0.6, -60, 60) + Math.sin(f / 23 + r * 4) * 4;
  const remoSube = cl(p.remo + cl(uy * 0.06, -0.9, 1.2), -1.3, 2.4);
  const bolsaAng = cl(ux * 0.9 + ua * 1.3 - vx * 0.5, -40, 40) - giroT * 0.85 + Math.sin(fa * 2) * 5 * p.anda + g0.bolsa;

  // ── congelado: el hielo baja de la cabeza a los pies ──
  const yHielo = mix(-900, 40, g0.hielo);
  const Hc = (c: string, y: number) => (g0.hielo > 0.001 ? mezclaC(c, HIELO, 0.82 * cl((yHielo - y) / 90)) : c);
  const piel = Hc(PIEL, hy);
  const pielS = Hc(PIEL_S, hy);

  // ── brazos ──
  const brazo = (lado: 1 | -1) => {
    const mano = lado < 0 ? p.manoIzq : p.manoDer;
    let tx = lado < 0 ? p.mIx : p.mDx;
    let ty = (lado < 0 ? p.mIy : p.mDy) + dyT;
    if (mano === 'saluda') tx += Math.sin(f / 2.6) * 26 * p.ondea;
    if (lado < 0) {
      tx += Math.sin(f / 1.8) * 9 * p.rasca;
      ty += Math.cos(f / 1.8) * 6 * p.rasca;
    }
    if (mano === 'movil') ty += Math.sin(f * 1.3) * 2 * p.teclea;
    const sx = lado * 94;
    const s0 = -522 + dyT - hombro + hunde;
    const {ex, ey, hx, hy: y} = ik(sx, s0, tx, ty, 132, 126, lado);
    const ang = Math.atan2(y - ey, hx - ex);
    const u = [Math.cos(ang), Math.sin(ang)];
    return {sx, s0, ex, ey, hx, hy: y, ang, u, mun: [hx - u[0] * 27, y - u[1] * 27], mano, lado};
  };
  type Brazo = ReturnType<typeof brazo>;
  const brazos = [brazo(-1), brazo(1)];

  const manga = (a: Brazo) => {
    const d = `M ${a.sx} ${a.s0} L ${a.ex} ${a.ey} L ${a.mun[0]} ${a.mun[1]}`;
    const [wx, wy2] = a.mun;
    const [u0, u1] = a.u;
    const cj = Hc(JERSEY, a.ey);
    return (
      <g key={`manga${a.lado}`}>
        <path d={d} stroke={Hc(JERSEY_S, a.ey)} strokeWidth={48} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 7)" />
        <path d={d} stroke={cj} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke={Hc(JERSEY_P, a.ey)} strokeWidth={30} fill="none" strokeDasharray="0.1 10" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
        <path d={`M ${a.sx - a.lado * 8} ${a.s0 - 10} Q ${(a.sx + a.ex) / 2 - a.lado * 16} ${(a.s0 + a.ey) / 2} ${a.ex - a.lado * 12} ${a.ey}`} stroke="rgba(255,255,255,.3)" strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* puño de punto del jersey y, asomando, el de la camisa con su botón */}
        <line x1={wx - u0 * 16} y1={wy2 - u1 * 16} x2={wx - u0 * 2} y2={wy2 - u1 * 2} stroke={Hc(JERSEY_S, wy2)} strokeWidth={50} strokeLinecap="round" />
        {[-14, -5, 4, 13].map((o) => (
          <line key={`canale${a.lado}${o}`} x1={wx - u0 * 15 - u1 * o} y1={wy2 - u1 * 15 + u0 * o} x2={wx - u0 * 3 - u1 * o} y2={wy2 - u1 * 3 + u0 * o} stroke={oscurece(JERSEY_S, 0.85)} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
        ))}
        <line x1={wx + u0 * 3} y1={wy2 + u1 * 3 + 3} x2={wx + u0 * 11} y2={wy2 + u1 * 11 + 3} stroke={CAMISA_S} strokeWidth={42} strokeLinecap="round" />
        <line x1={wx + u0 * 3} y1={wy2 + u1 * 3} x2={wx + u0 * 11} y2={wy2 + u1 * 11} stroke={Hc(CAMISA, wy2)} strokeWidth={40} strokeLinecap="round" />
        <circle cx={wx + u0 * 7 - u1 * 13 * a.lado} cy={wy2 + u1 * 7 + u0 * 13 * a.lado} r={3.2} fill={CAMISA_S} />
      </g>
    );
  };

  /** El reloj de correa de cuero, en la muñeca izquierda. */
  const reloj = (a: Brazo) => {
    const [u0, u1] = a.u;
    const px = a.hx - u0 * 15;
    const py = a.hy - u1 * 15;
    const n = [-u1, u0];
    return (
      <g key="reloj">
        <line x1={px - n[0] * 21} y1={py - n[1] * 21} x2={px + n[0] * 21} y2={py + n[1] * 21} stroke={CUERO_S} strokeWidth={13} strokeLinecap="round" transform="translate(0 2)" />
        <line x1={px - n[0] * 21} y1={py - n[1] * 21} x2={px + n[0] * 21} y2={py + n[1] * 21} stroke={Hc(CUERO, py)} strokeWidth={12} strokeLinecap="round" />
        <circle cx={px} cy={py + 2} r={12.5} fill={oscurece(ORO, 0.7)} />
        <circle cx={px} cy={py} r={12.5} fill={ORO} />
        <circle cx={px} cy={py} r={9} fill="#fbf8ff" />
        <path d={`M ${px} ${py} L ${px} ${py - 6} M ${px} ${py} L ${px + 4.5} ${py + 1.5}`} stroke={TINTA} strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={px - 3.5} cy={py - 4} r={2.2} fill="rgba(255,255,255,.9)" />
      </g>
    );
  };

  // ── manos (las 8 del humano de serie y las de los gags) ──
  const manoSvg = (a: Brazo) => {
    const {hx, hy: y, lado, mano} = a;
    const pc = Hc(PIEL, y);
    const ps = Hc(PIEL_S, y);
    const puno = (
      <g>
        <circle cx={hx} cy={y + 4} r={25} fill={ps} />
        <circle cx={hx} cy={y} r={24} fill={pc} />
        <path d={`M ${hx - 15} ${y - 6} Q ${hx - 9} ${y - 12} ${hx - 3} ${y - 6} M ${hx - 3} ${y - 7} Q ${hx + 3} ${y - 13} ${hx + 9} ${y - 7} M ${hx + 9} ${y - 6} Q ${hx + 14} ${y - 10} ${hx + 18} ${y - 4}`} stroke={ps} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        <path d={`M ${hx - lado * 20} ${y + 4} Q ${hx - lado * 6} ${y + 14} ${hx + lado * 8} ${y + 8}`} stroke={ps} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={`M ${hx - 12} ${y - 16} Q ${hx - 4} ${y - 21} ${hx + 6} ${y - 19}`} stroke="rgba(255,255,255,.35)" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
    switch (mano) {
      case 'pulgar':
        return (
          <g>
            {puno}
            <rect x={hx - 9 - lado * 4} y={y - 58} width={19} height={42} rx={9.5} fill={ps} transform="translate(0 3)" />
            <rect x={hx - 9 - lado * 4} y={y - 58} width={19} height={42} rx={9.5} fill={pc} />
            <rect x={hx - 5 - lado * 4} y={y - 54} width={11} height={9} rx={4.5} fill={aclara(pc, 0.4)} />
          </g>
        );
      case 'dedo':
        return (
          <g>
            {puno}
            <rect x={hx - 8 + lado * 3} y={y - 60} width={16} height={42} rx={8} fill={ps} transform="translate(0 3)" />
            <rect x={hx - 8 + lado * 3} y={y - 60} width={16} height={42} rx={8} fill={pc} />
            <rect x={hx - 4.5 + lado * 3} y={y - 56} width={9} height={8} rx={4} fill={aclara(pc, 0.4)} />
          </g>
        );
      case 'saluda':
        return (
          <g transform={`rotate(${Math.sin(f / 2.6) * 12 * p.ondea} ${hx} ${y})`}>
            {[-19, -6.5, 6.5, 19].map((dx, i) => (
              <rect key={`dedoS${lado}${i}`} x={hx + dx - 7} y={y - 54 + Math.abs(dx) * 0.45} width={14} height={42} rx={7} fill={pc} />
            ))}
            <ellipse cx={hx} cy={y - 2} rx={27} ry={25} fill={ps} />
            <ellipse cx={hx} cy={y - 5} rx={26} ry={24} fill={pc} />
            <rect x={hx - lado * 30 - 7} y={y - 18} width={14} height={30} rx={7} fill={pc} transform={`rotate(${-lado * 40} ${hx - lado * 30} ${y})`} />
            <path d={`M ${hx - 10} ${y + 2} Q ${hx} ${y + 8} ${hx + 10} ${y + 2}`} stroke={ps} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'movil': {
        const toque = p.teclea > 0.1 && Math.sin(f * 1.3) > 0 ? 5 : 0;
        const brilloP = g0.flash > 0.05 ? g0.flash : 0;
        return (
          <g>
            <rect x={hx - 33} y={y - 90} width={66} height={112} rx={15} fill={oscurece('#2ef0a4', 0.7)} transform="translate(0 4)" />
            <rect x={hx - 33} y={y - 92} width={66} height={112} rx={15} fill="#2ef0a4" />
            <rect x={hx - 26} y={y - 85} width={52} height={96} rx={10} fill={TINTA} />
            <rect x={hx - 23} y={y - 82} width={46} height={90} rx={8} fill={brilloP > 0 ? '#ffffff' : '#59e1ff'} />
            <path d={`M ${hx - 8} ${y - 46} L ${hx + 8} ${y - 46} L ${hx} ${y - 26} Z`} fill={BARQUILLO} />
            <circle cx={hx} cy={y - 52} r={9} fill={FRESA} />
            <rect x={hx - 16} y={y - 74} width={32} height={6} rx={3} fill="rgba(255,255,255,.75)" />
            <rect x={hx - 16} y={y - 16} width={22} height={6} rx={3} fill="rgba(255,255,255,.55)" />
            <circle cx={hx} cy={y - 40} r={62} fill="#59e1ff" opacity={0.1} />
            {puno}
            <rect x={hx - 7 - lado * 6} y={y - 38 - toque} width={14} height={28} rx={7} fill={pc} />
          </g>
        );
      }
      case 'helado':
        return (
          <g>
            {cucurucho(hx, y, 2, 0, false, `cono${lado}`)}
            {puno}
          </g>
        );
      case 'helado3': {
        const sc = Math.max(0.01, g0.cono);
        return (
          <g>
            <g transform={`rotate(${-giroT} ${hx} ${y}) translate(${hx} ${y}) scale(${sc}) translate(${-hx} ${-y})`}>
              {cucurucho(hx, y, g0.bolaT > 0 ? 2 : g0.bolas, g0.tambalea, g0.bocado > 0.5, `cono3${lado}`)}
            </g>
            {puno}
          </g>
        );
      }
      case 'saco':
        return (
          <g>
            {puno}
          </g>
        );
      case 'zen':
        // palma arriba y el pulgar y el índice haciendo un círculo (mudra)
        return (
          <g>
            <ellipse cx={hx} cy={y + 4} rx={27} ry={16} fill={ps} />
            <ellipse cx={hx} cy={y} rx={26} ry={15} fill={pc} />
            {[-14, -4, 6].map((dx, i) => (
              <ellipse key={`zenD${lado}${i}`} cx={hx + lado * dx} cy={y - 10 - i * 2} rx={6.5} ry={12} fill={pc} transform={`rotate(${lado * (18 - i * 10)} ${hx + lado * dx} ${y - 10})`} />
            ))}
            <circle cx={hx + lado * 18} cy={y - 16} r={10} fill="none" stroke={pc} strokeWidth={7} />
            <circle cx={hx + lado * 18} cy={y - 16} r={10} fill="none" stroke={ps} strokeWidth={2} opacity={0.6} />
          </g>
        );
      default: {
        // abierta: palma con cuatro dedos y el pulgar, orientada con el brazo
        const giro = (a.ang * 180) / Math.PI - 90;
        return (
          <g transform={`rotate(${giro} ${hx} ${y})`}>
            <g transform="translate(0 4)" fill={ps}>
              <ellipse cx={hx} cy={y} rx={23} ry={22} />
              {[-13.5, -4.5, 4.5, 13.5].map((dx, i) => <rect key={`dS${lado}${i}`} x={hx + dx - 5} y={y + 4} width={10} height={i === 1 || i === 2 ? 30 : 25} rx={5} />)}
            </g>
            <ellipse cx={hx} cy={y} rx={23} ry={22} fill={pc} />
            {[-13.5, -4.5, 4.5, 13.5].map((dx, i) => <rect key={`d${lado}${i}`} x={hx + dx - 5} y={y + 4} width={10} height={i === 1 || i === 2 ? 30 : 25} rx={5} fill={pc} />)}
            <ellipse cx={hx - lado * 21} cy={y + 2} rx={8} ry={15} fill={pc} transform={`rotate(${lado * 28} ${hx - lado * 21} ${y + 2})`} />
            <path d={`M ${hx - 13} ${y + 12} L ${hx + 13} ${y + 12}`} stroke={ps} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
          </g>
        );
      }
    }
  };

  /** El saco de monedas (manoDer/manoIzq: 'saco'), colgando de la mano. */
  const saco = (a: Brazo) => (
    <g key={`saco${a.lado}`} transform={`translate(${a.hx + a.lado * 64} ${a.hy - 14}) rotate(${-14 * a.lado + Math.sin(f / 5) * 4 * p.anda}) scale(1.15)`}>
      <path d="M -70 -60 Q -110 70 -40 92 L 40 92 Q 110 70 70 -60 Z" fill="#b8924e" transform="translate(0 10)" />
      <path d="M -70 -60 Q -110 70 -40 92 L 40 92 Q 110 70 70 -60 Z" fill="#d8b36a" />
      <path d="M -40 -60 L -52 -96 L 52 -96 L 40 -60 Z" fill="#c29a4e" />
      <rect x={-50} y={-74} width={100} height={18} rx={9} fill="#8a5a1d" />
      <circle cx={0} cy={36} r={34} fill={ORO} />
      <circle cx={0} cy={39} r={34} fill={oscurece(ORO, 0.8)} opacity={0.5} />
      <circle cx={0} cy={36} r={34} fill={ORO} />
      <text x={0} y={56} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={56} fill="#8a5a1d">€</text>
      <path d="M -60 -30 Q -74 10 -60 46" stroke="rgba(255,255,255,.35)" strokeWidth={9} fill="none" strokeLinecap="round" />
      {[-40, -14, 14, 40].map((x) => <line key={`costS${x}`} x1={x} y1={-56} x2={x * 1.1} y2={-46} stroke="#8a5a1d" strokeWidth={3} strokeLinecap="round" />)}
    </g>
  );

  // ── piernas: vaqueros con costura naranja y el bajo vuelto, calcetines de rayas y zapatillas de lona ──
  function zapato(x: number, y: number, lado: number, clave: string) {
    return (
      <g key={clave} transform={`translate(${x} ${y + 10}) scale(${lado} 1)`}>
        <path d={ZAPATILLA} fill={Hc(ZAPA_S, -10)} transform="translate(0 7)" />
        <path d={ZAPATILLA} fill={Hc(ZAPA, -10)} />
        <path d={PUNTERA_D} fill={Hc(PUNTERA, -10)} />
        <path d="M 24 -6 Q 36 -4 42 4" stroke="rgba(255,255,255,.9)" strokeWidth={3} fill="none" strokeLinecap="round" />
        <rect x={-35} y={9} width={84} height={14} rx={7} fill={Hc(SUELA, -10)} />
        <path d="M -30 16 L 44 16" stroke={JERSEY} strokeWidth={3} strokeLinecap="round" />
        <path d="M -4 -18 L 12 -9 M 10 -19 L -4 -8 M 2 -14 L 18 -4" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" />
        {[[-6, -18], [12, -18], [-4, -7], [16, -5]].map(([ox, oy], i) => <circle key={`ojal${i}`} cx={ox} cy={oy} r={2} fill={ZAPA_S} />)}
        <circle cx={-20} cy={-2} r={7} fill="#fff" />
        <path d={estrella5(5)} transform="translate(-20 -2)" fill={JERSEY} />
        <path d="M -26 -8 Q -20 -17 -8 -18" stroke="rgba(255,255,255,.55)" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  /** La pierna de la cadera A a la rodilla K y al pie F (vaquero, bajo vuelto, calcetín y zapatilla). */
  const pierna3 = (A: number[], K: number[], F: number[], lado: number, clave: string, zap = true) => {
    const L = Math.hypot(F[0] - K[0], F[1] - K[1]) || 1;
    const u = [(F[0] - K[0]) / L, (F[1] - K[1]) / L];
    const C = [F[0] - u[0] * 34, F[1] - u[1] * 34];
    const n = [-u[1] * lado, u[0] * lado];
    const pts = (o: number) => `M ${A[0] + lado * o} ${A[1]} L ${K[0] + lado * o} ${K[1]} L ${C[0] + n[0] * o} ${C[1] + n[1] * o}`;
    const cv = Hc(VAQUERO, K[1]);
    return (
      <g key={clave}>
        <path d={pts(0)} stroke={Hc(VAQUERO_S, K[1])} strokeWidth={62} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 6)" />
        <path d={pts(0)} stroke={cv} strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pts(20)} stroke={COSTURA} strokeWidth={3} strokeDasharray="7 6" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
        <path d={pts(-12)} stroke="rgba(255,255,255,.14)" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={K[0] + lado * 4} cy={K[1] - 4} r={11} fill="rgba(255,255,255,.12)" />
        {/* calcetín de rayas */}
        <line x1={C[0]} y1={C[1]} x2={F[0] - u[0] * 8} y2={F[1] - u[1] * 8} stroke={Hc(CALCETIN_B, F[1])} strokeWidth={38} strokeLinecap="round" />
        {[0.42, 0.78].map((t, i) => (
          <line key={`raya${clave}${i}`} x1={C[0] + u[0] * (t * 26 - 3)} y1={C[1] + u[1] * (t * 26 - 3)} x2={C[0] + u[0] * (t * 26 + 3)} y2={C[1] + u[1] * (t * 26 + 3)} stroke={Hc(CALCETIN_A, F[1])} strokeWidth={39} />
        ))}
        {/* bajo vuelto */}
        <g transform={`translate(${C[0]} ${C[1]}) rotate(${(Math.atan2(u[1], u[0]) * 180) / Math.PI - 90})`}>
          <rect x={-33} y={-8} width={66} height={20} rx={9} fill={Hc(VAQUERO_S, F[1])} transform="translate(0 4)" />
          <rect x={-33} y={-8} width={66} height={20} rx={9} fill={Hc(VAQUERO_C, F[1])} />
          <path d="M -27 -2 L 27 -2" stroke={COSTURA} strokeWidth={2.5} strokeDasharray="5 5" strokeLinecap="round" />
          <path d="M -26 6 L 26 6" stroke="rgba(255,255,255,.25)" strokeWidth={3} strokeLinecap="round" />
        </g>
        {zap && zapato(F[0], F[1], lado, `zap${clave}`)}
      </g>
    );
  };
  const pierna = (lado: 1 | -1) => {
    const hx = lado * 44;
    if (p.sentado) {
      const sw = Math.sin(f / 7 + (lado > 0 ? 0 : Math.PI) + r * 3) * p.balancea;
      const kx = lado * 66;
      const ky = hipY + 36;
      const px = lado * 66 + sw * 14;
      const py = -30 - Math.max(0, sw) * 12;
      return (
        <g key={`pierna${lado}`}>
          {pierna3([kx, ky], [kx, ky], [px, py], lado, `sp${lado}`)}
          <line x1={hx} y1={hipY} x2={kx} y2={ky} stroke={Hc(VAQUERO_S, ky)} strokeWidth={80} strokeLinecap="round" transform="translate(0 4)" />
          <line x1={hx} y1={hipY} x2={kx} y2={ky} stroke={Hc(VAQUERO, ky)} strokeWidth={76} strokeLinecap="round" />
          <circle cx={kx + lado * 6} cy={ky - 8} r={14} fill="rgba(255,255,255,.15)" />
          <path d={`M ${kx + lado * 34} ${ky - 18} Q ${kx + lado * 38} ${ky + 4} ${kx + lado * 32} ${ky + 24}`} stroke={COSTURA} strokeWidth={3} strokeDasharray="7 6" fill="none" strokeLinecap="round" />
        </g>
      );
    }
    const alza = (lado < 0 ? alzaI : alzaD) + (lado < 0 ? g0.pieI : g0.pieD);
    const pieX = lado < 0 ? g0.pieIx : g0.pieDx;
    const {ex, ey, hx: fxp, hy: fyp} = ik(hx, hipY - bote, lado * 50 + pieX, -30 - alza, 149, 149, lado, 0);
    return pierna3([hx, hipY - bote], [ex, ey], [fxp, fyp], lado, `pierna${lado}`);
  };
  /** Piernas cruzadas (zen): la izquierda por detrás, la derecha por delante. */
  const piernasZen = () => {
    const ky = hipY + 58;
    return (
      <g key="piernasZen">
        {pierna3([-40, hipY + 20], [-150, ky], [44, ky + 30], -1, 'zenI', false)}
        {zapato(44, ky + 20, 1, 'zapZenI')}
        {pierna3([40, hipY + 20], [150, ky], [-44, ky + 18], 1, 'zenD', false)}
        {zapato(-44, ky + 8, -1, 'zapZenD')}
      </g>
    );
  };

  // ── tronco: jersey rosa de punto fino, cuello de camisa, cucurucho bordado ──
  const torsoD = `M -86 ${wy} C -92 ${wy - 80} -108 ${sy + 60} -104 ${sy + 26} Q -100 ${sy} -62 ${sy - 6} L 62 ${sy - 6} Q 100 ${sy} 104 ${sy + 26} C 108 ${sy + 60} 92 ${wy - 80} 86 ${wy} Z`;
  const anchoT = (y: number) => (y < sy + 26 ? mix(62, 104, cl((y - sy + 6) / 32)) : mix(106, 86, cl((y - sy - 26) / Math.max(1, wy - sy - 26))));
  let punto = '';
  for (let y = sy + 40, fila = 0; y < wy - 34; y += 19, fila++) {
    const w = anchoT(y) - 18;
    for (let x = -w + (fila % 2 ? 9 : 0); x <= w; x += 18) punto += `M ${x - 5} ${y - 3} L ${x} ${y + 2} L ${x + 5} ${y - 3} `;
  }
  const cjT = Hc(JERSEY, sy + 100);
  const tiron = g0.cuello > 0 ? Math.sin(Math.PI * g0.cuello * 3) * Math.sin(Math.PI * g0.cuello) : 0;
  const yCu = sy - 6 - tiron * 6;
  const puntaCuello = (l: number) =>
    `M ${l * 8} ${yCu - 6} Q ${l * 30} ${yCu - 14 - tiron * 4} ${l * 48} ${yCu - 8 - tiron * 6} Q ${l * 46} ${yCu + 12} ${l * 31} ${yCu + 27 + tiron * 3} Q ${l * 18} ${yCu + 12} ${l * 8} ${yCu - 6} Z`;
  const tronco = (
    <g key="tronco">
      {/* cintura del vaquero: remaches y bragueta con pespunte naranja */}
      <rect x={-94} y={hipY - 26} width={188} height={68} rx={30} fill={Hc(VAQUERO_S, hipY)} transform="translate(0 6)" />
      <rect x={-94} y={hipY - 26} width={188} height={68} rx={30} fill={Hc(VAQUERO, hipY)} />
      <path d={`M 10 ${hipY + 6} L 10 ${hipY + 30} Q 10 ${hipY + 40} 0 ${hipY + 42}`} stroke={COSTURA} strokeWidth={3} strokeDasharray="6 5" fill="none" strokeLinecap="round" />
      {[-66, 66].map((x) => <circle key={`remache${x}`} cx={x} cy={hipY + 22} r={5} fill={REMACHE} />)}
      {[-66, 66].map((x) => <circle key={`remacheB${x}`} cx={x - 1.5} cy={hipY + 20.5} r={1.8} fill="#fff" />)}
      {/* el jersey: sombra del mismo tono, punto fino, costado en sombra, brillo y elástico de punto */}
      <path d={torsoD} fill={Hc(JERSEY_S, sy + 100)} transform="translate(0 12)" />
      <path d={torsoD} fill={cjT} />
      <path d={punto} stroke={Hc(JERSEY_P, sy + 100)} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
      <path d={`M 44 ${sy - 6} L 62 ${sy - 6} Q 100 ${sy} 104 ${sy + 26} C 108 ${sy + 60} 92 ${wy - 80} 86 ${wy} L 54 ${wy} C 72 ${wy - 90} 70 ${sy + 50} 44 ${sy - 6} Z`} fill={Hc(JERSEY_S, sy + 100)} opacity={0.5} />
      <path d={`M -88 ${sy + 24} Q -72 ${sy + 4} -42 ${sy + 2}`} stroke="rgba(255,255,255,.34)" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M -94 ${sy + 60} Q -96 ${sy + 110} -88 ${sy + 150}`} stroke="rgba(255,255,255,.18)" strokeWidth={7} fill="none" strokeLinecap="round" />
      <rect x={-90} y={wy - 26} width={180} height={30} rx={13} fill={Hc(JERSEY_S, wy)} />
      <path d={Array.from({length: 17}, (_, i) => `M ${-80 + i * 10} ${wy - 21} L ${-80 + i * 10} ${wy - 1}`).join(' ')} stroke={oscurece(JERSEY_S, 0.85)} strokeWidth={2.5} strokeLinecap="round" opacity={0.55} />
      {/* cucurucho bordado en el pecho (con puntadas) */}
      <g transform={`translate(-52 ${sy + 96})`}>
        <path d="M -12 -2 L 12 -2 L 1 26 Q 0 28 -1 26 Z" fill={BARQUILLO} />
        <path d="M -8 3 L 4 17 M 8 3 L -4 17" stroke={BARQUILLO_S} strokeWidth={2} strokeLinecap="round" />
        <circle cx={0} cy={-11} r={12} fill={MENTA} />
        <circle cx={1} cy={-26} r={10.5} fill={FRESA} />
        <circle cx={3} cy={-38} r={4.5} fill={CEREZA} />
        <path d="M -12 -2 L 12 -2 L 1 26 Z" stroke="rgba(255,255,255,.8)" strokeWidth={1.6} strokeDasharray="2.5 3" fill="none" strokeLinejoin="round" />
        <circle cx={0} cy={-11} r={12} stroke="rgba(255,255,255,.75)" strokeWidth={1.6} strokeDasharray="2.5 3" fill="none" />
        <circle cx={1} cy={-26} r={10.5} stroke="rgba(255,255,255,.75)" strokeWidth={1.6} strokeDasharray="2.5 3" fill="none" />
      </g>
      {/* cuello: elástico del jersey, tira de la camisa, el cuello de la persona y las puntas de la camisa */}
      <ellipse cx={0} cy={sy + 4} rx={46} ry={19} fill={Hc(JERSEY_S, sy)} />
      <ellipse cx={0} cy={sy - 1} rx={34} ry={13} fill={Hc(CAMISA, sy)} />
      <rect x={-23} y={hy + 62} width={46} height={Math.max(0, sy - hy - 60)} fill={piel} />
      <ellipse cx={0} cy={sy - 4} rx={24} ry={9} fill={pielS} />
      <ellipse cx={0} cy={hy + 76} rx={30} ry={11} fill={pielS} opacity={0.8} />
      {[-1, 1].map((l) => (
        <g key={`puntaCuello${l}`}>
          <path d={puntaCuello(l)} fill={CAMISA_S} transform="translate(0 4)" />
          <path d={puntaCuello(l)} fill={Hc(CAMISA, sy)} />
          <path d={`M ${l * 14} ${yCu - 4} Q ${l * 30} ${yCu - 10} ${l * 42} ${yCu - 6}`} stroke="rgba(255,255,255,.9)" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <circle cx={0} cy={yCu + 20} r={3.4} fill={CAMISA_S} />
    </g>
  );

  // ── bolsa de tela al hombro (con una barra de pan asomando), con su columpio ──
  const ancla = [-118, wy - 40];
  const bolsa = (
    <g key="bolsa">
      <path d={`M 64 ${sy - 4} Q -10 ${sy + 70} ${ancla[0] + 8} ${ancla[1]}`} stroke={Hc(LONA_S, sy + 60)} strokeWidth={20} fill="none" strokeLinecap="round" transform="translate(0 4)" />
      <path d={`M 64 ${sy - 4} Q -10 ${sy + 70} ${ancla[0] + 8} ${ancla[1]}`} stroke={Hc(LONA, sy + 60)} strokeWidth={17} fill="none" strokeLinecap="round" />
      <path d={`M 64 ${sy - 4} Q -10 ${sy + 70} ${ancla[0] + 8} ${ancla[1]}`} stroke={LONA_S} strokeWidth={1.8} strokeDasharray="4 4" fill="none" strokeLinecap="round" />
      <g transform={`rotate(${bolsaAng} ${ancla[0]} ${ancla[1]})`}>
        <g transform={`rotate(-16 ${ancla[0] - 26} ${ancla[1] + 10})`}>
          <rect x={ancla[0] - 40} y={ancla[1] - 56} width={26} height={80} rx={13} fill={PAN_S} transform="translate(0 4)" />
          <rect x={ancla[0] - 40} y={ancla[1] - 56} width={26} height={80} rx={13} fill={Hc(PAN, ancla[1])} />
          {[0, 1, 2].map((i) => <path key={`corte${i}`} d={`M ${ancla[0] - 34} ${ancla[1] - 44 + i * 16} L ${ancla[0] - 22} ${ancla[1] - 50 + i * 16}`} stroke={aclara(PAN, 0.45)} strokeWidth={4} strokeLinecap="round" />)}
        </g>
        <rect x={ancla[0] - 54} y={ancla[1]} width={108} height={120} rx={24} fill={Hc(LONA_S, ancla[1])} transform="translate(0 10)" />
        <rect x={ancla[0] - 54} y={ancla[1]} width={108} height={120} rx={24} fill={Hc(LONA, ancla[1])} />
        <rect x={ancla[0] - 54} y={ancla[1]} width={108} height={18} rx={9} fill={Hc(LONA_S, ancla[1])} opacity={0.7} />
        <rect x={ancla[0] - 45} y={ancla[1] + 24} width={90} height={86} rx={17} stroke={LONA_S} strokeWidth={2} strokeDasharray="5 5" fill="none" />
        <circle cx={ancla[0]} cy={ancla[1] + 66} r={24} fill="#2ef0a4" />
        <path d={`M ${ancla[0] - 11} ${ancla[1] + 76} Q ${ancla[0] - 12} ${ancla[1] + 56} ${ancla[0] + 11} ${ancla[1] + 54} Q ${ancla[0] + 12} ${ancla[1] + 74} ${ancla[0] - 11} ${ancla[1] + 76} Z M ${ancla[0] - 11} ${ancla[1] + 76} L ${ancla[0] + 4} ${ancla[1] + 62}`} fill="#f7f4ff" stroke="#17b77a" strokeWidth={2} strokeLinejoin="round" />
        <path d={`M ${ancla[0] - 44} ${ancla[1] + 30} Q ${ancla[0] - 46} ${ancla[1] + 70} ${ancla[0] - 38} ${ancla[1] + 100}`} stroke="rgba(255,255,255,.4)" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );

  // ── cabeza (dibujada alrededor de hy y escalada 1,15 desde el cuello, como el humano de serie) ──
  const cpelo = Hc(PELO, hy - 80);
  const cpeloS = Hc(PELO_S, hy - 80);
  const ojo = (lado: number) => {
    const cx = lado * 31 + fx;
    const cy = hy - 4 + fy;
    const o = p.ojos;
    if (o === 'feliz' || (o === 'guiño' && lado > 0)) {
      return (
        <g key={`ojo${lado}`}>
          <path d={`M ${cx - 15} ${cy + 4} Q ${cx} ${cy - 14} ${cx + 15} ${cy + 4}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M ${cx + lado * 14} ${cy + 1} L ${cx + lado * 20} ${cy - 4}`} stroke={TINTA} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );
    }
    if (o === 'cerrados' || (o === 'unojo' && lado < 0)) {
      // cerrados, serenos: la línea del párpado baja y curva, con pestañitas
      return (
        <g key={`ojo${lado}`}>
          <path d={`M ${cx - 16} ${cy + 2} Q ${cx} ${cy + 12} ${cx + 16} ${cy + 2}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M ${cx + lado * 14} ${cy + 4} L ${cx + lado * 21} ${cy + 1} M ${cx + lado * 6} ${cy + 7} L ${cx + lado * 9} ${cy + 13}`} stroke={TINTA} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );
    }
    if (o === 'apretados') {
      const t = -lado;
      return <path key={`ojo${lado}`} d={`M ${cx - t * 11} ${cy - 12} L ${cx + t * 10} ${cy} L ${cx - t * 11} ${cy + 12}`} stroke={TINTA} strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    }
    if (o === 'espiral') {
      const pts = Array.from({length: 30}, (_, i) => {
        const t = i / 29;
        const a = t * Math.PI * 4.4 + f * 0.45 * lado;
        const rr = 1.5 + t * 14;
        return `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr * 1.15).toFixed(1)}`;
      });
      return (
        <g key={`ojo${lado}`}>
          <ellipse cx={cx} cy={cy} rx={18} ry={22} fill="#fff" />
          <path d={`M ${pts.join(' L ')}`} stroke={TINTA} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    const sorpresa = o === 'sorpresa';
    const rx = sorpresa ? 18.5 : 16.5;
    const ry = sorpresa ? 23.5 : 19.5;
    const pp = o === 'unojo' ? 0.05 : sorpresa ? Math.max(parpadeo, p.parpado * 0.2) : parpado;
    const y0 = cy - ry + 2 * ry * cl(pp);
    const ri = sorpresa ? 8.5 : 11.5;
    const ix = cx + mx * 4;
    const iy = cy + my * 7 + 2;
    const media = y0 <= cy - ry ? 0 : rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
    const blanco = g0.hielo > 0.5 ? HIELO_B : '#fff';
    return (
      <g key={`ojo${lado}`}>
        {debajo(cx, cy, rx, ry, y0, blanco)}
        {debajo(ix, iy, ri, ri, y0, IRIS)}
        {debajo(ix, iy + ri * 0.35, ri * 0.72, ri * 0.55, y0, aclara(IRIS, 0.25))}
        {debajo(ix, iy, ri / 2, ri / 2, y0, IRIS_S)}
        {iy - 4.5 > y0 + 3.6 && <circle cx={ix + 4.5} cy={iy - 4.5} r={3.6} fill="#fff" />}
        {iy + 4 > y0 + 1.6 && <circle cx={ix - 4} cy={iy + 4} r={1.8} fill="rgba(255,255,255,.75)" />}
        {pp > 0.08 ? (
          media > 0 && (
            <g>
              {/* el párpado: piel un poco más oscura por encima del corte, con su pliegue */}
              <path d={`M ${cx - media} ${y0} L ${cx + media} ${y0} A ${rx} ${ry} 0 ${y0 > cy ? 1 : 0} 0 ${cx - media} ${y0} Z`} fill={mezclaC(piel, pielS, 0.35)} />
              <path d={`M ${cx - rx * 0.8} ${cy - ry - 3} Q ${cx} ${cy - ry - 9} ${cx + rx * 0.8} ${cy - ry - 3}`} stroke={pielS} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.7} />
              <path d={`M ${cx - media - 1} ${y0} Q ${cx} ${y0 + 2.5} ${cx + media + 1} ${y0}`} stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />
              <path d={`M ${cx + lado * (media - 1)} ${y0} L ${cx + lado * (media + 5)} ${y0 - 3}`} stroke={TINTA} strokeWidth={3} strokeLinecap="round" />
            </g>
          )
        ) : (
          <g>
            <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`} stroke={TINTA} strokeWidth={4.2} fill="none" strokeLinecap="round" />
            <path d={`M ${cx + lado * (rx - 3)} ${cy - ry * 0.55} L ${cx + lado * (rx + 4)} ${cy - ry * 0.75}`} stroke={TINTA} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        )}
        <path d={`M ${cx - rx * 0.7} ${cy + ry + 5} Q ${cx} ${cy + ry + 9} ${cx + rx * 0.7} ${cy + ry + 5}`} stroke={pielS} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    );
  };
  const ceja = (lado: number) => {
    let alza = p.cejas;
    if (p.boca === 'mueca' || p.boca === 'torcida') alza += lado > 0 ? 0.7 : -0.3;
    if (p.ojos === 'unojo' && lado > 0) alza += 0.9;
    const cx = lado * 33 + fx * 1.1;
    const cy = hy - 38 - alza * 11 + fy * 0.6;
    const dentro = p.ceno * 7;
    const d = `M ${cx - lado * 16} ${cy + 2 + dentro} Q ${cx - lado * 2} ${cy - 8 - alza * 2 + dentro * 0.3} ${cx + lado * 17} ${cy + 3 - p.ceno * 2}`;
    return (
      <g key={`ceja${lado}`}>
        <path d={d} stroke={Hc(CEJA, hy - 40)} strokeWidth={9.5} fill="none" strokeLinecap="round" />
        <path d={d} stroke={PELO_B} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.5} transform="translate(0 -2)" />
      </g>
    );
  };
  const boca = () => {
    const x = fx * 1.05;
    const y = hy + 50 + fy * 0.5;
    const trazo = (d: string, w = 6) => <path d={d} stroke={BOCA} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    switch (p.boca) {
      case 'medio':
        return (
          <g>
            {trazo(`M ${x - 21} ${y + 4} Q ${x + 2} ${y + 14} ${x + 23} ${y - 5}`)}
            {trazo(`M ${x + 20} ${y - 10} Q ${x + 27} ${y - 6} ${x + 24} ${y + 1}`, 3)}
          </g>
        );
      case 'orgullo':
        return (
          <g>
            <path d={`M ${x - 18} ${y + 1} Q ${x + 4} ${y + 20} ${x + 25} ${y - 9} Q ${x + 4} ${y + 5} ${x - 18} ${y + 1} Z`} fill={BOCA} />
            <path d={`M ${x - 12} ${y + 3} Q ${x + 4} ${y + 8} ${x + 20} ${y - 4}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
            {trazo(`M ${x + 22} ${y - 13} Q ${x + 29} ${y - 8} ${x + 26} ${y - 1}`, 3)}
          </g>
        );
      case 'abierta':
      case 'risa': {
        const k = p.boca === 'risa' ? 1.25 : 1;
        return (
          <g>
            <path d={`M ${x - 24 * k} ${y - 3} Q ${x} ${y + 30 * k} ${x + 24 * k} ${y - 3} Z`} fill={BOCA} />
            <path d={`M ${x - 20 * k} ${y - 1} Q ${x} ${y + 4} ${x + 20 * k} ${y - 1} L ${x + 18 * k} ${y + 4} Q ${x} ${y + 9} ${x - 18 * k} ${y + 4} Z`} fill="#fff" />
            <ellipse cx={x} cy={y + 16 * k} rx={11 * k} ry={6 * k} fill={LENGUA} />
          </g>
        );
      }
      case 'o':
        return (
          <g>
            <ellipse cx={x} cy={y + 6} rx={11} ry={14} fill={BOCA} />
            <ellipse cx={x} cy={y + 13} rx={6} ry={4} fill={LENGUA} />
          </g>
        );
      case 'plana':
        return trazo(`M ${x - 15} ${y + 4} Q ${x} ${y + 6} ${x + 15} ${y + 2}`);
      case 'mueca':
        return trazo(`M ${x - 16} ${y + 6} Q ${x - 2} ${y - 2} ${x + 16} ${y + 1}`);
      case 'torcida':
        return trazo(`M ${x - 19} ${y + 6} q 9.5 -8 19 0 q 9.5 8 19 -4`);
      case 'triste':
        return trazo(`M ${x - 18} ${y + 11} Q ${x} ${y - 3} ${x + 18} ${y + 11}`);
      case 'enfado':
        return (
          <g>
            {trazo(`M ${x - 18} ${y + 9} Q ${x} ${y + 1} ${x + 18} ${y + 9}`, 7)}
            {trazo(`M ${x - 22} ${y + 6} L ${x - 20} ${y + 13} M ${x + 22} ${y + 6} L ${x + 20} ${y + 13}`, 3)}
          </g>
        );
      case 'lengua':
        return (
          <g>
            <ellipse cx={x + 4} cy={y + 12} rx={10} ry={12} fill={LENGUA} />
            <path d={`M ${x + 4} ${y + 6} L ${x + 4} ${y + 16}`} stroke={oscurece(LENGUA, 0.8)} strokeWidth={2.5} strokeLinecap="round" />
            {trazo(`M ${x - 20} ${y} Q ${x} ${y + 12} ${x + 20} ${y}`)}
          </g>
        );
      case 'relame': {
        const lx = x + Math.sin(f * 0.45) * 13;
        return (
          <g>
            {trazo(`M ${x - 19} ${y + 1} Q ${x} ${y + 13} ${x + 19} ${y + 1}`)}
            <ellipse cx={lx} cy={y + 1} rx={9} ry={7} fill={LENGUA} />
            <path d={`M ${lx} ${y - 2} L ${lx} ${y + 4}`} stroke={oscurece(LENGUA, 0.8)} strokeWidth={2} strokeLinecap="round" />
          </g>
        );
      }
      case 'muerde':
        return (
          <g>
            {trazo(`M ${x - 16} ${y + 5} Q ${x} ${y + 9 + Math.sin(f * 1.4) * 4} ${x + 16} ${y + 5}`)}
            {[-1, 1].map((l) => <circle key={`moflete${l}`} cx={l * 46 + fx} cy={hy + 34} r={16 + Math.abs(Math.sin(f * 1.4)) * 3} fill={piel} />)}
            {[-1, 1].map((l) => <circle key={`mofleteR${l}`} cx={l * 46 + fx} cy={hy + 36} r={10} fill={MEJILLA} opacity={0.4} />)}
          </g>
        );
      case 'castanea': {
        const a = 2 + Math.abs(Math.sin(f * 2.2)) * 7;
        return (
          <g>
            <rect x={x - 25} y={y - 6} width={50} height={20 + a} rx={10} fill={BOCA} />
            <rect x={x - 21} y={y - 3} width={42} height={9} rx={4} fill={HIELO_B} />
            <rect x={x - 21} y={y + 5 + a} width={42} height={7} rx={3.5} fill={HIELO_B} />
            <path d={`M ${x - 7} ${y - 3} L ${x - 7} ${y + 6} M ${x + 7} ${y - 3} L ${x + 7} ${y + 6}`} stroke="#c9dff0" strokeWidth={2.5} strokeLinecap="round" />
          </g>
        );
      }
      case 'habla': {
        const a = bocaHabla(f, Math.max(0.6, p.habla), semilla);
        return (
          <g>
            <ellipse cx={x} cy={y + 5} rx={15 - a * 2} ry={3 + a * 12} fill={BOCA} />
            {a > 0.3 && <rect x={x - 10} y={y + 3 - a * 12 + 2} width={20} height={5} rx={2.5} fill="#fff" />}
            {a > 0.4 && <ellipse cx={x} cy={y + 5 + a * 8} rx={7} ry={3.5} fill={LENGUA} />}
          </g>
        );
      }
      case 'bostezo':
      case 'grande': {
        const a = cl(G ? g0.abre : 1);
        const rx = p.boca === 'bostezo' ? 18 + 9 * a : 24 + 6 * a;
        const ry = p.boca === 'bostezo' ? 7 + 29 * a : 7 + 17 * a;
        const cy = y + 4 + ry * 0.55;
        return (
          <g>
            <ellipse cx={x} cy={cy} rx={rx} ry={ry} fill={BOCA} />
            <ellipse cx={x} cy={cy + ry * 0.55} rx={rx * 0.6} ry={ry * 0.35} fill={LENGUA} />
            <path d={`M ${x - rx * 0.62} ${cy - ry * 0.78} Q ${x} ${cy - ry * 1.02} ${x + rx * 0.62} ${cy - ry * 0.78} L ${x + rx * 0.5} ${cy - ry * 0.62} Q ${x} ${cy - ry * 0.74} ${x - rx * 0.5} ${cy - ry * 0.62} Z`} fill="#fff" />
          </g>
        );
      }
      case 'tiembla': {
        const t = Math.sin(f * 2.1) * 2;
        return trazo(`M ${x - 22} ${y + 6 + t} q 5.5 -8 11 0 q 5.5 8 11 0 q 5.5 -8 11 0 q 5.5 8 11 0`, 5.5);
      }
      case 'silba':
        return (
          <g>
            <ellipse cx={x + 8} cy={y + 6} rx={11} ry={11} fill="#ff8f9a" />
            <ellipse cx={x + 8} cy={y + 6} rx={5} ry={5.5} fill={BOCA} />
          </g>
        );
      case 'dientes':
        return (
          <g>
            <rect x={x - 27} y={y - 7} width={54} height={26} rx={12} fill={BOCA} />
            <rect x={x - 23} y={y - 4} width={46} height={20} rx={9} fill="#fff" />
            <path d={`M ${x - 21} ${y + 6} L ${x + 21} ${y + 6} M ${x - 8} ${y - 3} L ${x - 8} ${y + 15} M ${x + 8} ${y - 3} L ${x + 8} ${y + 15}`} stroke="#d9cfe8" strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      default:
        return trazo(`M ${x - 20} ${y} Q ${x} ${y + 16} ${x + 20} ${y}`);
    }
  };
  const remolino = () => {
    const bx = 8;
    const by = hy - 106;
    const sube = remoSube;
    const base = [-62, -24, 14];
    const larg = [25, 33, 23];
    const tieso = g0.hielo > 0.6;
    return (
      <g key="remolino" transform={`rotate(${remoAng * 0.5 + g0.remoG} ${bx} ${by + 6})`}>
        <path d={`M ${bx - 10} ${by + 12} Q ${bx - 12} ${by + 2} ${bx - 2} ${by} Q ${bx + 8} ${by + 1} ${bx + 6} ${by + 9}`} stroke={cpeloS} strokeWidth={4} fill="none" strokeLinecap="round" />
        {base.map((a0, i) => {
          const ang = (tieso ? a0 * 0.15 : a0 * (sube >= 0 ? 1 - Math.min(1, sube) * 0.78 : 1 - sube * 0.35)) + (tieso ? 0 : remoAng * (0.35 + i * 0.25));
          const L = larg[i] * (1 + Math.max(0, sube) * 0.3) * (sube < 0 ? Math.max(0.6, 1 + sube * 0.3) : 1);
          const d = `M -7 2 C -10 ${-L * 0.5} -3 ${-L * 0.95} 8 ${-L} C 1 ${-L * 0.62} 8 ${-L * 0.3} 7 2 Z`;
          return (
            <g key={`mecha${i}`} transform={`translate(${bx + (i - 1) * 7} ${by + 5}) rotate(${ang})`}>
              <path d={d} fill={cpeloS} transform="translate(1 4)" />
              <path d={d} fill={cpelo} />
              <path d={`M -2 ${-L * 0.2} Q -3 ${-L * 0.6} 3 ${-L * 0.85}`} stroke={PELO_B} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.75} />
              {tieso && <path d={`M -4 ${-L} L 4 ${-L} L 0 ${-L - 12} Z`} fill={HIELO_B} opacity={0.9} />}
            </g>
          );
        })}
      </g>
    );
  };
  const nx = fx * 1.2;
  const ny = fy * 0.7;
  const cabeza = (
    <g key="cabeza" transform={`rotate(${inclCabeza} 0 ${hy + 84}) translate(0 ${hy + 84}) scale(1.15) translate(0 ${-(hy + 84)})`}>
      {/* pelo de atrás y orejas */}
      <path d={`M -88 ${hy + 16} C -104 ${hy - 90} -40 ${hy - 126} 6 ${hy - 122} C 70 ${hy - 120} 106 ${hy - 70} 88 ${hy + 16} Z`} fill={cpeloS} />
      {[-1, 1].map((l) => (
        <g key={`oreja${l}`}>
          <ellipse cx={l * 80 + fx * 0.4} cy={hy + 8} rx={15} ry={21} fill={piel} />
          <path d={`M ${l * 78 + fx * 0.4} ${hy - 4} Q ${l * 88 + fx * 0.4} ${hy + 6} ${l * 80 + fx * 0.4} ${hy + 20}`} stroke={pielS} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* cara: sombra del mismo tono y la cara, un poco más larga que la de un niño */}
      <path d={`M -80 ${hy - 6} C -82 ${hy - 70} -46 ${hy - 94} 0 ${hy - 94} C 46 ${hy - 94} 82 ${hy - 70} 80 ${hy - 6} C 80 ${hy + 42} 64 ${hy + 82} 30 ${hy + 91} Q 0 ${hy + 99} -30 ${hy + 91} C -64 ${hy + 82} -80 ${hy + 42} -80 ${hy - 6} Z`} fill={pielS} transform="translate(0 10)" />
      <path d={`M -80 ${hy - 6} C -82 ${hy - 70} -46 ${hy - 94} 0 ${hy - 94} C 46 ${hy - 94} 82 ${hy - 70} 80 ${hy - 6} C 80 ${hy + 42} 64 ${hy + 82} 30 ${hy + 91} Q 0 ${hy + 99} -30 ${hy + 91} C -64 ${hy + 82} -80 ${hy + 42} -80 ${hy - 6} Z`} fill={piel} />
      <path d={`M 50 ${hy - 70} Q 90 ${hy - 20} 70 ${hy + 50} Q 52 ${hy + 84} 14 ${hy + 90} Q 60 ${hy + 60} 64 ${hy} Q 66 ${hy - 40} 50 ${hy - 70} Z`} fill={pielS} opacity={0.3} />
      {[-1, 1].map((l) => <ellipse key={`mejilla${l}`} cx={l * 49 + fx} cy={hy + 30 + fy * 0.5} rx={15} ry={8} fill={MEJILLA} opacity={0.32} />)}
      {/* barba corta cuidada, con su textura, y la perilla */}
      <path d={`M -81 ${hy + 4} C -82 ${hy + 46} -64 ${hy + 86} -30 ${hy + 94} Q 0 ${hy + 102} 30 ${hy + 94} C 64 ${hy + 86} 82 ${hy + 46} 81 ${hy + 4} L 75 ${hy + 6} C 74 ${hy + 40} 62 ${hy + 66} 32 ${hy + 76} Q 0 ${hy + 84} -32 ${hy + 76} C -62 ${hy + 66} -74 ${hy + 40} -75 ${hy + 6} Z`} fill={Hc(BARBA, hy + 60)} />
      <path d={`M -64 ${hy + 50} Q -46 ${hy + 80} -10 ${hy + 88}`} stroke={PELO_B} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.45} />
      {[[-74, 20], [-70, 44], [-58, 68], [-40, 82], [-16, 90], [12, 90], [36, 84], [56, 70], [68, 46], [74, 22], [-26, 80], [26, 80]].map(([x, y], i) => (
        <circle key={`pelillo${i}`} cx={x} cy={hy + y} r={2} fill={PELO_S} opacity={0.55} />
      ))}
      <ellipse cx={fx * 0.9} cy={hy + 75} rx={8} ry={5.5} fill={Hc(BARBA, hy + 60)} />
      {ojo(-1)}
      {ojo(1)}
      {ceja(-1)}
      {ceja(1)}
      {/* nariz de adulto */}
      <path d={`M ${nx - 5} ${hy - 4 + ny} Q ${nx - 10} ${hy + 10 + ny} ${nx - 7} ${hy + 16 + ny}`} stroke={pielS} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      <ellipse cx={nx + 1} cy={hy + 25 + ny} rx={14} ry={10} fill={pielS} />
      <ellipse cx={nx} cy={hy + 21 + ny} rx={14} ry={10.5} fill={Hc(NARIZ, hy)} />
      <circle cx={nx - 5} cy={hy + 17 + ny} r={3.5} fill="rgba(255,255,255,.5)" />
      {boca()}
      {/* bigote */}
      <path d={`M ${fx * 1.05 - 27} ${hy + 44 + fy * 0.5} Q ${fx * 1.05 - 15} ${hy + 32 + fy * 0.5} ${fx * 1.05} ${hy + 36 + fy * 0.5} Q ${fx * 1.05 + 15} ${hy + 32 + fy * 0.5} ${fx * 1.05 + 27} ${hy + 44 + fy * 0.5} Q ${fx * 1.05 + 15} ${hy + 39 + fy * 0.5} ${fx * 1.05} ${hy + 41 + fy * 0.5} Q ${fx * 1.05 - 15} ${hy + 39 + fy * 0.5} ${fx * 1.05 - 27} ${hy + 44 + fy * 0.5} Z`} fill={Hc(BARBA, hy + 40)} />
      {/* pelo corto bien peinado: raya al lado, flequillo hacia la derecha, patillas */}
      <path d={`M -86 ${hy + 8} C -94 ${hy - 86} -44 ${hy - 118} 4 ${hy - 116} C 66 ${hy - 114} 100 ${hy - 68} 86 ${hy + 8} C 82 ${hy - 24} 72 ${hy - 44} 52 ${hy - 54} C 24 ${hy - 60} -2 ${hy - 54} -26 ${hy - 62} C -46 ${hy - 54} -70 ${hy - 32} -86 ${hy + 8} Z`} fill={cpelo} />
      <path d={`M -26 ${hy - 62} C 4 ${hy - 52} 44 ${hy - 52} 72 ${hy - 26} C 60 ${hy - 58} 26 ${hy - 78} -26 ${hy - 62} Z`} fill={cpeloS} opacity={0.5} />
      <path d={`M -28 ${hy - 64} Q -32 ${hy - 88} -40 ${hy - 108}`} stroke={cpeloS} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={`M -18 ${hy - 72} Q 22 ${hy - 98} 70 ${hy - 70} M -14 ${hy - 86} Q 26 ${hy - 108} 74 ${hy - 84} M -26 ${hy - 98} Q 10 ${hy - 116} 50 ${hy - 110}`} stroke={PELO_B} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.55} />
      <path d={`M -46 ${hy - 100} Q -74 ${hy - 80} -80 ${hy - 30}`} stroke={PELO_B} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
      <path d={`M -66 ${hy - 60} Q -56 ${hy - 90} -40 ${hy - 102}`} stroke="rgba(255,255,255,.2)" strokeWidth={8} fill="none" strokeLinecap="round" />
      {remolino()}
      {p.rubor > 0.01 &&
        [-1, 1].map((l) => (
          <g key={`rubor${l}`} opacity={cl(p.rubor)}>
            <ellipse cx={l * 49 + fx} cy={hy + 29 + fy * 0.5} rx={22} ry={12} fill="#ff4f78" opacity={0.55} />
            {[-10, 0, 10].map((d) => (
              <line key={`rubor${l}${d}`} x1={l * 49 + fx + d - 4} y1={hy + 35 + fy * 0.5} x2={l * 49 + fx + d + 4} y2={hy + 23 + fy * 0.5} stroke="#e02d5a" strokeWidth={3.5} strokeLinecap="round" />
            ))}
          </g>
        ))}
      {/* congelado: nieve en el pelo, escarcha y carámbano en la nariz */}
      {g0.hielo > 0.05 && (
        <g key="escarcha" opacity={cl(g0.hielo * 1.4)}>
          {Array.from({length: 11}, (_, i) => {
            const a = Math.PI * (1.08 + (i / 10) * 0.84);
            return <circle key={`nieve${i}`} cx={Math.cos(a) * 84} cy={hy - 14 + Math.sin(a) * 100} r={11 + (i % 3) * 3} fill={HIELO_B} />;
          })}
          {[[-60, -30], [52, -20], [-30, 60], [40, 70], [0, -60]].map(([x, y], i) => estrella4(x, hy + y, 4.5, '#fff', `crist${i}`))}
        </g>
      )}
      {g0.carambano > 0.02 && (
        <g key="carambano">
          <path d={`M ${nx - 8} ${hy + 28 + ny} Q ${nx} ${hy + 34 + ny} ${nx + 8} ${hy + 28 + ny} L ${nx + 1} ${hy + 30 + ny + 46 * g0.carambano} Q ${nx} ${hy + 33 + ny + 46 * g0.carambano} ${nx - 1} ${hy + 30 + ny + 46 * g0.carambano} Z`} fill={HIELO} />
          <path d={`M ${nx - 3} ${hy + 33 + ny} L ${nx - 1} ${hy + 30 + ny + 30 * g0.carambano}`} stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.85} />
        </g>
      )}
      {p.sudor > 0.01 && (
        <g key="sudor" opacity={cl(p.sudor * 1.5)}>
          {gota(80, hy - 44 + ((f % 50) / 50) * 16, 1.1 * cl(0.5 + p.sudor * 0.5), 'sudor1')}
          {p.sudor > 0.5 && gota(-82, hy - 14 + (((f + 23) % 50) / 50) * 12, 0.75, 'sudor2')}
        </g>
      )}
      {g0.humo > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1, 2].map((i) => {
            const u = ((f + i * 8 + (l > 0 ? 4 : 0)) % 24) / 24;
            const x = l * (96 + u * 34 + Math.sin(u * 7 + i) * 6);
            const y = hy + 4 - u * 120;
            const rr = 10 + u * 20;
            return (
              <g key={`humo${l}${i}`} opacity={g0.humo * (1 - u * 0.75)}>
                <circle cx={x} cy={y + 5} r={rr} fill="#b9b0e6" />
                <circle cx={x} cy={y} r={rr} fill="#efeaff" />
              </g>
            );
          }),
        )}
      {g0.lagrima > 0.01 && gota(60 + fx, hy + 8 + g0.lagrima * 10, 0.55 * cl(g0.lagrima * 1.4), 'lagrima')}
      {g0.deslumbra > 0.01 &&
        [0, 1, 2, 3, 4].map((i) => {
          const a = f * 0.12 + i * 1.3;
          return <circle key={`deslumbra${i}`} cx={Math.cos(a) * (40 + i * 9) + (i % 2 ? 20 : -20)} cy={hy - 10 + Math.sin(a * 1.3) * 26} r={6 + (i % 3) * 3} fill={COLORES[(i + 1) % 6]} opacity={0.55 * g0.deslumbra} />;
        })}
    </g>
  );

  // ── efectos pegados al cuerpo (coordenadas del tronco, las mismas que las manos) ──
  const bd = brazos[1];
  const bocaX = fx * 1.2;
  const bocaY = hy + 45;
  const idLuz = `mateo-bombilla-${sid}`;
  const efCuerpo = G ? (
    <g key="efCuerpo">
      {g0.spray > 0.001 && g0.spray < 1 && (
        <g key="spray">
          {Array.from({length: 7}, (_, i) => {
            const a = (i / 7) * Math.PI * 2 + 0.3;
            const d = 62 + g0.spray * 120;
            return <circle key={`nube${i}`} cx={bocaX + Math.cos(a) * d * 0.9} cy={bocaY + 20 + Math.sin(a) * d * 0.6} r={14 + g0.spray * 26} fill="#efeaff" opacity={0.75 * (1 - g0.spray)} />;
          })}
          {Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + (i % 2) * 0.2;
            const d = 50 + g0.spray * (190 + (i % 3) * 40);
            return <circle key={`gotita${i}`} cx={bocaX + Math.cos(a) * d} cy={bocaY + Math.sin(a) * d * 0.8 + g0.spray * g0.spray * 60} r={9 - g0.spray * 4} fill="#bfeeff" opacity={1 - g0.spray * 0.8} />;
          })}
        </g>
      )}
      {g0.resopla > 0.001 && g0.resopla < 1 &&
        [0, 1, 2].map((i) => {
          const u = cl(g0.resopla * 1.3 - i * 0.12);
          const x = bocaX + 24 + u * (70 + i * 34);
          const y = bocaY + 6 - u * (20 + i * 22);
          return (
            <g key={`uf${i}`} opacity={u > 0 ? 1 - g0.resopla : 0}>
              <circle cx={x} cy={y + 5} r={(12 + i * 5) * (0.5 + u)} fill="#b9b0e6" />
              <circle cx={x} cy={y} r={(12 + i * 5) * (0.5 + u)} fill="#efeaff" />
            </g>
          );
        })}
      {g0.panuelo > 0.01 && (
        <g key="panuelo" transform={`translate(${bd.hx} ${bd.hy - 14}) rotate(${-12 + Math.sin(f / 2.2) * 6}) scale(${g0.panuelo})`}>
          <path d="M -44 -26 Q -14 -50 30 -40 Q 54 -10 40 30 Q 20 52 -24 40 Q -46 18 -52 50 Q -64 10 -44 -26 Z" fill="#c9bff2" transform="translate(0 8)" />
          <path d="M -44 -26 Q -14 -50 30 -40 Q 54 -10 40 30 Q 20 52 -24 40 Q -46 18 -52 50 Q -64 10 -44 -26 Z" fill="#f7f4ff" />
          {[[-22, -18], [10, -24], [26, 4], [-6, 8], [-30, 20], [12, 30]].map(([x, y], i) => <circle key={`lunar${i}`} cx={x} cy={y} r={6} fill={JERSEY} />)}
          <path d="M -36 -24 Q -12 -40 22 -34" stroke="rgba(255,255,255,.9)" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      )}
      {g0.notas > 0.01 &&
        [0, 1, 2, 3].map((i) => {
          const u = ((f + i * 11) % 44) / 44;
          const l = i % 2 ? 1 : -1;
          const x = l * (130 + u * 70) + Math.sin(u * 9 + i) * 12;
          const y = hy - 40 - u * 190;
          const c = COLORES[i % 4];
          return (
            <g key={`nota${i}`} transform={`translate(${x} ${y}) rotate(${Math.sin(u * 8 + i) * 16}) scale(${0.8 + 0.4 * Math.sin(Math.PI * u)})`} opacity={g0.notas * Math.min(1, Math.sin(Math.PI * u) * 2.2)}>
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
        })}
      {g0.chispas > 0.001 && g0.chispas < 1 && (
        <g key="chispas">
          {g0.chispas < 0.16 && <circle cx={g0.chX} cy={g0.chY} r={16 + g0.chispas * 90} fill="#fff6c8" opacity={0.9} />}
          {g0.chispas < 0.6 &&
            [0, 1, 2, 3, 4].map((i) => {
              const a = (i / 5) * Math.PI * 2 + 0.6;
              const r0 = 30 + g0.chispas * 50;
              return <line key={`golpe${i}`} x1={g0.chX + Math.cos(a) * r0} y1={g0.chY + Math.sin(a) * r0} x2={g0.chX + Math.cos(a) * (r0 + 22)} y2={g0.chY + Math.sin(a) * (r0 + 22)} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={1 - g0.chispas / 0.6} />;
            })}
          {Array.from({length: 7}, (_, i) => {
            const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
            const d = 26 + g0.chispas * (80 + (i % 2) * 30);
            return estrella4(g0.chX + Math.cos(a) * d, g0.chY + Math.sin(a) * d, (8 + (i % 2) * 4) * Math.sin(Math.PI * Math.min(1, g0.chispas * 1.1)), COLORES[i % 4], `chispa${i}`);
          })}
        </g>
      )}
      {g0.chasquido > 0.001 && g0.chasquido < 0.7 && (
        <g key="chasquido" opacity={1 - g0.chasquido / 0.7}>
          {[0, 1, 2].map((i) => {
            const a = -Math.PI / 2 + (i - 1) * 0.6;
            const r0 = 18 + g0.chasquido * 40;
            return <line key={`chas${i}`} x1={g0.chsX + Math.cos(a) * r0} y1={g0.chsY + Math.sin(a) * r0} x2={g0.chsX + Math.cos(a) * (r0 + 16)} y2={g0.chsY + Math.sin(a) * (r0 + 16)} stroke="#fff" strokeWidth={5} strokeLinecap="round" />;
          })}
          {estrella4(g0.chsX, g0.chsY, 9 * Math.sin(Math.PI * Math.min(1, g0.chasquido * 1.6)), '#ffe45c', 'chasE')}
        </g>
      )}
      {g0.gotas > 0.01 &&
        [0, 1, 2, 3].map((i) => {
          const u = ((f + i * 5) % 20) / 20;
          const l = i % 2 ? 1 : -1;
          return (
            <g key={`salta${i}`} opacity={g0.gotas * (1 - u)}>
              {gota(l * (100 + u * 110), hy - 70 - Math.sin(u * Math.PI) * 70 + u * 60, 0.7, `saltaG${i}`)}
            </g>
          );
        })}
      {g0.lineas > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1].map((i) => (
            <path key={`rayaS${l}${i}`} d={`M ${l * (136 + i * 26)} ${hy - 50 + i * 14} Q ${l * (152 + i * 26)} ${hy + 10} ${l * (136 + i * 26)} ${hy + 70 - i * 14}`} stroke="#fff" strokeWidth={7 - i * 2} fill="none" strokeLinecap="round" opacity={g0.lineas * (0.8 - i * 0.25)} />
          )),
        )}
      {g0.puntos > 0.01 &&
        [0, 1, 2].map((i) => {
          const t = cl(g0.puntos - i);
          return t > 0 && <circle key={`punto${i}`} cx={70 + i * 36} cy={hy - 170 - i * 22} r={12 * t} fill="#fff" />;
        })}
      {g0.bombilla > 0.01 && (
        <g key="bombilla" transform={`translate(${fx * 0.6} ${hy - 232}) scale(${g0.bombilla * 0.9})`}>
          {g0.luz > 0.01 && (
            <g opacity={cl(g0.luz)}>
              <defs>
                <radialGradient id={idLuz}>
                  <stop offset="0%" stopColor="#fff6b0" stopOpacity={0.85} />
                  <stop offset="40%" stopColor="#ffe45c" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#ffe45c" stopOpacity={0} />
                </radialGradient>
              </defs>
              <circle cx={0} cy={-6} r={120 + 60 * g0.luz} fill={`url(#${idLuz})`} />
              {Array.from({length: 8}, (_, i) => {
                const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
                const r0 = 70 + Math.sin(f / 2 + i) * 3;
                return <line key={`rayo${i}`} x1={Math.cos(a) * r0} y1={-6 + Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 28 * g0.luz)} y2={-6 + Math.sin(a) * (r0 + 28 * g0.luz)} stroke="#ffe45c" strokeWidth={9} strokeLinecap="round" />;
              })}
            </g>
          )}
          <circle cx={0} cy={4} r={46} fill="#b8b0de" />
          <circle cx={0} cy={-6} r={46} fill="#ece8ff" />
          <path d="M -22 22 Q -24 36 -18 46 L 18 46 Q 24 36 22 22 Z" fill="#ece8ff" />
          <g opacity={cl(g0.luz)}>
            <circle cx={0} cy={-6} r={46} fill="#ffe45c" />
            <path d="M -22 22 Q -24 36 -18 46 L 18 46 Q 24 36 22 22 Z" fill="#ffe45c" />
          </g>
          <path d="M -12 30 L -12 6 Q -12 -8 -4 -8 Q 4 -8 0 4 Q -4 14 6 10 Q 12 6 12 -6 M 12 -6 L 12 30" stroke={g0.luz > 0.5 ? '#ff8a3d' : '#8e86b8'} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x={-22} y={44} width={44} height={30} rx={10} fill="#8f96c7" />
          <path d="M -20 54 L 20 54 M -20 64 L 20 64" stroke="#6b72a6" strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={78} r={8} fill="#6b72a6" />
          <path d="M -30 -26 Q -22 -44 -4 -46" stroke="rgba(255,255,255,.75)" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {g0.estrellas > 0.001 && g0.estrellas < 1 &&
        Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2 + 0.2;
          const d = 170 + g0.estrellas * 180;
          const t = 1.3 * Math.sin(Math.PI * g0.estrellas) ** 0.5;
          return (
            <g key={`estrella${i}`} transform={`translate(${Math.cos(a) * d} ${-440 + Math.sin(a) * d * 1.1}) rotate(${g0.estrellas * 200 + i * 30}) scale(${t})`}>
              <path d={estrella5(20)} fill={oscurece(COLORES[i % 6], 0.75)} transform="translate(0 4)" />
              <path d={estrella5(20)} fill={COLORES[i % 6]} />
              <circle cx={-5} cy={-6} r={3.5} fill="rgba(255,255,255,.7)" />
            </g>
          );
        })}
      {g0.puf > 0.001 && g0.puf < 1 &&
        Array.from({length: 9}, (_, i) => {
          const a = (i / 9) * Math.PI * 2;
          const d = 70 + g0.puf * 110;
          return (
            <g key={`puf${i}`} opacity={1 - g0.puf}>
              <circle cx={Math.cos(a) * d} cy={hipY + 20 + Math.sin(a) * d * 0.45 + 5} r={18 + g0.puf * 16} fill="#d8cffa" />
              <circle cx={Math.cos(a) * d} cy={hipY + 20 + Math.sin(a) * d * 0.45} r={18 + g0.puf * 16} fill="#fbf8ff" />
            </g>
          );
        })}
    </g>
  ) : null;

  // ── zen: aura detrás y pétalos que le giran alrededor (los de detrás, antes del cuerpo) ──
  const idAura = `mateo-aura-${sid}`;
  const petalo = (i: number, delante: boolean) => {
    const a = f * 0.05 + (i / 10) * Math.PI * 2;
    const prof = Math.sin(a);
    if ((prof >= 0) !== delante) return null;
    const x = Math.cos(a) * 250;
    const y = -520 + prof * 60 + Math.sin(f * 0.07 + i) * 24 + dyT * 0.5;
    const hoja = i % 3 === 2;
    const c = hoja ? '#6ee07a' : i % 2 ? '#ffb3d9' : '#ff8fc4';
    return (
      <g key={`petalo${i}`} transform={`translate(${x} ${y}) rotate(${f * 4 + i * 40}) scale(${0.9 + 0.35 * prof})`} opacity={g0.petalos}>
        <path d="M 0 -15 Q 13 -2 0 15 Q -13 -2 0 -15 Z" fill={oscurece(c, 0.8)} transform="translate(0 3)" />
        <path d="M 0 -15 Q 13 -2 0 15 Q -13 -2 0 -15 Z" fill={c} />
        <path d="M 0 -10 L 0 10" stroke={hoja ? '#3aa35a' : 'rgba(255,255,255,.75)'} strokeWidth={2} strokeLinecap="round" />
      </g>
    );
  };
  const efFondo =
    g0.aura > 0.01 || g0.petalos > 0.01 ? (
      <g key="efFondo">
        {g0.aura > 0.01 && (
          <g opacity={g0.aura}>
            <defs>
              <radialGradient id={idAura}>
                <stop offset="0%" stopColor="#fff3b0" stopOpacity={0.6} />
                <stop offset="55%" stopColor="#ffb3e6" stopOpacity={0.24} />
                <stop offset="100%" stopColor="#ffb3e6" stopOpacity={0} />
              </radialGradient>
            </defs>
            <ellipse cx={0} cy={-480 + dyT * 0.4} rx={340} ry={420} fill={`url(#${idAura})`} />
            {[0, 1, 2].map((i) => {
              const u = ((f * 1.2 + i * 30) % 90) / 90;
              const R = 170 + u * 170;
              return <ellipse key={`anillo${i}`} cx={0} cy={-480 + dyT * 0.4} rx={R} ry={R * 1.2} stroke="#ffe9a8" strokeWidth={5} fill="none" opacity={(1 - u) * 0.6} />;
            })}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = f * 0.03 + i * 1.05;
              return estrella4(Math.cos(a) * 200, -480 + dyT * 0.4 + Math.sin(a) * 300, 6 + 3 * Math.sin(f / 5 + i), '#fff6c8', `auraE${i}`);
            })}
          </g>
        )}
        {g0.petalos > 0.01 && Array.from({length: 10}, (_, i) => petalo(i, false))}
      </g>
    ) : null;
  const efDelante = g0.petalos > 0.01 ? <g key="efDelante">{Array.from({length: 10}, (_, i) => petalo(i, true))}</g> : null;

  // ── efectos del mundo: no se mueven con el salto ni con el giro del cuerpo (fogonazo, fuegos, la bola que
  //    vuela, confeti, nieve, vapor, la foto, la mosca…). aMundo: de las coordenadas del cuerpo a estas.
  const aMundo = (gg: GagM, P: number[]) => {
    const R = girar(P[0], P[1], gg.giro, gg.pvX, gg.pvY);
    return [gg.dx + R[0] * (1 - gg.estira * 0.5), -gg.salto + R[1] * (1 + gg.estira)];
  };
  const movilW = aMundo(g0, girar(bd.hx, bd.hy - bote, p.inclina, 0, hipY));
  const efMundo: React.ReactNode[] = [];
  if (G) {
    if (g0.lento > 0.01) {
      // estelas de cámara lenta: arcos alrededor del pie en el que se apoya
      const [px, py] = aMundo(g0, [g0.pvX, g0.pvY]);
      const pt = (a: number, R: number) => [px + R * Math.sin(rad(a)), py - R * Math.cos(rad(a))];
      const a0 = g0.giroAntes + (g0.rot > 0 ? g0.rot * 0.6 : 0);
      const a1 = g0.giro + g0.rot * 0.6;
      if (Math.abs(a1 - a0) > 0.5)
        [460, 600, 740].forEach((R, i) => {
          const [x0, y0] = pt(a0, R);
          const [x1, y1] = pt(a1, R);
          efMundo.push(<path key={`lento${i}`} d={`M ${x0} ${y0} A ${R} ${R} 0 0 ${a1 > a0 ? 1 : 0} ${x1} ${y1}`} stroke="#fff" strokeWidth={7 - i * 1.5} strokeDasharray="2 16" fill="none" strokeLinecap="round" opacity={0.55 * g0.lento} />);
        });
    }
    if (g0.estela > 0.001 && g0.estela < 1) {
      const [cx, cy] = aMundo(g0, [0, -420]);
      const op = Math.sin(Math.PI * g0.estela) * 0.7;
      [-2, -1, 0, 1, 2].forEach((j) => {
        const x0 = cx + 170 + Math.abs(j) * 20;
        const y0 = cy + j * 44;
        efMundo.push(<line key={`estela${j}`} x1={x0} y1={y0} x2={x0 + 150 + (j % 2) * 40} y2={y0 - 70} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={op} />);
      });
    }
    if (g0.bolaT > 0) {
      // la bola de arriba cae: sale del cucurucho y la caza en el aire (los dos extremos, calculados con el propio gag)
      const g40 = gagEn('helado', 40) ?? SIN_GAG;
      const g62 = gagEn('helado', 62) ?? SIN_GAG;
      const S = aMundo(g40, [g40.dX, g40.dY]);
      const C = aMundo(g62, [g62.dX, g62.dY]);
      const pos = (t: number) => [mix(S[0], C[0], 1 - (1 - t) ** 2) + 2, mix(S[1], C[1], t * t) - 126 - 240 * Math.sin(Math.PI * t)];
      [3, 2, 1].forEach((i) => {
        const [x, y] = pos(Math.max(0, g0.bolaT - i * 0.045));
        efMundo.push(<circle key={`rastro${i}`} cx={x} cy={y} r={20 - i * 4} fill={FRESA} opacity={0.35 - i * 0.08} />);
      });
      const [x, y] = pos(g0.bolaT);
      efMundo.push(<g key="bolaVuela" transform={`translate(${x} ${y}) rotate(${g0.bolaT * 420})`}>{bola(0, 0, 23, FRESA, 'bolaV', false, true)}</g>);
    }
    if (g0.atrapa > 0.001 && g0.atrapa < 1) {
      const g62 = gagEn('helado', 62) ?? SIN_GAG;
      const [cx0, cy0] = aMundo(g62, [g62.dX, g62.dY]);
      const cx = cx0 + 2;
      const cy = cy0 - 126;
      const u = g0.atrapa;
      efMundo.push(
        <g key="atrapa">
          {u < 0.2 && <circle cx={cx} cy={cy} r={30 + u * 200} fill="#fff6c8" opacity={0.9 - u * 3} />}
          {Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const d = 40 + u * 110;
            return estrella4(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 10 * Math.sin(Math.PI * u), COLORES[i % 6], `atrapaE${i}`);
          })}
        </g>,
      );
    }
    if (g0.flash > 0.01) {
      const [cx, cy0] = movilW;
      const cy = cy0 - 60;
      efMundo.push(
        <g key="flash">
          <defs>
            <radialGradient id={`mateo-flash-${sid}`}>
              <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
              <stop offset="22%" stopColor="#fffbe8" stopOpacity={0.75} />
              <stop offset="60%" stopColor="#ffffff" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={cx} cy={cy} r={640} fill={`url(#mateo-flash-${sid})`} opacity={g0.flash} />
          <circle cx={cx} cy={cy} r={60 + 40 * g0.flash} fill="#fff" opacity={g0.flash} />
          {Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r0 = 70;
            const r1 = 70 + 260 * g0.flash * (i % 2 ? 0.6 : 1);
            return <line key={`rayoF${i}`} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={g0.flash} />;
          })}
          {estrella4(cx, cy, 40 * g0.flash, '#fffbe0', 'flashE')}
        </g>,
      );
    }
    if (g0.foto > 0.01) {
      const u = g0.foto;
      const x = mix(movilW[0], 250, u);
      const y = mix(movilW[1] - 50, -930, u);
      efMundo.push(
        <g key="foto" transform={`translate(${x} ${y}) rotate(${mix(-25, 6, u) + Math.sin(f / 9) * 2 * u}) scale(${0.15 + 0.85 * u})`}>
          <rect x={-76} y={-86} width={152} height={176} rx={12} fill="#b8aee0" transform="translate(0 10)" />
          <rect x={-76} y={-86} width={152} height={176} rx={12} fill="#fbf8ff" />
          <rect x={-63} y={-73} width={126} height={120} rx={8} fill="#ffb3d9" />
          <circle cx={36} cy={-48} r={13} fill="#ffe45c" />
          <path d="M -63 22 Q -24 0 14 18 Q 40 6 63 16 L 63 39 Q 63 47 55 47 L -55 47 Q -63 47 -63 39 Z" fill="#8ff0c8" />
          <g transform="translate(-6 14) scale(0.5) translate(6 -14)">{cucurucho(-6, 60, 2, 0, false, 'fotoCono')}</g>
          <rect x={-44} y={60} width={62} height={8} rx={4} fill="#d9cfe8" />
          <path d={`M 40 58 q 6 -8 12 0 q -6 10 -12 16 q -6 -6 -12 -16 q 6 -8 12 0 Z`} fill={JERSEY} />
          <path d="M -58 -66 L -20 -66" stroke="rgba(255,255,255,.7)" strokeWidth={5} strokeLinecap="round" />
          {u > 0.85 && [0, 1, 2, 3].map((i) => estrella4(i % 2 ? 90 : -90, i < 2 ? -80 : 80, 7 + 3 * Math.sin(f / 3 + i), '#ffe45c', `fotoE${i}`))}
        </g>,
      );
    }
    if (g0.fuegos > 0) {
      // la bombilla revienta en fuegos artificiales: cohetes con estela y palmeras de chispas que cambian la luz
      const F = g0.fuegos;
      const O = [0, -900];
      const RAMOS: number[][] = [[5, -235, -900], [9, 225, -990], [13, 0, -1080], [18, -210, -1050], [23, 245, -830], [27, -70, -970]];
      let luz = 0;
      let luzC = COLORES[0];
      efMundo.push(
        <defs key="halosFuegos">
          {COLORES.map((c, i) => (
            <radialGradient key={`hf${i}`} id={`mateo-fg${i}-${sid}`}>
              <stop offset="0%" stopColor={c} stopOpacity={0.45} />
              <stop offset="50%" stopColor={c} stopOpacity={0.16} />
              <stop offset="100%" stopColor={c} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>,
      );
      // la bombilla revienta: cristalitos que salen disparados
      if (F < 16)
        Array.from({length: 7}, (_, i) => {
          const an = (i / 7) * Math.PI * 2 + 0.4;
          const d = 30 + F * 16;
          const x = O[0] + Math.cos(an) * d;
          const y = O[1] + Math.sin(an) * d + F * F * 0.5;
          efMundo.push(<path key={`cristal${i}`} d="M 0 -10 L 7 4 L -6 6 Z" fill="#ece8ff" opacity={1 - F / 16} transform={`translate(${x} ${y}) rotate(${F * 40 + i * 50})`} />);
          return null;
        });
      RAMOS.forEach(([tb, bx, by], j) => {
        const c = COLORES[(j * 2 + 1) % 6];
        if (F < tb) {
          const u = (F - (tb - 6)) / 6;
          if (u > 0) {
            const e = 1 - (1 - u) ** 2;
            const x = mix(O[0], bx, e);
            const y = mix(O[1], by, e);
            efMundo.push(
              <g key={`cohete${j}`}>
                <line x1={mix(O[0], bx, Math.max(0, e - 0.35))} y1={mix(O[1], by, Math.max(0, e - 0.35))} x2={x} y2={y} stroke={c} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
                <circle cx={x} cy={y} r={8} fill="#fff" />
              </g>,
            );
          }
          return;
        }
        const a = F - tb;
        if (a > 28) return;
        const R = 175 * (1 - Math.exp(-a / 4.5));
        const cae = 0.16 * a * a;
        const op = a < 14 ? 1 : Math.max(0, 1 - (a - 14) / 14);
        const l = Math.exp(-a / 6);
        if (l > luz) {
          luz = l;
          luzC = c;
        }
        efMundo.push(
          <g key={`ramo${j}`} opacity={op}>
            <circle cx={bx} cy={by} r={R * 1.5 + 40} fill={`url(#mateo-fg${(j * 2 + 1) % 6}-${sid})`} />
            {a < 4 && <circle cx={bx} cy={by} r={30 + a * 26} fill="#fff" opacity={1 - a / 4} />}
            {Array.from({length: 16}, (_, i) => {
              const an = (i / 16) * Math.PI * 2 + j;
              const k2 = i % 2 ? 0.78 : 1;
              const x1 = bx + Math.cos(an) * R * k2;
              const y1 = by + Math.sin(an) * R * k2 + cae;
              const x0 = bx + Math.cos(an) * R * k2 * 0.55;
              const y0 = by + Math.sin(an) * R * k2 * 0.55 + cae * 0.5;
              return (
                <g key={`chispaF${j}-${i}`}>
                  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={x1} cy={y1} r={6} fill={i % 3 ? '#fff' : aclara(c, 0.5)} />
                </g>
              );
            })}
            {a > 6 && [0, 1, 2].map((i) => estrella4(bx + Math.cos(i * 2.1 + j) * R * 0.6, by + Math.sin(i * 2.1 + j) * R * 0.6 + cae, 6 * Math.abs(Math.sin(f / 2 + i)), '#fff', `titila${j}-${i}`))}
          </g>,
        );
      });
      // la luz de los fuegos le tiñe la cara y el cuerpo
      if (luz > 0.02) {
        const idF = `mateo-luzF-${sid}`;
        efMundo.push(
          <g key="luzFuegos" opacity={luz}>
            <defs>
              <radialGradient id={idF}>
                <stop offset="0%" stopColor={luzC} stopOpacity={0.42} />
                <stop offset="60%" stopColor={luzC} stopOpacity={0.16} />
                <stop offset="100%" stopColor={luzC} stopOpacity={0} />
              </radialGradient>
            </defs>
            <ellipse cx={0} cy={-620} rx={300} ry={330} fill={`url(#${idF})`} />
          </g>,
        );
      }
    }
    if (g0.confeti > 0) {
      [3, 11, 19].forEach((tg, j) => {
        const a = g0.confeti - tg;
        if (a <= 0 || a > 34) return;
        Array.from({length: 16}, (_, i) => {
          const rr = random(`${semilla}-conf${j}-${i}`);
          const rr2 = random(`${semilla}-conf2${j}-${i}`);
          const an = -Math.PI / 2 + (rr - 0.5) * 2.4;
          const v = 9 + rr2 * 10;
          const x = Math.cos(an) * v * a + Math.sin(a * 0.4 + i) * 8;
          const y = -840 + Math.sin(an) * v * a + 0.42 * a * a;
          const op = a < 24 ? 1 : 1 - (a - 24) / 10;
          efMundo.push(
            <rect key={`confeti${j}-${i}`} x={x - 5} y={y - 8} width={10} height={16} rx={3} fill={COLORES[(i + j) % 6]} opacity={op}
              transform={`rotate(${a * (12 + rr * 20) + i * 30} ${x} ${y}) scale(1 ${0.4 + Math.abs(Math.sin(a * 0.5 + i))}) `} />,
          );
          return null;
        });
      });
    }
    if (g0.copos > 0) {
      const a = g0.copos;
      const op = Math.min(1, a / 8) * (g0.vapor > 0 ? 1 - g0.vapor : 1);
      for (let i = 0; i < 16; i++) {
        const rr = random(`${semilla}-copo${i}`);
        const x = (rr - 0.5) * 600 + Math.sin(a * 0.1 + i) * 16;
        const y = -1000 + ((a * (3 + rr * 2) + rr * 1000) % 1000);
        const t = 7 + (i % 3) * 3;
        efMundo.push(
          <g key={`copo${i}`} transform={`translate(${x} ${y}) rotate(${a * 3 + i * 20})`} opacity={op}>
            <path d={`M ${-t} 0 L ${t} 0 M ${-t / 2} ${-t * 0.87} L ${t / 2} ${t * 0.87} M ${-t / 2} ${t * 0.87} L ${t / 2} ${-t * 0.87}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
            <circle r={2.5} fill="#fff" />
          </g>,
        );
      }
    }
    if (g0.vapor > 0.001 && g0.vapor < 1) {
      const v = g0.vapor;
      for (let i = 0; i < 16; i++) {
        const an = (i / 16) * Math.PI * 2;
        const x = Math.cos(an) * (150 + v * 90);
        const y = -430 + Math.sin(an) * (330 + v * 60) - v * 140;
        const rr = 34 + v * 46 + (i % 3) * 8;
        efMundo.push(
          <g key={`vapor${i}`} opacity={(1 - v) * 0.95}>
            <circle cx={x} cy={y + 6} r={rr} fill="#cfc6f2" />
            <circle cx={x} cy={y} r={rr} fill="#fbf8ff" />
          </g>,
        );
      }
      [-1, 0, 1].forEach((l) =>
        efMundo.push(<path key={`voluta${l}`} d={`M ${l * 60} ${-820 - v * 60} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#fbf8ff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - v) * 0.8} />),
      );
    }
    if (g0.mosca > 0.001 && g0.mosca < 1) {
      const [x, y] = moscaEn(g0.mosca);
      const op = Math.min(1, g0.mosca * 12, (1 - g0.mosca) * 6);
      const ala = 5 + Math.abs(Math.sin(f * 2.4)) * 7;
      efMundo.push(
        <g key="mosca" transform={`translate(${x} ${y})`} opacity={op}>
          <ellipse cx={-5} cy={-8} rx={7} ry={ala} fill="rgba(230,245,255,.75)" transform="rotate(-25 -5 -8)" />
          <ellipse cx={5} cy={-8} rx={7} ry={ala} fill="rgba(230,245,255,.75)" transform="rotate(25 5 -8)" />
          <ellipse cx={0} cy={0} rx={8} ry={6} fill={TINTA} />
          <circle cx={6} cy={-2} r={2.4} fill="#ff4f78" />
        </g>,
      );
      for (let i = 1; i < 4; i++) {
        const [tx, ty] = moscaEn(Math.max(0, g0.mosca - i * 0.012));
        efMundo.push(<circle key={`rastroM${i}`} cx={tx} cy={ty} r={2} fill="#fff" opacity={op * (0.5 - i * 0.12)} />);
      }
    }
  }

  // ── montaje ──
  const X0 = q.x;
  const todo = (
    <g>
      <g transform={`translate(${p.x} ${q.y}) scale(${s})`}>
        <ellipse cx={0} cy={4} rx={Math.max(70, 150 - Math.abs(p.salto / s) * 0.3)} ry={20} fill="rgba(0,0,0,.22)" />
      </g>
      <g transform={`translate(${p.x + tirita * s} ${p.y - p.salto}) scale(${s * (1 - g0.estira * 0.5)} ${s * (1 + g0.estira)})`}>
        {efFondo}
        <g transform={`rotate(${g0.giro} ${g0.pvX} ${g0.pvY})`}>
          {!zen && [pierna(-1), pierna(1)]}
          <g transform={`translate(0 ${-bote}) rotate(${p.inclina} 0 ${hipY})`}>
            {tronco}
            {bolsa}
            {zen && piernasZen()}
            {cabeza}
            {brazos.map((a) => (
              <g key={`brazo${a.lado}`}>
                {a.mano === 'saco' && saco(a)}
                {manga(a)}
                {manoSvg(a)}
                {a.lado < 0 && reloj(a)}
              </g>
            ))}
            {efCuerpo}
          </g>
        </g>
        {efDelante}
      </g>
      {efMundo.length > 0 && <g transform={`translate(${X0} ${q.y - q.salto}) scale(${s})`}>{efMundo}</g>}
    </g>
  );
  return volt ? <g transform={`translate(${2 * X0} 0) scale(-1 1)`}>{todo}</g> : todo;
};
