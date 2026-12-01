/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Lucía: unos 25 años, curiosa, directa y con humor: la que pregunta lo que todos piensan.
// Melena oscura larga, a capas y con reflejos violeta (mechones sueltos con inercia de muelle),
// un mechón rebelde por encima de la ceja (que a veces se le cae delante del ojo), pinza rosa, pendientes de aro dorados que se balancean y
// un boli en la oreja. Jersey verde menta de cuello alto con punto trenzado y mangas largas que
// le tapan media mano; pantalón azul ancho con pinzas y el bajo que ondea; zapatillas rosas de
// plataforma con cordones blancos; bandolera mostaza con chapas.
// Mismo esqueleto y medidas que el humano de serie (persona.tsx): pies en (0, 0), hombros en
// (±94, −522), manos en reposo en (±112, −285), brazo de 258 px, cara en (0, −670). Entiende los
// mismos extras (sentado, teclea, manos, mIx/mIy/mDx/mDy con IK…) y sus gags, a su manera.
import React from 'react';
import {Easing, random, useCurrentFrame} from '../remotion';
import {POSE_P, aclara, bocaHabla, oscurece, vida, type Expresion, type Ficha, type Gesto, type PoseP, type PropsPersonaje} from '../nucleo';
import {F} from '../tema';

export const FICHA: Ficha = {
  nombre: 'Lucía',
  alto: 820,
  ancho: 340,
  extras: {
    sentado: 'true: sentada (banco, silla, escalón), con las piernas colgando',
    balancea: '0..1: balancea las piernas (sentada)',
    teclea: '0..1: teclea en el móvil (con manoDer: "movil")',
    manoIzq: 'abierta|puño|pulgar|saluda|movil|helado|dedo|saco',
    manoDer: 'ídem',
    mDx: 'px locales: dónde va la mano derecha (y mDy, mIx, mIy; hombros en ±94, −522; pies en 0, 0): la mano llega justo ahí y el codo se dobla solo',
    ondea: '0..1: agita la mano (con mano "saluda")',
    rasca: '0..1: se rasca la cabeza (mano izquierda)',
    asiente: '0..1: asiente',
    rubor: '0..1: se sonroja (y junta un poco las rodillas)',
    rodillas: '0..1: junta las rodillas (vergüenza, miedo; con miedo ya lo hace sola)',
    sudor: '0..1: suda',
    cejas: '−1..1: sube o baja las cejas',
    unaCeja: '0..1.5: sube solo la ceja derecha (la del «¿seguro?»)',
    parpado: '0..1: entorna los ojos',
    boca: 'sonrisa|abierta|risa|o|plana|mueca|lengua|triste|ladina|dientes|silba|tiembla',
    ojos: 'normal|feliz|sorpresa|cerrados|apretados|espiral|guiño|platos|blanco (en blanco: «¡venga ya!»)',
    mangas: '−1..1: −1 las mangas le tapan las manos, 0 a media mano (normal), 1 remangada',
    sinBoli: 'true: sin el boli en la oreja',
    gag: 'nombre de un gag de FICHA.gags para dispararlo',
  },
  gags: {
    estornudo: {descripcion: 'a… a… ¡ACHÍS!: la melena le estalla en abanico y el boli sale disparado de la oreja dando vueltas; aturdida (ojos en espiral), lo caza al vuelo y se lo vuelve a poner en la oreja, colorada', dur: 72, pico: 30},
    baile: {descripcion: 'bailecito disco con la melena al viento: dedo arriba y abajo, mano en la cadera, luces de colores en el suelo y notas; acaba con guiño y lengua', dur: 84, pico: 23},
    aplauso: {descripcion: 'aplaude con las mangas tapándole las manos (manos de jersey): cada palmada suelta pelusa de lana y chispitas; las últimas, por encima de la cabeza', dur: 66, pico: 40},
    reverencia: {descripcion: 'floritura, reverencia teatral con la melena cayendo hacia delante; sube sacudiendo el pelo atrás, guiña y se toca la sien con el dedo', dur: 78, pico: 32},
    bostezo: {descripcion: 'se estira de puntillas (las mangas le resbalan hasta el codo) y bosteza enorme con lagrimita; se baja las mangas y le salen zetas de sueño', dur: 84, pico: 24},
    agobio: {descripcion: 'demasiadas preguntas: manos a la cabeza, ojos en espiral y un remolino de interrogantes dándole vueltas; el pelo se le encrespa y echa humo; se sacude y resopla', dur: 84, pico: 36},
    movil: {descripcion: 'le llega un mensaje: el móvil vibra tanto que le tiemblan el brazo y la melena; lo lee, se le ponen los ojos como platos, da un bote y le salta un globo de notificación enorme con 99+', dur: 90, pico: 52},
    tropiezo: {descripcion: 'se le engancha la bandolera y sale girando como una peonza: dos vueltas con la melena en abanico, remolino y polvo; frena, se tambalea y posa como si lo tuviera planeado (mano en la cadera, pulgar y guiño)', dur: 92, pico: 28},
    idea: {descripcion: '¡bombilla!: saca la libreta y apunta a toda velocidad con el boli de la oreja, lo lanza y vuelve solo a la oreja, arranca la hoja, la dobla en avión y lo lanza: da una vuelta al cuadro con estela y vuelve a su mano', dur: 112, pico: 82},
    micro: {descripcion: 'modo reportera: saca un micrófono de la bandolera, se planta delante de la cámara, se encienden dos focos de plató y un rótulo luminoso «¿POR QUÉ?» con bombillas que parpadean; pregunta y señala el rótulo', dur: 104, pico: 60},
    melena: {descripcion: 'anuncio de champú: se echa la melena atrás a cámara lenta, con brillos, destellos y luz rosa… y un mechón le cruza la boca de un latigazo: ojos en blanco, pff, pff, ¡pfff! y el mechón sale volando con un destellito', dur: 100, pico: 36},
    sospecha: {descripcion: '«¿seguro?»: entorna los ojos y se acerca a cámara hasta llenar medio plano, mira a un lado y a otro, un círculo de foco de detective se cierra sobre ella… y guiña un ojo', dur: 112, pico: 78},
  },
  muestras: {
    'sentada con el móvil': {extra: {sentado: true, teclea: 1, manoDer: 'movil', mDx: 72, mDy: -440}, miraX: 0.2, miraY: 0.9},
    'sentada con helado': {extra: {sentado: true, balancea: 1, manoDer: 'helado', mDx: 120, mDy: -470, boca: 'lengua'}, miraX: 0.5, miraY: 0.3},
    'con un saco': {extra: {manoDer: 'saco', mDx: 150, mDy: -330}, expresion: 'orgullo'},
    'manos a un punto': {extra: {mIx: -40, mIy: -720, manoIzq: 'dedo', mDx: 230, mDy: -180, manoDer: 'puño'}, expresion: 'duda'},
    'se rasca la cabeza': {extra: {rasca: 1, mIx: -104, mIy: -738, manoIzq: 'abierta'}, expresion: 'duda', miraY: -0.6},
    remangada: {extra: {mangas: 1}, gesto: 'explica', expresion: 'feliz'},
    '«¿seguro?»': {extra: {unaCeja: 1.5, parpado: 0.5}, expresion: 'duda'},
    sonrojada: {extra: {rubor: 1}, miraX: -0.7, miraY: 0.6},
    sudando: {extra: {sudor: 1}, expresion: 'miedo'},
  },
};

// ─────────────────────────── paleta ───────────────────────────

const TINTA = '#23103f';
const BOCA = '#5a1f2e';
const LENGUA = '#ff7b8a';
const PIEL = '#f2b48c';
const PIEL_S = '#d98f6a';
const PIEL_C = aclara(PIEL, 0.35);
const MEJILLA = '#ff8f8f';
const PECA = '#b8683f';
const PELO = '#2b124f';
const PELO_S = oscurece(PELO, 0.78);
const PELO_M = '#3a1a6b';
const PELO_R = '#6a3cb8';
const PELO_B = '#b48cff';
const CEJA = '#1f0c3b';
const IRIS = '#5a3413';
const IRIS_S = oscurece(IRIS, 0.62);
const IRIS_C = '#a86a2e';
const JERSEY = '#2ef0a4';
const JERSEY_S = '#17b77a';
const JERSEY_C = aclara(JERSEY, 0.5);
const PANT = '#2c3a8c';
const PANT_S = '#1f2a6a';
const PANT_C = aclara(PANT, 0.28);
const ZAPA = '#ff5c9a';
const ZAPA_S = oscurece(ZAPA, 0.74);
const ZAPA_C = aclara(ZAPA, 0.4);
const SUELA = '#f4f1ff';
const SUELA_S = '#cfc6ee';
const ORO = '#ffc93c';
const ORO_S = oscurece(ORO, 0.7);
const PINZA = '#ff7ac6';
const BOLSO = '#ffb938';
const BOLSO_S = oscurece(BOLSO, 0.8);
const CORREA = '#e0802a';
const BOLI = '#28c9ff';
const BOLI_S = oscurece(BOLI, 0.72);
const LILA = '#c9bff2';
const COLORES = ['#ffd23f', '#59e1ff', '#ff7ac6', '#2ef0a4', '#9b7bff', '#ff8a3d'];

// ─────────────────────────── utilidades ───────────────────────────

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const lin = (k: number, a: number, b: number) => cl((k - a) / (b - a));
/** 0 → 1 → 0 entre a y b (seno). */
const ventana = (k: number, a: number, b: number) => (k <= a || k >= b ? 0 : Math.sin(Math.PI * lin(k, a, b)));
/** Avance 0..1 de un efecto entre dos fotogramas (0 fuera). */
const tramo = (k: number, a: number, b: number) => (k > a && k < b ? (k - a) / (b - a) : 0);
const grados = (rad: number) => (rad * 180) / Math.PI;
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Claves [fotograma, valor, curva?] (suave; 'o' sale rápido y frena, 'i' arranca lento y acelera). */
type Punto = [number, number, ('o' | 'i')?];
const kf = (k: number, pts: Punto[]) => {
  if (k <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1, c] = pts[i];
    if (k <= t1) {
      const [t0, v0] = pts[i - 1];
      const u = cl((k - t0) / Math.max(1e-6, t1 - t0));
      const e = c === 'o' ? 1 - (1 - u) ** 3 : c === 'i' ? u * u * u : u * u * (3 - 2 * u);
      return v0 + (v1 - v0) * e;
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
  const nota = (e: number[]) => e[0] * lado + e[1] * pesoAbajo;
  const e = nota(e1) >= nota(e2) ? e1 : e2;
  return {ex: e[0], ey: e[1], hx: tx, hy: ty};
};

/** La parte de una elipse por debajo de y = y0 (párpados sin clipPath). */
const debajo = (cx: number, cy: number, rx: number, ry: number, y0: number, fill: string) => {
  if (y0 >= cy + ry) return null;
  if (y0 <= cy - ry) return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} />;
  const d = rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
  return <path d={`M ${cx - d} ${y0} L ${cx + d} ${y0} A ${rx} ${ry} 0 ${y0 < cy ? 1 : 0} 1 ${cx - d} ${y0} Z`} fill={fill} />;
};

/** Estrellita de cuatro puntas. */
const estrella4 = (x: number, y: number, t: number, color: string, clave: string) => (
  <path key={clave} transform={`translate(${r1(x)} ${r1(y)})`} fill={color}
    d={`M 0 ${-t * 1.7} Q ${t * 0.3} ${-t * 0.3} ${t * 1.7} 0 Q ${t * 0.3} ${t * 0.3} 0 ${t * 1.7} Q ${-t * 0.3} ${t * 0.3} ${-t * 1.7} 0 Q ${-t * 0.3} ${-t * 0.3} 0 ${-t * 1.7} Z`} />
);

/** Interrogante (trazo; el punto va aparte en (1, 26)). */
const INTERROGA = 'M -17 -22 Q -17 -44 2 -44 Q 22 -44 22 -26 Q 22 -12 6 -4 Q 1 0 1 10';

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
/** Mechón en forma de hoja: afilado en los dos extremos, con la panza en (cx, cy). */
const hojaD = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, w: number) => {
  const ex = x1 - x0;
  const ey = y1 - y0;
  const L = Math.hypot(ex, ey) || 1;
  const nx = (-ey / L) * w;
  const ny = (ex / L) * w;
  return `M ${r1(x0)} ${r1(y0)} Q ${r1(cx + nx)} ${r1(cy + ny)} ${r1(x1)} ${r1(y1)} Q ${r1(cx - nx * 0.2)} ${r1(cy - ny * 0.2)} ${r1(x0)} ${r1(y0)} Z`;
};
/** Punto t de una curva cuadrática. */
const bez = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, t: number) => [
  (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1,
  (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1,
];

// ─────────────────────────── pose (la de persona.tsx, con lo suyo) ───────────────────────────

type Boca = 'sonrisa' | 'abierta' | 'risa' | 'o' | 'plana' | 'mueca' | 'lengua' | 'habla' | 'bostezo' | 'grande' | 'tiembla' | 'silba' | 'dientes' | 'triste' | 'ladina' | 'pff' | 'sopla';
type Ojos = 'normal' | 'feliz' | 'sorpresa' | 'cerrados' | 'apretados' | 'espiral' | 'guiño' | 'platos' | 'blanco';
type Mano = 'abierta' | 'puño' | 'pulgar' | 'saluda' | 'movil' | 'helado' | 'dedo' | 'saco';

type Pose = {
  x: number; y: number; s: number; salto: number; inclina: number; cabeza: number; miraX: number; miraY: number;
  cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number;
  mIx: number; mIy: number; mDx: number; mDy: number;
  anda: number; balancea: number; teclea: number; ondea: number; rasca: number; asiente: number;
  rubor: number; sudor: number; mangas: number; habla: number; bocaFija: number; junta: number;
  boca: Boca; ojos: Ojos; manoIzq: Mano; manoDer: Mano; sentado: boolean; sinBoli: boolean; voltea: boolean;
  expr: Expresion; // la expresión que pide la escena (las micro-manías de cara solo salen con neutra, piensa o duda)
};

const NUM: (keyof Pose)[] = ['x', 'y', 's', 'salto', 'inclina', 'cabeza', 'miraX', 'miraY', 'cejas', 'parpado', 'ceno', 'asim', 'emx', 'emy',
  'mIx', 'mIy', 'mDx', 'mDy', 'anda', 'balancea', 'teclea', 'ondea', 'rasca', 'asiente', 'rubor', 'sudor', 'mangas', 'habla', 'bocaFija', 'junta'];

const POSE_BASE: Pose = {
  x: 0, y: 0, s: 1, salto: 0, inclina: 0, cabeza: 0, miraX: 0, miraY: 0, cejas: 0, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0,
  mIx: -112, mIy: -285, mDx: 112, mDy: -285, anda: 0, balancea: 0, teclea: 0, ondea: 0, rasca: 0, asiente: 0,
  rubor: 0, sudor: 0, mangas: 0, habla: 0, bocaFija: 0, junta: 0,
  boca: 'sonrisa', ojos: 'normal', manoIzq: 'abierta', manoDer: 'abierta', sentado: false, sinBoli: false, voltea: false,
  expr: 'feliz',
};
const CAMPOS = Object.keys(POSE_BASE);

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

// Expresiones: se tienen que distinguir de lejos. emx/emy: hacia dónde mira si nadie le dice nada.
const EXPR: Record<Expresion, {boca: Boca; ojos: Ojos; cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number}> = {
  neutra: {boca: 'plana', ojos: 'normal', cejas: 0, parpado: 0.1, ceno: 0, asim: 0, emx: 0, emy: 0},
  feliz: {boca: 'sonrisa', ojos: 'normal', cejas: 0.25, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0},
  risa: {boca: 'risa', ojos: 'feliz', cejas: 0.45, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0},
  sorpresa: {boca: 'o', ojos: 'sorpresa', cejas: 1.2, parpado: 0, ceno: -0.2, asim: 0, emx: 0, emy: 0},
  piensa: {boca: 'mueca', ojos: 'normal', cejas: 0.3, parpado: 0.12, ceno: 0.2, asim: 0.7, emx: 0.5, emy: -0.8},
  duda: {boca: 'mueca', ojos: 'normal', cejas: -0.15, parpado: 0.42, ceno: 0.4, asim: 1.6, emx: -0.55, emy: 0},
  triste: {boca: 'triste', ojos: 'normal', cejas: 0.1, parpado: 0.4, ceno: -1, asim: 0, emx: 0, emy: 0.5},
  orgullo: {boca: 'ladina', ojos: 'feliz', cejas: 0.55, parpado: 0, ceno: -0.1, asim: 0, emx: 0, emy: 0},
  enfado: {boca: 'dientes', ojos: 'normal', cejas: -0.5, parpado: 0.3, ceno: 1.3, asim: 0, emx: 0, emy: 0},
  miedo: {boca: 'tiembla', ojos: 'sorpresa', cejas: 1, parpado: 0, ceno: -1.1, asim: 0, emx: 0, emy: 0},
};

// Gestos: los mismos destinos de mano que el humano de serie.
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

/** De la pose genérica a la suya (como aPersona en rigs.tsx: `extra` se reparte sobre la pose). */
const aLucia = (p: PoseP): Partial<Pose> => {
  const e = EXPR[p.expresion] ?? EXPR.feliz;
  const g = GESTO[p.gesto] ?? GESTO.reposo;
  const x = (p.extra ?? {}) as Record<string, number | string | boolean>;
  const propios: Record<string, unknown> = {};
  for (const c of Object.keys(x)) if (CAMPOS.includes(c)) propios[c] = x[c];
  if ('sentado' in x) propios.sentado = !!x.sentado;
  if ('sinBoli' in x) propios.sinBoli = !!x.sinBoli;
  if (typeof x.unaCeja === 'number') propios.asim = x.unaCeja;
  if (typeof x.rodillas === 'number') propios.junta = x.rodillas;
  propios.bocaFija = typeof x.boca === 'string' ? 1 : 0;
  return {
    x: p.x, y: p.y, s: p.s, salto: p.salto, inclina: p.inclina, miraX: p.miraX, miraY: p.miraY, anda: p.anda, habla: p.habla, voltea: p.voltea,
    expr: p.expresion,
    cabeza: p.cabeza + (p.gesto === 'piensa' ? 9 : p.gesto === 'encoge' ? 6 : 0) + (p.expresion === 'duda' ? 7 : p.expresion === 'orgullo' ? -5 : 0),
    ...e,
    ...g,
    junta: p.expresion === 'miedo' ? 1 : 0,
    ...(propios as Partial<Pose>),
  };
};

// ─────────────────────────── gags y manías: un estado por fotograma ───────────────────────────

/** Lo que un gag (o una micro-manía) cambia en un fotograma. px en coordenadas locales (pies en 0, 0). */
type GL = {
  // cuerpo: desplazamiento, salto, inclinación, estirón (+ estira, − aplasta), rodillas, hombros, cabeza
  dx: number; salto: number; rot: number; estira: number; agacha: number; hunde: number; cabY: number; cab: number;
  // brazos: peso hacia el destino de cada mano y qué mano pone
  bI: number; iX: number; iY: number; bD: number; dX: number; dY: number; manoI: Mano | ''; manoD: Mano | '';
  pieI: number; pieD: number; pieIx: number; pieDx: number;
  // cara (con su peso)
  mK: number; mX: number; mY: number; cK: number; cejas: number; ceno: number; asim: number; pK: number; parpado: number;
  ojos: Ojos | ''; boca: Boca | ''; abre: number; rubor: number; sudor: number; habla: number; bizco: number; mofletes: number;
  mangaK: number; mangas: number;
  // pelo: viento, abanico (centrífugo), vuelta de melena, encrespado, cuelga hacia delante, mechón rebelde
  viento: number; vientoY: number; abanico: number; flip: number; esponja: number; cuelga: number;
  mechon: number; mechonSopla: number;
  // todo el cuerpo: giro de peonza (rad), acercarse a cámara, tirón de la bandolera
  giro: number; zoom: number; tiron: number; junta: number;
  // el mechón que se le pega cruzando la boca (melena): pegado, aleteo con cada pff y salida volando
  pegado: number; aleteo: number; vuela: number;
  // efectos
  spray: number; notas: number; chispas: number; chX: number; chY: number; humo: number; lagrima: number; gotas: number;
  lineas: number; puntos: number; bombilla: number; luz: number; resopla: number; zzz: number; pelusa: number;
  // boli: 0 en la oreja, 1 en la mano derecha, 2 volando (boliX/Y/R en coordenadas del cuerpo)
  boli: number; boliX: number; boliY: number; boliR: number; boliAng: number; clic: number;
  vibra: number; globo: number;
  libreta: number; garabato: number; rapido: number; papel: number; pliega: number; avion: number;
  micro: number; focos: number; rotulo: number;
  destellos: number; brillo: number; interroga: number; remolino: number; polvo: number; foco: number; disco: number;
};

const G0: GL = {
  dx: 0, salto: 0, rot: 0, estira: 0, agacha: 0, hunde: 0, cabY: 0, cab: 0,
  bI: 0, iX: -112, iY: -285, bD: 0, dX: 112, dY: -285, manoI: '', manoD: '', pieI: 0, pieD: 0, pieIx: 0, pieDx: 0,
  mK: 0, mX: 0, mY: 0, cK: 0, cejas: 0, ceno: 0, asim: 0, pK: 0, parpado: 0, ojos: '', boca: '', abre: 0, rubor: 0, sudor: 0, habla: 0, bizco: 0, mofletes: 0,
  mangaK: 0, mangas: 0,
  viento: 0, vientoY: 0, abanico: 0, flip: 0, esponja: 0, cuelga: 0, mechon: 0, mechonSopla: 0,
  giro: 0, zoom: 1, tiron: 0, junta: 0, pegado: 0, aleteo: 0, vuela: 0,
  spray: 0, notas: 0, chispas: 0, chX: 0, chY: 0, humo: 0, lagrima: 0, gotas: 0, lineas: 0, puntos: 0, bombilla: 0, luz: 0, resopla: 0, zzz: 0, pelusa: 0,
  boli: 0, boliX: 0, boliY: 0, boliR: 0, boliAng: 110, clic: 0,
  vibra: 0, globo: 0, libreta: 0, garabato: 0, rapido: 0, papel: 0, pliega: 0, avion: -1,
  micro: 0, focos: 0, rotulo: 0,
  destellos: 0, brillo: 0, interroga: 0, remolino: 0, polvo: 0, foco: 0, disco: 0,
};

/** El avión de papel: sale de la mano, da una vuelta al cuadro (antihorario, por arriba) y vuelve. */
const rutaAvion = (u: number) => {
  const th = -Math.PI * 2 * u;
  const lx = 410 * Math.cos(th);
  const ly = -700 + 350 * Math.sin(th);
  const suaveU = (v: number) => v * v * (3 - 2 * v);
  const a = suaveU(cl(u / 0.12));
  const b = suaveU(cl((u - 0.86) / 0.14));
  return [mix(mix(240, lx, a), 158, b), mix(mix(-760, ly, a), -600, b)];
};

/** El boli en la oreja: en coordenadas de la cara (x, y, ángulo hacia la punta) y del cuerpo en reposo. */
const BOLI_OREJA = [110, -50, 112];
const OREJA_BOLI = [BOLI_OREJA[0], -670 + BOLI_OREJA[1]];

const gagL = (nombre: string, k: number): GL => {
  const g: GL = {...G0};
  switch (nombre) {
    case 'estornudo': {
      // a… (0-8) a… (11-25) ¡ACHÍS! (27): la melena estalla y el boli sale disparado; aturdida (34-44),
      // caza el boli al vuelo (48) y se lo vuelve a poner en la oreja (56-61), colorada
      const mareo = k > 32 && k < 48 ? Math.sin((k - 32) * 0.8) * 6 * (1 - (k - 32) / 16) : 0;
      g.estira = kf(k, [[0, 0], [8, 0.04], [11, 0.02], [25, 0.09], [28, -0.14, 'o'], [33, 0.05], [38, -0.04], [43, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -8], [11, -5], [25, -14], [28, 12, 'o'], [34, 4], [42, 0]]);
      g.cab = kf(k, [[0, 0], [8, -8], [11, -4], [25, -15], [28, 10, 'o'], [36, 2], [46, 0]]) + mareo;
      g.rot = kf(k, [[0, 0], [25, -6], [28, 7, 'o'], [35, -2], [42, 0]]) + mareo * 0.4;
      g.dx = kf(k, [[25, 0], [29, -30, 'o'], [40, -20], [54, 0]]);
      g.salto = kf(k, [[27, 0], [31, 36, 'o'], [36, 0, 'i'], [39, 8, 'o'], [42, 0, 'i']]);
      g.pieD = kf(k, [[27, 0], [30, 30, 'o'], [36, 0]]);
      g.boli = k >= 27 && k < 48 ? 2 : k >= 48 && k < 60 ? 1 : 0;
      g.boliX = kf(k, [[27, OREJA_BOLI[0]], [37, 30], [48, 172]]);
      g.boliY = k < 37 ? kf(k, [[27, OREJA_BOLI[1]], [37, -1010, 'o']]) : kf(k, [[37, -1010], [48, -790, 'i']]);
      g.boliR = kf(k, [[27, BOLI_OREJA[2]], [48, BOLI_OREJA[2] + 1080]]);
      g.boliAng = -70;
      const sigue = k >= 34 && k < 50;
      g.mK = kf(k, [[0, 0], [5, 1], [62, 1], [68, 0]]);
      g.mX = sigue ? cl(g.boliX / 200, -1, 1) : 0;
      g.mY = k < 27 ? -0.9 : sigue ? cl((g.boliY + 690) / 200, -1, 1) : 0;
      g.pK = k < 27 ? kf(k, [[0, 0], [8, 0.5], [11, 0.35], [25, 0.8]]) : 0;
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [6, 1], [62, 1], [68, 0]]);
      g.cejas = k < 27 ? 1.1 : k < 48 ? 0.8 : 0.4;
      g.ceno = k < 27 ? -0.5 : 0;
      g.asim = k >= 50 ? 0.8 : 0;
      g.ojos = k < 27 ? '' : k < 34 ? 'apretados' : k < 40 ? 'espiral' : k < 50 ? 'sorpresa' : '';
      g.boca = k < 11 ? 'o' : k < 34 ? 'grande' : k < 40 ? 'tiembla' : k < 50 ? 'o' : k < 66 ? 'ladina' : '';
      g.abre = k < 27 ? kf(k, [[11, 0.15], [25, 0.8]]) : kf(k, [[27, 1], [32, 1], [35, 0.4]]);
      g.spray = tramo(k, 27, 46);
      g.vientoY = kf(k, [[0, 0], [25, -0.3], [28, 0.7, 'o'], [34, -0.3], [42, 0]]);
      g.abanico = kf(k, [[26, 0], [28, 1, 'o'], [36, 0.4], [46, 0]]);
      g.esponja = kf(k, [[27, 0], [29, 1, 'o'], [44, 0.7], [58, 0]]);
      g.mechon = kf(k, [[27, 0], [29, -1.6, 'o'], [40, 0.6], [56, 0]]);
      g.lineas = kf(k, [[27, 0], [28, 1], [34, 1], [37, 0]]);
      g.bI = kf(k, [[0, 0], [8, 1], [44, 1], [54, 0]]);
      g.iX = kf(k, [[0, -112], [25, -150], [28, -220, 'o'], [38, -160], [48, -112]]);
      g.iY = kf(k, [[0, -285], [25, -390], [28, -480, 'o'], [38, -390], [48, -285]]);
      g.manoI = 'abierta';
      g.bD = kf(k, [[0, 0], [8, 1], [62, 1], [70, 0]]);
      g.dX = kf(k, [[0, 112], [25, 150], [28, 215, 'o'], [36, 200], [46, 176], [48, 172], [52, 160], [57, 124], [61, 124], [68, 112]]);
      g.dY = kf(k, [[0, -285], [25, -390], [28, -480, 'o'], [36, -600], [46, -780], [48, -790], [52, -770], [57, -700], [61, -700], [68, -285]]);
      g.manoD = k < 46 ? 'abierta' : k < 61 ? 'puño' : 'abierta';
      g.chispas = tramo(k, 48, 62);
      g.chX = 172;
      g.chY = -800;
      g.rubor = kf(k, [[50, 0], [54, 0.6], [64, 0.6], [70, 0]]);
      break;
    }
    case 'baile': {
      // coge impulso (0-8), baila a 3 tiempos por segundo con la melena de lado a lado (8-62), pose con guiño (62-78)
      const on = kf(k, [[0, 0], [8, 1], [62, 1], [66, 0]]);
      const b = Math.max(0, k - 8);
      const sw = Math.sin((Math.PI * b) / 10);
      const d = Math.sin((Math.PI * b) / 20);
      const arriba = 0.5 + 0.5 * Math.sign(d) * Math.abs(d) ** 0.4;
      const fin = kf(k, [[60, 0], [64, 1], [76, 1], [82, 0]]);
      g.rot = sw * 9 * on;
      g.cab = -sw * 13 * on + kf(k, [[64, 0], [68, 8], [76, 8], [82, 0]]);
      g.salto = Math.abs(sw) * 18 * on + kf(k, [[60, 0], [64, 34, 'o'], [68, 0, 'i']]);
      g.agacha = kf(k, [[0, 0], [5, 26], [8, 0]]) + (1 - Math.abs(sw)) * 14 * on + kf(k, [[66, 0], [68, 18], [72, 0]]);
      g.estira = kf(k, [[0, 0], [5, -0.05], [8, 0]]) + (Math.abs(sw) - 0.5) * 0.07 * on;
      g.pieI = Math.max(0, sw) * 44 * on;
      g.pieD = Math.max(0, -sw) * 44 * on;
      g.pieIx = -Math.max(0, sw) * 18 * on;
      g.pieDx = Math.max(0, -sw) * 18 * on;
      g.bD = kf(k, [[0, 0], [8, 1], [76, 1], [84, 0]]);
      g.dX = mix(mix(-30, 180, arriba), 200, fin);
      g.dY = mix(mix(-340, -850, arriba), -760, fin);
      g.bI = g.bD;
      g.iX = mix(-140, -205, fin);
      g.iY = mix(-345, -740, fin);
      g.manoD = fin > 0.5 ? 'abierta' : arriba > 0.45 ? 'dedo' : 'puño';
      g.manoI = fin > 0.5 ? 'abierta' : 'puño';
      g.viento = -sw * 0.7 * on;
      g.disco = kf(k, [[4, 0], [10, 1], [64, 1], [74, 0]]);
      g.notas = kf(k, [[6, 0], [12, 1], [62, 1], [70, 0]]);
      g.ojos = k < 6 ? '' : k < 62 ? 'feliz' : k < 78 ? 'guiño' : '';
      g.boca = k < 6 ? '' : k < 62 ? 'risa' : k < 78 ? 'lengua' : '';
      g.cK = on;
      g.cejas = 0.6;
      g.chispas = tramo(k, 63, 78);
      g.chX = 60;
      g.chY = -700;
      g.rubor = 0.35 * on;
      break;
    }
    case 'aplauso': {
      // abre los brazos (0-8) y aplaude con las mangas tapándole las manos: palmada cada 7 fotogramas desde el 11
      // (las últimas, por encima de la cabeza), con pelusa de lana y chispitas; vuelve (52-64)
      const P = 7;
      const c = k - 11;
      const palmas = c >= 0 && k < 53;
      const u = palmas ? (c % P) / P : 0;
      const sep = k < 11 ? kf(k, [[0, 110], [7, 180], [11, 0, 'i']]) : palmas ? 105 * Math.sin(Math.PI * u) : kf(k, [[53, 0], [62, 110]]);
      const cy = kf(k, [[0, -400], [11, -480], [31, -490], [38, -775, 'o'], [52, -775], [62, -420]]);
      const cx = kf(k, [[31, 0], [38, 10, 'o'], [52, 10], [60, 0]]);
      g.bI = kf(k, [[0, 0], [5, 1], [55, 1], [64, 0]]);
      g.bD = g.bI;
      g.iX = cx - 24 - sep;
      g.dX = cx + 24 + sep;
      g.iY = cy;
      g.dY = cy;
      g.rot = kf(k, [[31, 0], [38, -5], [52, -5], [58, 0]]);
      g.cab = kf(k, [[31, 0], [38, -6], [52, -6], [58, 0]]);
      g.manoI = 'abierta';
      g.manoD = 'abierta';
      g.salto = palmas ? Math.sin(Math.PI * u) * 14 : 0;
      g.estira = palmas && u < 0.25 ? -0.035 : 0;
      g.chispas = palmas ? Math.min(0.99, (c % P) / 9) : 0;
      g.pelusa = g.chispas;
      g.chX = cx;
      g.chY = cy - (k > 34 ? 40 : 10);
      g.mangaK = kf(k, [[0, 0], [6, 1], [56, 1], [64, 0]]);
      g.mangas = -1;
      g.ojos = k < 9 ? 'sorpresa' : k < 58 ? 'feliz' : '';
      g.boca = k < 9 ? 'o' : k < 58 ? 'risa' : '';
      g.cK = kf(k, [[0, 0], [5, 1], [55, 1], [62, 0]]);
      g.cejas = 0.9;
      g.rubor = kf(k, [[8, 0], [14, 0.45], [54, 0.45], [62, 0]]);
      break;
    }
    case 'reverencia': {
      // floritura (0-13), reverencia con la melena cayendo (13-44), sube sacudiendo el pelo atrás (44-54),
      // guiño y dedo a la sien (54-72)
      g.estira = kf(k, [[0, 0], [8, 0.05], [16, -0.03], [22, 0], [44, 0], [50, 0.06], [56, -0.02], [60, 0]]);
      g.salto = kf(k, [[0, 0], [8, 12], [14, 0]]) + kf(k, [[46, 0], [50, 16, 'o'], [55, 0, 'i']]);
      g.hunde = kf(k, [[0, 0], [8, -6], [22, 76], [44, 76], [52, -8, 'o'], [58, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -6], [22, 48], [44, 48], [52, -4], [58, 0]]);
      g.cab = kf(k, [[0, 0], [8, -4], [22, 12], [44, 12], [52, -10, 'o'], [60, 0]]);
      g.rot = kf(k, [[0, 0], [8, -3], [22, 6], [44, 6], [52, 0]]);
      g.cuelga = kf(k, [[10, 0], [22, 1], [44, 1], [50, 0]]);
      g.flip = kf(k, [[46, 0], [51, 0.45, 'o'], [58, -0.1], [64, 0]]);
      g.mK = kf(k, [[0, 0], [10, 1], [46, 1], [52, 0]]);
      g.mY = 1;
      g.ojos = k < 12 ? '' : k < 48 ? 'cerrados' : k < 72 ? 'guiño' : '';
      g.boca = k < 48 ? 'sonrisa' : k < 72 ? 'ladina' : '';
      g.cK = kf(k, [[44, 0], [50, 1], [70, 1], [76, 0]]);
      g.asim = 1;
      g.cejas = 0.3;
      g.bD = kf(k, [[0, 0], [6, 1], [64, 1], [74, 0]]);
      g.dX = kf(k, [[0, 112], [8, 240], [13, 205], [22, -12], [44, -12], [54, 150], [58, 132]]);
      g.dY = kf(k, [[0, -285], [8, -720], [13, -660], [22, -420], [44, -420], [54, -740], [58, -730]]);
      g.manoD = k < 48 ? 'abierta' : 'dedo';
      g.bI = kf(k, [[0, 0], [8, 1], [50, 1], [58, 0]]);
      g.iX = kf(k, [[0, -112], [10, -175], [22, -260], [44, -260], [52, -150]]);
      g.iY = kf(k, [[0, -285], [10, -400], [22, -350], [44, -350], [52, -300]]);
      g.manoI = 'abierta';
      g.pieDx = kf(k, [[10, 0], [20, -36], [44, -36], [52, 0]]);
      g.pieD = kf(k, [[10, 0], [20, 16], [44, 16], [52, 0]]);
      g.chispas = tramo(k, 52, 68);
      g.chX = 70;
      g.chY = -700;
      break;
    }
    case 'bostezo': {
      // coge aire (0-6), se estira de puntillas y las mangas le resbalan (6-30), bosteza enorme; se tapa la boca
      // (36-46), sacude la cabeza, zetas de sueño y se baja las mangas (46-84)
      g.agacha = kf(k, [[0, 0], [6, 12], [10, 0]]);
      g.estira = kf(k, [[0, 0], [6, -0.04], [14, 0.1, 'o'], [30, 0.1], [36, -0.03], [42, 0]]);
      g.salto = kf(k, [[6, 0], [14, 14, 'o'], [30, 14], [36, 0]]);
      g.rot = k >= 14 && k < 30 ? Math.sin(k * 1.7) * 1.5 : 0;
      g.cabY = kf(k, [[0, 0], [14, -12], [30, -12], [38, 0]]);
      g.cab = kf(k, [[0, 0], [14, -6], [30, -6], [38, 3], [46, 0]]) + (k >= 46 && k < 60 ? Math.sin((k - 46) * 1.3) * 6 * (1 - (k - 46) / 14) : 0);
      g.bI = kf(k, [[0, 0], [6, 1], [66, 1], [76, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, -112], [14, -84], [30, -84], [40, -112], [60, -112], [64, -70], [68, -112]]);
      g.iY = kf(k, [[0, -285], [6, -330], [14, -900], [30, -900], [40, -285], [60, -285], [64, -330], [68, -285]]);
      g.dX = kf(k, [[0, 112], [14, 84], [30, 84], [36, 16], [46, 16], [56, 112], [60, 112], [64, 70], [68, 112]]) + (k >= 36 && k < 46 ? Math.sin((k - 36) * 1.6) * 9 : 0);
      g.dY = kf(k, [[0, -285], [6, -330], [14, -900], [30, -900], [36, -612], [46, -612], [56, -285], [60, -285], [64, -330], [68, -285]]);
      g.manoI = k < 32 ? 'puño' : 'abierta';
      g.manoD = k < 32 ? 'puño' : 'abierta';
      g.mangaK = kf(k, [[6, 0], [14, 1], [62, 1], [66, 0]]);
      g.mangas = kf(k, [[6, 0], [16, 1.7], [30, 1.7], [40, 1], [60, 1], [64, 0]]);
      g.ojos = k < 6 ? '' : k < 46 ? 'cerrados' : '';
      g.pK = k < 6 ? kf(k, [[0, 0], [6, 0.5]]) : kf(k, [[46, 0.55], [66, 0.5], [76, 0]]);
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [8, 1], [42, 1], [50, 0]]);
      g.cejas = 0.9;
      g.ceno = -0.4;
      g.boca = k < 6 ? '' : k < 42 ? 'bostezo' : k < 52 ? 'plana' : k < 74 ? 'sonrisa' : '';
      g.abre = kf(k, [[6, 0.1], [18, 1, 'o'], [32, 1], [42, 0.2]]);
      g.lagrima = kf(k, [[24, 0], [32, 1], [60, 1], [66, 0]]);
      g.zzz = kf(k, [[42, 0], [48, 1], [72, 1], [80, 0]]);
      g.vientoY = kf(k, [[6, 0], [14, -0.3], [30, -0.3], [38, 0]]);
      break;
    }
    case 'agobio': {
      // se asusta (0-8), agobio con las manos en la cabeza y un remolino de interrogantes (8-46),
      // SACUDIDA con la melena al aire (46-58), resopla y se le va el mechón (58-84)
      const tension = kf(k, [[0, 0], [8, 1], [44, 1], [47, 0]]);
      const sac = k >= 46 && k < 59 ? Math.sin((k - 46) * 1.5) * (1 - (k - 46) / 13) : 0;
      g.bI = kf(k, [[0, 0], [8, 1], [62, 1], [72, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, -112], [8, -100], [46, -100], [50, -215], [58, -215], [66, -112]]);
      g.iY = kf(k, [[0, -285], [8, -760], [46, -760], [50, -440], [58, -440], [66, -285]]);
      g.dX = -g.iX;
      g.dY = g.iY;
      g.manoI = 'abierta';
      g.manoD = 'abierta';
      g.cab = Math.sin(k * 1.9) * 4 * tension + sac * 20;
      g.rot = sac * 7;
      g.agacha = 16 * tension;
      g.hunde = 12 * tension;
      g.junta = tension;
      g.estira = -0.03 * tension + kf(k, [[58, 0], [62, 0.05], [66, 0]]);
      g.viento = sac * 1.3;
      g.esponja = kf(k, [[8, 0], [16, 1], [46, 1], [60, 0]]);
      g.interroga = kf(k, [[4, 0], [14, 1], [44, 1], [50, 0]]);
      g.ojos = k < 8 ? 'sorpresa' : k < 46 ? 'espiral' : k < 58 ? 'apretados' : k < 66 ? 'cerrados' : '';
      g.boca = k < 8 ? 'o' : k < 46 ? 'tiembla' : k < 58 ? 'dientes' : k < 66 ? 'o' : k < 78 ? 'sonrisa' : '';
      g.cK = kf(k, [[0, 0], [6, 1], [62, 1], [70, 0]]);
      g.cejas = k < 46 ? 1 : k < 58 ? -0.6 : 0.4;
      g.ceno = k < 46 ? -0.8 : k < 58 ? 0.8 : 0;
      g.sudor = kf(k, [[4, 0], [10, 1], [62, 1], [70, 0]]);
      g.gotas = kf(k, [[10, 0], [14, 1], [56, 1], [60, 0]]);
      g.humo = kf(k, [[12, 0], [18, 1], [44, 1], [50, 0]]);
      g.lineas = kf(k, [[45, 0], [47, 1], [56, 1], [59, 0]]);
      g.resopla = tramo(k, 59, 76);
      g.mechonSopla = ventana(k, 59, 72) * 1.3;
      break;
    }
    case 'movil': {
      // el móvil en la mano (0-8), VIBRA y le tiembla todo (10-30), lo lee (33-44), ojos como platos, bote y
      // globo de notificación enorme (44-74), el globo revienta en chispas (76-88)
      const vibra = kf(k, [[8, 0], [10, 1], [30, 1], [33, 0]]);
      const tiembla = Math.sin(k * 2.9) * vibra;
      g.vibra = vibra;
      g.bD = kf(k, [[0, 0], [8, 1], [80, 1], [88, 0]]);
      g.dX = kf(k, [[0, 112], [8, 80], [33, 80], [40, 58], [46, 66], [74, 66], [84, 112]]) + tiembla * 16;
      g.dY = kf(k, [[0, -285], [8, -450], [33, -450], [40, -545], [46, -470], [74, -470], [84, -285]]) + Math.cos(k * 3.7) * 9 * vibra;
      g.manoD = k < 82 ? 'movil' : 'abierta';
      g.rot = tiembla * 2.2 + kf(k, [[42, 0], [46, -5, 'o'], [60, -3], [70, 0]]);
      g.cab = tiembla * 3 + kf(k, [[42, 0], [46, -8, 'o'], [62, -6], [72, 0]]);
      g.viento = Math.sin(k * 3.3) * 0.35 * vibra;
      g.esponja = 0.25 * vibra;
      g.mK = kf(k, [[0, 0], [6, 1], [80, 1], [86, 0]]);
      g.mX = k < 44 ? 0.3 : 0;
      g.mY = k < 44 ? 0.9 : k < 72 ? 0.1 : 0.4;
      g.ojos = k < 10 ? '' : k < 33 ? 'sorpresa' : k < 44 ? '' : k < 72 ? 'platos' : '';
      g.pK = kf(k, [[33, 0], [36, 1], [42, 1], [44, 0]]);
      g.parpado = 0.35;
      g.boca = k < 10 ? 'sonrisa' : k < 33 ? 'tiembla' : k < 44 ? 'plana' : k < 72 ? 'grande' : k < 86 ? 'ladina' : '';
      g.abre = kf(k, [[44, 0.2], [48, 0.9, 'o'], [72, 0.9]]);
      g.cK = kf(k, [[8, 0], [12, 1], [78, 1], [84, 0]]);
      g.cejas = k < 44 ? 0.6 : 1.3;
      g.ceno = k < 44 ? 0.2 : -0.3;
      g.salto = kf(k, [[42, 0], [46, 38, 'o'], [52, 0, 'i']]);
      g.estira = kf(k, [[42, 0], [44, -0.06], [47, 0.1, 'o'], [52, -0.04], [56, 0]]);
      g.vientoY = kf(k, [[43, 0], [46, 0.6], [52, -0.3], [58, 0]]);
      g.bI = kf(k, [[40, 0], [46, 1], [70, 1], [78, 0]]);
      g.iX = -118;
      g.iY = -612;
      g.manoI = 'abierta';
      g.globo = kf(k, [[44, 0], [50, 1.12, 'o'], [54, 1], [72, 1], [75, 1.15], [77, 0]]);
      g.lineas = kf(k, [[44, 0], [45, 1], [50, 1], [53, 0]]);
      g.chispas = tramo(k, 76, 88);
      g.chX = 170;
      g.chY = -1000;
      g.sudor = kf(k, [[72, 0], [76, 1], [84, 1], [90, 0]]);
      break;
    }
    case 'tropiezo': {
      // se le engancha la bandolera (3-12) y sale girando como una peonza: dos vueltas con los brazos arriba y la
      // melena en abanico (14-52); frena, se tambalea (54-62) y posa: «lo tenía planeado» (62-88)
      const gira = kf(k, [[12, 0], [16, 1], [50, 1], [56, 0]]);
      const wob = k >= 54 && k < 66 ? Math.sin((k - 54) * 1.2) * (1 - (k - 54) / 12) : 0;
      g.tiron = kf(k, [[3, 0], [7, 1, 'o'], [12, 0.4], [16, 0]]);
      g.giro = kf(k, [[14, 0], [52, Math.PI * 4, 'o']]);
      g.pieD = kf(k, [[0, 0], [4, 30], [8, 0]]);
      g.pieI = 40 * gira;
      g.pieIx = 28 * gira;
      g.dx = kf(k, [[3, 0], [8, -18, 'o'], [14, 0]]);
      g.rot = kf(k, [[3, 0], [8, -10, 'o'], [14, 3], [18, 0]]) + wob * 8 + kf(k, [[62, 0], [66, -4], [84, -4], [90, 0]]);
      g.salto = kf(k, [[12, 0], [18, 26, 'o'], [48, 20], [54, 0, 'i']]);
      g.estira = kf(k, [[10, 0], [13, -0.06], [18, 0.05], [24, 0]]) + kf(k, [[52, 0], [55, -0.08, 'o'], [60, 0.02], [64, 0]]);
      g.abanico = kf(k, [[14, 0], [22, 1], [48, 1], [60, 0]]);
      g.remolino = gira;
      g.polvo = tramo(k, 14, 50);
      g.viento = wob * 1.2 + kf(k, [[50, 0], [55, 0.9, 'o'], [62, -0.2], [68, 0]]);
      g.bI = kf(k, [[2, 0], [7, 1], [82, 1], [90, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[2, -112], [7, -200], [14, -150], [20, -56], [50, -56], [56, -215], [62, -200], [67, -140]]);
      g.iY = kf(k, [[2, -285], [7, -470], [14, -560], [20, -870], [50, -870], [56, -540], [62, -520], [67, -350]]);
      g.dX = kf(k, [[2, 112], [7, 200], [14, 150], [20, 56], [50, 56], [56, 215], [62, 200], [67, 170]]);
      g.dY = kf(k, [[2, -285], [7, -470], [14, -560], [20, -870], [50, -870], [56, -540], [62, -520], [67, -500]]);
      g.manoI = k < 62 ? 'abierta' : 'puño';
      g.manoD = k < 62 ? 'abierta' : 'pulgar';
      g.cK = kf(k, [[4, 0], [8, 1], [84, 1], [90, 0]]);
      g.cejas = k < 62 ? 1 : 0.3;
      g.asim = k < 62 ? 0 : 1.3;
      g.ojos = k < 7 ? '' : k < 14 ? 'sorpresa' : k < 36 ? 'apretados' : k < 62 ? 'espiral' : k < 66 ? '' : k < 86 ? 'guiño' : '';
      g.boca = k < 7 ? '' : k < 14 ? 'o' : k < 50 ? 'grande' : k < 62 ? 'tiembla' : k < 88 ? 'ladina' : '';
      g.abre = 0.75;
      g.chispas = tramo(k, 66, 82);
      g.chX = 60;
      g.chY = -640;
      g.rubor = kf(k, [[60, 0], [66, 0.5], [84, 0.5], [90, 0]]);
      g.sudor = kf(k, [[60, 0], [64, 0.5], [82, 0.5], [88, 0]]);
      break;
    }
    case 'idea': {
      // piensa (0-18), ¡bombilla! (18-24), saca la libreta y escribe a toda velocidad con el boli de la oreja (26-50),
      // lanza el boli, que vuelve a la oreja (50-57), arranca la hoja (56-60), la dobla en avión (60-66), lo lanza (66-70):
      // da una vuelta al cuadro (70-104) y vuelve a su mano (104-112)
      const esc = k >= 30 && k < 50;
      g.bI = kf(k, [[0, 0], [6, 1], [100, 1], [108, 0]]);
      g.iX = kf(k, [[0, -112], [6, -28], [18, -28], [22, -150], [27, -84, 'o'], [100, -84], [108, -112]]);
      g.iY = kf(k, [[0, -285], [6, -566], [18, -566], [22, -390], [27, -440, 'o'], [100, -440], [108, -285]]) + (k > 6 && k < 18 ? Math.sin((k - 6) * 0.9) * 7 : 0);
      g.manoI = k < 20 ? 'dedo' : 'puño';
      g.libreta = kf(k, [[22, 0], [27, 1, 'o'], [98, 1], [104, 0]]);
      g.garabato = lin(k, 30, 50);
      g.rapido = esc ? 1 : 0;
      g.bD = kf(k, [[18, 0], [23, 1], [108, 1], [112, 0]]);
      g.dX = esc ? -30 + Math.sin(k * 2.3) * 24 : k < 30 ? kf(k, [[18, 112], [22, 150], [26, 124], [30, -30]])
        : kf(k, [[50, -30], [53, 70, 'o'], [56, -20], [58, -20], [62, 150, 'o'], [66, 150], [67, 100], [70, 240, 'o'], [76, 190], [100, 172], [104, 158], [112, 112]]);
      g.dY = esc ? -490 + Math.cos(k * 3.1) * 14 : k < 30 ? kf(k, [[18, -285], [22, -560], [26, -700], [30, -490]])
        : kf(k, [[50, -490], [53, -640, 'o'], [56, -500], [58, -500], [62, -540, 'o'], [66, -540], [67, -470], [70, -760, 'o'], [76, -620], [100, -600], [104, -600], [112, -285]]);
      g.manoD = k < 24 ? 'abierta' : k < 50 ? 'puño' : k < 56 ? 'abierta' : k < 70 ? 'puño' : k < 104 ? 'abierta' : 'puño';
      g.boli = k >= 27 && k < 50 ? 1 : k >= 50 && k < 57 ? 2 : 0;
      g.boliAng = 120;
      g.boliX = kf(k, [[50, 60], [53, 90], [57, OREJA_BOLI[0]]]);
      g.boliY = kf(k, [[50, -600], [53, -900, 'o'], [57, OREJA_BOLI[1], 'i']]);
      g.boliR = kf(k, [[50, 120], [57, BOLI_OREJA[2] + 720]]);
      g.papel = k >= 56 && k < 60 ? 1 : k >= 60 && k < 66 ? 2 : (k >= 66 && k < 70) || (k >= 104 && k < 110) ? 3 : k >= 70 && k < 104 ? 4 : 0;
      g.pliega = lin(k, 60, 66);
      g.avion = k >= 70 && k < 104 ? lin(k, 70, 104) : -1;
      const pa = g.avion >= 0 ? rutaAvion(g.avion) : [0, 0];
      const vuela = kf(k, [[70, 0], [74, 1], [100, 1], [104, 0]]);
      g.mK = kf(k, [[0, 0], [6, 1], [106, 1], [112, 0]]);
      g.mX = k < 18 ? 0.55 : k < 26 ? 0 : esc ? -0.45 : k < 57 ? 0.6 : k < 70 ? 0.5 : k < 104 ? cl(pa[0] / 320, -1, 1) : 0.5;
      g.mY = k < 18 ? -0.8 : k < 26 ? -1 : esc ? 0.8 : k < 57 ? -0.6 : k < 70 ? 0.4 : k < 104 ? cl((pa[1] + 660) / 300, -1, 1) : 0.4;
      g.cab = kf(k, [[0, 0], [6, 9], [18, 9], [24, -4], [30, 5], [50, 5], [56, 0]]) + vuela * cl(pa[0] / 40, -9, 9);
      g.cK = kf(k, [[0, 0], [6, 1], [106, 1], [112, 0]]);
      g.cejas = k < 20 ? 0.4 : 1;
      g.asim = k < 20 ? 0.8 : 0;
      g.puntos = k < 17 ? kf(k, [[2, 0], [14, 3]]) : 0;
      g.bombilla = kf(k, [[16, 0], [21, 1.18, 'o'], [24, 1], [98, 1], [104, 0]]);
      g.luz = (k < 20 ? 0 : k < 21 ? 1 : k < 22 ? 0.15 : 1) * kf(k, [[96, 1], [102, 0]]);
      g.salto = kf(k, [[20, 0], [25, 40, 'o'], [30, 0, 'i']]) + kf(k, [[104, 0], [106, 12, 'o'], [110, 0, 'i']]);
      g.estira = kf(k, [[20, 0], [22, -0.06], [26, 0.08, 'o'], [30, 0]]);
      g.rot = kf(k, [[56, 0], [59, 4, 'o'], [62, 0]]);
      g.ojos = k >= 20 && k < 26 ? 'sorpresa' : '';
      g.boca = k < 20 ? 'mueca' : k < 26 ? 'o' : k < 50 ? 'lengua' : k < 70 ? 'sonrisa' : k < 104 ? 'risa' : 'ladina';
      g.chispas = tramo(k, 104, 112);
      g.chX = 158;
      g.chY = -640;
      break;
    }
    case 'micro': {
      // rebusca en la bandolera (0-14), saca el micro (14-22), un paso a cámara (22-30), focos (26-30) y rótulo
      // «¿POR QUÉ?» (32-90): pregunta con la mano abierta y luego señala el rótulo; lo recoge todo (90-104)
      const rebusca = k > 6 && k < 14 ? Math.sin(k * 2.2) * 9 : 0;
      g.bI = kf(k, [[0, 0], [6, 1], [96, 1], [104, 0]]);
      g.iX = kf(k, [[0, -112], [6, -76], [14, -76], [18, -140, 'o'], [22, -62, 'o'], [92, -62], [97, -76], [100, -76]]) + rebusca;
      g.iY = kf(k, [[0, -285], [6, -352], [14, -352], [18, -640, 'o'], [22, -545, 'o'], [92, -545], [97, -352], [100, -352]]);
      g.manoI = 'puño';
      g.micro = kf(k, [[13, 0], [15, 1], [96, 1], [98, 0]]);
      g.zoom = kf(k, [[22, 1], [30, 1.16, 'o'], [90, 1.16], [98, 1]]);
      g.salto = kf(k, [[22, 0], [25, 26, 'o'], [29, 0, 'i']]);
      g.estira = kf(k, [[20, 0], [22, -0.05], [25, 0.06], [29, -0.04], [32, 0]]);
      g.focos = k < 26 ? 0 : k < 27 ? 1 : k < 29 ? 0.15 : kf(k, [[29, 0.2], [30, 1], [92, 1], [97, 0]]);
      g.rotulo = kf(k, [[32, 0], [38, 1.1, 'o'], [42, 1], [90, 1], [95, 0]]);
      g.habla = k >= 38 && k < 88 ? 1 : 0;
      g.bD = kf(k, [[30, 0], [36, 1], [88, 1], [94, 0]]);
      g.dX = kf(k, [[36, 180], [58, 180], [62, 150], [88, 150]]) + (k < 60 ? Math.sin(k * 0.45) * 12 : 0);
      g.dY = kf(k, [[36, -470], [58, -470], [62, -800, 'o'], [88, -800]]) + (k < 60 ? Math.cos(k * 0.45) * 8 : 0);
      g.manoD = k < 60 ? 'abierta' : 'dedo';
      g.cab = kf(k, [[0, 0], [6, 7], [14, 7], [20, -4], [26, 0]]) + (k > 38 && k < 88 ? Math.sin(k / 5) * 3 : 0);
      g.rot = kf(k, [[0, 0], [6, 3], [14, 3], [20, 0]]);
      g.mK = kf(k, [[0, 0], [4, 1], [92, 1], [98, 0]]);
      g.mX = k < 15 ? -0.6 : k < 62 ? 0 : k < 88 ? 0.35 : 0;
      g.mY = k < 15 ? 0.9 : k < 62 ? 0 : k < 88 ? -0.9 : 0;
      g.cK = kf(k, [[14, 0], [20, 1], [92, 1], [98, 0]]);
      g.cejas = 0.5;
      g.asim = 1.1;
      g.ojos = k >= 15 && k < 22 ? 'sorpresa' : '';
      g.boca = k < 15 ? 'mueca' : k < 38 ? 'sonrisa' : k >= 88 && k < 96 ? 'ladina' : '';
      g.chispas = tramo(k, 15, 28);
      g.chX = -40;
      g.chY = -660;
      break;
    }
    case 'melena': {
      // anticipación (0-10), melena al aire a cámara lenta con brillos y luz rosa (10-48, arriba del todo en
      // 36-46), cae (48-56) y un mechón le cruza la boca de un latigazo (54-58); ojos en blanco (58-84):
      // pff (62-68), pff (70-76) y ¡pfff! (78-84): el mechón sale volando con un destellito (82-92); sonrisa
      const pff = ventana(k, 62, 68) + ventana(k, 70, 76) + ventana(k, 78, 86) * 1.4;
      g.flip = kf(k, [[0, 0], [10, -0.3], [36, 1.05], [46, 1], [56, -0.14, 'i'], [62, 0.06], [68, 0]]);
      g.cab = kf(k, [[0, 0], [10, -15], [36, 14], [46, 12], [56, 3], [60, -4], [84, -4], [92, 0]]);
      g.cabY = kf(k, [[0, 0], [10, 10], [36, -8], [46, -8], [56, 0]]);
      g.rot = kf(k, [[0, 0], [10, -4], [36, 5], [46, 5], [56, 0]]);
      g.estira = kf(k, [[0, 0], [10, -0.03], [30, 0.04], [46, 0.03], [56, 0]]);
      g.destellos = kf(k, [[12, 0], [20, 1], [50, 1], [58, 0]]);
      g.brillo = kf(k, [[6, 0], [16, 1], [52, 1], [60, 0]]);
      // la mano derecha se pasa por el pelo; después, en jarras y resoplando con todo el cuerpo
      g.bD = kf(k, [[0, 0], [6, 1], [92, 1], [100, 0]]);
      g.dX = kf(k, [[0, 112], [10, 52], [22, 80], [44, 150], [56, 150], [62, 140], [92, 140]]);
      g.dY = kf(k, [[0, -285], [10, -760], [22, -800], [44, -690], [56, -420], [62, -350], [92, -350]]);
      g.manoD = k < 56 ? 'abierta' : 'puño';
      g.bI = kf(k, [[0, 0], [8, 1], [92, 1], [100, 0]]);
      g.iX = -140;
      g.iY = -350;
      g.manoI = 'puño';
      g.salto = pff * 10;
      g.estira += pff * 0.03;
      g.pieDx = kf(k, [[4, 0], [10, 14], [56, 14], [62, 0]]);
      g.pieD = kf(k, [[4, 0], [10, 10], [56, 10], [62, 0]]);
      g.pegado = kf(k, [[54, 0], [58, 1, 'o'], [100, 1]]);
      g.aleteo = ventana(k, 62, 68) + ventana(k, 70, 76);
      g.vuela = kf(k, [[81, 0], [94, 1]]);
      g.mofletes = ventana(k, 59, 64) + ventana(k, 67, 72) + ventana(k, 74, 81) * 1.3;
      g.mK = kf(k, [[56, 0], [60, 1], [84, 1], [90, 0]]);
      g.mX = 0.1;
      g.mY = -1;
      g.cK = kf(k, [[0, 0], [8, 1], [92, 1], [98, 0]]);
      g.cejas = k < 56 ? 0.5 : k < 86 ? 0.35 : 0.6;
      g.ceno = k < 56 ? -0.3 : k < 86 ? 0.55 : 0;
      g.ojos = k < 54 ? 'cerrados' : k < 58 ? 'sorpresa' : k < 84 ? 'blanco' : k < 96 ? 'feliz' : '';
      g.boca = k < 54 ? 'sonrisa' : k < 58 ? 'o' : k < 86 ? (k >= 79 && k < 86 ? 'sopla' : pff > 0.15 ? 'pff' : 'plana') : k < 96 ? 'ladina' : 'sonrisa';
      g.resopla = tramo(k, 80, 96);
      g.rubor = kf(k, [[10, 0], [18, 0.4], [50, 0.4], [58, 0]]);
      break;
    }
    case 'sospecha': {
      // entorna los ojos (0-8), se acerca a cámara en tres pasitos (12-34), mira a un lado y a otro (36-70) mientras
      // el foco de detective se cierra… guiño (72-88); se abre el foco y vuelve a su sitio (90-112)
      const paso = k > 12 && k < 36 ? Math.sin(((k - 12) / 8) * Math.PI) : 0;
      g.zoom = kf(k, [[10, 1], [34, 2.05], [92, 2.05], [106, 1]]);
      g.salto = Math.abs(paso) * 12;
      g.rot = paso * 3;
      g.pK = kf(k, [[0, 0], [8, 1], [70, 1], [73, 0]]);
      g.parpado = 0.55;
      g.cK = kf(k, [[0, 0], [8, 1], [96, 1], [104, 0]]);
      g.cejas = k < 72 ? -0.15 : 0.3;
      g.ceno = k < 72 ? 0.75 : 0;
      g.asim = k < 72 ? 0.9 : 1.3;
      const vista = kf(k, [[36, 0], [40, -1, 'o'], [48, -1], [52, 1, 'o'], [60, 1], [63, -1, 'o'], [66, -1], [70, 0]]);
      g.mK = kf(k, [[30, 0], [36, 1], [70, 1], [74, 0]]);
      g.mX = vista;
      g.mY = 0.1;
      g.cab = vista * 7 + kf(k, [[0, 0], [8, -4], [30, -4], [36, 0]]);
      g.foco = kf(k, [[30, 0], [42, 0.55], [62, 0.8], [70, 1], [74, 1.06, 'o'], [86, 1], [98, 0]]);
      g.ojos = k >= 72 && k < 88 ? 'guiño' : '';
      g.boca = k < 72 ? 'mueca' : k < 92 ? 'ladina' : '';
      g.chispas = tramo(k, 72, 88);
      g.chX = 40;
      g.chY = -700;
      g.bD = kf(k, [[4, 0], [12, 1], [66, 1], [72, 0]]);
      g.dX = 40;
      g.dY = -544 + (k < 66 ? Math.sin(k * 0.5) * 4 : 0);
      g.manoD = 'puño';
      break;
    }
  }
  return g;
};

// ─────────────────────────── micro-manías (cada 4-7 s, a destiempo según la semilla) ───────────────────────────

type Mania = 'clic' | 'sopla' | 'seguro' | 'aparta' | 'mangas' | '';
const MANIAS: Mania[] = ['clic', 'sopla', 'seguro', 'aparta', 'mangas'];
const DUR_MANIA = 54;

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

/** Lo que la escena deja tocar a una manía: cada mano (libre, sin objeto y en reposo), la cara (solo con
 *  neutra, piensa o duda) y la boca (además, callada y sin boca puesta por la escena). */
type Permiso = {manoI: boolean; manoD: boolean; cara: boolean; boca: boolean};

/** La manía `tipo` cuando lleva k fotogramas. Si la mano que usa está ocupada, se cambia por otra; si la
 *  cara es de la escena, se queda en su parte de cabeza, mirada y accesorio. */
const maniaEn = (tipo: Mania, k: number, ok: Permiso): GL => {
  const g: GL = {...G0};
  if (k < 0 || k > DUR_MANIA || !tipo) return g;
  let t: Mania = tipo;
  if (t === 'aparta' && !ok.manoI) t = 'seguro';
  if ((t === 'clic' && !ok.manoD) || (t === 'mangas' && !(ok.manoI && ok.manoD))) t = 'sopla';
  if (t === 'sopla' && !ok.boca) t = 'seguro';
  switch (t) {
    case 'clic': {
      // se saca el boli de la oreja, clic-clic, y se lo vuelve a poner
      g.bD = kf(k, [[0, 0], [8, 1], [46, 1], [54, 0]]);
      g.dX = kf(k, [[0, 112], [8, 124], [12, 124], [18, 74], [40, 74], [44, 124], [48, 124]]);
      g.dY = kf(k, [[0, -285], [8, -700], [12, -700], [18, -470], [40, -470], [44, -700], [48, -700]]);
      g.manoD = 'puño';
      g.boli = k >= 10 && k < 45 ? 1 : 0;
      g.boliAng = 100;
      g.clic = ventana(k, 22, 26) + ventana(k, 30, 34);
      g.mK = kf(k, [[12, 0], [18, 1], [40, 1], [44, 0]]);
      g.mX = 0.35;
      g.mY = 0.7;
      if (ok.cara) {
        g.cK = ventana(k, 0, DUR_MANIA);
        g.asim = 0.7;
      }
      if (ok.boca) g.boca = k > 18 && k < 40 ? 'mueca' : '';
      break;
    }
    case 'sopla': {
      // se le cae el mechón delante del ojo (0-6), lo mira bizca y resignada (6-16), infla los mofletes y
      // lo aparta de un soplido hacia arriba (17-30); vuelve a su sitio, por encima de la ceja
      const w = kf(k, [[2, 0], [7, 1], [30, 1], [36, 0]]);
      g.mechon = kf(k, [[0, 0], [5, 1.85, 'o'], [8, 1.65], [17, 1.7], [23, -0.5, 'o'], [30, 0.15], [36, 0]]);
      g.cab = kf(k, [[0, 0], [4, 4], [10, 0]]);
      g.boca = k >= 7 && k < 12 ? 'plana' : k >= 12 && k < 18 ? 'pff' : k >= 18 && k < 28 ? 'sopla' : k >= 28 && k < 40 ? 'ladina' : '';
      g.mofletes = ventana(k, 10, 19);
      g.mechonSopla = ventana(k, 17, 36) * 1.3;
      g.mK = w;
      g.mY = -0.75;
      g.mX = -0.3;
      g.bizco = 0.8 * w;
      g.cK = kf(k, [[2, 0], [7, 1], [34, 1], [40, 0]]);
      g.cejas = k < 28 ? 0.2 : 0.4;
      g.ceno = k < 28 ? 0.45 : 0;
      break;
    }
    case 'seguro': {
      // ladea la cabeza con los ojos entornados y una ceja arriba: «¿seguro?» (si la cara es de la
      // escena, solo ladea la cabeza y mira de reojo)
      const e = kf(k, [[0, 0], [8, 1], [38, 1], [48, 0]]);
      g.cab = 11 * e;
      if (ok.cara) {
        g.pK = e;
        g.parpado = 0.5;
        g.cK = e;
        g.asim = 1.5;
        g.cejas = -0.1;
        g.ceno = 0.4;
      }
      if (ok.boca) g.boca = e > 0.5 ? 'mueca' : '';
      g.mK = e;
      g.mX = 0.35;
      break;
    }
    case 'aparta': {
      // se le cae el mechón delante del ojo y se lo aparta con los dedos hacia atrás, por encima de la ceja
      g.mechon = kf(k, [[0, 0], [5, 1.85, 'o'], [8, 1.65], [12, 1.65], [20, -0.9], [36, -0.9], [46, 0]]);
      g.bI = kf(k, [[4, 0], [11, 1], [26, 1], [34, 0]]);
      g.iX = kf(k, [[4, -112], [11, -30], [13, -30], [21, -104], [26, -104]]);
      g.iY = kf(k, [[4, -285], [11, -730], [13, -730], [21, -700], [26, -700]]);
      g.manoI = 'abierta';
      g.mK = ventana(k, 2, 30);
      g.mY = -0.5;
      g.mX = -0.3;
      g.cab = -5 * ventana(k, 8, 36);
      break;
    }
    case 'mangas': {
      // se sube las mangas de un tirón… y le vuelven a resbalar
      g.bI = kf(k, [[0, 0], [6, 1], [18, 1], [24, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, -112], [6, -40], [12, -40], [18, -90]]);
      g.iY = kf(k, [[0, -285], [6, -420], [18, -440]]);
      g.dX = -g.iX;
      g.dY = g.iY;
      g.manoI = 'puño';
      g.manoD = 'puño';
      g.mangaK = kf(k, [[4, 0], [14, 1], [40, 1], [54, 0]]);
      g.mangas = 1.3;
      g.mK = ventana(k, 0, 26);
      g.mY = 0.7;
      if (ok.boca) g.boca = k > 10 && k < 30 ? 'ladina' : '';
      break;
    }
  }
  return g;
};

// ─────────────────────────── la melena ───────────────────────────

/** Mechón de la melena en coordenadas de la cara (centro en 0, 0): raíz, punta en reposo, ancho, panza y tono. */
type Mech = {lado: number; x0: number; y0: number; x1: number; y1: number; w: number; panza: number; tono: number};
// detrás de la cabeza (los oscuros, primero) y a los lados, a capas
const ATRAS: Mech[] = [
  {lado: -1, x0: -34, y0: -110, x1: -92, y1: 300, w: 76, panza: -30, tono: 0},
  {lado: 1, x0: 34, y0: -110, x1: 88, y1: 296, w: 76, panza: 30, tono: 0},
  {lado: -1, x0: -70, y0: -90, x1: -128, y1: 270, w: 66, panza: -40, tono: 1},
  {lado: 1, x0: 70, y0: -90, x1: 124, y1: 264, w: 66, panza: 40, tono: 1},
  {lado: -1, x0: -100, y0: -40, x1: -148, y1: 222, w: 52, panza: -32, tono: 2},
  {lado: 1, x0: 100, y0: -40, x1: 144, y1: 214, w: 50, panza: 30, tono: 2},
  {lado: -1, x0: -110, y0: 14, x1: -154, y1: 158, w: 36, panza: -18, tono: 1},
  {lado: 1, x0: 110, y0: 14, x1: 150, y1: 150, w: 34, panza: 16, tono: 1},
];
// los que le caen por delante del hombro izquierdo
const DELANTE: Mech[] = [
  {lado: -1, x0: -92, y0: -36, x1: -122, y1: 250, w: 46, panza: -26, tono: 2},
  {lado: -1, x0: -106, y0: 6, x1: -146, y1: 204, w: 30, panza: -14, tono: 1},
];
/** El casquete: raya a la derecha, flequillo barrido hacia la izquierda, oreja derecha al aire. */
const CASQUETE = 'M 30 -152 C -40 -172 -124 -142 -122 -40 C -122 10 -114 50 -104 80 C -98 40 -94 0 -88 -34 C -74 -72 -34 -86 6 -84 C 40 -84 66 -96 84 -70 C 94 -54 98 -36 100 -18 C 120 -60 118 -142 30 -152 Z';
const MASA = 'M -120 -20 C -144 -176 144 -176 120 -20 L 130 150 Q 0 196 -130 150 Z';
const CARA_D = 'M 0 -100 C 56 -100 90 -62 90 -8 C 90 44 62 88 0 100 C -62 88 -90 44 -90 -8 C -90 -62 -56 -100 0 -100 Z';
const PECAS = [[-58, 22], [-47, 31], [-67, 33], [-42, 17], [-55, 42], [-35, 28], [58, 22], [47, 31], [67, 33], [42, 17], [55, 42], [35, 28], [-11, 13], [11, 11], [1, 18]];

// ─────────────────────────── el personaje ───────────────────────────

/** Punto fijo del zoom (el centro de la cara, en coordenadas locales). */
const ZOOM_Y = -680;

export const Personaje: React.FC<PropsPersonaje> = (props) => {
  const f = useCurrentFrame();
  const semilla = props.semilla ?? 'lucia';
  const sid = semilla.replace(/[^a-zA-Z0-9_-]/g, '_');
  const id = (n: string) => `lucia-${n}-${sid}`;

  // claves genéricas → claves de su pose (llevando el estado acumulado, como RigPersona)
  const base: PoseP = {...POSE_P, ...props.base};
  const claves = [...(props.claves ?? [])].sort((a, b) => a.t - b.t);
  let estado = base;
  const cs: Clave[] = claves.map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: aLucia(estado)};
  });
  const b0: Pose = {...POSE_BASE, ...aLucia(base)};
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
    const quieta = x.anda < 0.1 && x.teclea < 0.05 && x.rasca < 0.05 && x.ondea < 0.05 && x.salto < 4;
    const cara = x.expr === 'neutra' || x.expr === 'piensa' || x.expr === 'duda';
    return {
      manoI: quieta && x.manoIzq === 'abierta' && Math.abs(x.mIx + 112) < 30 && Math.abs(x.mIy + 285) < 40,
      manoD: quieta && x.manoDer === 'abierta' && Math.abs(x.mDx - 112) < 30 && Math.abs(x.mDy + 285) < 40,
      cara,
      boca: cara && x.habla <= 0.001 && x.bocaFija < 0.5,
    };
  };
  const estadoEn = (t: number, x: Pose): GL => {
    const {ng, k} = gagHasta(t);
    const def = FICHA.gags?.[ng];
    if (def && k >= 0 && k <= def.dur) return gagL(ng, k);
    const m = calendario(t, semilla);
    // ni tecleando ni una manía que empezó con un gag en marcha (no aparece a medias al acabar el gag)
    if (x.teclea >= 0.05 || (def && m.k >= 0 && k - m.k <= def.dur && k - m.k + DUR_MANIA >= 0)) return {...G0};
    return maniaEn(m.tipo, m.k, permiso(x));
  };
  const G = estadoEn(f, q);
  const Ga = estadoEn(f - 2, qa);

  const s = Math.max(0.01, q.s);
  const espejo = q.voltea;
  const esp = espejo ? -1 : 1;

  // ── inercia de la melena, los aros y la bandolera: muelle amortiguado con lo que hizo el cuerpo ──
  const ancla = (t: number) => {
    const x = t === f ? q : poseT(t);
    const g = t === f ? G : estadoEn(t, x);
    const an = Math.abs(Math.sin(t / 4.2 + r * 6)) * 10 * x.anda;
    return [(x.x / s) * esp + g.dx, -(x.salto / s + g.salto + an) + g.agacha + g.cabY * 0.5 + g.hunde * 0.5, x.inclina + x.cabeza + g.rot + g.cab];
  };
  const NM = 30;
  const H = Array.from({length: NM + 2}, (_, i) => ancla(f - i));
  let ux = 0;
  let uy = 0;
  for (let i = 0; i < NM; i++) {
    const w = (Math.exp(-0.09 * i) * Math.sin(0.34 * (i + 1))) / 0.34;
    const acc = (j: number) => H[i][j] - 2 * H[i + 1][j] + H[i + 2][j];
    ux -= w * (acc(0) + acc(2) * 1.9);
    uy -= w * acc(1);
  }
  const vx0 = H[0][0] - H[1][0];
  const bal = cl(ux * 1.4 - vx0 * 1.1, -80, 80) + Math.sin(f / 23 + r * 4) * 3;
  const lev = cl(uy * 1.6, -60, 60);

  // ── la pose con el gag encima ──
  const P: Pose = {
    ...q,
    mIx: mix(q.mIx, G.iX, G.bI), mIy: mix(q.mIy, G.iY, G.bI), mDx: mix(q.mDx, G.dX, G.bD), mDy: mix(q.mDy, G.dY, G.bD),
    manoIzq: G.manoI && G.bI > 0.3 ? G.manoI : q.manoIzq,
    manoDer: G.manoD && G.bD > 0.3 ? G.manoD : q.manoDer,
    ondea: q.ondea * (1 - G.bD), teclea: q.teclea * (1 - G.bD), rasca: q.rasca * (1 - G.bI),
    miraX: mix(q.miraX + (Math.abs(q.miraX) < 0.05 ? q.emx : 0), G.mX, G.mK),
    miraY: mix(q.miraY + (Math.abs(q.miraY) < 0.05 ? q.emy : 0), G.mY, G.mK),
    cejas: mix(q.cejas, G.cejas, G.cK), ceno: mix(q.ceno, G.ceno, G.cK), asim: mix(q.asim, G.asim, G.cK),
    parpado: mix(q.parpado, G.parpado, G.pK),
    ojos: G.ojos || q.ojos, boca: G.boca || q.boca,
    rubor: Math.max(q.rubor, G.rubor), sudor: Math.max(q.sudor, G.sudor),
    mangas: mix(q.mangas, G.mangas, G.mangaK), habla: Math.max(q.habla, G.habla),
    cabeza: q.cabeza + G.cab, inclina: q.inclina + G.rot,
  };
  const hablando = P.habla > 0.05 && (!q.bocaFija || G.habla > 0) && !G.boca;
  const bocaA = bocaHabla(f, P.habla, semilla);

  // ── vida propia y medidas del fotograma ──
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
  const hunde = G.hunde;
  const hipY = -330 + dyT;
  const sy = -548 + dyT - hombro + hunde;
  const wy = hipY + 26;
  const hc = -670 + dyT - hombro * 0.8 + nod + hunde + G.cabY;
  const cuello = hc + 86;
  const fx = mx * 12;
  const fy = my * 8;

  // squash & stretch: el del gag y el de los saltos (se estira al subir, se aplasta al caer)
  const alto = q.salto / s + G.salto;
  const altoA = qa.salto / s + Ga.salto;
  const vS = (alto - altoA) / 2;
  const stretch = alto > 6 ? cl(Math.abs(vS) * 0.012, 0, 0.12) : 0;
  const aplasta = vS < 0 && alto < 30 ? cl(-vS * 0.014, 0, 0.14) * (1 - alto / 30) : 0;
  const sqY = 1 + G.estira + stretch - aplasta;
  const sqX = 1 - G.estira * 0.5 - stretch * 0.5 + aplasta * 0.7;
  const cg = Math.cos(G.giro);
  const giroX = (cg < 0 ? -1 : 1) * Math.max(0.2, Math.abs(cg));
  const compX = 1 / Math.abs(giroX);

  // ─────────── accesorios sueltos ───────────
  /** El boli: +x apunta a la punta. */
  const boliSvg = (x: number, y: number, ang: number, clave: string, esc = 1) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)}) scale(${esc})`}>
      <rect x={-44} y={-6} width={80} height={12} rx={6} fill={BOLI_S} transform="translate(0 3)" />
      <rect x={-44} y={-6} width={80} height={12} rx={6} fill={BOLI} />
      <path d="M 35 -5 L 50 0 L 35 5 Z" fill="#e8e2ff" stroke="#e8e2ff" strokeWidth={3} strokeLinejoin="round" />
      <circle cx={51} cy={0} r={2.6} fill={TINTA} />
      <rect x={-52} y={-4} width={12} height={8} rx={4} fill="#ffffff" />
      <rect x={-40} y={-11} width={32} height={5} rx={2.5} fill="#ffffff" />
      <rect x={-28} y={-4} width={52} height={3} rx={1.5} fill="rgba(255,255,255,.5)" />
    </g>
  );
  const avionSvg = (x: number, y: number, ang: number, esc: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)}) scale(${esc})`}>
      <path d="M 56 0 L -44 -34 L -26 0 L -44 34 Z" fill={LILA} transform="translate(0 9)" />
      <path d="M 56 0 L -44 -34 L -26 0 Z" fill="#ffffff" stroke="#ffffff" strokeWidth={4} strokeLinejoin="round" />
      <path d="M 56 0 L -26 0 L -44 34 Z" fill="#e2dcff" stroke="#e2dcff" strokeWidth={4} strokeLinejoin="round" />
      <path d="M 56 0 L -30 9 L -20 0 Z" fill="#b9b0e6" />
      <path d="M -24 -18 L 26 -5 M -30 -8 L 10 2" stroke="#bfe6ff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
  const hojaSvg = (x: number, y: number, ang: number, sx: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)}) scale(${sx} 1)`}>
      <path d="M -40 -52 L 40 -52 L 40 52 L -40 52 L -34 40 L -42 28 L -34 16 L -42 4 L -34 -8 L -42 -20 L -34 -32 L -42 -44 Z" fill={LILA} transform="translate(0 7)" />
      <path d="M -40 -52 L 40 -52 L 40 52 L -40 52 L -34 40 L -42 28 L -34 16 L -42 4 L -34 -8 L -42 -20 L -34 -32 L -42 -44 Z" fill="#fffdf5" stroke="#fffdf5" strokeWidth={3} strokeLinejoin="round" />
      {[-30, -14, 2, 18, 34].map((ly, i) => <line key={`hojaL${i}`} x1={-26} y1={ly} x2={32} y2={ly} stroke="#bfe6ff" strokeWidth={2.5} />)}
      <path d="M -20 -36 q 8 -10 16 0 t 16 0 t 14 -2 M -18 -4 q 10 12 22 -2 q 8 -8 18 4" stroke="#3a2a6a" strokeWidth={3.2} fill="none" strokeLinecap="round" />
      <circle cx={12} cy={24} r={9} fill="none" stroke="#ff8a3d" strokeWidth={3} />
    </g>
  );

  // ─────────── piernas: pantalón ancho con pinzas y el bajo que ondea; zapatillas de plataforma ───────────
  const zapatilla = (x: number, y: number, lado: number) => (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${lado * 1.2} 1.2)`}>
      <rect x={-36} y={12} width={88} height={28} rx={12} fill={SUELA_S} transform="translate(0 5)" />
      <rect x={-36} y={12} width={88} height={28} rx={12} fill={SUELA} />
      <rect x={-33} y={24} width={82} height={5} rx={2.5} fill={ZAPA} opacity={0.75} />
      <path d="M -30 16 Q -34 -14 -8 -20 Q 22 -24 42 2 Q 50 14 40 18 Z" fill={ZAPA_S} transform="translate(0 5)" />
      <path d="M -30 16 Q -34 -14 -8 -20 Q 22 -24 42 2 Q 50 14 40 18 Z" fill={ZAPA} />
      <path d="M 22 -6 Q 42 0 46 12 Q 44 18 36 18 Q 30 4 16 0 Z" fill={ZAPA_C} />
      {[-2, 8, 18].map((cx, i) => (
        <path key={`cordon${lado}${i}`} d={`M ${cx - 7} ${-15 + i * 3} L ${cx + 6} ${-6 + i * 3}`} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
      ))}
      <path d="M -8 -19 q -14 -9 -15 2 q 7 4 15 -2 q 9 -12 17 -3 q -4 8 -17 3" fill="none" stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -24 6 Q -22 -10 -8 -14" stroke="rgba(255,255,255,.45)" strokeWidth={4} fill="none" strokeLinecap="round" />
      <circle cx={-22} cy={2} r={3.4} fill="rgba(255,255,255,.7)" />
    </g>
  );

  const junta = cl(Math.max(P.junta, G.junta, q.rubor * 0.8));
  const peso = P.sentado ? 0 : cl(1 - P.anda * 1.5) * (1 - junta) * (1 - cl(G.agacha / 16));
  const cad = 8 * peso;
  const pierna = (lado: 1 | -1) => {
    const hipX = lado * 44;
    let Hx = hipX;
    let Hy = hipY - bote;
    let K: number[];
    let A: number[];
    if (P.sentado) {
      const sw = Math.sin(f / 7 + (lado > 0 ? 0 : Math.PI) + r * 3) * P.balancea;
      Hy = hipY;
      K = [lado * 68, hipY + 36];
      A = [lado * 68 + sw * 14, -48 - Math.max(0, sw) * 12];
      Hx = hipX;
    } else {
      // de pie con las piernas rectas: el peso en la cadera derecha (pierna de apoyo vertical, la otra
      // algo abierta); la rodilla solo se dobla hacia fuera al agacharse o al levantar el pie en un gag,
      // y se juntan las rodillas solo por vergüenza o miedo
      const alzaGag = lado < 0 ? G.pieI : G.pieD;
      const alza = (lado < 0 ? alzaI : alzaD) + alzaGag;
      const pieX = (lado < 0 ? G.pieIx : G.pieDx) + (lado < 0 ? -16 * peso : 2 * peso) + lado * 16 * junta;
      Hx = hipX + cad;
      const s0 = ik(Hx, Hy, lado * 54 + pieX, -48 - alza, 150, 150, lado, 0);
      A = [s0.hx, s0.hy];
      const dobla = cl(G.agacha / 16 + alzaGag / 30);
      K = [mix((Hx + A[0]) / 2, s0.ex, dobla), mix((Hy + A[1]) / 2, s0.ey, dobla)];
      K[0] = mix(K[0], lado * 13, junta * (1 - dobla));
    }
    const dx = A[0] - K[0];
    const dy = A[1] - K[1];
    const L = Math.hypot(dx, dy) || 1;
    const ux0 = dx / L;
    const uy0 = dy / L;
    const nx = -uy0;
    const ny = ux0;
    const Hm = [A[0] - ux0 * 10, A[1] - uy0 * 10];
    const onda = Math.sin(fa * 2 + lado) * 8 * P.anda + cl(bal * 0.12, -8, 8) + Math.sin(f / 13 + lado) * 1.5;
    const wK = 32;
    const wH = 46;
    const bajo = `M ${r1(K[0] + nx * wK)} ${r1(K[1] + ny * wK)} L ${r1(Hm[0] + nx * wH + onda)} ${r1(Hm[1] + ny * wH)} Q ${r1(Hm[0] - onda * 0.5 + ux0 * 12)} ${r1(Hm[1] + uy0 * 12 + Math.abs(onda) * 0.6)} ${r1(Hm[0] - nx * wH + onda)} ${r1(Hm[1] - ny * wH)} L ${r1(K[0] - nx * wK)} ${r1(K[1] - ny * wK)} Z`;
    const muslo = `M ${r1(Hx)} ${r1(Hy)} L ${r1(K[0])} ${r1(K[1])}`;
    return (
      <g key={`pierna${lado}`}>
        {zapatilla(A[0], A[1], lado)}
        <path d={bajo} fill={PANT_S} transform="translate(0 8)" />
        <path d={muslo} stroke={PANT_S} strokeWidth={72} strokeLinecap="round" transform="translate(0 8)" />
        <path d={muslo} stroke={PANT} strokeWidth={68} strokeLinecap="round" />
        <path d={bajo} fill={PANT} stroke={PANT} strokeWidth={4} strokeLinejoin="round" />
        {/* la raya del planchado y el dobladillo */}
        <path d={`M ${r1(K[0] - nx * 4)} ${r1(K[1] - ny * 4)} L ${r1(Hm[0] - nx * 6 + onda * 0.5)} ${r1(Hm[1] - ny * 6)}`} stroke={PANT_C} strokeWidth={4} strokeLinecap="round" opacity={0.55} />
        <path d={`M ${r1(Hm[0] + nx * (wH - 6) + onda)} ${r1(Hm[1] + ny * (wH - 6) - 6)} Q ${r1(Hm[0] - onda * 0.5 + ux0 * 4)} ${r1(Hm[1] + uy0 * 4 - 4)} ${r1(Hm[0] - nx * (wH - 6) + onda)} ${r1(Hm[1] - ny * (wH - 6) - 6)}`} stroke={PANT_S} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
        <circle cx={r1(K[0] - lado * 12)} cy={r1(K[1] - 10)} r={9} fill="rgba(255,255,255,.12)" />
      </g>
    );
  };

  // ─────────── brazos: mangas largas de punto que tapan media mano ───────────
  const brazo = (lado: 1 | -1) => {
    const mano = lado < 0 ? P.manoIzq : P.manoDer;
    let tx = lado < 0 ? P.mIx : P.mDx;
    let ty = (lado < 0 ? P.mIy : P.mDy) + dyT;
    if (mano === 'saluda') tx += Math.sin(f / 2.6) * 26 * P.ondea;
    if (lado < 0) {
      tx += Math.sin(f / 1.8) * 9 * P.rasca;
      ty += Math.cos(f / 1.8) * 6 * P.rasca;
    }
    if (mano === 'movil') ty += Math.sin(f * 1.3) * 2 * P.teclea;
    const sx = lado * 94;
    const s0 = -522 + dyT - hombro + hunde;
    const {ex, ey, hx, hy} = ik(sx, s0, tx, ty, 132, 126, lado);
    const ang = Math.atan2(hy - ey, hx - ex);
    return {sx, s0, ex, ey, hx, hy, ang, mano, lado};
  };
  const brazos = [brazo(-1), brazo(1)];
  type Brazo = ReturnType<typeof brazo>;

  const manoSvg = (b: Brazo) => {
    const {hx, hy: y, lado, mano, ang} = b;
    const giroM = grados(ang) - 90;
    const puno = (
      <g key={`puno${lado}`}>
        <circle cx={hx} cy={y + 4} r={25} fill={PIEL_S} />
        <circle cx={hx} cy={y} r={24} fill={PIEL} />
        <path d={`M ${hx - 14} ${y - 5} Q ${hx - 7} ${y - 11} ${hx} ${y - 5} Q ${hx + 7} ${y - 11} ${hx + 14} ${y - 5}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <circle cx={hx - 8} cy={y - 12} r={4} fill="rgba(255,255,255,.35)" />
      </g>
    );
    switch (mano) {
      case 'abierta':
        return (
          <g transform={`translate(${r1(hx)} ${r1(y)}) rotate(${r1(giroM)})`}>
            {[-15, -5, 5, 15].map((x, i) => (
              <rect key={`dedo${lado}${i}`} x={x - 5.5} y={6} width={11} height={34 - Math.abs(x) * 0.5} rx={5.5} fill={PIEL} />
            ))}
            <ellipse cx={0} cy={4} rx={23} ry={25} fill={PIEL_S} />
            <ellipse cx={0} cy={0} rx={22} ry={24} fill={PIEL} />
            <ellipse cx={-lado * 22} cy={-2} rx={8} ry={15} fill={PIEL} transform={`rotate(${lado * 32} ${-lado * 22} -2)`} />
            <path d="M -8 10 Q 0 14 8 10" stroke={PIEL_S} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'puño':
        return puno;
      case 'pulgar':
        return (
          <g>
            {puno}
            <rect x={hx - 9 - lado * 4} y={y - 58} width={18} height={42} rx={9} fill={PIEL} />
            <ellipse cx={hx - lado * 4} cy={y - 50} rx={5} ry={4} fill={PIEL_C} />
          </g>
        );
      case 'dedo':
        return (
          <g>
            {puno}
            <rect x={hx - 7} y={y - 62} width={14} height={44} rx={7} fill={PIEL} />
            <ellipse cx={hx} cy={y - 54} rx={4} ry={3.5} fill={PIEL_C} />
          </g>
        );
      case 'saluda':
        return (
          <g transform={`rotate(${r1(Math.sin(f / 2.6) * 12 * P.ondea)} ${r1(hx)} ${r1(y)})`}>
            {[-18, -6, 6, 18].map((dx, i) => (
              <rect key={`sal${lado}${i}`} x={hx + dx - 7} y={y - 54 + Math.abs(dx) * 0.4} width={14} height={42} rx={7} fill={PIEL} />
            ))}
            <ellipse cx={hx} cy={y} rx={27} ry={25} fill={PIEL_S} />
            <ellipse cx={hx} cy={y - 4} rx={26} ry={24} fill={PIEL} />
            <rect x={hx - lado * 30 - 7} y={y - 18} width={14} height={30} rx={7} fill={PIEL} transform={`rotate(${-lado * 40} ${hx - lado * 30} ${y})`} />
          </g>
        );
      case 'movil': {
        const toque = P.teclea > 0.1 && Math.sin(f * 1.3) > 0 ? 5 : 0;
        return (
          <g>
            <rect x={hx - 33} y={y - 90} width={66} height={112} rx={15} fill={oscurece('#9b7bff', 0.7)} transform="translate(0 6)" />
            <rect x={hx - 33} y={y - 94} width={66} height={112} rx={15} fill="#9b7bff" />
            <rect x={hx - 26} y={y - 87} width={52} height={94} rx={9} fill="#59e1ff" />
            <rect x={hx - 19} y={y - 78} width={30} height={12} rx={6} fill="#ffffff" />
            <rect x={hx - 8} y={y - 60} width={27} height={11} rx={5.5} fill="#ff7ac6" />
            <rect x={hx - 19} y={y - 44} width={26} height={11} rx={5.5} fill="#ffffff" opacity={0.8} />
            <path d={`M ${hx - 20} ${y - 84} Q ${hx - 10} ${y - 90} ${hx + 6} ${y - 90}`} stroke="rgba(255,255,255,.6)" strokeWidth={4} fill="none" strokeLinecap="round" />
            {estrella4(hx + 20, y - 100, 5, '#ffd23f', `pegatina${lado}`)}
            {puno}
            <rect x={hx - 7 - lado * 6} y={y - 38 - toque} width={14} height={28} rx={7} fill={PIEL} />
          </g>
        );
      }
      case 'helado':
        return (
          <g>
            <path d={`M ${hx - 23} ${y - 40} L ${hx + 23} ${y - 40} L ${hx} ${y + 20} Z`} fill="#e3a45a" stroke="#e3a45a" strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${hx - 14} ${y - 32} L ${hx + 8} ${y - 6} M ${hx + 14} ${y - 32} L ${hx - 8} ${y - 6}`} stroke="#c4843e" strokeWidth={3} strokeLinecap="round" />
            <circle cx={hx} cy={y - 54} r={25} fill="#ff9ec7" />
            <circle cx={hx - 7} cy={y - 84} r={20} fill="#8ff0c8" />
            <circle cx={hx - 14} cy={y - 91} r={6} fill="rgba(255,255,255,.65)" />
            <path d={`M ${hx + 16} ${y - 44} q 3 12 -1 16`} stroke="#ff9ec7" strokeWidth={7} strokeLinecap="round" fill="none" />
            {puno}
          </g>
        );
      case 'saco':
        return (
          <g>
            <g transform={`translate(${r1(hx + 12)} ${r1(y + 70)}) rotate(${r1(-8 + Math.sin(f / 5) * 4 * P.anda)})`}>
              <path d="M -60 -50 Q -96 60 -34 80 L 34 80 Q 96 60 60 -50 Z" fill="#b8924e" transform="translate(0 9)" />
              <path d="M -60 -50 Q -96 60 -34 80 L 34 80 Q 96 60 60 -50 Z" fill="#d8b36a" />
              <path d="M -34 -52 L -44 -80 L 44 -80 L 34 -52 Z" fill="#c29a4e" />
              <rect x={-40} y={-62} width={80} height={16} rx={7} fill="#8a5a1d" />
              <text x={0} y={46} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={64} fill="#8a5a1d" transform={`scale(${esp} 1)`}>€</text>
              <path d="M -50 -30 Q -60 0 -54 24" stroke="rgba(255,255,255,.35)" strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
            {puno}
          </g>
        );
      default:
        return puno;
    }
  };

  /** Lo que lleva en la mano por detrás de los dedos: el boli, el micro. */
  const enMano = (b: Brazo) => {
    const els: React.ReactNode[] = [];
    if (b.lado < 0 && G.micro > 0.01)
      els.push(
        <g key="micro" transform={`translate(${r1(b.hx)} ${r1(b.hy)}) rotate(14) scale(${G.micro})`}>
          <rect x={-11} y={-48} width={22} height={80} rx={10} fill="#2a1d55" />
          <rect x={-6} y={-40} width={5} height={60} rx={2.5} fill="rgba(255,255,255,.25)" />
          <rect x={-15} y={-56} width={30} height={12} rx={6} fill="#8e86b8" />
          <rect x={-26} y={-34} width={52} height={36} rx={9} fill="#c43c86" transform="translate(0 5)" />
          <rect x={-26} y={-34} width={52} height={36} rx={9} fill="#ff5cb8" />
          <g transform={`translate(0 -18) scale(${0.42 * esp} 0.42)`}>
            <path d={INTERROGA} stroke="#ffffff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={1} cy={26} r={7} fill="#ffffff" />
          </g>
          <circle cx={0} cy={-80} r={28} fill="#8f88b8" transform="translate(0 6)" />
          <circle cx={0} cy={-80} r={28} fill="#d9d4ef" />
          <path d="M -24 -86 L 24 -86 M -26 -74 L 26 -74 M -10 -106 L -10 -54 M 10 -106 L 10 -54" stroke="#aaa2d0" strokeWidth={3} strokeLinecap="round" />
          <path d="M -18 -96 Q -8 -106 6 -104" stroke="rgba(255,255,255,.9)" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>,
      );
    return els;
  };

  /** Manga: el brazo de punto llega hasta el puño elástico, que tapa media mano (mangas −1..1.7). */
  const brazoSvg = (b: Brazo) => {
    const ux1 = Math.cos(b.ang);
    const uy1 = Math.sin(b.ang);
    const ante = Math.hypot(b.hx - b.ex, b.hy - b.ey);
    const atras = Math.min(ante - 14, 22 + 34 * P.mangas);
    const cx = b.hx - ux1 * atras;
    const cy = b.hy - uy1 * atras;
    const d = `M ${r1(b.sx)} ${r1(b.s0)} L ${r1(b.ex)} ${r1(b.ey)} L ${r1(cx)} ${r1(cy)}`;
    const k = b.lado;
    return (
      <g key={`brazo${k}`}>
        {atras > 26 && <line x1={r1(cx)} y1={r1(cy)} x2={r1(b.hx)} y2={r1(b.hy)} stroke={PIEL_S} strokeWidth={32} strokeLinecap="round" transform="translate(0 3)" />}
        {atras > 26 && <line x1={r1(cx)} y1={r1(cy)} x2={r1(b.hx)} y2={r1(b.hy)} stroke={PIEL} strokeWidth={30} strokeLinecap="round" />}
        {enMano(b)}
        {manoSvg(b)}
        <path d={d} stroke={JERSEY_S} strokeWidth={54} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 7)" />
        <path d={d} stroke={JERSEY} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* el punto: una trencita a lo largo de la manga */}
        <path d={d} stroke={JERSEY_S} strokeWidth={6} fill="none" strokeDasharray="4 10" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} />
        <path d={`M ${r1(b.sx - k * 8)} ${r1(b.s0 - 10)} Q ${r1((b.sx + b.ex) / 2 - k * 16)} ${r1((b.s0 + b.ey) / 2)} ${r1(b.ex - k * 12)} ${r1(b.ey)}`} stroke="rgba(255,255,255,.3)" strokeWidth={7} fill="none" strokeLinecap="round" />
        <g transform={`translate(${r1(cx)} ${r1(cy)}) rotate(${r1(grados(b.ang))})`}>
          <rect x={-14} y={-29} width={28} height={58} rx={13} fill={JERSEY_S} transform="translate(0 4)" />
          <rect x={-14} y={-29} width={28} height={58} rx={13} fill={JERSEY} />
          {[-18, -9, 0, 9, 18].map((yy, i) => (
            <line key={`canalePuno${k}${i}`} x1={-8} y1={yy} x2={8} y2={yy} stroke={JERSEY_S} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
          ))}
        </g>
      </g>
    );
  };

  // ─────────── la melena: cada mechón con inercia, viento, abanico, vuelta de anuncio y encrespado ───────────
  const pelo = (m: Mech, i: number, cuanto = 1) => {
    const len = Math.hypot(m.x1 - m.x0, m.y1 - m.y0) / 300;
    const vx = m.x1 - m.x0;
    const vy = m.y1 - m.y0;
    // los de delante apenas giran (si no, le cruzarían la cara) y solo hacia fuera
    const a = cuanto < 1 ? -Math.min(0, G.flip) * 0.9 : -G.flip * 2.5 * (1 - i * 0.04);
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const st = 1 + Math.abs(G.flip) * 0.08;
    let tx = m.x0 + (vx * ca - vy * sa) * st;
    let ty = m.y0 + (vx * sa + vy * ca) * st;
    const px = m.panza * ca;
    const py = m.panza * sa;
    const dxv = (bal + G.viento * 80) * len + V.mece * 4 * len + Math.sin(f / 17 + i * 1.3) * 3 * len;
    const dyv = (lev + G.vientoY * 70) * len + Math.abs(Math.sin(fa)) * 6 * P.anda * len;
    tx += dxv;
    ty += dyv;
    tx += m.lado * G.abanico * 170 * len * compX;
    ty -= G.abanico * 270 * len;
    tx = mix(tx, tx * 0.55, G.cuelga);
    ty += 40 * G.cuelga;
    const e = G.esponja;
    tx += (m.lado * 30 + Math.sin(f * 1.7 + i) * 10) * e;
    const w = m.w * (1 + 0.45 * e);
    return {x0: m.x0, y0: m.y0, cx: (m.x0 + tx) / 2 + px + dxv * 0.35, cy: (m.y0 + ty) / 2 + py + dyv * 0.35, x1: tx, y1: ty, w};
  };
  type Hebra = ReturnType<typeof pelo>;
  /** Reflejo violeta a lo largo del mechón (y, en el anuncio, una banda de brillo). */
  const reflejo = (h: Hebra, lado: number, tono: number, clave: string) => {
    const pts = [0.18, 0.3, 0.42, 0.54, 0.66].map((t) => bez(h.x0, h.y0, h.cx, h.cy, h.x1, h.y1, t));
    const d = `M ${pts.map(([x, y]) => `${r1(x - lado * h.w * 0.12)} ${r1(y)}`).join(' L ')}`;
    return (
      <g key={clave}>
        <path d={d} stroke={PELO_R} strokeWidth={tono > 1 ? 7 : 5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />
        {tono > 1 && <path d={d} stroke={PELO_B} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />}
        {G.destellos > 0.01 && <path d={d} stroke="#ffffff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.4 * G.destellos} />}
      </g>
    );
  };
  /** Mechón con luz de borde violeta por fuera (para que la melena oscura se lea sobre fondos oscuros). */
  const mechonSvg = (h: Hebra, color: string, clave: string, lado = 0) => {
    const d = mechonD(h.x0, h.y0, h.cx, h.cy, h.x1, h.y1, h.w);
    return (
      <g key={clave}>
        {lado !== 0 && <path d={d} fill={PELO_R} stroke={PELO_R} strokeWidth={4} strokeLinejoin="round" transform={`translate(${lado * 5} -2)`} opacity={0.75} />}
        <path d={d} fill={color} stroke={color} strokeWidth={4} strokeLinejoin="round" />
      </g>
    );
  };
  const hebrasAtras = ATRAS.map((m, i) => pelo(m, i));
  const hebrasDelante = DELANTE.map((m, i) => pelo(m, i + 3, 0.3));

  /** La melena de detrás (va con la cabeza, pero se pinta antes que el cuerpo). */
  const peloAtras = () => (
    <g key="peloAtras">
      <path d={MASA} fill={PELO_R} transform="translate(0 -5) scale(1.03)" opacity={0.6} />
      <path d={MASA} fill={PELO_S} />
      {ATRAS.map((m, i) => (
        <g key={`atras${i}`}>
          {mechonSvg(hebrasAtras[i], m.tono === 0 ? PELO_S : m.tono === 1 ? PELO : PELO_M, `atrasM${i}`, m.tono === 0 ? 0 : m.lado)}
          {m.tono > 0 && reflejo(hebrasAtras[i], m.lado, m.tono, `atrasR${i}`)}
        </g>
      ))}
    </g>
  );

  // ─────────── la cara ───────────
  const pestanas = (x: number, y: number, lado: number, clave: string) => (
    <g key={clave}>
      <path d={`M ${r1(x)} ${r1(y)} q ${lado * 9} -2 ${lado * 14} -10`} stroke={TINTA} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M ${r1(x - lado * 6)} ${r1(y - 4)} q ${lado * 6} -6 ${lado * 8} -14`} stroke={TINTA} strokeWidth={3.6} fill="none" strokeLinecap="round" />
    </g>
  );
  const ojo = (lado: number) => {
    const k = `ojo${lado}`;
    const cx = lado * 36 + fx;
    const cy = -15 + fy;
    const O = P.ojos;
    if (O === 'feliz' || (O === 'guiño' && lado > 0)) {
      return (
        <g key={k}>
          <path d={`M ${cx - 18} ${cy + 5} Q ${cx} ${cy - 17} ${cx + 18} ${cy + 5}`} stroke={TINTA} strokeWidth={6.5} fill="none" strokeLinecap="round" />
          {pestanas(cx + lado * 16, cy + 1, lado, `pest${lado}`)}
        </g>
      );
    }
    if (O === 'cerrados') {
      return (
        <g key={k}>
          <path d={`M ${cx - 18} ${cy + 1} Q ${cx} ${cy + 14} ${cx + 18} ${cy + 1}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />
          {pestanas(cx + lado * 17, cy + 2, lado, `pest${lado}`)}
        </g>
      );
    }
    if (O === 'apretados') {
      const sg = -lado;
      return <path key={k} d={`M ${cx - sg * 13} ${cy - 14} L ${cx + sg * 12} ${cy} L ${cx - sg * 13} ${cy + 14}`} stroke={TINTA} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    }
    if (O === 'espiral') {
      const pts = Array.from({length: 30}, (_, i) => {
        const t = i / 29;
        const a = t * Math.PI * 4.4 + f * 0.45 * lado;
        const rr = 1.5 + t * 16;
        return `${r1(cx + Math.cos(a) * rr)} ${r1(cy + Math.sin(a) * rr * 1.15)}`;
      });
      return (
        <g key={k}>
          <ellipse cx={cx} cy={cy} rx={21} ry={25} fill="#fff" />
          <path d={`M ${pts.join(' L ')}`} stroke={TINTA} strokeWidth={3.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    if (O === 'blanco') {
      // ojos en blanco: el iris se esconde arriba, bajo el párpado, y solo asoma una media luna
      const yb = cy - 16;
      const iyb = cy - 22;
      const ixb = cx + lado * 3;
      const mb = 20 * Math.sqrt(1 - ((yb - cy) / 24) ** 2);
      return (
        <g key={k}>
          {debajo(cx, cy, 20, 24, yb, '#fff')}
          {debajo(ixb, iyb, 14, 14, yb, IRIS_S)}
          {debajo(ixb, iyb, 12, 12, yb, IRIS)}
          {debajo(ixb, iyb, 6.5, 6.5, yb, TINTA)}
          <line x1={cx - mb} y1={yb} x2={cx + mb} y2={yb} stroke={TINTA} strokeWidth={5.5} strokeLinecap="round" />
          {pestanas(cx + lado * mb, yb, lado, `pest${lado}`)}
        </g>
      );
    }
    const sorpresa = O === 'sorpresa';
    const platos = O === 'platos';
    const rx = platos ? 33 : sorpresa ? 23 : 20;
    const ry = platos ? 37 : sorpresa ? 28 : 24;
    const y0 = cy - ry + 2 * ry * cl(parpado);
    const ri = platos ? 10 : sorpresa ? 12 : 14;
    const ix = cx + mx * (platos ? 10 : 6) - lado * G.bizco * 9;
    const iy = cy + my * (platos ? 12 : 8) + 2;
    const media = y0 <= cy - ry ? 0 : rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
    return (
      <g key={k}>
        {debajo(cx, cy, rx, ry, y0, '#fff')}
        {platos && parpado < 0.1 && <ellipse cx={cx} cy={cy} rx={rx * 0.8} ry={ry * 0.8} fill="none" stroke="#e2dbff" strokeWidth={3} />}
        {debajo(ix, iy, ri, ri, y0, IRIS_S)}
        {debajo(ix, iy, ri - 2, ri - 2, y0, IRIS)}
        {debajo(ix, iy + 3, ri - 5, ri - 5, Math.max(y0, iy + 1), IRIS_C)}
        {debajo(ix, iy, ri * 0.46, ri * 0.46, y0, TINTA)}
        {iy - 5 > y0 + 4 && <circle cx={ix + 5} cy={iy - 5} r={4.2} fill="#fff" />}
        {iy + 5 > y0 + 2 && <circle cx={ix - 4.5} cy={iy + 5} r={2} fill="rgba(255,255,255,.85)" />}
        {parpado > 0.08 ? (
          media > 0 && (
            <g>
              <line x1={cx - media} y1={y0} x2={cx + media} y2={y0} stroke={TINTA} strokeWidth={5.5} strokeLinecap="round" />
              {pestanas(cx + lado * media, y0, lado, `pest${lado}`)}
            </g>
          )
        ) : (
          <g>
            <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`} stroke={TINTA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
            {pestanas(cx + lado * rx * 0.94, cy - ry * 0.34, lado, `pest${lado}`)}
          </g>
        )}
        <path d={`M ${cx - lado * 12} ${cy + ry + 6} Q ${cx} ${cy + ry + 10} ${cx + lado * 13} ${cy + ry + 5}`} stroke={PIEL_S} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    );
  };
  const ceja = (lado: number) => {
    const alza = P.cejas + (lado > 0 ? P.asim : -P.asim * 0.25);
    const cx = lado * 38 + fx * 1.1;
    const cy = -62 - alza * 13 + fy * 0.6;
    const ce = P.ceno;
    const d = `M ${r1(cx - lado * 19)} ${r1(cy + 4 + ce * 9)} Q ${r1(cx - lado * 2)} ${r1(cy - 9 - alza * 2 - ce * 2)} ${r1(cx + lado * 20)} ${r1(cy + 3 - ce * 3)}`;
    return <path key={`ceja${lado}`} d={d} stroke={CEJA} strokeWidth={10} fill="none" strokeLinecap="round" />;
  };
  const boca = () => {
    const x = fx * 1.05;
    const y = 47 + fy * 0.5;
    if (hablando) {
      const h = 5 + bocaA * 22;
      return (
        <g key="boca">
          <path d={`M ${r1(x - 22)} ${r1(y)} Q ${r1(x)} ${r1(y + 4)} ${r1(x + 22)} ${r1(y)} Q ${r1(x + 16)} ${r1(y + h)} ${r1(x)} ${r1(y + h + 2)} Q ${r1(x - 16)} ${r1(y + h)} ${r1(x - 22)} ${r1(y)} Z`} fill={BOCA} />
          {bocaA > 0.25 && <ellipse cx={x} cy={y + h - 3} rx={9 * bocaA + 4} ry={4 + 3 * bocaA} fill={LENGUA} />}
          <path d={`M ${r1(x - 16)} ${r1(y + 1.5)} Q ${r1(x)} ${r1(y + 5)} ${r1(x + 16)} ${r1(y + 1.5)} L ${r1(x + 14)} ${r1(y + 6)} Q ${r1(x)} ${r1(y + 9)} ${r1(x - 14)} ${r1(y + 6)} Z`} fill="#fff" />
        </g>
      );
    }
    switch (P.boca) {
      case 'abierta':
      case 'risa': {
        const g = P.boca === 'risa' ? 1.4 : 1.1;
        return (
          <g key="boca">
            <path d={`M ${x - 24 * g} ${y - 3} Q ${x} ${y + 30 * g} ${x + 24 * g} ${y - 3} Z`} fill={BOCA} />
            <path d={`M ${x - 20 * g} ${y - 1} Q ${x} ${y + 4} ${x + 20 * g} ${y - 1} L ${x + 18 * g} ${y + 4} Q ${x} ${y + 9} ${x - 18 * g} ${y + 4} Z`} fill="#fff" />
            <ellipse cx={x} cy={y + 16 * g} rx={11 * g} ry={6 * g} fill={LENGUA} />
          </g>
        );
      }
      case 'o':
        return (
          <g key="boca">
            <ellipse cx={x} cy={y + 7} rx={12} ry={16} fill={BOCA} />
            <ellipse cx={x} cy={y + 15} rx={7} ry={4.5} fill={LENGUA} />
          </g>
        );
      case 'plana':
        return <path key="boca" d={`M ${x - 16} ${y + 4} Q ${x} ${y + 6} ${x + 16} ${y + 3}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
      case 'mueca':
        return <path key="boca" d={`M ${x - 18} ${y + 7} Q ${x - 2} ${y - 2} ${x + 18} ${y + 1}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
      case 'triste':
        return <path key="boca" d={`M ${x - 18} ${y + 11} Q ${x} ${y - 5} ${x + 18} ${y + 11}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />;
      case 'ladina':
        return (
          <g key="boca">
            <path d={`M ${x - 18} ${y + 2} Q ${x + 4} ${y + 14} ${x + 22} ${y - 6}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />
            <path d={`M ${x + 24} ${y - 10} q 5 3 3 9`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'lengua':
        return (
          <g key="boca">
            <ellipse cx={x + 5} cy={y + 13} rx={11} ry={13} fill={LENGUA} />
            <path d={`M ${x + 5} ${y + 8} L ${x + 5} ${y + 18}`} stroke="#e0566b" strokeWidth={2.5} strokeLinecap="round" />
            <path d={`M ${x - 22} ${y} Q ${x} ${y + 13} ${x + 22} ${y}`} stroke={BOCA} strokeWidth={6.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'habla': {
        const a = (Math.sin(f * 0.85) + 1) / 2;
        return <ellipse key="boca" cx={x} cy={y + 5} rx={15} ry={3 + a * 11} fill={BOCA} />;
      }
      case 'bostezo':
      case 'grande': {
        const a = cl(G.abre || 1);
        const rx = P.boca === 'bostezo' ? 20 + 10 * a : 26 + 7 * a;
        const ry = P.boca === 'bostezo' ? 8 + 32 * a : 8 + 19 * a;
        const cyB = y + 4 + ry * 0.55;
        return (
          <g key="boca">
            <ellipse cx={x} cy={cyB} rx={rx} ry={ry} fill={BOCA} />
            <ellipse cx={x} cy={cyB + ry * 0.55} rx={rx * 0.6} ry={ry * 0.35} fill={LENGUA} />
            <path d={`M ${x - rx * 0.62} ${cyB - ry * 0.78} Q ${x} ${cyB - ry * 1.02} ${x + rx * 0.62} ${cyB - ry * 0.78} L ${x + rx * 0.5} ${cyB - ry * 0.62} Q ${x} ${cyB - ry * 0.74} ${x - rx * 0.5} ${cyB - ry * 0.62} Z`} fill="#fff" />
          </g>
        );
      }
      case 'tiembla': {
        const t = Math.sin(f * 2.1) * 2;
        return <path key="boca" d={`M ${x - 24} ${y + 6 + t} q 6 -9 12 0 q 6 9 12 0 q 6 -9 12 0 q 6 9 12 0`} stroke={BOCA} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      }
      case 'silba':
        return (
          <g key="boca">
            <ellipse cx={x + 8} cy={y + 6} rx={12} ry={12} fill="#ff8f9a" />
            <ellipse cx={x + 8} cy={y + 6} rx={5.5} ry={6} fill={BOCA} />
          </g>
        );
      case 'dientes':
        return (
          <g key="boca">
            <rect x={x - 26} y={y - 6} width={52} height={24} rx={11} fill={BOCA} />
            <rect x={x - 22} y={y - 3} width={44} height={18} rx={8} fill="#fff" />
            <path d={`M ${x - 20} ${y + 6} L ${x + 20} ${y + 6} M ${x - 8} ${y - 2} L ${x - 8} ${y + 14} M ${x + 8} ${y - 2} L ${x + 8} ${y + 14}`} stroke="#d9cfe8" strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      case 'pff':
        return (
          <g key="boca">
            <ellipse cx={x + 6} cy={y + 4} rx={11} ry={8} fill="#e8707a" />
            <ellipse cx={x + 7} cy={y + 4} rx={4} ry={3} fill={BOCA} />
          </g>
        );
      case 'sopla':
        return (
          <g key="boca">
            <ellipse cx={x + 14} cy={y - 1} rx={9} ry={8} fill="#e8707a" />
            <ellipse cx={x + 15} cy={y - 1} rx={4.5} ry={4} fill={BOCA} />
          </g>
        );
      default:
        return (
          <g key="boca">
            <path d={`M ${x - 24} ${y - 2} Q ${x} ${y + 22} ${x + 24} ${y - 2} Q ${x} ${y + 8} ${x - 24} ${y - 2} Z`} fill={BOCA} />
            <path d={`M ${x - 18} ${y + 1.5} Q ${x} ${y + 7} ${x + 18} ${y + 1.5} L ${x + 15} ${y + 5.5} Q ${x} ${y + 10} ${x - 15} ${y + 5.5} Z`} fill="#fff" />
            <path d={`M ${x - 28} ${y - 5} q 3 3 1 7 M ${x + 28} ${y - 5} q -3 3 -1 7`} stroke={PIEL_S} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        );
    }
  };

  /** Gota con volumen (sudor, lagrimita). */
  const gota = (x: number, y: number, e: number, clave: string, color = '#9fe8ff') => {
    const d = 'M 0 -22 Q 15 -2 13 9 Q 11 22 0 22 Q -11 22 -13 9 Q -15 -2 0 -22 Z';
    return (
      <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(e * 100) / 100})`}>
        <path d={d} fill={oscurece(color, 0.78)} transform="translate(0 4)" />
        <path d={d} fill={color} />
        <ellipse cx={-4} cy={6} rx={3.5} ry={6} fill="rgba(255,255,255,.75)" />
      </g>
    );
  };

  /** El mechón rebelde: en reposo, barrido por encima de la ceja izquierda (deja ojos y cejas a la vista);
   *  con G.mechon > 0 se le cae delante del ojo (u = 1); con G.mechon < 0 se va hacia atrás; soplado, sube. */
  const mechonRebelde = () => {
    const u = cl(-0.1 + G.mechon / 1.55 + V.mece * 0.04, -0.4, 1.3);
    let tx = mix(-100, -60, u);
    let ty = mix(-66, 6, u);
    const cx = mix(-40, -2, u);
    let cy = mix(-126, -78, u);
    const so = G.mechonSopla;
    tx += 14 * so + bal * 0.25;
    ty += -62 * so + lev * 0.15;
    cy -= 26 * so;
    return (
      <g key="mechonRebelde">
        <path d={hojaD(20, -120, cx, cy, tx, ty, 36)} fill={PELO_R} transform="translate(-4 -3)" opacity={0.85} />
        <path d={hojaD(20, -120, cx, cy, tx, ty, 36)} fill={PELO} stroke={PELO} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M ${r1(mix(24, cx, 0.5) - 3)} ${r1(mix(-138, cy, 0.5))} Q ${r1(cx - 2)} ${r1(cy + 2)} ${r1(mix(cx, tx, 0.6))} ${r1(mix(cy, ty, 0.6))}`} stroke={PELO_R} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** El mechón que se le queda pegado cruzándole la boca (melena): llega de un latigazo desde la sien,
   *  aletea con cada pff y, con el último, sale volando hacia atrás con un destellito. */
  const mechonPegado = () => {
    if (G.pegado < 0.01) return null;
    const bx = fx * 1.05;
    const by = 47 + fy * 0.5;
    const pg = G.pegado;
    const al = G.aleteo;
    const vu = G.vuela;
    let x1 = mix(-40, bx + 70, pg);
    let y1 = mix(-120, by - 8, pg);
    let cx = mix(-150, bx - 62, pg);
    let cy = mix(-90, by + 24, pg);
    cy -= 30 * al;
    y1 -= 24 * al;
    x1 += Math.sin(f * 1.9) * 8 * al;
    x1 = mix(x1, -215, vu);
    y1 = mix(y1, -170, vu);
    cx = mix(cx, -150, vu);
    cy = mix(cy, 10, vu);
    const d = hojaD(-98, -18, cx, cy, x1, y1, 26 * (1 - 0.4 * vu));
    const [rx0, ry0] = bez(-98, -18, cx, cy, x1, y1, 0.3);
    const [rx1, ry1] = bez(-98, -18, cx, cy, x1, y1, 0.85);
    const destello = ventana(vu, 0.35, 1.08);
    return (
      <g key="mechonPegado">
        <g opacity={1 - cl((vu - 0.85) / 0.15)}>
          <path d={d} fill={PIEL_S} transform="translate(0 6)" opacity={0.6} />
          <path d={d} fill={PELO_R} transform="translate(-3 -3)" />
          <path d={d} fill={PELO} stroke={PELO} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M ${r1(rx0)} ${r1(ry0)} Q ${r1(cx)} ${r1(cy - 6)} ${r1(rx1)} ${r1(ry1)}`} stroke={PELO_B} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.85} />
        </g>
        {/* cada pff: rayitas de aire bajo el mechón */}
        {al > 0.2 &&
          [0, 1].map((i) => (
            <path key={`pffAire${i}`} d={`M ${r1(bx + 84 + i * 10)} ${r1(by - 6 - i * 18)} q ${14 + i * 4} -4 ${24 + i * 8} ${-10 - i * 4}`} stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={al * 0.9} />
          ))}
        {destello > 0.02 && (
          <g key="destelloMechon">
            <circle cx={r1(x1)} cy={r1(y1)} r={r1(34 * destello)} fill="#fff6c8" opacity={0.35 * destello} />
            {estrella4(x1, y1, 17 * destello, '#ffffff', 'destelloM0')}
            {estrella4(x1 + 34, y1 + 22, 9 * destello, '#ffe6f6', 'destelloM1')}
            {estrella4(x1 - 30, y1 + 34, 7 * destello, '#ffd23f', 'destelloM2')}
          </g>
        )}
      </g>
    );
  };

  const aro = (lado: number) => {
    const a = cl(-bal * 0.9 + Math.sin(f / 9 + lado) * 4 - G.viento * 30 + lado * G.abanico * 60, -70, 70);
    const lx = lado * 90 - fx * 0.3;
    const ly = 30;
    const ra = (a * Math.PI) / 180;
    const cx = lx - Math.sin(ra) * 17;
    const cy = ly + Math.cos(ra) * 17;
    return (
      <g key={`aro${lado}`}>
        <circle cx={r1(cx)} cy={r1(cy + 3)} r={16} fill="none" stroke={ORO_S} strokeWidth={6} />
        <circle cx={r1(cx)} cy={r1(cy)} r={16} fill="none" stroke={ORO} strokeWidth={5.5} />
        <path d={`M ${r1(cx - 12)} ${r1(cy - 8)} A 15 15 0 0 1 ${r1(cx + 2)} ${r1(cy - 15)}`} stroke="#fff3c0" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        <circle cx={r1(lx)} cy={ly} r={4.5} fill={ORO} />
      </g>
    );
  };

  /** Lo de la cabeza (coordenadas de la cara: centro en 0, 0). */
  const cabeza = () => {
    const esponja = G.esponja;
    return (
      <g key="cabeza">
        {/* el mechón que se remete detrás de la oreja derecha */}
        <path d={mechonD(70, -86, 118, -10, 108, 96, 26)} fill={PELO} stroke={PELO} strokeWidth={4} strokeLinejoin="round" />
        {[-1, 1].map((l) => (
          <g key={`oreja${l}`}>
            <ellipse cx={l * 88 - fx * 0.35} cy={8} rx={15} ry={22} fill={PIEL} />
            <ellipse cx={l * 88 - fx * 0.35} cy={8} rx={7} ry={12} fill={PIEL_S} />
          </g>
        ))}
        <path d={CARA_D} fill={PIEL_S} transform="translate(0 10)" />
        <path d={CARA_D} fill={PIEL} />
        <path d="M 52 -74 Q 94 -24 74 44 Q 54 88 8 98 Q 60 64 66 4 Q 68 -40 52 -74 Z" fill={PIEL_S} opacity={0.3} />
        {G.mofletes > 0.02 &&
          [-1, 1].map((l) => (
            <ellipse key={`moflete${l}`} cx={l * 60 + fx} cy={32 + fy * 0.5} rx={18 + 10 * G.mofletes} ry={14 + 7 * G.mofletes} fill={PIEL} />
          ))}
        {[-1, 1].map((l) => (
          <ellipse key={`mejilla${l}`} cx={l * 54 + fx} cy={36 + fy * 0.5} rx={17 + 4 * G.mofletes} ry={9 + 3 * G.mofletes} fill={MEJILLA} opacity={0.45} />
        ))}
        {P.rubor > 0.01 &&
          [-1, 1].map((l) => (
            <g key={`rubor${l}`} opacity={cl(P.rubor)}>
              <ellipse cx={l * 54 + fx} cy={35 + fy * 0.5} rx={25} ry={14} fill="#ff4f78" opacity={0.6} />
              {[-10, 0, 10].map((d) => (
                <line key={`rubor${l}${d}`} x1={l * 54 + fx + d - 4} y1={41 + fy * 0.5} x2={l * 54 + fx + d + 4} y2={29 + fy * 0.5} stroke="#e02d5a" strokeWidth={3.5} strokeLinecap="round" />
              ))}
            </g>
          ))}
        {PECAS.map(([x, y], i) => (
          <circle key={`peca${i}`} cx={r1(x + fx * 0.9)} cy={r1(y + fy * 0.6)} r={i % 3 === 0 ? 2.8 : 2.2} fill={PECA} opacity={0.55} />
        ))}
        <path d={`M ${r1(fx * 1.2 + 2)} ${r1(4 + fy * 0.7)} Q ${r1(fx * 1.2 + 11)} ${r1(22 + fy * 0.7)} ${r1(fx * 1.2 - 3)} ${r1(27 + fy * 0.7)}`} stroke={PIEL_S} strokeWidth={5.5} fill="none" strokeLinecap="round" />
        <circle cx={r1(fx * 1.2 - 3)} cy={r1(14 + fy * 0.7)} r={3} fill={PIEL_C} />
        {ojo(-1)}
        {ojo(1)}
        {boca()}
        {/* el pelo de delante: encrespado, casquete con raya, sombra en la frente, reflejos */}
        {esponja > 0.02 &&
          Array.from({length: 11}, (_, i) => {
            const a = Math.PI * (1.02 + i * 0.096);
            const j = Math.sin(f * 1.3 + i * 2.1) * 6;
            return <circle key={`riza${i}`} cx={r1(Math.cos(a) * (122 + j))} cy={r1(-34 + Math.sin(a) * (122 + j))} r={r1(15 + 9 * esponja)} fill={i % 2 ? PELO : PELO_R} opacity={cl(esponja * 1.5)} />;
          })}
        <path d="M -86 -36 C -72 -70 -32 -82 8 -80 C 40 -80 62 -90 80 -64" stroke={PIEL_S} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} />
        {DELANTE.map((m, i) => (
          <g key={`delante${i}`}>
            {mechonSvg(hebrasDelante[i], m.tono === 2 ? PELO_M : PELO, `delanteM${i}`, m.lado)}
            {reflejo(hebrasDelante[i], m.lado, m.tono, `delanteR${i}`)}
          </g>
        ))}
        <path d={CASQUETE} fill={PELO_R} transform="translate(-4 -6)" opacity={0.8} />
        <path d={CASQUETE} fill={PELO} stroke={PELO} strokeWidth={3} strokeLinejoin="round" />
        <path d="M -88 -30 C -74 -70 -34 -82 6 -80 C 30 -80 50 -84 66 -84" stroke={PELO_M} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M 28 -148 Q -50 -128 -104 -40" stroke={PELO_S} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M 10 -146 Q -60 -110 -110 20" stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d="M 36 -146 Q 82 -130 100 -52" stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M -84 -104 Q -36 -150 22 -146" stroke={PELO_R} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M -70 -116 Q -36 -144 4 -143" stroke={PELO_B} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M -46 -134 Q -30 -141 -14 -142" stroke="rgba(255,255,255,.6)" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M 58 -132 Q 86 -110 96 -76" stroke={PELO_R} strokeWidth={8} fill="none" strokeLinecap="round" />
        {ceja(-1)}
        {ceja(1)}
        {mechonRebelde()}
        {mechonPegado()}
        {/* la pinza rosa */}
        <g transform="translate(-86 -108) rotate(-52)">
          <rect x={-28} y={-8} width={56} height={17} rx={8.5} fill={oscurece(PINZA, 0.72)} transform="translate(0 5)" />
          <rect x={-28} y={-8} width={56} height={17} rx={8.5} fill={PINZA} />
          {[-14, -4, 6].map((x, i) => (
            <line key={`dientePinza${i}`} x1={x} y1={-2} x2={x} y2={5} stroke={oscurece(PINZA, 0.8)} strokeWidth={3} strokeLinecap="round" />
          ))}
          <rect x={-22} y={-5} width={24} height={4} rx={2} fill="rgba(255,255,255,.55)" />
          {estrella4(30, 1, 8, '#ffd23f', 'estrellaPinza')}
        </g>
        {!P.sinBoli && G.boli === 0 && boliSvg(BOLI_OREJA[0], BOLI_OREJA[1], BOLI_OREJA[2], 'boliOreja')}
        {aro(-1)}
        {aro(1)}
        {P.sudor > 0.01 && (
          <g key="sudor" opacity={cl(P.sudor * 1.5)}>
            {gota(84, -52 + ((f % 50) / 50) * 16, 1.1 * cl(0.5 + P.sudor * 0.5), 'sudor1')}
            {P.sudor > 0.5 && gota(-86, -20 + (((f + 23) % 50) / 50) * 12, 0.75, 'sudor2')}
          </g>
        )}
        {G.humo > 0.01 &&
          [-1, 1].map((l) =>
            [0, 1, 2].map((i) => {
              const u = ((f + i * 8 + (l > 0 ? 4 : 0)) % 24) / 24;
              const x = l * (104 + u * 36 + Math.sin(u * 7 + i) * 6);
              const y = 4 - u * 130;
              const rr = 11 + u * 22;
              return (
                <g key={`humo${l}${i}`} opacity={G.humo * (1 - u * 0.75)}>
                  <circle cx={r1(x)} cy={r1(y + 5)} r={r1(rr)} fill="#b9b0e6" />
                  <circle cx={r1(x)} cy={r1(y)} r={r1(rr)} fill="#efeaff" />
                </g>
              );
            }),
          )}
        {G.lagrima > 0.01 && gota(64 + fx, 8 + G.lagrima * 12, 0.6 * cl(G.lagrima * 1.4), 'lagrima')}
        {G.destellos > 0.01 &&
          [...hebrasAtras, ...hebrasDelante].map((h, i) => {
            const t = 0.55 + 0.45 * Math.sin(f * 0.5 + i * 1.7);
            return estrella4(h.x1, h.y1, (7 + (i % 3) * 3) * t * G.destellos, i % 2 ? '#ffffff' : '#ffe6f6', `destello${i}`);
          })}
      </g>
    );
  };

  // ─────────── torso: jersey de cuello alto con ochos, bandolera con chapas ───────────
  const trenza = (x0: number, yA: number, yB: number, a: number, clave: string) => {
    const els: React.ReactNode[] = [];
    for (let y = yA, i = 0; y < yB - 24; y += 30, i++) {
      const baja = `M ${x0 - a} ${r1(y)} C ${x0 - a} ${r1(y + 14)} ${x0 + a} ${r1(y + 16)} ${x0 + a} ${r1(y + 30)}`;
      const sube = `M ${x0 + a} ${r1(y)} C ${x0 + a} ${r1(y + 14)} ${x0 - a} ${r1(y + 16)} ${x0 - a} ${r1(y + 30)}`;
      const [abajo, arriba] = i % 2 ? [baja, sube] : [sube, baja];
      els.push(<path key={`${clave}a${i}`} d={abajo} stroke={JERSEY_S} strokeWidth={a * 0.7} fill="none" strokeLinecap="round" opacity={0.55} />);
      els.push(<path key={`${clave}s${i}`} d={arriba} stroke={JERSEY_S} strokeWidth={a * 0.75} fill="none" strokeLinecap="round" opacity={0.45} transform="translate(0 2)" />);
      els.push(<path key={`${clave}b${i}`} d={arriba} stroke={JERSEY_C} strokeWidth={a * 0.42} fill="none" strokeLinecap="round" opacity={0.85} />);
    }
    return <g key={clave}>{els}</g>;
  };
  const torsoD = `M -94 ${r1(wy)} C -100 ${r1(wy - 80)} -110 ${r1(sy + 60)} -106 ${r1(sy + 26)} Q -102 ${r1(sy)} -64 ${r1(sy - 6)} L 64 ${r1(sy - 6)} Q 102 ${r1(sy)} 106 ${r1(sy + 26)} C 110 ${r1(sy + 60)} 100 ${r1(wy - 80)} 94 ${r1(wy)} Z`;
  const torso = () => (
    <g key="torso">
      {/* cadera del pantalón con pinzas */}
      <rect x={-96} y={hipY - 30} width={192} height={76} rx={34} fill={PANT_S} transform="translate(0 8)" />
      <rect x={-96} y={hipY - 30} width={192} height={76} rx={34} fill={PANT} />
      {[-1, 1].map((l) => (
        <g key={`pinza${l}`}>
          <path d={`M ${l * 30} ${hipY + 20} Q ${l * 34} ${hipY + 44} ${l * 30} ${hipY + 66}`} stroke={PANT_S} strokeWidth={4} fill="none" strokeLinecap="round" />
          <path d={`M ${l * 56} ${hipY + 22} Q ${l * 60} ${hipY + 40} ${l * 58} ${hipY + 56}`} stroke={PANT_S} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d={torsoD} fill={JERSEY_S} transform="translate(0 12)" />
      <path d={torsoD} fill={JERSEY} />
      <path d={`M 44 ${r1(sy - 6)} L 64 ${r1(sy - 6)} Q 102 ${r1(sy)} 106 ${r1(sy + 26)} C 110 ${r1(sy + 60)} 100 ${r1(wy - 80)} 94 ${r1(wy)} L 58 ${r1(wy)} C 76 ${r1(wy - 90)} 72 ${r1(sy + 50)} 44 ${r1(sy - 6)} Z`} fill={JERSEY_S} opacity={0.45} />
      {trenza(0, sy + 40, wy - 26, 13, 'ochoC')}
      {trenza(-56, sy + 50, wy - 26, 8, 'ochoI')}
      {trenza(56, sy + 50, wy - 26, 8, 'ochoD')}
      {[-30, 30, -80, 80].map((x) => (
        <line key={`canal${x}`} x1={x} y1={r1(sy + 36)} x2={x * 0.97} y2={r1(wy - 30)} stroke={JERSEY_S} strokeWidth={4} strokeLinecap="round" opacity={0.35} />
      ))}
      {/* el elástico de abajo */}
      <rect x={-96} y={r1(wy - 30)} width={192} height={34} rx={16} fill={JERSEY} />
      <rect x={-96} y={r1(wy - 32)} width={192} height={6} rx={3} fill={JERSEY_S} opacity={0.6} />
      {Array.from({length: 15}, (_, i) => -84 + i * 12).map((x) => (
        <line key={`elastico${x}`} x1={x} y1={r1(wy - 22)} x2={x} y2={r1(wy - 2)} stroke={JERSEY_S} strokeWidth={3} strokeLinecap="round" opacity={0.55} />
      ))}
      <path d={`M -90 ${r1(sy + 24)} Q -76 ${r1(sy + 4)} -44 ${r1(sy)}`} stroke="rgba(255,255,255,.35)" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
  const cuelloAlto = () => (
    <g key="cuelloAlto">
      <rect x={-60} y={r1(sy - 62)} width={120} height={68} rx={28} fill={JERSEY_S} transform="translate(0 8)" />
      <rect x={-60} y={r1(sy - 62)} width={120} height={68} rx={28} fill={JERSEY} />
      {[-44, -33, -22, -11, 0, 11, 22, 33, 44].map((x) => (
        <line key={`canaleCuello${x}`} x1={x} y1={r1(sy - 54)} x2={x} y2={r1(sy - 2)} stroke={JERSEY_S} strokeWidth={3.5} strokeLinecap="round" opacity={0.5} />
      ))}
      <path d={`M -56 ${r1(sy - 30)} Q 0 ${r1(sy - 20)} 56 ${r1(sy - 30)}`} stroke={JERSEY_S} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={`M -46 ${r1(sy - 52)} Q -24 ${r1(sy - 60)} 0 ${r1(sy - 59)}`} stroke="rgba(255,255,255,.4)" strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={r1(fx * 0.3)} cy={r1(hc + 104)} rx={44} ry={9} fill={JERSEY_S} opacity={0.75} />
    </g>
  );
  const chapa = (x: number, y: number, rr: number, color: string, dibujo: 'pregunta' | 'estrella' | 'corazon', clave: string) => (
    <g key={clave} transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={3} r={rr} fill={oscurece(color, 0.7)} />
      <circle cx={0} cy={0} r={rr} fill={color} />
      <g transform={`scale(${esp} 1)`}>
        {dibujo === 'pregunta' && (
          <g transform={`translate(0 -2) scale(${rr / 70})`}>
            <path d={INTERROGA} stroke="#ffffff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={1} cy={28} r={8} fill="#ffffff" />
          </g>
        )}
        {dibujo === 'estrella' && estrella4(0, 0, rr * 0.45, '#ffffff', `${clave}e`)}
        {dibujo === 'corazon' && <path d={`M 0 ${rr * 0.5} C ${-rr} ${-rr * 0.1} ${-rr * 0.4} ${-rr * 0.8} 0 ${-rr * 0.25} C ${rr * 0.4} ${-rr * 0.8} ${rr} ${-rr * 0.1} 0 ${rr * 0.5} Z`} fill="#ffffff" />}
      </g>
      <circle cx={-rr * 0.4} cy={-rr * 0.45} r={rr * 0.22} fill="rgba(255,255,255,.6)" />
    </g>
  );
  const bolsoAng = cl(bal * 0.35, -25, 25) + Math.sin(fa) * 7 * P.anda + G.tiron * 34 + G.abanico * 70 * (giroX < 0 ? -1 : 1);
  const bolsoX = -64 - G.tiron * 30;
  const bolsoY = hipY - 34;
  const bandolera = () => {
    const d = `M 86 ${r1(sy + 10)} Q 10 ${r1(sy + 110)} ${r1(bolsoX + 24)} ${r1(bolsoY + 6)}`;
    return (
      <g key="bandolera">
        <path d={d} stroke={oscurece(CORREA, 0.75)} strokeWidth={15} fill="none" strokeLinecap="round" transform="translate(0 5)" />
        <path d={d} stroke={CORREA} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d={d} stroke="rgba(255,255,255,.4)" strokeWidth={2.5} fill="none" strokeDasharray="6 7" />
        <g transform={`translate(${r1(bolsoX)} ${r1(bolsoY)}) rotate(${r1(bolsoAng)})`}>
          <rect x={-44} y={4} width={88} height={64} rx={20} fill={BOLSO_S} transform="translate(0 9)" />
          <rect x={-44} y={4} width={88} height={64} rx={20} fill={BOLSO} />
          <path d="M -44 24 Q -44 4 -24 4 L 24 4 Q 44 4 44 24 L 44 34 Q 0 54 -44 34 Z" fill={BOLSO_S} />
          <rect x={-9} y={34} width={18} height={15} rx={5} fill={ORO} />
          <rect x={-4} y={38} width={8} height={5} rx={2.5} fill={ORO_S} />
          <path d="M -34 14 Q -30 8 -18 8" stroke="rgba(255,255,255,.55)" strokeWidth={4} fill="none" strokeLinecap="round" />
          {chapa(-24, 54, 11, '#ff5cb8', 'pregunta', 'chapa1')}
          {chapa(26, 54, 10, '#28c9ff', 'estrella', 'chapa2')}
          {chapa(18, 20, 8, '#9b7bff', 'corazon', 'chapa3')}
        </g>
      </g>
    );
  };

  // ─────────── efectos de los gags, en coordenadas del cuerpo ───────────
  const interrogantes = (delante: boolean) =>
    G.interroga > 0.01 &&
    Array.from({length: 6}, (_, i) => {
      const a = f * 0.2 + (i / 6) * Math.PI * 2;
      if (Math.sin(a) > 0 !== delante) return null;
      const x = Math.cos(a) * 190;
      const y = hc - 160 + Math.sin(a) * 50;
      const sc = (0.8 + 0.3 * Math.sin(a)) * G.interroga;
      const c = COLORES[i % COLORES.length];
      return (
        <g key={`preg${i}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(Math.sin(a * 2) * 15)}) scale(${r1(sc * esp * 100) / 100} ${r1(sc * 100) / 100})`}>
          <path d={INTERROGA} stroke={oscurece(c, 0.7)} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 5)" />
          <path d={INTERROGA} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={1} cy={28} r={8} fill={c} />
        </g>
      );
    });

  const efectos = () => {
    const bocaX = fx * 1.2;
    const bocaY = hc + 47;
    const [bI, bD] = brazos;
    const idLuz = id('bombilla');
    const els: React.ReactNode[] = [];
    // rociada del estornudo
    if (G.spray > 0.001 && G.spray < 1)
      els.push(
        <g key="spray">
          {Array.from({length: 7}, (_, i) => {
            const a = (i / 7) * Math.PI * 2 + 0.3;
            const d = 66 + G.spray * 130;
            return <circle key={`nube${i}`} cx={r1(bocaX + Math.cos(a) * d * 0.9)} cy={r1(bocaY + 20 + Math.sin(a) * d * 0.6)} r={r1(15 + G.spray * 28)} fill="#efeaff" opacity={0.75 * (1 - G.spray)} />;
          })}
          {Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + (i % 2) * 0.2;
            const d = 54 + G.spray * (200 + (i % 3) * 40);
            return <circle key={`gotita${i}`} cx={r1(bocaX + Math.cos(a) * d)} cy={r1(bocaY + Math.sin(a) * d * 0.8 + G.spray * G.spray * 60)} r={r1(10 - G.spray * 4)} fill="#bfeeff" opacity={1 - G.spray * 0.8} />;
          })}
        </g>,
      );
    // resoplido
    if (G.resopla > 0.001 && G.resopla < 1)
      [0, 1, 2].forEach((i) => {
        const u = cl(G.resopla * 1.3 - i * 0.12);
        const x = bocaX + 26 + u * (74 + i * 34);
        const y = bocaY + 6 - u * (22 + i * 22);
        els.push(
          <g key={`uf${i}`} opacity={u > 0 ? 1 - G.resopla : 0}>
            <circle cx={r1(x)} cy={r1(y + 5)} r={r1((13 + i * 5) * (0.5 + u))} fill="#b9b0e6" />
            <circle cx={r1(x)} cy={r1(y)} r={r1((13 + i * 5) * (0.5 + u))} fill="#efeaff" />
          </g>,
        );
      });
    // notas musicales
    if (G.notas > 0.01)
      [0, 1, 2, 3].forEach((i) => {
        const u = ((f + i * 11) % 44) / 44;
        const l = i % 2 ? 1 : -1;
        const x = l * (135 + u * 70) + Math.sin(u * 9 + i) * 12;
        const y = hc - 40 - u * 200;
        const c = COLORES[i % 4];
        els.push(
          <g key={`nota${i}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(Math.sin(u * 8 + i) * 16)}) scale(${r1((0.85 + 0.4 * Math.sin(Math.PI * u)) * 100) / 100})`} opacity={G.notas * Math.min(1, Math.sin(Math.PI * u) * 2.2)}>
            <g transform="translate(0 5)" fill={oscurece(c, 0.72)}>
              <ellipse cx={0} cy={0} rx={14} ry={10.5} transform="rotate(-22)" />
              <rect x={8} y={-50} width={7} height={50} rx={3.5} />
            </g>
            <ellipse cx={0} cy={0} rx={14} ry={10.5} transform="rotate(-22)" fill={c} />
            <rect x={8} y={-50} width={7} height={50} rx={3.5} fill={c} />
            <path d="M 12 -48 Q 30 -40 26 -20" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>,
        );
      });
    // zetas de sueño
    if (G.zzz > 0.01)
      [0, 1, 2].forEach((i) => {
        const u = ((f + i * 10) % 30) / 30;
        els.push(
          <text key={`zeta${i}`} x={0} y={0} transform={`translate(${r1(96 + u * 70 + i * 12)} ${r1(hc - 110 - u * 120)}) scale(${esp} 1) rotate(${-12 + i * 6})`}
            fontFamily={F.titulo} fontWeight={700} fontSize={28 + i * 10} fill="#c9bff2" opacity={G.zzz * Math.sin(Math.PI * u)} textAnchor="middle">
            Z
          </text>,
        );
      });
    // pelusa de lana de las palmadas
    if (G.pelusa > 0.001 && G.pelusa < 1)
      Array.from({length: 7}, (_, i) => {
        const a = (i / 7) * Math.PI * 2 + 0.4;
        const d = 24 + G.pelusa * (60 + (i % 3) * 16);
        els.push(<circle key={`pelusa${i}`} cx={r1(G.chX + Math.cos(a) * d)} cy={r1(G.chY + Math.sin(a) * d + G.pelusa * 24)} r={r1(7 + G.pelusa * 7)} fill={i % 2 ? JERSEY_C : '#ffffff'} opacity={1 - G.pelusa} />);
      });
    // estallido de chispitas
    if (G.chispas > 0.001 && G.chispas < 1)
      els.push(
        <g key="chispas">
          {G.chispas < 0.16 && <circle cx={G.chX} cy={G.chY} r={r1(16 + G.chispas * 90)} fill="#fff6c8" opacity={0.9} />}
          {G.chispas < 0.6 &&
            [0, 1, 2, 3, 4].map((i) => {
              const a = (i / 5) * Math.PI * 2 + 0.6;
              const r0 = 30 + G.chispas * 50;
              return <line key={`golpe${i}`} x1={r1(G.chX + Math.cos(a) * r0)} y1={r1(G.chY + Math.sin(a) * r0)} x2={r1(G.chX + Math.cos(a) * (r0 + 22))} y2={r1(G.chY + Math.sin(a) * (r0 + 22))}
                stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={1 - G.chispas / 0.6} />;
            })}
          {Array.from({length: 7}, (_, i) => {
            const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
            const d = 26 + G.chispas * (80 + (i % 2) * 30);
            return estrella4(G.chX + Math.cos(a) * d, G.chY + Math.sin(a) * d, (8 + (i % 2) * 4) * Math.sin(Math.PI * Math.min(1, G.chispas * 1.1)), COLORES[i % 4], `chispa${i}`);
          })}
        </g>,
      );
    // gotas que saltan
    if (G.gotas > 0.01)
      [0, 1, 2, 3].forEach((i) => {
        const u = ((f + i * 5) % 20) / 20;
        const l = i % 2 ? 1 : -1;
        els.push(<g key={`salta${i}`} opacity={G.gotas * (1 - u)}>{gota(l * (112 + u * 110), hc - 80 - Math.sin(u * Math.PI) * 70 + u * 60, 0.7, `saltaG${i}`)}</g>);
      });
    // rayas de sacudida
    if (G.lineas > 0.01)
      [-1, 1].forEach((l) =>
        [0, 1].forEach((i) =>
          els.push(
            <path key={`raya${l}${i}`} d={`M ${l * (150 + i * 26)} ${r1(hc - 60 + i * 14)} Q ${l * (168 + i * 26)} ${r1(hc + 10)} ${l * (150 + i * 26)} ${r1(hc + 80 - i * 14)}`}
              stroke="#fff" strokeWidth={7 - i * 2} fill="none" strokeLinecap="round" opacity={G.lineas * (0.8 - i * 0.25)} />,
          ),
        ),
      );
    // puntos suspensivos
    if (G.puntos > 0.01)
      [0, 1, 2].forEach((i) => {
        const e = cl(G.puntos - i);
        if (e > 0) els.push(<circle key={`punto${i}`} cx={80 + i * 38} cy={r1(hc - 170 - i * 24)} r={r1(13 * e)} fill="#fff" />);
      });
    // el móvil vibra: ondas a los lados
    if (G.vibra > 0.01)
      [-1, 1].forEach((l) =>
        [0, 1].forEach((j) => {
          const x = bD.hx;
          const y = bD.hy - 40;
          els.push(
            <path key={`vibra${l}${j}`} d={`M ${r1(x + l * (48 + j * 16))} ${r1(y - 28)} Q ${r1(x + l * (60 + j * 16))} ${r1(y)} ${r1(x + l * (48 + j * 16))} ${r1(y + 28)}`}
              stroke="#ffffff" strokeWidth={6 - j * 2} fill="none" strokeLinecap="round" opacity={G.vibra * (0.95 - j * 0.35) * (0.6 + 0.4 * Math.sin(f * 2.2 + j))} />,
          );
        }),
      );
    // clic-clic del boli
    if (G.clic > 0.05)
      [0, 1, 2].forEach((i) => {
        const a = -Math.PI / 2 + (i - 1) * 0.6;
        const x = bD.hx + 20;
        const y = bD.hy - 58;
        els.push(<line key={`clic${i}`} x1={r1(x + Math.cos(a) * 12)} y1={r1(y + Math.sin(a) * 12)} x2={r1(x + Math.cos(a) * (12 + 16 * G.clic))} y2={r1(y + Math.sin(a) * (12 + 16 * G.clic))} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={G.clic} />);
      });
    // la libreta (con los garabatos que va escribiendo) y el pulgar que la sujeta
    if (G.libreta > 0.01) {
      const trazo = 'M -38 -40 l 10 -8 l 8 10 l 10 -12 l 8 10 l 12 -8 M -38 -14 q 14 -12 26 0 t 26 0 t 22 -4 M -36 14 l 60 0 M 6 30 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0 M 6 42 l 0 10 M -36 40 q 8 -8 14 0';
      els.push(
        <g key="libreta" transform={`translate(${r1(bI.hx + 34)} ${r1(bI.hy - 62)}) rotate(-8) scale(${r1(G.libreta * 100) / 100})`}>
          <rect x={-62} y={-80} width={124} height={156} rx={16} fill={oscurece(PINZA, 0.72)} transform="translate(0 10)" />
          <rect x={-62} y={-80} width={124} height={156} rx={16} fill={PINZA} />
          <rect x={-54} y={-72} width={108} height={140} rx={10} fill="#fffdf5" />
          {[-48, -30, -12, 6, 24, 42, 60].map((ly) => <line key={`renglon${ly}`} x1={-46} y1={ly} x2={46} y2={ly} stroke="#bfe6ff" strokeWidth={2.5} />)}
          <line x1={-36} y1={-66} x2={-36} y2={64} stroke="#ff9ab8" strokeWidth={2.5} />
          {[-44, -28, -12, 4, 20, 36].map((sx) => <circle key={`espiral${sx}`} cx={sx} cy={-80} r={6} fill="none" stroke="#8e86b8" strokeWidth={3.5} />)}
          {G.papel === 0 && G.garabato > 0.001 && (
            <g transform={`scale(${esp} 1)`}>
              <path d={trazo} pathLength={1} strokeDasharray={`${G.garabato} 1`} stroke="#3a2a6a" strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>,
      );
      els.push(<ellipse key="pulgarLibreta" cx={r1(bI.hx + 6)} cy={r1(bI.hy - 14)} rx={10} ry={14} fill={PIEL} />);
    }
    // escribe a toda velocidad: rayas de velocidad y chispitas en la punta
    if (G.rapido > 0.01)
      [0, 1, 2].forEach((i) => {
        const x = bD.hx + 30 + i * 12;
        const y = bD.hy - 30 + i * 18;
        els.push(<path key={`rapido${i}`} d={`M ${r1(x)} ${r1(y)} q 22 -6 40 0`} stroke="#ffffff" strokeWidth={5 - i} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f * 2 + i)} />);
        if (i < 2) els.push(estrella4(bD.hx - 30 + Math.sin(f * 1.7 + i * 3) * 20, bD.hy - 10 + Math.cos(f * 2.1 + i) * 14, 5, COLORES[(f + i) % COLORES.length], `chispaBoli${i}`));
      });
    // la hoja arrancada, doblándose en avión, el avión en la mano
    if (G.papel === 1 || G.papel === 2) {
      const sxh = G.papel === 2 ? Math.max(0.05, 1 - G.pliega) : 1;
      els.push(hojaSvg(bD.hx + 26, bD.hy - 44, 8 + G.pliega * 30, sxh, 'hoja'));
      if (G.papel === 1 && f % 4 < 2) els.push(<path key="ras" d={`M ${r1(bD.hx - 40)} ${r1(bD.hy - 110)} l 14 12 l -10 6 l 14 12`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
      if (G.papel === 2) els.push(avionSvg(bD.hx + 20, bD.hy - 30, -20, G.pliega * 0.9, 'avionPliega'));
    }
    if (G.papel === 3) els.push(avionSvg(bD.hx + 22, bD.hy - 26, -24, 0.9, 'avionMano'));
    // el avión vuela: estela y vuelta al cuadro
    if (G.avion >= 0) {
      const [ax, ay] = rutaAvion(G.avion);
      const [bx, by] = rutaAvion(Math.min(1, G.avion + 0.01));
      const estela = Array.from({length: 16}, (_, i) => rutaAvion(Math.max(0, G.avion - i * 0.018)));
      els.push(
        <g key="avion">
          <path d={`M ${estela.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' L ')}`} stroke="#ffffff" strokeWidth={6} fill="none" strokeDasharray="4 14" strokeLinecap="round" opacity={0.7} />
          {estela.filter((_, i) => i % 5 === 3).map(([x, y], i) => estrella4(x, y, 7 - i * 1.5, COLORES[i % COLORES.length], `estelaE${i}`))}
          {avionSvg(ax, ay, grados(Math.atan2(by - ay, bx - ax)), 1, 'avionVuela')}
        </g>,
      );
    }
    // el boli en la mano: asoma por la manga, con el pulgar encima
    if (G.boli === 1) {
      const ra = (G.boliAng * Math.PI) / 180;
      els.push(boliSvg(bD.hx - Math.cos(ra) * 14, bD.hy - Math.sin(ra) * 14 - 6, G.boliAng, 'boliMano', 0.95));
      els.push(<ellipse key="pulgarBoli" cx={r1(bD.hx - 4)} cy={r1(bD.hy - 12)} rx={9} ry={12} fill={PIEL} />);
    }
    // el boli, volando
    if (G.boli === 2) els.push(boliSvg(G.boliX, G.boliY, G.boliR, 'boliVuela', 1.35));
    // bombilla
    if (G.bombilla > 0.01)
      els.push(
        <g key="bombilla" transform={`translate(${r1(fx * 0.6)} ${r1(hc - 260)}) scale(${r1(G.bombilla * 90) / 100})`}>
          {G.luz > 0.01 && (
            <g opacity={G.luz}>
              <defs>
                <radialGradient id={idLuz}>
                  <stop offset="0%" stopColor="#fff6b0" stopOpacity={0.85} />
                  <stop offset="40%" stopColor="#ffe45c" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#ffe45c" stopOpacity={0} />
                </radialGradient>
              </defs>
              <circle cx={0} cy={-6} r={180} fill={`url(#${idLuz})`} />
              {Array.from({length: 8}, (_, i) => {
                const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
                const r0 = 72 + Math.sin(f / 2 + i) * 4;
                return <line key={`rayo${i}`} x1={r1(Math.cos(a) * r0)} y1={r1(-6 + Math.sin(a) * r0)} x2={r1(Math.cos(a) * (r0 + 30))} y2={r1(-6 + Math.sin(a) * (r0 + 30))} stroke="#ffe45c" strokeWidth={9} strokeLinecap="round" />;
              })}
            </g>
          )}
          <circle cx={0} cy={4} r={46} fill="#b8b0de" />
          <circle cx={0} cy={-6} r={46} fill="#ece8ff" />
          <path d="M -22 22 Q -24 36 -18 46 L 18 46 Q 24 36 22 22 Z" fill="#ece8ff" />
          <g opacity={G.luz}>
            <circle cx={0} cy={-6} r={46} fill="#ffe45c" />
            <path d="M -22 22 Q -24 36 -18 46 L 18 46 Q 24 36 22 22 Z" fill="#ffe45c" />
          </g>
          <path d="M -12 30 L -12 6 Q -12 -8 -4 -8 Q 4 -8 0 4 Q -4 14 6 10 Q 12 6 12 -6 M 12 -6 L 12 30" stroke={G.luz > 0.5 ? '#ff8a3d' : '#8e86b8'} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x={-22} y={44} width={44} height={30} rx={10} fill="#8f96c7" />
          <path d="M -20 54 L 20 54 M -20 64 L 20 64" stroke="#6b72a6" strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={78} r={8} fill="#6b72a6" />
          <path d="M -30 -26 Q -22 -44 -4 -46" stroke="rgba(255,255,255,.75)" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>,
      );
    // globo de notificación
    if (G.globo > 0.01)
      els.push(
        <g key="globo" transform={`translate(170 -1010) scale(${r1(G.globo * 100) / 100})`}>
          <path d="M -70 70 L -120 150 L -14 78 Z" fill={LILA} transform="translate(0 12)" strokeLinejoin="round" stroke={LILA} strokeWidth={6} />
          <rect x={-175} y={-88} width={350} height={176} rx={44} fill={LILA} transform="translate(0 12)" />
          <path d="M -70 70 L -120 150 L -14 78 Z" fill="#ffffff" stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" />
          <rect x={-175} y={-88} width={350} height={176} rx={44} fill="#ffffff" />
          <g transform={`scale(${esp} 1)`}>
            <rect x={-150} y={-56} width={104} height={104} rx={30} fill={JERSEY_S} transform="translate(0 6)" />
            <rect x={-150} y={-56} width={104} height={104} rx={30} fill={JERSEY} />
            <path d="M -130 -30 Q -130 -40 -120 -40 L -76 -40 Q -66 -40 -66 -30 L -66 2 Q -66 12 -76 12 L -104 12 L -120 28 L -118 12 Q -130 12 -130 2 Z" fill="#ffffff" />
            <g transform="translate(-98 -12) scale(0.42)">
              <path d={INTERROGA} stroke={JERSEY_S} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={1} cy={28} r={8} fill={JERSEY_S} />
            </g>
            <rect x={-28} y={-52} width={170} height={24} rx={12} fill="#3b2a7a" />
            <rect x={-28} y={-12} width={140} height={17} rx={8.5} fill={LILA} />
            <rect x={-28} y={18} width={172} height={17} rx={8.5} fill={LILA} />
            <circle cx={158} cy={-82} r={42} fill="#c42a4a" transform="translate(0 6)" />
            <circle cx={158} cy={-82} r={42} fill="#ff4f6d" />
            <text x={158} y={-70} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={34} fill="#ffffff">99+</text>
          </g>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = -Math.PI * (0.15 + i * 0.17);
            return <line key={`alerta${i}`} x1={r1(Math.cos(a) * 200)} y1={r1(Math.sin(a) * 110)} x2={r1(Math.cos(a) * 236)} y2={r1(Math.sin(a) * 134)} stroke="#ffe45c" strokeWidth={8} strokeLinecap="round" />;
          })}
        </g>,
      );
    return <g key="efectos">{els}</g>;
  };

  // ─────────── luz y ambiente de los gags (detrás, en coordenadas de apoyo) ───────────
  const fondo = () => {
    const els: React.ReactNode[] = [];
    if (G.brillo > 0.01) {
      els.push(
        <g key="brillo" opacity={G.brillo}>
          <defs>
            <radialGradient id={id('brillo')}>
              <stop offset="0%" stopColor="#ff9ad5" stopOpacity={0.7} />
              <stop offset="45%" stopColor="#c77dff" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#c77dff" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-700} r={470} fill={`url(#${id('brillo')})`} />
          {[0, 1, 2].map((i) => {
            const x = -300 + ((f * 6 + i * 220) % 660);
            return <path key={`rayoLuz${i}`} d={`M ${r1(x)} -1150 L ${r1(x + 50)} -1150 L ${r1(x - 150)} -250 L ${r1(x - 200)} -250 Z`} fill="#ffffff" opacity={0.08} />;
          })}
        </g>,
      );
    }
    if (G.focos > 0.01) {
      [-1, 1].forEach((l) => {
        const Lx = l * 430;
        const Ly = -1230;
        const dx = -Lx;
        const dy = -560 - Ly;
        const L = Math.hypot(dx, dy);
        const nx = -dy / L;
        const ny = dx / L;
        const Fx = Lx + dx * 1.55;
        const Fy = Ly + dy * 1.55;
        const cono = (w: number) => `M ${r1(Lx + nx * 30)} ${r1(Ly + ny * 30)} L ${r1(Fx + nx * w)} ${r1(Fy + ny * w)} L ${r1(Fx - nx * w)} ${r1(Fy - ny * w)} L ${r1(Lx - nx * 30)} ${r1(Ly - ny * 30)} Z`;
        els.push(
          <g key={`foco${l}`}>
            <path d={cono(330)} fill="#fff3b0" opacity={0.12 * G.focos} />
            <path d={cono(170)} fill="#fff3b0" opacity={0.14 * G.focos} />
            <g transform={`translate(${Lx} ${Ly}) rotate(${r1(grados(Math.atan2(dy, dx)))})`}>
              <rect x={-66} y={-36} width={88} height={72} rx={18} fill="#1a0f3f" transform="translate(0 8)" />
              <rect x={-66} y={-36} width={88} height={72} rx={18} fill="#3a2a6a" />
              <rect x={-58} y={-28} width={30} height={10} rx={5} fill="rgba(255,255,255,.25)" />
              <path d="M 22 -40 L 44 -54 M 22 40 L 44 54" stroke="#3a2a6a" strokeWidth={10} strokeLinecap="round" />
              <ellipse cx={22} cy={0} rx={13} ry={34} fill={G.focos > 0.5 ? '#fff6c8' : '#6a5a9a'} />
            </g>
            <circle cx={Lx + (dx / L) * 30} cy={Ly + (dy / L) * 30} r={70} fill="#fff6c8" opacity={0.25 * G.focos} />
          </g>,
        );
      });
      els.push(<ellipse key="focoSuelo" cx={0} cy={0} rx={280} ry={50} fill="#fff3b0" opacity={0.22 * G.focos} />);
    }
    if (G.disco > 0.01) {
      [0, 1, 2].forEach((i) => {
        const a = Math.sin(f / 9 + i * 2) * 0.5;
        const x0 = (i - 1) * 320;
        els.push(<path key={`haz${i}`} d={`M ${x0 - 12} -1300 L ${x0 + 12} -1300 L ${r1(x0 + Math.sin(a) * 1300 + 90)} 0 L ${r1(x0 + Math.sin(a) * 1300 - 90)} 0 Z`} fill={COLORES[(i + Math.floor(f / 10)) % COLORES.length]} opacity={0.1 * G.disco} />);
      });
      Array.from({length: 5}, (_, i) => {
        const a = f * 0.12 + i * 1.26;
        els.push(<ellipse key={`luzSuelo${i}`} cx={r1(Math.cos(a) * 190)} cy={r1(8 + Math.sin(a) * 26)} rx={72} ry={18} fill={COLORES[i]} opacity={0.4 * G.disco} />);
      });
    }
    return <g key="fondo">{els}</g>;
  };

  /** Remolino de la peonza (mitad de atrás o de delante) y polvo a los pies. */
  const remolino = (delante: boolean) =>
    G.remolino > 0.01 && (
      <g key={`remolino${delante ? 'D' : 'A'}`} opacity={G.remolino}>
        {[-280, -520, -760].map((y, j) => (
          <path key={`giroR${j}`} d={`M -${170 + j * 12} ${y} A ${170 + j * 12} 34 0 0 ${delante ? 0 : 1} ${170 + j * 12} ${y}`} stroke="#ffffff" strokeWidth={6 - j} fill="none"
            strokeDasharray="70 40" strokeDashoffset={-f * 24 * esp} strokeLinecap="round" opacity={delante ? 0.7 : 0.35} />
        ))}
      </g>
    );
  const polvo = () =>
    G.polvo > 0.001 &&
    Array.from({length: 6}, (_, i) => {
      const u = ((f + i * 7) % 24) / 24;
      const l = i % 2 ? 1 : -1;
      return (
        <g key={`polvo${i}`} opacity={(1 - u) * 0.8}>
          <circle cx={r1(l * (60 + u * 130))} cy={r1(-6 - u * 34)} r={r1(14 + u * 22)} fill="#9a8fd0" />
          <circle cx={r1(l * (60 + u * 130))} cy={r1(-10 - u * 34)} r={r1(14 + u * 22)} fill="#d9d0f5" />
        </g>
      );
    });

  /** Por delante de todo: el rótulo «¿POR QUÉ?» y el foco de detective. */
  const delante = () => {
    const els: React.ReactNode[] = [];
    if (G.rotulo > 0.01) {
      const bombillas: number[][] = [];
      for (let x = -200; x <= 200; x += 40) bombillas.push([x, -78], [x, 78]);
      for (const y of [-26, 26]) bombillas.push([-230, y], [230, y]);
      const neon = f % 23 < 2 ? 0.35 : 1;
      els.push(
        <g key="rotulo" transform={`translate(0 -1070) scale(${r1(G.rotulo * 100) / 100})`}>
          <ellipse cx={0} cy={0} rx={320} ry={130} fill="#ff5cb8" opacity={0.16} />
          <rect x={-230} y={-78} width={460} height={156} rx={40} fill="#150a33" transform="translate(0 12)" />
          <rect x={-230} y={-78} width={460} height={156} rx={40} fill="#2a0f5c" />
          <rect x={-212} y={-60} width={424} height={120} rx={28} fill="none" stroke="#ff5cb8" strokeWidth={4} opacity={0.45} />
          {bombillas.map(([x, y], i) => {
            const on = (i + Math.floor(f / 4)) % 2 === 0;
            return (
              <g key={`bombillaR${i}`}>
                {on && <circle cx={x} cy={y} r={15} fill="#ffe45c" opacity={0.35} />}
                <circle cx={x} cy={y} r={8} fill={on ? '#fff3a0' : '#7a5a2a'} />
              </g>
            );
          })}
          <g transform={`scale(${esp} 1)`}>
            <text x={0} y={26} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={76} fill="none" stroke="#ff5cb8" strokeWidth={18} strokeLinejoin="round" opacity={0.4 * neon}>
              ¿POR QUÉ?
            </text>
            <text x={0} y={26} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={76} fill="#ffd6ef" opacity={0.4 + 0.6 * neon}>
              ¿POR QUÉ?
            </text>
          </g>
        </g>,
      );
    }
    if (G.foco > 0.01) {
      const R = 780;
      const hueco = Math.max(150, 700 - 470 * G.foco);
      const a = cl(G.foco * 1.6);
      const o1 = hueco / R;
      const o2 = Math.min(0.93, (hueco + 16) / R);
      const o3 = Math.max(o2 + 0.02, 0.8);
      els.push(
        <g key="foco">
          <defs>
            <radialGradient id={id('foco')} cx={G.dx} cy={ZOOM_Y} r={R} gradientUnits="userSpaceOnUse">
              <stop offset={o1} stopColor="#0b0726" stopOpacity={0} />
              <stop offset={o2} stopColor="#0b0726" stopOpacity={0.9 * a} />
              <stop offset={o3} stopColor="#0b0726" stopOpacity={0.9 * a} />
              <stop offset={1} stopColor="#0b0726" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={G.dx} cy={ZOOM_Y} r={R} fill={`url(#${id('foco')})`} />
          <circle cx={G.dx} cy={ZOOM_Y} r={hueco} fill="none" stroke="#fff6c8" strokeWidth={6} opacity={0.35 * a} />
        </g>,
      );
    }
    return <g key="delante">{els}</g>;
  };

  // ─────────── montaje ───────────
  const zoomT = G.zoom !== 1 ? `translate(0 ${ZOOM_Y}) scale(${r1(G.zoom * 1000) / 1000}) translate(0 ${-ZOOM_Y})` : undefined;
  const cabezaT = `rotate(${r1(inclCab)} 0 ${r1(cuello)}) translate(0 ${r1(hc)})`;
  const cuerpo = (
    <g transform={`translate(${r1(q.x)} ${r1(q.y - q.salto)}) scale(${s})`}>
      {fondo()}
      <ellipse cx={G.dx} cy={4} rx={Math.max(60, 150 - alto * 0.5)} ry={20} fill="rgba(0,0,0,.22)" opacity={cl(2 - G.zoom)} />
      {polvo()}
      <g transform={zoomT}>
        <g transform={`translate(${r1(G.dx)} ${r1(-G.salto)}) scale(${r1(sqX * giroX * 1000) / 1000} ${r1(sqY * 1000) / 1000})`}>
          {remolino(false)}
          {pierna(-1)}
          {pierna(1)}
          <g transform={`translate(${r1(cad)} ${r1(-bote)}) rotate(${r1(P.inclina - 1.5 * peso)} 0 ${hipY})`}>
            <g transform={cabezaT}>{peloAtras()}</g>
            {interrogantes(false)}
            {torso()}
            {cuelloAlto()}
            {bandolera()}
            <g transform={cabezaT}>{cabeza()}</g>
            {brazos.map((b) => brazoSvg(b))}
            {efectos()}
            {interrogantes(true)}
          </g>
          {remolino(true)}
        </g>
      </g>
      {delante()}
    </g>
  );
  return espejo ? <g transform={`translate(${r1(2 * q.x)} 0) scale(-1 1)`}>{cuerpo}</g> : cuerpo;
};
