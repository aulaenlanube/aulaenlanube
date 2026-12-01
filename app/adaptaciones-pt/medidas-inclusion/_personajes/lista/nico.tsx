/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Nico: 14 años, 3.º de ESO. Listo y despistado, vive pegado al móvil: lo graba todo y se ríe de todo, pero en
// el fondo es buen chaval y le importa lo que piensen de él. Personaje FICTICIO (no se parece a nadie real), para la
// serie «Caso de aula» de OposicionesIA: tiene que poder estar serio, triste, preocupado o agobiado con dignidad.
// Pelo castaño claro despeinado, con mechones de punta que siguen al cuerpo con retraso y un FLEQUILLO largo
// barrido hacia su izquierda; orejas a la vista con auriculares inalámbricos blancos; cara juvenil, sin mofletes de
// bebé, con pecas suaves y ojos color avellana. Sudadera GRIS JASPEADA oversize con la capucha recogida en la nuca,
// cordones blancos con herretes que se columpian, bolsillo canguro y puños de canalé; pantalón de chándal AZUL MARINO
// con dos rayas blancas y tobillos elásticos; zapatillas blancas algo sucias; el MÓVIL (funda turquesa) siempre en la
// mano izquierda y una mochila mostaza colgada de un solo hombro.
// Mismo esqueleto e interfaz que el humano de serie (persona.tsx + rigs.tsx: IK de brazos y piernas, sentado, manos,
// claves y extras), dibujado con medidas de adulto y escalado a sus 14 años (K = 0,82, cabeza ×1,16): pies en
// (0, 0), hombros en (±79, −428), manos en reposo en (±93, −238), cara en (0, −561), lo alto del pelo en −711.
// Los 6 gags comunes a su manera y cuatro propios: vibra, morritos, graba y capucha.
import React from 'react';
import {Easing, random, useCurrentFrame} from '../remotion';
import {POSE_P, aclara, bocaHabla, oscurece, vida, type Expresion, type Ficha, type Gesto, type PoseP, type PropsPersonaje} from '../nucleo';
import {F} from '../tema';

/** Se dibuja con las medidas del humano de serie y se encoge a sus 14 años. */
const K = 0.82;
/** La cabeza, algo más grande que la del adulto (adolescente, no niño). */
const CAB = 1.16;
/** De px del dibujo a px de Nico (lo que ven las escenas). */
const e = (v: number) => Math.round(v * K);

export const FICHA: Ficha = {
  nombre: 'Nico',
  alto: 712,
  ancho: 290,
  extras: {
    sentado: 'true: sentado (silla, banco, escalón), con las piernas colgando',
    balancea: '0..1: balancea las piernas (sentado)',
    teclea: '0..1: teclea en el móvil con el pulgar (sube la mano izquierda con mIx/mIy) y la pantalla le ilumina la cara',
    sinMovil: 'true: guarda el móvil en el bolsillo canguro (asoma la esquina); por defecto lo lleva en la mano izquierda',
    capucha: '0..1: se pone la capucha (escenas serias o tristes: la cara se ve entera)',
    musica: '0..1: escucha música con los auriculares: cabecea al ritmo, le salen notas y parpadea la lucecita',
    mochila: 'true/false: la mochila de un solo hombro (por defecto true; en clase, false)',
    auriculares: 'true/false: los auriculares inalámbricos (por defecto true; en clase, false)',
    manoIzq: 'movil|abierta|puño|pulgar|saluda|dedo|paz|pistola|helado|saco',
    manoDer: 'abierta|puño|pulgar|saluda|dedo|paz|pistola|helado|saco|movil',
    mDx: 'px locales: dónde va la mano derecha (y mDy, mIx, mIy; hombros en ±79, −428; manos en reposo en ±93, −238; cara en 0, −561; pies en 0, 0): la mano llega justo ahí y el codo se dobla solo',
    ondea: '0..1: agita la mano (con mano "saluda")',
    rasca: '0..1: se rasca la cabeza (mano derecha, llévala con mDx/mDy)',
    asiente: '0..1: asiente',
    rubor: '0..1: se sonroja (mejillas encendidas con rayitas)',
    sudor: '0..1: suda (gotas en las sienes)',
    cejas: '−1..1: sube o baja las cejas',
    parpado: '0..1: entorna los ojos',
    boca: 'sonrisa|abierta|risa|o|plana|mueca|lengua|triste|ladina|dientes|silba|tiembla|morritos: fuerza una boca',
    ojos: 'normal|feliz|sorpresa|cerrados|apretados|espiral|guiño: fuerza unos ojos',
    gag: 'nombre de un gag de FICHA.gags para dispararlo',
  },
  gags: {
    estornudo: {descripcion: 'a… a… ¡ACHÍS! en el codo, como le han enseñado: retroceso, el pelo de punta y los dos auriculares le saltan de las orejas, dan una vuelta en el aire y vuelven a su sitio ¡plop!; se limpia la nariz con la manga, colorado', dur: 72, pico: 29},
    baile: {descripcion: 'baile de vídeo corto: «sube el techo» con las palmas arriba y el móvil en alto, cabeceo y brazos por turnos con el pelo rebotando y notas; remata con pistolitas, guiño y lengua', dur: 84, pico: 26},
    aplauso: {descripcion: 'se pone el móvil entre los dientes para tener las dos manos libres y aplaude con ganas, con chispitas y las últimas palmadas por encima de la cabeza; luego lo recupera', dur: 66, pico: 28},
    reverencia: {descripcion: 'reverencia con la mano en el pecho y el móvil hacia fuera… y al agacharse se le vuelca la capucha sobre la cabeza (¿eh?); se incorpora de golpe, la capucha sale volando hacia atrás y remata con pistolita y guiño', dur: 78, pico: 32},
    bostezo: {descripcion: 'se estira con el móvil en alto y bosteza enorme con lagrimita, se frota el ojo con el puño y le salen zetas de sueño', dur: 80, pico: 22},
    agobio: {descripcion: 'le llueven notificaciones: bocadillos, corazones, avisos y un «99+» le dan vueltas a la cabeza mientras el móvil vibra sin parar; manos a la cabeza, ojos en espiral, sudor y humo; se sacude y resopla', dur: 84, pico: 32},
    vibra: {descripcion: 'el móvil le vibra en la mano, ¡BZZZ!, y da un RESPINGO enorme: el pelo de punta y el móvil sale volando dando vueltas; lo caza a dos manos contra el pecho, lo mira… y son cinco llamadas perdidas de su madre', dur: 72, pico: 17},
    morritos: {descripcion: 'selfie: levanta el móvil, busca el ángulo y ¡MORRITOS! con una ceja arriba y la V junto a la cara, ¡FLASH!; la foto le aparece al lado, se ríe de sí mismo y la descarta de un manotazo', dur: 90, pico: 52},
    graba: {descripcion: 'lo graba todo: saca el móvil en horizontal a dos manos y ¡REC!, agachado y siguiendo la acción de un lado a otro con la lengua fuera; lo mira y las visitas se disparan hasta «1,2 M» con corazones: ¡VIRAL!', dur: 96, pico: 40},
    capucha: {descripcion: 'algo le da vergüenza: se sube la capucha de golpe y tira de los cordones hasta que solo se le ven los ojos y la nariz; se bambolea colorado, ¡POP!, la suelta, se la baja, sacude la cabeza y se recoloca el flequillo', dur: 84, pico: 36},
  },
  muestras: {
    sentado: {extra: {sentado: true}},
    'sentado con el móvil': {extra: {sentado: true, balancea: 1, teclea: 1, mIx: e(-56), mIy: e(-470)}, miraX: -0.35, miraY: 0.9},
    'teclea en el móvil': {extra: {teclea: 1, mIx: e(-56), mIy: e(-470)}, miraX: -0.35, miraY: 0.9},
    'con la capucha': {extra: {capucha: 1}, expresion: 'triste'},
    'escucha música': {extra: {musica: 1}, expresion: 'feliz'},
    'móvil al bolsillo': {extra: {sinMovil: true}, expresion: 'neutra'},
    'en clase': {extra: {mochila: false, auriculares: false, sinMovil: true}, expresion: 'neutra', gesto: 'explica'},
    'se rasca la cabeza': {extra: {rasca: 1, mDx: e(96), mDy: e(-790), manoDer: 'abierta'}, expresion: 'duda', miraY: -0.6},
    'con un helado': {extra: {manoDer: 'helado', mDx: e(120), mDy: e(-500), boca: 'lengua'}, miraX: 0.5, miraY: -0.2},
    sonrojado: {extra: {rubor: 1}, miraX: -0.7, miraY: 0.6},
    sudando: {extra: {sudor: 1}, expresion: 'miedo'},
  },
};

// ─────────────────────────── paleta ───────────────────────────

const TINTA = '#23103f';
const BOCA = '#5a1f2e';
const LENGUA = '#ff7b8a';
const LABIO = '#e07f80';
const PIEL = '#f3c6a0';
const PIEL_S = '#d89a74';
const PECA = '#c4805a';
const MEJILLA = '#ff9a8a';
const PELO = '#a8703f';
const PELO_O = '#7a4c27';
const PELO_M = '#8e5c32';
const PELO_C = '#c9915a';
const PELO_S = oscurece(PELO, 0.7);
const CEJA = '#6e4425';
const IRIS = '#5f7f34';
const IRIS_C = '#a3be62';
const GRIS = '#aab0c2';
const GRIS_S = oscurece(GRIS, 0.74);
const GRIS_C = aclara(GRIS, 0.4);
const GRIS_R = '#959bb0';
const GRIS_O = '#5d6276';
const MARINO = '#33449a';
const MARINO_S = '#222d6a';
const MARINO_C = aclara(MARINO, 0.22);
const RAYA = '#f4f3ff';
const ZAPA = '#f6f4fb';
const ZAPA_S = '#c9c3dc';
const SUELA = '#e6e1f2';
const MANCHA = '#ad9c80';
const MOCHI = '#f3b23c';
const MOCHI_S = oscurece(MOCHI, 0.72);
const MOCHI_C = aclara(MOCHI, 0.3);
const FUNDA = '#2fd3bf';
const FUNDA_S = oscurece(FUNDA, 0.7);
const CASCO = '#f7f7ff';
const CASCO_S = '#c4c0e2';
const PANTALLA = '#1e1646';
const COLORES = ['#ffd23f', '#59e1ff', '#ff7ac6', '#2ef0a4', '#b592ff', '#ff8a3d'];
const VISTAS = ['12', '348', '5.200', '87 K', '1,2 M'];

/** Motas del jaspeado (fracciones 0..1 del ancho y del alto de la prenda), fijas: nada de Math.random. */
const JASPE = Array.from({length: 54}, (_, i) => [((i * 73) % 101) / 100, ((i * 41 + 17) % 97) / 96, i % 3]);

// ─────────────────────────── utilidades ───────────────────────────

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const lin = (k: number, a: number, b: number) => cl((k - a) / (b - a));
/** 0 → 1 → 0 entre a y b (seno). */
const ventana = (k: number, a: number, b: number) => (k <= a || k >= b ? 0 : Math.sin(Math.PI * lin(k, a, b)));
/** Avance 0..1 de un efecto entre dos fotogramas (0 fuera). */
const tramo = (k: number, a: number, b: number) => (k > a && k < b ? (k - a) / (b - a) : 0);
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

// ─────────────────────────── pose (la del humano de serie) ───────────────────────────

type Boca = 'sonrisa' | 'abierta' | 'risa' | 'o' | 'plana' | 'mueca' | 'lengua' | 'triste' | 'ladina' | 'dientes' | 'silba' | 'tiembla' | 'bostezo' | 'grande' | 'pff' | 'morritos' | 'muerde';
type Ojos = 'normal' | 'feliz' | 'sorpresa' | 'cerrados' | 'apretados' | 'espiral' | 'guiño';
/** Las manos del humano de serie y las suyas: el móvil (por detrás), el selfie, las pistolitas y la pinza del cordón. */
type Mano = 'abierta' | 'puño' | 'pulgar' | 'saluda' | 'movil' | 'helado' | 'dedo' | 'saco' | 'paz' | 'selfie' | 'pistola' | 'cordon';

type Pose = {
  x: number; y: number; s: number; salto: number; inclina: number; cabeza: number; miraX: number; miraY: number;
  cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number;
  mIx: number; mIy: number; mDx: number; mDy: number;
  anda: number; balancea: number; teclea: number; ondea: number; rasca: number; asiente: number;
  rubor: number; sudor: number; habla: number; bocaFija: number; capucha: number; musica: number; encorva: number;
  boca: Boca; ojos: Ojos; manoIzq: Mano; manoDer: Mano; sentado: boolean; voltea: boolean;
  sinMovil: boolean; mochila: boolean; cascos: boolean;
  expr: Expresion; // la expresión que pide la escena (las micro-manías no la pisan)
};

const NUM: (keyof Pose)[] = ['x', 'y', 's', 'salto', 'inclina', 'cabeza', 'miraX', 'miraY', 'cejas', 'parpado', 'ceno', 'asim', 'emx', 'emy',
  'mIx', 'mIy', 'mDx', 'mDy', 'anda', 'balancea', 'teclea', 'ondea', 'rasca', 'asiente', 'rubor', 'sudor', 'habla', 'bocaFija', 'capucha', 'musica', 'encorva'];

// (en px del dibujo: hombros en ±96, −522; manos en reposo en ±114, −290)
const POSE_BASE: Pose = {
  x: 0, y: 0, s: 1, salto: 0, inclina: 0, cabeza: 0, miraX: 0, miraY: 0, cejas: 0, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0,
  mIx: -114, mIy: -290, mDx: 114, mDy: -290, anda: 0, balancea: 0, teclea: 0, ondea: 0, rasca: 0, asiente: 0,
  rubor: 0, sudor: 0, habla: 0, bocaFija: 0, capucha: 0, musica: 0, encorva: 0,
  boca: 'sonrisa', ojos: 'normal', manoIzq: 'movil', manoDer: 'abierta', sentado: false, voltea: false,
  sinMovil: false, mochila: true, cascos: true,
  expr: 'feliz',
};
const CAMPOS = Object.keys(POSE_BASE);
/** Los que no se copian tal cual de `extra` (booleanos con nombre propio). */
const APARTE = ['sentado', 'sinMovil', 'mochila', 'cascos', 'expr', 'bocaFija'];
/** Los extras que llegan en px de Nico y se pasan a px del dibujo. */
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

// Expresiones: claras de lejos. emx/emy: hacia dónde mira si nadie le dice nada.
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

// Gestos: los destinos de mano del humano de serie (px del dibujo). El móvil va en la mano izquierda: la derecha
// es la que saluda, señala y hace el pulgar; al celebrar lo levanta y al pensar se lleva el dedo a la barbilla.
const GESTO: Record<Gesto, Partial<Pose>> = {
  reposo: {mIx: -114, mIy: -290, mDx: 114, mDy: -290, manoIzq: 'movil', manoDer: 'abierta', ondea: 0, rasca: 0},
  saluda: {mIx: -114, mIy: -290, mDx: 178, mDy: -700, manoIzq: 'movil', manoDer: 'saluda', ondea: 1, rasca: 0},
  senala: {mIx: -114, mIy: -290, mDx: 330, mDy: -560, manoIzq: 'movil', manoDer: 'dedo', ondea: 0, rasca: 0},
  pulgar: {mIx: -114, mIy: -290, mDx: 172, mDy: -470, manoIzq: 'movil', manoDer: 'pulgar', ondea: 0, rasca: 0},
  celebra: {mIx: -172, mIy: -760, mDx: 172, mDy: -760, manoIzq: 'movil', manoDer: 'puño', ondea: 0, rasca: 0},
  explica: {mIx: -150, mIy: -400, mDx: 150, mDy: -400, manoIzq: 'movil', manoDer: 'abierta', ondea: 0, rasca: 0},
  encoge: {mIx: -212, mIy: -440, mDx: 212, mDy: -440, manoIzq: 'movil', manoDer: 'abierta', ondea: 0, rasca: 0},
  piensa: {mIx: -114, mIy: -290, mDx: 34, mDy: -556, manoIzq: 'movil', manoDer: 'dedo', ondea: 0, rasca: 0},
};

/** De la pose genérica a la suya (como aPersona en rigs.tsx: `extra` se reparte sobre la pose). */
const aNico = (p: PoseP): Partial<Pose> => {
  const ex = EXPR[p.expresion] ?? EXPR.feliz;
  const g: Partial<Pose> = {...(GESTO[p.gesto] ?? GESTO.reposo)};
  const x = (p.extra ?? {}) as Record<string, number | string | boolean>;
  const propios: Record<string, unknown> = {};
  for (const c of Object.keys(x)) {
    if (!CAMPOS.includes(c) || APARTE.includes(c)) continue;
    propios[c] = EN_PX.includes(c) && typeof x[c] === 'number' ? (x[c] as number) / K : x[c];
  }
  const no = (v: unknown) => v === false || v === 0 || v === 'false';
  if ('sentado' in x) propios.sentado = !!x.sentado && !no(x.sentado);
  if ('sinMovil' in x) propios.sinMovil = !!x.sinMovil && !no(x.sinMovil);
  if ('mochila' in x) propios.mochila = !no(x.mochila);
  if ('auriculares' in x) propios.cascos = !no(x.auriculares);
  if (propios.sinMovil && g.manoIzq === 'movil') g.manoIzq = 'abierta';
  propios.bocaFija = typeof x.boca === 'string' ? 1 : 0;
  return {
    x: p.x, y: p.y, s: p.s, salto: p.salto, inclina: p.inclina, miraX: p.miraX, miraY: p.miraY, anda: p.anda, habla: p.habla, voltea: p.voltea,
    expr: p.expresion,
    encorva: p.expresion === 'triste' ? 1 : p.expresion === 'miedo' ? 0.6 : 0,
    cabeza: p.cabeza + (p.gesto === 'piensa' ? 8 : p.gesto === 'encoge' ? 6 : 0) + (p.expresion === 'duda' ? 7 : p.expresion === 'orgullo' ? -5 : 0),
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
  // brazos: peso hacia el destino de cada mano y qué mano pone
  bI: number; iX: number; iY: number; bD: number; dX: number; dY: number; manoI: Mano | ''; manoD: Mano | '';
  pieI: number; pieD: number; pieIx: number; pieDx: number;
  // cara (con su peso)
  mK: number; mX: number; mY: number; cK: number; cejas: number; ceno: number; asim: number; pK: number; parpado: number;
  ojos: Ojos | ''; boca: Boca | ''; abre: number; rubor: number; sudor: number; mofletes: number;
  // pelo: viento (px a los lados), de punta (0..1), flequillo sobre el ojo (1) o soplado hacia arriba (−1)
  viento: number; eriza: number; flequillo: number;
  // la capucha puesta (0..1) y cuánto tira de los cordones (0..1)
  capu: number; cierra: number;
  // efectos
  spray: number; notas: number; chispas: number; chX: number; chY: number; humo: number; lagrima: number; gotas: number;
  lineas: number; zzz: number; resopla: number;
  // el móvil: volando (mvX/mvY/mvR), vibrando, flash, la pantalla le ilumina la cara, notificaciones en órbita
  movil: number; mvX: number; mvY: number; mvR: number; vibraM: number; flash: number; luzMovil: number; notis: number;
  // los auriculares saltan (0/1) y su avance (0..1)
  auris: number; auK: number;
  // graba: el móvil en horizontal a dos manos, el visor de REC, el contador de visitas y los corazones
  graba: number; rec: number; kg: number; views: number; vistas: number; corazones: number;
  // morritos: la foto (tamaño, posición, giro)
  foto: number; fotoX: number; fotoY: number; fotoR: number;
  // un bocadillo junto al móvil (texto y avance), el cordón del que tira, la lucecita del auricular
  bocadillo: string; bocT: number; tira: number; led: number;
  // un rótulo de cómic (texto, avance 0..1, posición, tamaño y color)
  rotulo: string; rotT: number; rotX: number; rotY: number; rotTam: number; rotC: string;
};

const G0: GL = {
  dx: 0, salto: 0, rot: 0, estira: 0, agacha: 0, hunde: 0, cabY: 0, cab: 0,
  bI: 0, iX: -114, iY: -290, bD: 0, dX: 114, dY: -290, manoI: '', manoD: '', pieI: 0, pieD: 0, pieIx: 0, pieDx: 0,
  mK: 0, mX: 0, mY: 0, cK: 0, cejas: 0, ceno: 0, asim: 0, pK: 0, parpado: 0, ojos: '', boca: '', abre: 0, rubor: 0, sudor: 0, mofletes: 0,
  viento: 0, eriza: 0, flequillo: 0, capu: 0, cierra: 0,
  spray: 0, notas: 0, chispas: 0, chX: 0, chY: 0, humo: 0, lagrima: 0, gotas: 0, lineas: 0, zzz: 0, resopla: 0,
  movil: 0, mvX: 0, mvY: 0, mvR: 0, vibraM: 0, flash: 0, luzMovil: 0, notis: 0,
  auris: 0, auK: 0,
  graba: 0, rec: 0, kg: 0, views: 0, vistas: 0, corazones: 0,
  foto: 0, fotoX: 0, fotoY: 0, fotoR: 0,
  bocadillo: '', bocT: 0, tira: 0, led: 0,
  rotulo: '', rotT: 0, rotX: 0, rotY: 0, rotTam: 60, rotC: '#ffe45c',
};

const gagL = (nombre: string, k: number): GL => {
  const g: GL = {...G0};
  switch (nombre) {
    case 'estornudo': {
      // a… (0-6) a… (9-24) ¡ACHÍS! (27) en el codo: retroceso, pelo de punta y los auriculares saltan (27-52) y
      // vuelven ¡plop!; se limpia la nariz con la manga (46-58), colorado
      g.estira = kf(k, [[0, 0], [6, 0.03], [9, 0.02], [24, 0.08], [27, -0.13, 'o'], [32, 0.04], [37, -0.04], [42, 0]]);
      g.cabY = kf(k, [[0, 0], [6, -6], [9, -4], [24, -12], [27, 12, 'o'], [33, 5], [42, 0]]);
      g.cab = kf(k, [[0, 0], [6, -6], [9, -3], [24, -14], [27, 10, 'o'], [35, 2], [46, 0]]);
      g.rot = kf(k, [[0, 0], [24, -6], [27, 7, 'o'], [34, -2], [42, 0]]);
      g.dx = kf(k, [[25, 0], [29, -26, 'o'], [40, -14], [58, 0]]);
      g.salto = kf(k, [[26, 0], [30, 30, 'o'], [35, 0, 'i'], [38, 6, 'o'], [41, 0, 'i']]);
      g.eriza = kf(k, [[25, 0], [28, 1, 'o'], [36, 0.5], [46, 0]]);
      g.flequillo = kf(k, [[25, 0], [28, -1, 'o'], [36, -0.3], [42, 0]]);
      g.mK = kf(k, [[0, 0], [5, 1], [24, 1], [27, 0], [30, 0], [34, 1], [50, 1], [56, 0]]);
      g.mY = k < 27 ? -0.9 : -0.85;
      g.mX = k < 27 ? 0 : cl(Math.sin((k - 30) * 0.25) * 0.8, -1, 1);
      g.pK = k < 26 ? kf(k, [[0, 0], [6, 0.5], [9, 0.35], [24, 0.8]]) : 0;
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [6, 1], [64, 1], [70, 0]]);
      g.cejas = k < 26 ? 1.1 : k < 50 ? 1 : 0.3;
      g.ceno = k < 26 ? -0.5 : 0;
      g.ojos = k < 26 ? '' : k < 33 ? 'apretados' : k < 50 ? 'sorpresa' : '';
      g.boca = k < 10 ? 'o' : k < 34 ? 'grande' : k < 50 ? 'o' : k < 66 ? 'ladina' : '';
      g.abre = k < 26 ? kf(k, [[10, 0.1], [24, 0.75]]) : kf(k, [[26, 1], [31, 1], [34, 0.5]]);
      g.spray = tramo(k, 27, 43);
      // el brazo derecho: el codo delante de la boca y luego la manga por la nariz
      g.bD = kf(k, [[0, 0], [10, 1], [60, 1], [68, 0]]);
      const frota = k >= 46 && k < 58 ? Math.sin((k - 46) * 1.1) : 0;
      g.dX = kf(k, [[0, 114], [12, 170], [22, -20], [26, -52, 'o'], [34, -52], [40, 150], [46, 34], [58, 34], [66, 114]]) + frota * 26;
      g.dY = kf(k, [[0, -290], [12, -430], [22, -600], [26, -616, 'o'], [34, -616], [40, -430], [46, -636], [58, -636], [66, -290]]);
      g.manoD = 'puño';
      g.bI = kf(k, [[24, 0], [28, 1], [40, 1], [48, 0]]);
      g.iX = -160;
      g.iY = -390;
      g.manoI = 'movil';
      g.auris = k >= 27 && k < 52 ? 1 : 0;
      g.auK = lin(k, 27, 52);
      g.rubor = kf(k, [[46, 0], [52, 0.7], [64, 0.7], [72, 0]]);
      g.rotulo = '¡ACHÍS!';
      g.rotT = tramo(k, 26, 48);
      g.rotX = 230;
      g.rotY = -930;
      g.rotTam = 64;
      g.rotC = '#9fe8ff';
      break;
    }
    case 'baile': {
      // coge impulso (0-8); «sube el techo» con las palmas arriba (8-36); brazos por turnos (36-60); pistolitas,
      // guiño y lengua (62-78); vuelve
      const on = kf(k, [[0, 0], [8, 1], [60, 1], [64, 0]]);
      const b = Math.max(0, k - 8);
      const sw = Math.sin((Math.PI * b) / 10);
      const empuja = 0.5 + 0.5 * Math.sin((Math.PI * b) / 5 - Math.PI / 2);
      const turno = Math.sin((Math.PI * b) / 20);
      const sube = (v: number) => 0.5 + 0.5 * Math.sign(v) * Math.abs(v) ** 0.4;
      const aD = sube(turno);
      const aI = sube(-turno);
      const techo = kf(k, [[34, 1], [40, 0]]);
      const fin = kf(k, [[60, 0], [64, 1], [76, 1], [82, 0]]);
      g.rot = sw * 6 * on;
      g.cab = -sw * 10 * on;
      g.salto = Math.abs(sw) * 16 * on + kf(k, [[60, 0], [64, 26, 'o'], [68, 0, 'i']]);
      g.agacha = kf(k, [[0, 0], [5, 22], [8, 0]]) + (1 - Math.abs(sw)) * 12 * on + kf(k, [[66, 0], [68, 14], [72, 0]]);
      g.estira = kf(k, [[0, 0], [5, -0.05], [8, 0]]) + (Math.abs(sw) - 0.5) * 0.05 * on;
      g.pieI = Math.max(0, sw) * 40 * on;
      g.pieD = Math.max(0, -sw) * 40 * on;
      g.pieIx = -Math.max(0, sw) * 14 * on;
      g.pieDx = Math.max(0, -sw) * 14 * on;
      g.bD = kf(k, [[0, 0], [8, 1], [76, 1], [84, 0]]);
      g.bI = g.bD;
      const tY = mix(-650, -790, empuja);
      g.dX = mix(mix(mix(70, 175, aD), 160, techo), 200, fin);
      g.dY = mix(mix(mix(-420, -800, aD), tY, techo), -560, fin);
      g.iX = mix(mix(mix(-70, -175, aI), -160, techo), -70, fin);
      g.iY = mix(mix(mix(-420, -800, aI), tY, techo), -440, fin);
      g.manoD = fin > 0.5 ? 'pistola' : techo > 0.5 ? 'abierta' : aD > 0.5 ? 'dedo' : 'puño';
      g.manoI = 'movil';
      g.viento = sw * 34 * on;
      g.eriza = Math.abs(sw) * 0.35 * on;
      g.notas = kf(k, [[6, 0], [12, 1], [62, 1], [70, 0]]);
      g.ojos = k < 6 ? '' : k < 62 ? 'feliz' : k < 78 ? 'guiño' : '';
      g.boca = k < 6 ? '' : k < 62 ? 'risa' : k < 78 ? 'lengua' : '';
      g.chispas = tramo(k, 63, 76);
      g.chX = 236;
      g.chY = -600;
      g.rubor = 0.25 * on;
      break;
    }
    case 'aplauso': {
      // se pone el móvil entre los dientes (0-8), aplaude cada 7 fotogramas desde el 11 (las tres últimas, arriba)
      // y lo recupera con la izquierda (53-60) antes de volver (66)
      const P = 7;
      const c = k - 11;
      const palmas = c >= 0 && k < 53;
      const u = palmas ? (c % P) / P : 0;
      const sep = palmas ? 100 * Math.sin(Math.PI * u) : 0;
      const cy = kf(k, [[11, -470], [31, -480], [38, -780, 'o'], [52, -780]]);
      const cx = kf(k, [[31, 0], [38, 10, 'o'], [52, 10]]);
      g.bI = kf(k, [[0, 0], [4, 1], [60, 1], [66, 0]]);
      g.bD = kf(k, [[2, 0], [8, 1], [56, 1], [64, 0]]);
      if (k < 11) {
        g.iX = kf(k, [[0, -114], [6, -16], [8, -16], [11, -22]]);
        g.iY = kf(k, [[0, -290], [6, -628], [8, -628], [11, -470]]);
        g.dX = kf(k, [[0, 114], [8, 170], [11, 22]]);
        g.dY = kf(k, [[0, -290], [8, -420], [11, -470]]);
      } else if (palmas) {
        g.iX = cx - 22 - sep;
        g.dX = cx + 22 + sep;
        g.iY = cy;
        g.dY = cy;
      } else {
        g.iX = kf(k, [[53, -12], [56, -16], [59, -16], [66, -114]]);
        g.iY = kf(k, [[53, -760], [56, -628], [59, -628], [66, -290]]);
        g.dX = kf(k, [[53, 32], [64, 114]]);
        g.dY = kf(k, [[53, -760], [64, -290]]);
      }
      g.rot = kf(k, [[31, 0], [38, -5], [52, -5], [58, 0]]);
      g.cab = kf(k, [[31, 0], [38, -6], [52, -6], [58, 0]]);
      g.manoI = k < 7 || k >= 57 ? 'movil' : 'abierta';
      g.manoD = 'abierta';
      g.boca = k < 7 ? 'o' : k < 57 ? 'muerde' : k < 64 ? 'sonrisa' : '';
      g.mofletes = k >= 8 && k < 57 ? 0.6 : 0;
      g.salto = palmas ? Math.sin(Math.PI * u) * 14 : 0;
      g.estira = palmas && u < 0.25 ? -0.035 : 0;
      g.chispas = palmas ? Math.min(0.99, (c % P) / 9) : 0;
      g.chX = cx;
      g.chY = cy - (k > 34 ? 40 : 10);
      g.ojos = k < 7 ? '' : k < 58 ? 'feliz' : '';
      g.cK = kf(k, [[0, 0], [5, 1], [55, 1], [62, 0]]);
      g.cejas = 0.9;
      g.rubor = kf(k, [[8, 0], [14, 0.4], [54, 0.4], [62, 0]]);
      break;
    }
    case 'reverencia': {
      // floritura (0-8), baja con la mano en el pecho y el móvil hacia fuera (8-20)… la capucha se le vuelca sobre la
      // cabeza (14-20) y mira arriba, ¿eh? (24-44); se incorpora de golpe y la capucha sale despedida (44-50);
      // pistolita y guiño (50-72)
      g.estira = kf(k, [[0, 0], [8, 0.05], [16, -0.03], [22, 0], [44, 0], [50, 0.05], [56, -0.02], [60, 0]]);
      g.salto = kf(k, [[0, 0], [8, 10], [14, 0]]) + kf(k, [[46, 0], [50, 16, 'o'], [55, 0, 'i']]);
      g.hunde = kf(k, [[0, 0], [8, -6], [20, 60], [44, 60], [52, -8, 'o'], [58, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -6], [20, 40], [44, 40], [52, -4], [58, 0]]);
      g.cab = kf(k, [[0, 0], [8, -4], [20, 14], [44, 14], [49, -16, 'o'], [56, 3], [62, 0]]);
      g.rot = kf(k, [[0, 0], [8, -3], [20, 6], [44, 6], [52, 0]]);
      g.capu = kf(k, [[13, 0], [19, 1, 'o'], [44, 1], [48, 0, 'o']]);
      g.viento = kf(k, [[44, 0], [49, -60, 'o'], [55, 16], [62, 0]]);
      g.eriza = kf(k, [[46, 0], [49, 0.9, 'o'], [58, 0]]);
      g.mK = kf(k, [[0, 0], [10, 1], [46, 1], [52, 0]]);
      g.mY = k < 24 ? 1 : -0.9;
      g.mX = k < 24 ? 0 : -0.2;
      g.cK = kf(k, [[20, 0], [24, 1], [44, 1], [48, 0]]);
      g.cejas = 1;
      g.ojos = k < 12 ? '' : k < 24 ? 'cerrados' : k < 44 ? 'sorpresa' : k < 70 ? 'guiño' : '';
      g.boca = k < 24 ? 'sonrisa' : k < 44 ? 'mueca' : k < 72 ? 'ladina' : '';
      g.bD = kf(k, [[0, 0], [6, 1], [64, 1], [74, 0]]);
      g.dX = kf(k, [[0, 114], [8, 235], [13, 200], [22, -10], [44, -10], [54, 200]]);
      g.dY = kf(k, [[0, -290], [8, -720], [13, -660], [22, -440], [44, -440], [54, -600]]);
      g.manoD = k < 48 ? 'abierta' : 'pistola';
      g.bI = kf(k, [[0, 0], [8, 1], [50, 1], [58, 0]]);
      g.iX = kf(k, [[0, -114], [10, -170], [22, -255], [44, -255], [52, -150]]);
      g.iY = kf(k, [[0, -290], [10, -400], [22, -350], [44, -350], [52, -300]]);
      g.manoI = 'movil';
      g.pieDx = kf(k, [[10, 0], [20, -34], [44, -34], [52, 0]]);
      g.pieD = kf(k, [[10, 0], [20, 16], [44, 16], [52, 0]]);
      g.lineas = kf(k, [[46, 0], [48, 0.7], [54, 0.7], [57, 0]]);
      g.chispas = tramo(k, 52, 68);
      g.chX = 230;
      g.chY = -650;
      g.rubor = kf(k, [[24, 0], [30, 0.5], [44, 0.5], [50, 0]]);
      break;
    }
    case 'bostezo': {
      // coge aire (0-6), se estira con el móvil en alto y bosteza (6-28), palmaditas en la boca (30-42),
      // se frota el ojo con el puño (44-58) y le salen zetas (44-76)
      g.agacha = kf(k, [[0, 0], [6, 12], [10, 0]]);
      g.estira = kf(k, [[0, 0], [6, -0.04], [14, 0.1, 'o'], [28, 0.1], [34, -0.03], [40, 0]]);
      g.salto = kf(k, [[6, 0], [14, 14, 'o'], [28, 14], [34, 0]]);
      g.rot = k >= 14 && k < 28 ? Math.sin(k * 1.7) * 1.5 : 0;
      g.cabY = kf(k, [[0, 0], [14, -12], [28, -12], [36, 0]]);
      g.cab = kf(k, [[0, 0], [14, -5], [28, -5], [36, 3], [46, 6], [58, 6], [66, 0]]);
      g.bI = kf(k, [[0, 0], [6, 1], [30, 1], [38, 0]]);
      g.iX = kf(k, [[0, -114], [14, -90], [28, -90], [38, -114]]);
      g.iY = kf(k, [[0, -290], [6, -330], [14, -920], [28, -920], [38, -290]]);
      g.bD = kf(k, [[0, 0], [6, 1], [64, 1], [74, 0]]);
      const frota = k >= 46 && k < 58 ? Math.sin((k - 46) * 1.4) : 0;
      g.dX = kf(k, [[0, 114], [14, 90], [28, 90], [34, 16], [42, 16], [46, 44], [58, 44], [66, 114]]) + (k >= 34 && k < 42 ? Math.sin((k - 34) * 1.6) * 9 : 0) + frota * 8;
      g.dY = kf(k, [[0, -290], [6, -330], [14, -920], [28, -920], [34, -622], [42, -622], [46, -694], [58, -694], [66, -290]]) + frota * 5;
      g.manoI = 'movil';
      g.manoD = k < 30 ? 'puño' : k < 44 ? 'abierta' : 'puño';
      g.ojos = k < 6 ? '' : k < 44 ? 'cerrados' : k < 58 ? 'guiño' : '';
      g.pK = k < 6 ? kf(k, [[0, 0], [6, 0.5]]) : kf(k, [[44, 0.55], [66, 0.5], [76, 0]]);
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [8, 1], [40, 1], [48, 0]]);
      g.cejas = 0.9;
      g.boca = k < 6 ? '' : k < 40 ? 'bostezo' : k < 72 ? 'plana' : '';
      g.abre = kf(k, [[6, 0.1], [16, 1, 'o'], [30, 1], [40, 0.2]]);
      g.lagrima = kf(k, [[22, 0], [30, 1], [58, 1], [64, 0]]);
      g.zzz = kf(k, [[40, 0], [46, 1], [70, 1], [78, 0]]);
      g.flequillo = kf(k, [[44, 0], [50, 0.8], [66, 0.8], [74, 0]]);
      break;
    }
    case 'agobio': {
      // se asusta (0-8), le llueven notificaciones que le dan vueltas a la cabeza y el móvil no para de vibrar: manos
      // a la cabeza (8-44), SACUDIDA (44-56) con el pelo de punta, resopla aliviado (56-84)
      const tension = kf(k, [[0, 0], [8, 1], [42, 1], [45, 0]]);
      const sac = k >= 44 && k < 57 ? Math.sin((k - 44) * 1.5) * (1 - (k - 44) / 13) : 0;
      g.bI = kf(k, [[0, 0], [8, 1], [60, 1], [70, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, -114], [8, -100], [44, -100], [48, -210], [56, -210], [64, -114]]);
      g.iY = kf(k, [[0, -290], [8, -760], [44, -760], [48, -440], [56, -440], [64, -290]]);
      g.dX = -g.iX;
      g.dY = g.iY;
      g.manoI = 'movil';
      g.manoD = 'abierta';
      g.vibraM = tension;
      g.cab = Math.sin(k * 1.9) * 4 * tension + sac * 18;
      g.rot = sac * 6;
      g.agacha = 16 * tension;
      g.hunde = 12 * tension;
      g.estira = -0.03 * tension + kf(k, [[56, 0], [60, 0.05], [64, 0]]);
      g.viento = sac * 50;
      g.eriza = kf(k, [[44, 0], [50, 1.2, 'o'], [64, 1], [74, 0]]);
      g.ojos = k < 8 ? 'sorpresa' : k < 44 ? 'espiral' : k < 56 ? 'apretados' : k < 64 ? 'cerrados' : '';
      g.boca = k < 8 ? 'o' : k < 44 ? 'tiembla' : k < 56 ? 'dientes' : k < 64 ? 'o' : k < 78 ? 'sonrisa' : '';
      g.cK = kf(k, [[0, 0], [6, 1], [60, 1], [68, 0]]);
      g.cejas = k < 44 ? 1 : k < 56 ? -0.6 : 0.4;
      g.ceno = k < 44 ? -0.8 : 0;
      g.sudor = kf(k, [[4, 0], [10, 1], [60, 1], [68, 0]]);
      g.gotas = kf(k, [[10, 0], [14, 1], [54, 1], [58, 0]]);
      g.humo = kf(k, [[12, 0], [18, 1], [42, 1], [48, 0]]);
      g.notis = kf(k, [[4, 0], [12, 1], [44, 1], [52, 0]]);
      g.lineas = kf(k, [[43, 0], [45, 1], [54, 1], [57, 0]]);
      g.resopla = tramo(k, 57, 74);
      break;
    }
    case 'vibra': {
      // el móvil le vibra en la mano, ¡BZZZ! (3-10); RESPINGO (10-24): salta, pelo de punta y el móvil sale volando
      // dando vueltas (11-34); lo caza a dos manos contra el pecho y hace malabares (34-42); lo mira: cinco llamadas
      // perdidas de su madre (44-66)
      const vuela = k >= 11 && k < 34;
      g.vibraM = vuela ? 1 : kf(k, [[3, 0], [5, 1], [10, 1], [11, 0]]);
      g.movil = vuela ? 1 : 0;
      g.mvX = kf(k, [[11, -130], [22, -40], [34, -16]]);
      g.mvY = k < 22 ? kf(k, [[11, -330], [22, -1010, 'o']]) : kf(k, [[22, -1010], [34, -500, 'i']]);
      g.mvR = kf(k, [[11, 0], [34, -720]]);
      g.agacha = kf(k, [[5, 0], [9, 18], [11, 0]]) + kf(k, [[22, 0], [25, 26, 'o'], [31, 0]]);
      g.salto = kf(k, [[10, 0], [16, 84, 'o'], [24, 0, 'i'], [27, 10, 'o'], [30, 0, 'i']]);
      g.estira = kf(k, [[8, -0.05], [13, 0.14, 'o'], [20, 0.03], [24, -0.12], [28, 0.03], [32, 0]]);
      g.eriza = kf(k, [[10, 0], [13, 1.3, 'o'], [30, 0.8], [42, 0]]);
      g.flequillo = kf(k, [[10, 0], [13, -1, 'o'], [24, -0.3], [30, 0]]);
      g.viento = Math.sin(k * 0.9) * 26 * kf(k, [[10, 0], [13, 1], [27, 1], [31, 0]]);
      const aspas = kf(k, [[10, 0], [13, 1], [27, 1], [31, 0]]);
      const w = (k - 11) * 0.8;
      const pecho = kf(k, [[29, 0], [34, 1, 'o'], [64, 1], [70, 0]]);
      const malabar = Math.sin((k - 34) * 1.6) * 16 * ventana(k, 34, 43);
      g.bI = kf(k, [[9, 0], [12, 1], [66, 1], [72, 0]]);
      g.bD = g.bI;
      g.iX = mix(mix(-114, -170 + Math.cos(w) * 110, aspas), -50, pecho) + malabar;
      g.iY = mix(mix(-290, -600 + Math.sin(w) * 110, aspas), -480, pecho) - Math.abs(malabar);
      g.dX = mix(mix(114, 170 + Math.cos(w + Math.PI) * 110, aspas), 34, pecho) + malabar;
      g.dY = mix(mix(-290, -600 + Math.sin(w + Math.PI) * 110, aspas), -450, pecho);
      g.manoI = vuela ? 'abierta' : 'movil';
      g.manoD = 'abierta';
      g.lineas = aspas * 0.7;
      g.mK = kf(k, [[0, 0], [4, 1], [66, 1], [72, 0]]);
      g.mX = vuela ? cl((g.mvX + 40) / 120, -1, 1) : k < 11 ? -0.65 : -0.4;
      g.mY = vuela ? cl((g.mvY + 700) / 250, -1, 1) : 0.9;
      g.cK = kf(k, [[2, 0], [5, 1], [64, 1], [70, 0]]);
      g.cejas = k < 40 ? 1.2 : k < 46 ? 0.6 : 0.9;
      g.ceno = k >= 46 ? -0.8 : -0.3;
      g.ojos = k < 4 ? '' : k < 10 ? 'sorpresa' : k < 34 ? 'sorpresa' : k < 40 ? 'cerrados' : '';
      g.boca = k < 4 ? '' : k < 10 ? 'o' : k < 30 ? 'grande' : k < 40 ? 'tiembla' : k < 46 ? 'o' : k < 66 ? 'mueca' : '';
      g.abre = 1;
      g.sudor = kf(k, [[44, 0], [50, 0.9], [62, 0.9], [68, 0]]);
      g.resopla = tramo(k, 36, 48);
      g.luzMovil = kf(k, [[42, 0], [46, 1], [64, 1], [68, 0]]);
      g.bocadillo = 'Mamá (5)';
      g.bocT = tramo(k, 44, 68);
      g.rubor = kf(k, [[48, 0], [54, 0.5], [64, 0.5], [70, 0]]);
      g.rotulo = '¡BZZZ!';
      g.rotT = tramo(k, 3, 30);
      g.rotX = -250;
      g.rotY = -880;
      g.rotTam = 60;
      g.rotC = '#59e1ff';
      break;
    }
    case 'morritos': {
      // levanta el móvil para un selfie (0-8), busca el ángulo (8-38), ¡MORRITOS! con la V junto a la cara y ¡FLASH!
      // (40-62); la foto le aparece al lado (62-78), se ríe de sí mismo y la descarta de un manotazo (76-88)
      g.bI = kf(k, [[0, 0], [8, 1], [80, 1], [90, 0]]);
      g.iX = kf(k, [[0, -114], [8, -200], [24, -170], [36, -210], [62, -200], [70, -80], [80, -80], [90, -114]]);
      g.iY = kf(k, [[0, -290], [8, -790], [24, -760], [36, -800], [62, -790], [70, -470], [80, -470], [90, -290]]);
      g.manoI = k >= 4 && k < 64 ? 'selfie' : 'movil';
      g.cab = kf(k, [[0, 0], [8, -6], [16, 6], [26, -8], [36, -4], [42, -13], [62, -13], [70, 3], [82, 3], [90, 0]]);
      g.rot = kf(k, [[0, 0], [8, -3], [40, -3], [44, -5], [62, -5], [70, 0]]);
      g.mK = kf(k, [[0, 0], [6, 1], [84, 1], [90, 0]]);
      g.mX = k < 64 ? -0.75 : 0.85;
      g.mY = k < 64 ? -0.7 : -0.35;
      g.cK = kf(k, [[0, 0], [6, 1], [84, 1], [90, 0]]);
      g.cejas = k < 40 ? 0.4 : k < 62 ? 0.7 : 0.6;
      g.asim = k >= 40 && k < 62 ? 1.6 : 0;
      g.pK = kf(k, [[38, 0], [42, 1], [60, 1], [64, 0]]);
      g.parpado = 0.45;
      g.boca = k < 10 ? 'sonrisa' : k < 24 ? 'ladina' : k < 32 ? 'sonrisa' : k < 40 ? 'ladina' : k < 62 ? 'morritos' : k < 66 ? 'o' : k < 80 ? 'risa' : k < 88 ? 'sonrisa' : '';
      g.ojos = k >= 64 && k < 80 ? 'feliz' : '';
      g.bD = kf(k, [[36, 0], [42, 1], [60, 1], [66, 0], [72, 0], [76, 1], [86, 1], [90, 0]]);
      g.dX = k < 68 ? 128 : kf(k, [[68, 114], [76, 220], [80, 340], [86, 210]]);
      g.dY = k < 68 ? -660 : kf(k, [[68, -290], [76, -690], [80, -620], [86, -500]]);
      g.manoD = k < 68 ? 'paz' : 'abierta';
      g.flash = tramo(k, 50, 60);
      g.chispas = tramo(k, 51, 64);
      g.chX = -200;
      g.chY = -900;
      g.luzMovil = kf(k, [[6, 0], [10, 0.7], [60, 0.7], [64, 0]]);
      g.foto = k < 62 ? 0 : k < 80 ? lin(k, 62, 68) : 1 - lin(k, 82, 88);
      g.fotoX = k < 78 ? 250 : kf(k, [[78, 250], [88, 600, 'i']]);
      g.fotoY = k < 78 ? -720 : kf(k, [[78, -720], [88, -900, 'i']]);
      g.fotoR = k < 78 ? 8 : kf(k, [[78, 8], [88, 70]]);
      g.salto = kf(k, [[64, 0], [67, 10, 'o'], [70, 0, 'i'], [72, 8, 'o'], [75, 0, 'i']]);
      g.rubor = kf(k, [[40, 0], [46, 0.3], [62, 0.3], [66, 0.7], [80, 0.7], [88, 0]]);
      break;
    }
    case 'graba': {
      // saca el móvil en horizontal a dos manos (0-6) y ¡REC!: agachado, siguiendo la acción de un lado a otro con la
      // lengua fuera (8-56); lo mira (56-64) y las visitas se disparan: ¡VIRAL! con el puño y corazones (62-92)
      g.kg = k;
      g.graba = kf(k, [[0, 0], [6, 1, 'o'], [58, 1], [62, 0]]);
      g.rec = kf(k, [[6, 0], [12, 1, 'o'], [54, 1], [60, 0]]);
      const sigue = Math.sin((k - 12) * 0.16) * kf(k, [[12, 0], [18, 1], [50, 1], [56, 0]]);
      const cxp = -150 + sigue * 30;
      const cyp = -560;
      g.bI = kf(k, [[0, 0], [6, 1], [86, 1], [94, 0]]);
      g.bD = g.bI;
      g.iX = k < 60 ? cxp - 44 : kf(k, [[60, -100], [64, -70], [86, -70], [94, -114]]);
      g.iY = k < 60 ? cyp : kf(k, [[60, -540], [64, -490], [86, -490], [94, -290]]);
      g.dX = k < 60 ? cxp + 44 : kf(k, [[60, 40], [66, 160], [86, 160], [94, 114]]);
      g.dY = k < 60 ? cyp : kf(k, [[60, -520], [66, -720], [70, -480, 'o'], [74, -720], [78, -480, 'o'], [86, -480], [94, -290]]);
      g.manoI = k < 60 ? 'puño' : 'movil';
      g.manoD = 'puño';
      g.agacha = kf(k, [[6, 0], [12, 38, 'o'], [50, 38], [58, 0]]);
      g.dx = sigue * 26;
      g.rot = -sigue * 5 + kf(k, [[66, 0], [70, -3], [86, -3], [90, 0]]);
      g.cab = sigue * 6 - 4 * kf(k, [[10, 0], [14, 1], [52, 1], [58, 0]]);
      g.pieIx = kf(k, [[6, 0], [12, -34], [52, -34], [58, 0]]);
      g.pieDx = kf(k, [[6, 0], [12, 34], [52, 34], [58, 0]]);
      g.mK = kf(k, [[0, 0], [6, 1], [88, 1], [94, 0]]);
      g.mX = k < 58 ? -0.9 + sigue * 0.1 : -0.4;
      g.mY = k < 58 ? 0.15 : 0.85;
      g.cK = kf(k, [[0, 0], [6, 1], [88, 1], [94, 0]]);
      g.ceno = k < 56 ? 0.45 : 0;
      g.cejas = k < 56 ? -0.1 : 1;
      g.pK = k < 56 ? kf(k, [[6, 0], [10, 1]]) : 0;
      g.parpado = 0.35;
      g.boca = k < 8 ? 'o' : k < 56 ? 'lengua' : k < 62 ? 'o' : k < 64 ? 'grande' : k < 88 ? 'risa' : '';
      g.abre = 0.8;
      g.ojos = k >= 56 && k < 64 ? 'sorpresa' : k >= 64 && k < 86 ? 'feliz' : '';
      g.luzMovil = kf(k, [[2, 0], [8, 0.8], [86, 0.8], [92, 0]]);
      g.views = lin(k, 60, 76);
      g.vistas = kf(k, [[58, 0], [62, 1], [86, 1], [92, 0]]);
      g.corazones = kf(k, [[64, 0], [68, 1], [86, 1], [92, 0]]);
      g.salto = kf(k, [[64, 0], [68, 30, 'o'], [73, 0, 'i']]);
      g.chispas = tramo(k, 66, 80);
      g.chX = 170;
      g.chY = -760;
      g.rotulo = '¡VIRAL!';
      g.rotT = tramo(k, 66, 92);
      g.rotX = 10;
      g.rotY = -980;
      g.rotTam = 74;
      g.rotC = '#ff5c9a';
      break;
    }
    case 'capucha': {
      // algo le da vergüenza (0-8); se sube la capucha de golpe (8-16) y tira de los cordones hasta que solo se le ven
      // los ojos y la nariz (18-28); se bambolea colorado (28-48); ¡POP!, la suelta (48-54), se la baja (54-62),
      // sacude la cabeza y se recoloca el flequillo (62-84)
      g.capu = kf(k, [[8, 0], [15, 1, 'o'], [54, 1], [62, 0]]);
      g.cierra = kf(k, [[18, 0], [26, 0.9, 'o'], [30, 0.84], [48, 0.86], [51, -0.12, 'o'], [55, 0]]);
      const bambo = kf(k, [[28, 0], [31, 1], [45, 1], [48, 0]]);
      g.bI = kf(k, [[4, 0], [8, 1], [60, 1], [66, 0]]);
      g.bD = kf(k, [[4, 0], [8, 1], [80, 1], [86, 0]]);
      g.iX = kf(k, [[0, -114], [8, -112], [14, -104], [18, -36], [26, -32], [48, -32], [51, -170], [54, -120], [58, -96], [62, -96], [66, -114]]);
      g.iY = kf(k, [[0, -290], [8, -800], [14, -820], [18, -560], [26, -420], [48, -430], [51, -500], [54, -760], [58, -820], [62, -700], [66, -290]]);
      g.dX = kf(k, [[0, 114], [8, 112], [14, 104], [18, 36], [26, 32], [48, 32], [51, 170], [54, 120], [58, 96], [62, 96], [66, 64], [70, 64], [76, -16], [80, 90], [86, 114]]);
      g.dY = kf(k, [[0, -290], [8, -800], [14, -820], [18, -560], [26, -420], [48, -430], [51, -500], [54, -760], [58, -820], [62, -700], [66, -800], [70, -800], [76, -806], [80, -560], [86, -290]]);
      g.manoI = 'movil';
      g.manoD = k >= 16 && k < 49 ? 'puño' : 'abierta';
      g.rot = Math.sin((k - 28) * 0.5) * 6 * bambo;
      g.dx = Math.sin((k - 28) * 0.5) * 12 * bambo;
      g.salto = kf(k, [[18, 0], [22, 8, 'o'], [26, 0]]) + kf(k, [[48, 0], [51, 24, 'o'], [56, 0, 'i']]);
      g.estira = kf(k, [[18, 0], [24, -0.06], [28, 0.02], [30, 0]]) + kf(k, [[48, 0], [51, 0.08], [55, 0]]);
      g.hunde = 14 * kf(k, [[20, 0], [26, 1], [46, 1], [50, 0]]);
      g.cab = Math.sin((k - 62) * 1.5) * 12 * ventana(k, 62, 70) + Math.sin((k - 28) * 0.5) * 4 * bambo;
      g.mK = kf(k, [[0, 0], [4, 1], [60, 1], [66, 0]]);
      g.mX = k < 28 ? -0.7 : k < 48 ? Math.sin((k - 28) * 0.32) * 0.9 : 0.2;
      g.mY = k < 28 ? 0.5 : 0.25;
      g.cK = kf(k, [[0, 0], [4, 1], [78, 1], [84, 0]]);
      g.cejas = k < 48 ? 0.8 : k < 62 ? 1 : 0.3;
      g.ceno = k < 48 ? -0.7 : 0;
      g.boca = k < 48 ? 'tiembla' : k < 54 ? 'o' : k < 80 ? 'ladina' : '';
      g.rubor = kf(k, [[0, 0], [6, 1], [48, 1], [62, 0.45], [78, 0.45], [84, 0]]);
      g.sudor = kf(k, [[30, 0], [34, 0.7], [46, 0.7], [50, 0]]);
      g.eriza = kf(k, [[54, 0], [58, 1, 'o'], [66, 0.6], [72, 0]]);
      g.flequillo = kf(k, [[58, 0], [62, 1], [72, 1], [77, -0.3], [81, 0]]);
      g.chispas = tramo(k, 48, 60);
      g.chX = 0;
      g.chY = -860;
      g.rotulo = '¡POP!';
      g.rotT = tramo(k, 48, 66);
      g.rotX = 210;
      g.rotY = -880;
      g.rotTam = 58;
      g.rotC = '#ffd23f';
      break;
    }
  }
  return g;
};

// ─────────────────────────── micro-manías (cada 4-7 s, a destiempo según la semilla) ───────────────────────────

type Mania = 'flequillo' | 'mira' | 'cordon' | 'auricular' | '';
const MANIAS: Mania[] = ['flequillo', 'mira', 'cordon', 'auricular'];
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

/** Lo que la escena deja tocar a una manía: la mano derecha (libre y en reposo), el móvil (en la mano y callado),
 *  los auriculares (puestos, sin capucha) y la cabeza (quieto). Ninguna toca la cara (boca, cejas, párpados). */
type Permiso = {manoD: boolean; movil: boolean; cascos: boolean; quieto: boolean};

/** La manía `tipo` cuando lleva k fotogramas. Si lo que usa está ocupado, se cambia por otra. */
const maniaEn = (tipo: Mania, k: number, ok: Permiso): GL => {
  const g: GL = {...G0};
  if (k < 0 || k > DUR_MANIA || !tipo) return g;
  let t: Mania = tipo;
  if (t === 'auricular' && !(ok.manoD && ok.cascos)) t = 'cordon';
  if (t === 'cordon' && !ok.manoD) t = 'mira';
  if (t === 'mira' && !ok.movil) t = 'flequillo';
  if (t === 'flequillo' && !ok.quieto) t = '';
  switch (t) {
    case 'flequillo': {
      // se le cae el flequillo sobre el ojo y se lo aparta de un golpe de cabeza
      g.flequillo = kf(k, [[0, 0], [8, 1, 'o'], [16, 1], [22, -0.5, 'o'], [30, 0.1], [38, 0]]);
      g.cab = kf(k, [[14, 0], [18, -5], [22, 10, 'o'], [30, -2], [38, 0]]);
      g.viento = kf(k, [[16, 0], [22, -45, 'o'], [30, 14], [38, 0]]);
      break;
    }
    case 'mira': {
      // echa un vistazo rápido al móvil: se le enciende la pantalla
      const v = kf(k, [[2, 0], [8, 1], [34, 1], [42, 0]]);
      g.mK = v;
      g.mX = -0.6;
      g.mY = 1;
      g.cab = 5 * v;
      g.luzMovil = ventana(k, 6, 40) * 0.8;
      break;
    }
    case 'cordon': {
      // juguetea con el cordón de la sudadera
      g.bD = kf(k, [[0, 0], [10, 1], [36, 1], [46, 0]]);
      g.dX = 24;
      g.dY = kf(k, [[0, -290], [10, -440], [16, -400], [20, -440], [26, -400], [30, -440]]);
      g.manoD = 'cordon';
      g.mK = ventana(k, 4, 42);
      g.mX = 0.15;
      g.mY = 0.8;
      break;
    }
    case 'auricular': {
      // se toca el auricular, parpadea la lucecita y cabecea al ritmo
      g.bD = kf(k, [[0, 0], [10, 1], [32, 1], [42, 0]]);
      g.dX = 112;
      g.dY = -668;
      g.manoD = 'dedo';
      g.led = ventana(k, 10, 36);
      g.cab = kf(k, [[10, 0], [14, -5], [18, 0], [22, -5], [26, 0], [30, -5], [34, 0]]);
      g.notas = ventana(k, 12, 44) * 0.6;
      break;
    }
  }
  return g;
};

// ─────────────────────────── la cabeza (coordenadas de la cara: centro en 0, 0; cuello en 0, 86) ───────────────────────────

const CUELLO_C = 86;
const CARA_D = 'M 0 -100 C 54 -100 86 -64 86 -10 C 86 38 66 80 26 96 Q 0 106 -26 96 C -66 80 -86 38 -86 -10 C -86 -64 -54 -100 0 -100 Z';
/** Mechones de punta de la coronilla: [raíz x, raíz y, panza x, panza y, punta x, punta y, ancho, peso de la inercia]. */
const PINCHOS: number[][] = [
  [-74, -84, -98, -104, -114, -98, 30, 0.7],
  [-56, -104, -70, -134, -88, -146, 36, 0.9],
  [-28, -114, -34, -146, -42, -158, 38, 1],
  [2, -118, 6, -150, 12, -160, 38, 1],
  [32, -114, 46, -142, 64, -150, 36, 0.95],
  [58, -100, 82, -118, 100, -112, 32, 0.8],
  [76, -76, 100, -86, 112, -70, 26, 0.6],
];
/** Pecas: mejillas y puente de la nariz. */
const PECAS: number[][] = [[-52, 18], [-42, 26], [-60, 30], [-34, 18], [-48, 36], [-24, 28], [52, 18], [42, 26], [60, 30], [34, 18], [48, 36], [24, 28], [-10, 8], [8, 10]];

// ─────────────────────────── el personaje ───────────────────────────

export const Personaje: React.FC<PropsPersonaje> = (props) => {
  const f = useCurrentFrame();
  const semilla = props.semilla ?? 'nico';
  const sid = semilla.replace(/[^a-zA-Z0-9_-]/g, '_');
  const id = (n: string) => `nico-${n}-${sid}`;

  // claves genéricas → claves de su pose (llevando el estado acumulado, como RigPersona)
  const base: PoseP = {...POSE_P, ...props.base};
  const claves = [...(props.claves ?? [])].sort((a, b) => a.t - b.t);
  let estado = base;
  const cs: Clave[] = claves.map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: aNico(estado)};
  });
  const b0: Pose = {...POSE_BASE, ...aNico(base)};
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
    const quieto = x.anda < 0.1 && x.teclea < 0.05 && x.rasca < 0.05 && x.ondea < 0.05 && x.salto < 4;
    return {
      quieto,
      manoD: quieto && !x.sentado && x.manoDer === 'abierta' && Math.abs(x.mDx - 114) < 30 && Math.abs(x.mDy + 290) < 40,
      movil: x.manoIzq === 'movil' && x.habla <= 0.05,
      cascos: x.cascos && x.capucha < 0.3,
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
  const esp = q.voltea ? -1 : 1;
  const sE = s * K; // px de pantalla por px del dibujo

  // ── inercia del pelo, los cordones y la mochila: muelle amortiguado con lo que hizo el cuerpo ──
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
  const P: Pose = {
    ...q,
    mIx: mix(q.mIx, G.iX, G.bI), mIy: mix(q.mIy, G.iY, G.bI), mDx: mix(q.mDx, G.dX, G.bD), mDy: mix(q.mDy, G.dY, G.bD),
    manoIzq: G.manoI && G.bI > 0.3 ? G.manoI : q.manoIzq,
    manoDer: G.manoD && G.bD > 0.3 ? G.manoD : q.manoDer,
    ondea: q.ondea * (1 - G.bD), teclea: q.teclea * (1 - G.bI), rasca: q.rasca * (1 - G.bD),
    miraX: mix(q.miraX + (Math.abs(q.miraX) < 0.05 ? q.emx : 0), G.mX, G.mK),
    miraY: mix(q.miraY + (Math.abs(q.miraY) < 0.05 ? q.emy : 0), G.mY, G.mK),
    cejas: mix(q.cejas, G.cejas, G.cK), ceno: mix(q.ceno, G.ceno, G.cK), asim: mix(q.asim, G.asim, G.cK),
    parpado: mix(q.parpado, G.parpado, G.pK),
    ojos: G.ojos || q.ojos, boca: G.boca || q.boca,
    rubor: Math.max(q.rubor, G.rubor), sudor: Math.max(q.sudor, G.sudor),
    cabeza: q.cabeza + G.cab, inclina: q.inclina + G.rot,
  };
  const hablando = P.habla > 0.05 && q.bocaFija < 0.5 && !G.boca;
  const bocaA = bocaHabla(f, P.habla, semilla);
  const capuT = cl(Math.max(P.capucha, G.capu));
  const cierraT = G.cierra;

  // ── vida propia y medidas del fotograma (px del dibujo) ──
  const fa = f / 4.2 + r * 6;
  const alzaI = Math.max(0, Math.sin(fa)) * 46 * P.anda;
  const alzaD = Math.max(0, Math.sin(fa + Math.PI)) * 46 * P.anda;
  const bote = Math.abs(Math.sin(fa)) * 10 * P.anda - G.agacha;
  const ritmo = P.musica > 0.02 ? Math.abs(Math.sin(f / 7.5)) * 6 * P.musica : 0;
  const nod = P.asiente * Math.sin(f / 3.6) * 6 + ritmo;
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
  const hem = hipY + 44;
  const cuello = -584 + dyT - hombro * 0.8 + nod + hunde + G.cabY + P.encorva * 6;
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

  // ¿lleva el móvil en la mano? (si va sin móvil, asoma del bolsillo canguro)
  const enMano = (m: Mano) => m === 'movil' || m === 'selfie';
  const enBolsillo = P.sinMovil && !(enMano(P.manoDer) || enMano(P.manoIzq) || G.movil > 0.5 || G.graba > 0.3 || P.boca === 'muerde') && !P.sentado;
  const luzCara = Math.max(G.luzMovil, P.manoIzq === 'movil' ? P.teclea * 0.75 : 0);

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
    if (mano === 'movil') {
      ty += Math.sin(f * 1.3) * 2 * P.teclea;
      if (G.vibraM > 0.01) {
        tx += Math.sin(f * 3.1) * 4 * G.vibraM;
        ty += Math.cos(f * 3.7) * 3 * G.vibraM;
      }
    }
    const sx = lado * 96;
    const s0 = -522 + dyT - hombro + hunde;
    const {ex, ey, hx, hy} = ik(sx, s0, tx, ty, 130, 124, lado);
    const ang = Math.atan2(hy - ey, hx - ex);
    const mu = [hx - Math.cos(ang) * 18, hy - Math.sin(ang) * 18];
    return {sx, s0, ex, ey, hx, hy, ang, mu, mano, lado};
  };
  const brazos = [brazo(-1), brazo(1)];
  /** El móvil en horizontal de «graba»: entre las dos manos. */
  const grabaC = [(brazos[0].hx + brazos[1].hx) / 2, (brazos[0].hy + brazos[1].hy) / 2 - 6];
  // el gag en curso
  const gk = gagHasta(f);
  const gDef = FICHA.gags?.[gk.ng];
  const enGag = (n: string) => gk.ng === n && !!gDef && gk.k >= 0 && gk.k <= gDef.dur;

  /** Motas del jaspeado a lo largo de un tramo del brazo. */
  const motasTramo = (x0: number, y0: number, x1: number, y1: number, clave: string) => {
    const L = Math.hypot(x1 - x0, y1 - y0) || 1;
    const nx = -(y1 - y0) / L;
    const ny = (x1 - x0) / L;
    return [0.2, 0.45, 0.7, 0.9].map((t, i) => {
      const o = (i % 2 ? 1 : -1) * (6 + (i % 3) * 4);
      return <circle key={`${clave}${i}`} cx={r1(x0 + (x1 - x0) * t + nx * o)} cy={r1(y0 + (y1 - y0) * t + ny * o)} r={2.6} fill={i % 2 ? GRIS_C : GRIS_S} opacity={0.6} />;
    });
  };

  const brazoSvg = (b: Brazo) => {
    // la manga larga llega hasta el puño de canalé (78 % del antebrazo); de ahí asoma la muñeca
    const cu = [b.ex + (b.mu[0] - b.ex) * 0.8, b.ey + (b.mu[1] - b.ey) * 0.8];
    const L = Math.hypot(b.mu[0] - b.ex, b.mu[1] - b.ey) || 1;
    const ux0 = (b.mu[0] - b.ex) / L;
    const uy0 = (b.mu[1] - b.ey) / L;
    const c0 = [cu[0] - ux0 * 16, cu[1] - uy0 * 16];
    const d = `M ${r1(b.sx)} ${r1(b.s0)} L ${r1(b.ex)} ${r1(b.ey)} L ${r1(c0[0])} ${r1(c0[1])}`;
    return (
      <g key={`brazo${b.lado}`}>
        <path d={`M ${r1(cu[0])} ${r1(cu[1])} L ${r1(b.mu[0])} ${r1(b.mu[1])}`} stroke={PIEL} strokeWidth={30} strokeLinecap="round" />
        <path d={d} stroke={GRIS_S} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 6)" />
        <path d={d} stroke={GRIS} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* el puño de canalé */}
        <path d={`M ${r1(c0[0])} ${r1(c0[1])} L ${r1(cu[0])} ${r1(cu[1])}`} stroke={GRIS_R} strokeWidth={44} strokeLinecap="round" />
        {[-12, 0, 12].map((o) => (
          <path key={`canale${b.lado}${o}`} d={`M ${r1(c0[0] - uy0 * o)} ${r1(c0[1] + ux0 * o)} L ${r1(cu[0] - uy0 * o)} ${r1(cu[1] + ux0 * o)}`} stroke={GRIS_S} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
        ))}
        {motasTramo(b.sx, b.s0, b.ex, b.ey, `motaB${b.lado}`)}
        {motasTramo(b.ex, b.ey, c0[0], c0[1], `motaA${b.lado}`)}
        <path d={`M ${r1(b.sx - b.lado * 14)} ${r1(b.s0 - 10)} Q ${r1((b.sx + b.ex) / 2 - b.lado * 22)} ${r1((b.s0 + b.ey) / 2)} ${r1(b.ex - b.lado * 16)} ${r1(b.ey - 4)}`} stroke="rgba(255,255,255,.3)" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** El móvil de frente (pantalla) o por detrás (funda turquesa, cámara y una pegatina). */
  const movilSvg = (x: number, y: number, ang: number, detras: boolean, clave: string, sc = 1) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)}) scale(${sc})`}>
      <rect x={-29} y={-46} width={58} height={100} rx={14} fill={FUNDA_S} />
      <rect x={-29} y={-50} width={58} height={100} rx={14} fill={FUNDA} />
      {detras ? (
        <g>
          <rect x={-21} y={-42} width={26} height={26} rx={8} fill={TINTA} />
          <circle cx={-14} cy={-35} r={5} fill="#59e1ff" />
          <circle cx={-14} cy={-23} r={4} fill="#3a2a6a" />
          <circle cx={-2} cy={-35} r={3} fill="#fff6c8" />
          {/* la pegatina: una carita sonriente */}
          <circle cx={4} cy={12} r={13} fill="#ffd23f" />
          <circle cx={0} cy={9} r={2} fill={TINTA} />
          <circle cx={8} cy={9} r={2} fill={TINTA} />
          <path d="M -2 15 Q 4 21 10 15" stroke={TINTA} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <path d="M -22 -8 Q -24 20 -18 42" stroke="rgba(255,255,255,.35)" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <rect x={-23} y={-43} width={46} height={88} rx={9} fill={PANTALLA} />
          <rect x={-17} y={-35} width={28} height={11} rx={5.5} fill="#ff7ac6" />
          <rect x={-6} y={-18} width={25} height={11} rx={5.5} fill="#59e1ff" />
          <rect x={-17} y={-1} width={22} height={11} rx={5.5} fill="#ff7ac6" />
          <path d="M -18 -38 Q -10 -44 2 -44" stroke="rgba(255,255,255,.55)" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
  /** Rayitas de vibración alrededor de un móvil. */
  const zumbido = (x: number, y: number, v: number, clave: string) =>
    v > 0.05 && (
      <g key={clave} opacity={r1(cl(v) * 100) / 100}>
        {[-1, 1].map((l) => (
          <path key={`${clave}${l}`} d={`M ${r1(x + l * 40)} ${r1(y - 30)} Q ${r1(x + l * 48)} ${r1(y - 8)} ${r1(x + l * 40)} ${r1(y + 14)} M ${r1(x + l * 52)} ${r1(y - 40)} Q ${r1(x + l * 62)} ${r1(y - 8)} ${r1(x + l * 52)} ${r1(y + 24)}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
        ))}
      </g>
    );

  const manoSvg = (b: Brazo) => {
    const {hx, hy: y, lado, mano} = b;
    const puno = (
      <g>
        <circle cx={r1(hx)} cy={r1(y + 4)} r={22} fill={PIEL_S} />
        <circle cx={r1(hx)} cy={r1(y)} r={21} fill={PIEL} />
        <path d={`M ${r1(hx - 10)} ${r1(y - 7)} Q ${r1(hx)} ${r1(y - 12)} ${r1(hx + 10)} ${r1(y - 7)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <circle cx={r1(hx - 7)} cy={r1(y - 8)} r={4} fill="rgba(255,255,255,.35)" />
      </g>
    );
    const dedo = (dx: number, rot: number, largo: number, clave: string) => (
      <rect key={clave} x={r1(hx + dx - 6.5)} y={r1(y - 14 - largo)} width={13} height={largo + 6} rx={6.5} fill={PIEL} transform={`rotate(${rot} ${r1(hx + dx)} ${r1(y - 12)})`} />
    );
    switch (mano) {
      case 'pulgar':
        return (
          <g key={`mano${lado}`}>
            {puno}
            <rect x={r1(hx - 8 - lado * 4)} y={r1(y - 52)} width={16} height={38} rx={8} fill={PIEL} />
            <rect x={r1(hx - 8 - lado * 4)} y={r1(y - 52)} width={16} height={11} rx={5.5} fill="rgba(255,255,255,.3)" />
          </g>
        );
      case 'dedo':
        return (
          <g key={`mano${lado}`}>
            {puno}
            {dedo(0, 0, 40, 'dedoU')}
          </g>
        );
      case 'paz':
        return (
          <g key={`mano${lado}`}>
            {puno}
            {dedo(-5, -13, 40, 'dedoV1')}
            {dedo(5, 13, 40, 'dedoV2')}
          </g>
        );
      case 'pistola':
        // pistolita: índice hacia fuera y pulgar arriba
        return (
          <g key={`mano${lado}`}>
            {puno}
            <rect x={r1(lado > 0 ? hx + 8 : hx - 52)} y={r1(y - 14)} width={44} height={13} rx={6.5} fill={PIEL} />
            <rect x={r1(hx - 6 - lado * 6)} y={r1(y - 46)} width={13} height={30} rx={6.5} fill={PIEL} />
            <rect x={r1(lado > 0 ? hx + 30 : hx - 52)} y={r1(y - 14)} width={20} height={5} rx={2.5} fill="rgba(255,255,255,.35)" />
          </g>
        );
      case 'cordon':
        return (
          <g key={`mano${lado}`}>
            {puno}
            <circle cx={r1(hx - lado * 10)} cy={r1(y + 12)} r={8} fill={PIEL} />
          </g>
        );
      case 'saluda':
        return (
          <g key={`mano${lado}`} transform={`rotate(${r1(Math.sin(f / 2.6) * 12 * P.ondea)} ${r1(hx)} ${r1(y)})`}>
            {[-16, -5, 6, 17].map((dx, i) => (
              <rect key={`saludaD${i}`} x={r1(hx + dx - 6.5)} y={r1(y - 48 + Math.abs(dx) * 0.4)} width={13} height={38} rx={6.5} fill={PIEL} />
            ))}
            <ellipse cx={r1(hx)} cy={r1(y - 2)} rx={24} ry={22} fill={PIEL} />
            <rect x={r1(hx - lado * 28 - 6.5)} y={r1(y - 16)} width={13} height={28} rx={6.5} fill={PIEL} transform={`rotate(${-lado * 40} ${r1(hx - lado * 28)} ${r1(y)})`} />
          </g>
        );
      case 'movil': {
        // se ve por detrás (la pantalla mira hacia él); encendida, deja un halo turquesa
        const luz = Math.max(P.teclea, luzCara);
        const toque = P.teclea > 0.1 && Math.sin(f * 1.3) > 0 ? 4 : 0;
        return (
          <g key={`mano${lado}`}>
            {luz > 0.05 && <circle cx={r1(hx)} cy={r1(y - 26)} r={66} fill="#7ff3ff" opacity={r1(0.16 * luz * 100) / 100} />}
            {movilSvg(hx, y - 26, -6 * lado, true, 'movilMano')}
            {zumbido(hx, y - 26, G.vibraM, 'zumbidoMano')}
            {puno}
            <rect x={r1(hx - 6 - lado * 16)} y={r1(y - 30 - toque)} width={13} height={26} rx={6.5} fill={PIEL} />
          </g>
        );
      }
      case 'selfie':
        return (
          <g key={`mano${lado}`}>
            {movilSvg(hx, y - 44, -10 * lado, true, 'movilSelfie', 1.1)}
            {puno}
          </g>
        );
      case 'helado':
        return (
          <g key={`mano${lado}`}>
            <path d={`M ${r1(hx - 21)} ${r1(y - 38)} L ${r1(hx + 21)} ${r1(y - 38)} L ${r1(hx)} ${r1(y + 16)} Z`} fill="#e3a45a" stroke="#e3a45a" strokeWidth={4} strokeLinejoin="round" />
            <path d={`M ${r1(hx - 13)} ${r1(y - 28)} L ${r1(hx + 7)} ${r1(y - 6)} M ${r1(hx + 13)} ${r1(y - 28)} L ${r1(hx - 7)} ${r1(y - 6)}`} stroke="#c4843e" strokeWidth={3} strokeLinecap="round" />
            <circle cx={r1(hx)} cy={r1(y - 52)} r={23} fill="#8fd0ff" />
            <circle cx={r1(hx - 7)} cy={r1(y - 79)} r={18} fill="#ffe08a" />
            <circle cx={r1(hx - 13)} cy={r1(y - 85)} r={6} fill="rgba(255,255,255,.6)" />
            <circle cx={r1(hx + 11)} cy={r1(y - 38)} r={5} fill="#8fd0ff" />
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
            <ellipse cx={r1(hx)} cy={r1(y + 4)} rx={22} ry={26} fill={PIEL_S} />
            <ellipse cx={r1(hx)} cy={r1(y)} rx={21} ry={25} fill={PIEL} />
            <ellipse cx={r1(hx - lado * 19)} cy={r1(y - 7)} rx={7.5} ry={13} fill={PIEL} transform={`rotate(${lado * 25} ${r1(hx - lado * 19)} ${r1(y - 7)})`} />
            <ellipse cx={r1(hx - 6)} cy={r1(y - 10)} rx={5} ry={7} fill="rgba(255,255,255,.3)" />
          </g>
        );
      default:
        return <g key={`mano${lado}`}>{puno}</g>;
    }
  };

  /** El móvil en horizontal a dos manos (graba): la cámara mira a la escena, con el punto rojo de grabación. */
  const movilGraba = () => {
    if (G.graba < 0.01) return null;
    const rec = G.rec > 0.3 && f % 16 < 10;
    return (
      <g key="movilGraba" transform={`translate(${r1(grabaC[0])} ${r1(grabaC[1])}) rotate(-90) scale(${r1(G.graba * 1.05 * 100) / 100})`}>
        <circle cx={0} cy={0} r={70} fill="#7ff3ff" opacity={0.12} />
        <rect x={-29} y={-46} width={58} height={100} rx={14} fill={FUNDA_S} />
        <rect x={-29} y={-50} width={58} height={100} rx={14} fill={FUNDA} />
        <rect x={-21} y={-42} width={26} height={26} rx={8} fill={TINTA} />
        <circle cx={-14} cy={-35} r={5} fill="#59e1ff" />
        <circle cx={-14} cy={-23} r={4} fill="#3a2a6a" />
        <circle cx={-2} cy={-35} r={3.5} fill={rec ? '#ff4d5e' : '#7a3a52'} />
        {rec && <circle cx={-2} cy={-35} r={9} fill="#ff4d5e" opacity={0.35} />}
        <circle cx={4} cy={12} r={13} fill="#ffd23f" />
        <path d="M -22 -8 Q -24 20 -18 42" stroke="rgba(255,255,255,.35)" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  // ─────────── piernas: chándal azul marino con dos rayas y zapatillas blancas algo sucias ───────────
  const zapatilla = (x: number, y: number, lado: number) => (
    <g transform={`translate(${r1(x)} ${r1(y + 8)}) scale(${lado} 1)`}>
      <path d="M -32 14 Q -36 -18 -4 -21 Q 28 -23 44 2 Q 48 16 36 20 L -28 20 Q -36 20 -32 14 Z" fill={ZAPA_S} transform="translate(0 6)" />
      <path d="M -32 14 Q -36 -18 -4 -21 Q 28 -23 44 2 Q 48 16 36 20 L -28 20 Q -36 20 -32 14 Z" fill={ZAPA} />
      <rect x={-36} y={11} width={86} height={15} rx={7.5} fill={SUELA} />
      <path d="M -30 19 L 44 19" stroke={ZAPA_S} strokeWidth={2.5} strokeLinecap="round" />
      <path d="M -20 4 Q 8 -4 34 6" stroke={MARINO} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M -8 -16 L 6 -9 M 2 -19 L 16 -11 M -16 -12 L -4 -5" stroke="#d9d4ea" strokeWidth={4.5} strokeLinecap="round" />
      {/* algo sucias: manchitas en la puntera y la suela */}
      <ellipse cx={32} cy={13} rx={9} ry={4} fill={MANCHA} opacity={0.5} />
      <circle cx={-22} cy={17} r={4} fill={MANCHA} opacity={0.45} />
      <path d="M 12 -2 q 4 3 9 1" stroke={MANCHA} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5} />
      <circle cx={-14} cy={-8} r={4} fill="rgba(255,255,255,.9)" />
    </g>
  );
  /** Dos rayas blancas por el lado de fuera de la pierna. */
  const rayas = (pts: number[][], lado: number, clave: string) => (
    <g key={clave}>
      {[16, 23].map((o) => (
        <path key={`${clave}${o}`} d={`M ${pts.map((p) => `${r1(p[0] + lado * o)} ${r1(p[1])}`).join(' L ')}`} stroke={RAYA} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
      ))}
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
          <line x1={kx} y1={ky} x2={r1(px)} y2={r1(py)} stroke={MARINO_S} strokeWidth={56} strokeLinecap="round" />
          <line x1={kx - lado * 3} y1={ky} x2={r1(px - lado * 3)} y2={r1(py)} stroke={MARINO} strokeWidth={49} strokeLinecap="round" />
          {rayas([[kx, ky], [px, py - 24]], lado, `rayaS${lado}`)}
          <line x1={r1(px)} y1={r1(py - 22)} x2={r1(px)} y2={r1(py - 10)} stroke={MARINO_S} strokeWidth={52} strokeLinecap="round" />
          <line x1={hx} y1={hipY} x2={kx} y2={ky} stroke={MARINO} strokeWidth={72} strokeLinecap="round" />
          <circle cx={kx + lado * 6} cy={ky - 6} r={12} fill="rgba(255,255,255,.15)" />
          {zapatilla(px, py, lado)}
        </g>
      );
    }
    const alza = (lado < 0 ? alzaI : alzaD) + (lado < 0 ? G.pieI : G.pieD);
    const pieX = lado < 0 ? G.pieIx : G.pieDx;
    const {ex, ey, hx: fxp, hy: fyp} = ik(hx, hipY - bote, lado * 46 + pieX, -30 - alza, 149, 149, lado, 0);
    const ang = Math.atan2(fyp - ey, fxp - ex);
    const c0 = [fxp - Math.cos(ang) * 24, fyp - Math.sin(ang) * 24];
    const c1 = [fxp - Math.cos(ang) * 8, fyp - Math.sin(ang) * 8];
    const d = `M ${hx} ${r1(hipY - bote)} L ${r1(ex)} ${r1(ey)} L ${r1(fxp)} ${r1(fyp)}`;
    return (
      <g key={`pierna${lado}`}>
        <path d={d} stroke={MARINO_S} strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M ${hx + lado * 3} ${r1(hipY - bote)} L ${r1(ex + lado * 3)} ${r1(ey)} L ${r1(fxp + lado * 3)} ${r1(fyp)}`} stroke={MARINO} strokeWidth={51} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {rayas([[hx, hipY - bote + 10], [ex, ey], [c0[0], c0[1] - 6]], lado, `raya${lado}`)}
        <path d={`M ${r1(ex - lado * 8)} ${r1(ey - 30)} L ${r1(ex - lado * 6)} ${r1(ey + 8)}`} stroke={MARINO_C} strokeWidth={14} strokeLinecap="round" opacity={0.6} />
        {/* el tobillo elástico, fruncido */}
        <path d={`M ${r1(c0[0])} ${r1(c0[1])} L ${r1(c1[0])} ${r1(c1[1])}`} stroke={MARINO_S} strokeWidth={46} strokeLinecap="round" />
        {[-10, 0, 10].map((o) => (
          <path key={`frunce${lado}${o}`} d={`M ${r1(c0[0] + o)} ${r1(c0[1] - 2)} L ${r1(c1[0] + o)} ${r1(c1[1] + 2)}`} stroke={MARINO} strokeWidth={3} strokeLinecap="round" />
        ))}
        {zapatilla(fxp, fyp, lado)}
      </g>
    );
  };

  // ─────────── el pelo (coordenadas de la cara) ───────────
  const gradPelo = id('pelo');
  const eriza = G.eriza;
  /** La masa de detrás: corta, redondeada, con la nuca rapada asomando por debajo. */
  const peloAtras = () => {
    const bx = peloX * 0.25;
    const masa = `M -94 6 C -104 -88 -60 -134 0 -136 C 60 -134 104 -88 94 6 C 90 30 80 44 70 50 L -70 50 C -80 44 -90 30 -94 6 Z`;
    return (
      <g key="peloAtras" transform={`translate(${r1(bx)} 0)`}>
        <path d={masa} fill={PELO_O} transform="translate(0 10)" />
        <path d={masa} fill={`url(#${gradPelo})`} />
      </g>
    );
  };

  /** El casquete, las patillas, los pinchos de la coronilla y el flequillo barrido hacia su izquierda. */
  const peloDelante = () => {
    const fl = G.flequillo;
    const tipX = (fl > 0 ? mix(74, 34, fl) : mix(74, 78, -fl)) + peloX * 0.6;
    const tipY = fl > 0 ? mix(-42, 4, fl) : mix(-42, -150, -fl);
    const panzaY = fl > 0 ? mix(-80, -50, fl) : mix(-80, -132, -fl);
    const casquete = 'M -92 -2 C -100 -82 -62 -128 0 -130 C 62 -128 100 -82 92 -2 C 88 -34 82 -54 66 -66 C 30 -74 -30 -74 -66 -66 C -82 -54 -88 -34 -92 -2 Z';
    return (
      <g key="peloDelante">
        {/* sombra del pelo sobre la frente */}
        <path d="M -62 -60 C -30 -68 30 -68 62 -60" stroke={PIEL_S} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55} />
        {/* pinchos (detrás del casquete, con inercia y de punta en los sustos) */}
        {capuT < 0.35 && PINCHOS.map(([x0, y0, cx, cy, x1, y1, w, peso], i) => {
          const ox = peloX * peso * 0.9;
          const oy = peloY * peso * 0.7;
          const dx = x1 - x0;
          const dy = y1 - y0;
          const largo = 1 + eriza * 0.55;
          const ex = x0 + dx * largo + ox - (eriza * x0) * 0.12;
          const ey = y0 + dy * largo + oy - eriza * 26;
          return (
            <g key={`pincho${i}`}>
              <path d={mechonD(x0, y0 + 6, cx + ox * 0.5, cy + oy * 0.5 + 6, ex, ey + 8, w)} fill={PELO_O} />
              <path d={mechonD(x0, y0, cx + ox * 0.5, cy + oy * 0.5 - eriza * 12, ex, ey, w)} fill={i % 2 ? PELO_M : PELO} />
            </g>
          );
        })}
        <path d={casquete} fill={PELO_O} transform="translate(0 7)" />
        <path d={casquete} fill={`url(#${gradPelo})`} />
        {/* patillas cortas delante de las orejas */}
        {[-1, 1].map((l) => (
          <path key={`patilla${l}`} d={mechonD(l * 86, -56, l * 90, -30, l * 84 + peloX * 0.15, -4, 18)} fill={PELO_M} />
        ))}
        {/* mechones del casquete */}
        <path d={`M -60 -110 Q -40 -124 -10 -122`} stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d={`M 20 -124 Q 50 -118 70 -100`} stroke={PELO_S} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* el flequillo: tres capas barridas de su derecha a su izquierda */}
        <path d={mechonD(-64, -96, -14, mix(-80, -60, Math.max(0, fl)), tipX - 16, tipY - 6, 54)} fill={PELO_O} transform="translate(0 6)" />
        <path d={mechonD(-64, -96, -14, mix(-80, -60, Math.max(0, fl)), tipX - 16, tipY - 6, 54)} fill={PELO_M} />
        <path d={mechonD(-44, -108, 10, panzaY, tipX, tipY, 52)} fill={PELO} />
        <path d={mechonD(-20, -106, 24, panzaY + 6, tipX - 26 + peloX * 0.1, tipY + 10, 30)} fill={PELO_C} />
        <path d={`M -34 -100 Q ${r1(10)} ${r1(panzaY - 12)} ${r1(tipX - 12)} ${r1(tipY - 10)}`} stroke="rgba(255,255,255,.35)" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M -78 -64 Q -64 -104 -26 -120" stroke="rgba(255,255,255,.28)" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** La capucha puesta: cubre el pelo y deja ver la cara por la abertura, que se cierra al tirar de los cordones. */
  const capuchaSvg = () => {
    const c = capuT;
    if (c < 0.02) return null;
    const ci = cl(cierraT, -0.15, 1);
    const rx = mix(96, 40, ci);
    const ry = mix(112, 46, ci);
    const oy = mix(4, 4, ci);
    const sube = (1 - c) * 150;
    const fuera = 'M 0 -164 C 84 -164 128 -106 128 -12 C 128 66 106 124 60 136 Q 0 148 -60 136 C -106 124 -128 66 -128 -12 C -128 -106 -84 -164 0 -164 Z';
    const hueco = `M ${r1(rx)} ${r1(oy)} A ${r1(rx)} ${r1(ry)} 0 1 0 ${r1(-rx)} ${r1(oy)} A ${r1(rx)} ${r1(ry)} 0 1 0 ${r1(rx)} ${r1(oy)} Z`;
    const dentro = (x: number, y: number) => (x / (rx + 10)) ** 2 + ((y - oy) / (ry + 10)) ** 2 < 1;
    const enCapucha = (x: number, y: number) => (x / 122) ** 2 + ((y + 14) / 146) ** 2 < 1;
    const largoC = 120 + ci * 90;
    return (
      <g key="capucha" transform={`translate(${r1(peloX * 0.12)} ${r1(sube)})`} opacity={r1(cl(c * 3) * 100) / 100}>
        <path d={`${fuera} ${hueco}`} fillRule="evenodd" fill={GRIS_S} transform="translate(0 10)" />
        <path d={`${fuera} ${hueco}`} fillRule="evenodd" fill={GRIS} />
        <path d={`M 0 -164 L 0 ${r1(oy - ry - 14)}`} stroke={GRIS_S} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
        {JASPE.slice(0, 40).map(([a, b2, t], i) => {
          const x = (a - 0.5) * 240;
          const y = -160 + b2 * 290;
          if (dentro(x, y) || !enCapucha(x, y)) return null;
          return <circle key={`motaC${i}`} cx={r1(x)} cy={r1(y)} r={2.6} fill={t ? GRIS_C : GRIS_S} opacity={0.6} />;
        })}
        {/* el dobladillo de la abertura y el frunce al tirar de los cordones */}
        <ellipse cx={0} cy={r1(oy)} rx={r1(rx + 6)} ry={r1(ry + 6)} fill="none" stroke={GRIS_R} strokeWidth={13} />
        <ellipse cx={0} cy={r1(oy)} rx={r1(rx + 1)} ry={r1(ry + 1)} fill="none" stroke={GRIS_O} strokeWidth={3.5} opacity={0.7} />
        {ci > 0.15 &&
          Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + 0.2;
            return <line key={`frunceC${i}`} x1={r1(Math.cos(a) * (rx + 12))} y1={r1(oy + Math.sin(a) * (ry + 12))} x2={r1(Math.cos(a) * (rx + 30 + (i % 2) * 8))} y2={r1(oy + Math.sin(a) * (ry + 30 + (i % 2) * 8))} stroke={GRIS_S} strokeWidth={4} strokeLinecap="round" opacity={r1(cl(ci) * 0.8 * 100) / 100} />;
          })}
        <path d="M -100 -80 Q -76 -140 -24 -154" stroke="rgba(255,255,255,.32)" strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* los cordones salen de la abertura */}
        {[-1, 1].map((l) => {
          const x0 = l * rx * 0.55;
          const y0 = oy + ry * 0.86;
          const x1 = l * (rx * 0.35 + 10) + peloX * 0.4;
          const y1 = y0 + largoC;
          return (
            <g key={`cordonC${l}`}>
              <path d={`M ${r1(x0)} ${r1(y0)} Q ${r1(x0 + l * 6)} ${r1((y0 + y1) / 2)} ${r1(x1)} ${r1(y1)}`} stroke={RAYA} strokeWidth={6} fill="none" strokeLinecap="round" />
              <rect x={r1(x1 - 5)} y={r1(y1 - 2)} width={10} height={20} rx={5} fill="#c9c6e2" />
            </g>
          );
        })}
      </g>
    );
  };

  // ─────────── la cara ───────────
  const ojo = (lado: number) => {
    const cx = lado * 32 + fx;
    const cy = -2 + fy;
    if (P.ojos === 'feliz' || (P.ojos === 'guiño' && lado > 0)) {
      return <path key={`ojo${lado}`} d={`M ${r1(cx - 15)} ${r1(cy + 5)} Q ${r1(cx)} ${r1(cy - 13)} ${r1(cx + 15)} ${r1(cy + 5)}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
    if (P.ojos === 'cerrados') {
      return <path key={`ojo${lado}`} d={`M ${r1(cx - 15)} ${r1(cy + 1)} Q ${r1(cx)} ${r1(cy + 11)} ${r1(cx + 15)} ${r1(cy + 1)}`} stroke={TINTA} strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
    if (P.ojos === 'apretados') {
      const s2 = -lado;
      return <path key={`ojo${lado}`} d={`M ${r1(cx - s2 * 11)} ${r1(cy - 12)} L ${r1(cx + s2 * 10)} ${r1(cy)} L ${r1(cx - s2 * 11)} ${r1(cy + 12)}`} stroke={TINTA} strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    }
    if (P.ojos === 'espiral') {
      const pts = Array.from({length: 30}, (_, i) => {
        const t = i / 29;
        const a = t * Math.PI * 4.4 + f * 0.45 * lado;
        const rr = 1.5 + t * 13;
        return `${r1(cx + Math.cos(a) * rr)} ${r1(cy + Math.sin(a) * rr * 1.15)}`;
      });
      return (
        <g key={`ojo${lado}`}>
          <ellipse cx={r1(cx)} cy={r1(cy)} rx={17} ry={20} fill="#fff" />
          <path d={`M ${pts.join(' L ')}`} stroke={TINTA} strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    const sorpresa = P.ojos === 'sorpresa';
    const rx = sorpresa ? 16.5 : 15;
    const ry = sorpresa ? 21 : 17;
    const y0 = cy - ry + 2 * ry * cl(parpado);
    const ri = sorpresa ? 8.5 : 10.5;
    const bizco = G.flequillo > 0.5 && lado > 0 ? -3 : 0;
    const ix = cx + mx * 4 + bizco;
    const iy = cy + my * 6 + 2;
    const media = y0 <= cy - ry ? 0 : rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
    return (
      <g key={`ojo${lado}`}>
        {debajo(cx, cy, rx, ry, y0, '#fff')}
        {debajo(ix, iy, ri, ri, y0, IRIS)}
        {debajo(ix, iy + 3, ri * 0.62, ri * 0.5, y0, IRIS_C)}
        {debajo(ix, iy, ri / 2, ri / 2, y0, TINTA)}
        {iy - 4.5 > y0 + 3.4 && <circle cx={r1(ix + 4.2)} cy={r1(iy - 4.2)} r={3.4} fill="#fff" />}
        {iy + 4 > y0 + 1.6 && <circle cx={r1(ix - 3.8)} cy={r1(iy + 3.8)} r={1.6} fill="rgba(255,255,255,.75)" />}
        {parpado > 0.08 ? (
          media > 0 && <line x1={r1(cx - media)} y1={r1(y0)} x2={r1(cx + media)} y2={r1(y0)} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        ) : (
          <path d={`M ${r1(cx - rx)} ${r1(cy)} A ${rx} ${ry} 0 0 1 ${r1(cx + rx)} ${r1(cy)}`} stroke={TINTA} strokeWidth={5} fill="none" strokeLinecap="round" />
        )}
        {/* el rabillo del párpado (sin pestañas: chico) */}
        <path d={`M ${r1(cx + lado * rx * 0.85)} ${r1(Math.max(y0, cy - ry * 0.5))} L ${r1(cx + lado * (rx + 4))} ${r1(Math.max(y0, cy - ry * 0.5) - 4)}`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  };
  const ceja = (lado: number) => {
    let alza = P.cejas;
    if (P.boca === 'mueca' && !G.boca) alza += lado > 0 ? 0.35 : -0.15;
    alza += lado > 0 ? P.asim * 0.45 : -P.asim * 0.12;
    const cy = -36 - alza * 10 + fy * 0.6;
    const dentro = P.ceno * 6;
    const x0 = lado * 13 + fx * 1.1;
    const x1 = lado * 50 + fx * 1.1;
    const d = `M ${r1(x0)} ${r1(cy + 2 + dentro)} Q ${r1(lado * 30 + fx * 1.1)} ${r1(cy - 6 - alza * 2 + dentro * 0.3)} ${r1(x1)} ${r1(cy + 2 - dentro * 0.3)}`;
    return (
      <g key={`ceja${lado}`}>
        <path d={d} stroke={PELO_O} strokeWidth={11} fill="none" strokeLinecap="round" transform="translate(0 2)" opacity={0.5} />
        <path d={d} stroke={CEJA} strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  const bocaSvg = () => {
    const x = fx * 1.05;
    const y = 46 + fy * 0.5;
    if (hablando) {
      const a = bocaA;
      const alegre = P.expr === 'feliz' || P.expr === 'risa' || P.expr === 'orgullo' ? 1 : P.expr === 'triste' || P.expr === 'miedo' ? -1 : 0;
      const w = 15 + a * 3;
      const h = 4 + a * 18;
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
        const g = P.boca === 'risa' ? 1.2 : 1;
        return (
          <g>
            <path d={`M ${r1(x - 23 * g)} ${r1(y - 4)} Q ${r1(x)} ${r1(y + 30 * g)} ${r1(x + 23 * g)} ${r1(y - 4)} Q ${r1(x)} ${r1(y + 2)} ${r1(x - 23 * g)} ${r1(y - 4)} Z`} fill={BOCA} />
            <path d={`M ${r1(x - 19 * g)} ${r1(y - 1)} Q ${r1(x)} ${r1(y + 4)} ${r1(x + 19 * g)} ${r1(y - 1)} L ${r1(x + 17 * g)} ${r1(y + 4)} Q ${r1(x)} ${r1(y + 9)} ${r1(x - 17 * g)} ${r1(y + 4)} Z`} fill="#fff" />
            <ellipse cx={r1(x)} cy={r1(y + 15 * g)} rx={r1(10 * g)} ry={r1(5.5 * g)} fill={LENGUA} />
          </g>
        );
      }
      case 'o':
        return (
          <g>
            <ellipse cx={r1(x)} cy={r1(y + 6)} rx={10} ry={13} fill={BOCA} />
            <ellipse cx={r1(x)} cy={r1(y + 12)} rx={5.5} ry={4} fill={LENGUA} />
          </g>
        );
      case 'plana':
        return <path d={`M ${r1(x - 13)} ${r1(y + 3)} Q ${r1(x)} ${r1(y + 5)} ${r1(x + 13)} ${r1(y + 3)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'mueca':
        return <path d={`M ${r1(x - 15)} ${r1(y + 6)} Q ${r1(x - 2)} ${r1(y - 1)} ${r1(x + 15)} ${r1(y + 1)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'triste':
        return <path d={`M ${r1(x - 15)} ${r1(y + 9)} Q ${r1(x)} ${r1(y - 3)} ${r1(x + 15)} ${r1(y + 9)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'ladina':
        // media sonrisa de lado, la suya
        return (
          <g>
            <path d={`M ${r1(x - 16)} ${r1(y + 4)} Q ${r1(x + 4)} ${r1(y + 12)} ${r1(x + 20)} ${r1(y - 6)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <path d={`M ${r1(x + 20)} ${r1(y - 11)} Q ${r1(x + 25)} ${r1(y - 7)} ${r1(x + 23)} ${r1(y - 1)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'lengua':
        return (
          <g>
            <ellipse cx={r1(x + 8)} cy={r1(y + 11)} rx={9} ry={11} fill={LENGUA} />
            <path d={`M ${r1(x + 8)} ${r1(y + 6)} L ${r1(x + 8)} ${r1(y + 15)}`} stroke="#e85a6c" strokeWidth={2.5} strokeLinecap="round" />
            <path d={`M ${r1(x - 19)} ${r1(y + 2)} Q ${r1(x)} ${r1(y + 10)} ${r1(x + 19)} ${r1(y - 1)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'bostezo':
      case 'grande': {
        const a = cl(G.abre || 1);
        const rx = P.boca === 'bostezo' ? 17 + 9 * a : 22 + 6 * a;
        const ry = P.boca === 'bostezo' ? 7 + 27 * a : 7 + 16 * a;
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
        return <path d={`M ${r1(x - 20)} ${r1(y + 6 + t)} q 5 -7 10 0 q 5 7 10 0 q 5 -7 10 0 q 5 7 10 0`} stroke={BOCA} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
      }
      case 'silba':
        return (
          <g>
            <ellipse cx={r1(x + 6)} cy={r1(y + 6)} rx={10} ry={10} fill={LABIO} />
            <ellipse cx={r1(x + 6)} cy={r1(y + 6)} rx={4.5} ry={5} fill={BOCA} />
          </g>
        );
      case 'pff':
        return (
          <g>
            <ellipse cx={r1(x + 2)} cy={r1(y + 5)} rx={9} ry={7} fill={LABIO} />
            <path d={`M ${r1(x - 5)} ${r1(y + 5)} L ${r1(x + 9)} ${r1(y + 5)}`} stroke={BOCA} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        );
      case 'morritos':
        // morritos de selfie: labios fruncidos hacia fuera, con sus arruguitas
        return (
          <g>
            <ellipse cx={r1(x + 7)} cy={r1(y + 9)} rx={13} ry={10} fill={oscurece(LABIO, 0.8)} />
            <ellipse cx={r1(x + 7)} cy={r1(y + 6)} rx={13} ry={10} fill={LABIO} />
            <path d={`M ${r1(x - 3)} ${r1(y + 7)} Q ${r1(x + 7)} ${r1(y + 4)} ${r1(x + 17)} ${r1(y + 7)}`} stroke={BOCA} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={r1(x + 3)} cy={r1(y + 1)} rx={4} ry={2.5} fill="rgba(255,255,255,.55)" />
            <path d={`M ${r1(x - 12)} ${r1(y + 1)} q -4 5 0 10 M ${r1(x + 26)} ${r1(y + 1)} q 4 5 0 10`} stroke={PIEL_S} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'muerde':
        // el móvil entre los dientes (aplauso)
        return (
          <g>
            <path d={`M ${r1(x - 28)} ${r1(y - 4)} Q ${r1(x)} ${r1(y + 26)} ${r1(x + 28)} ${r1(y - 4)} Z`} fill={BOCA} />
            <g transform={`translate(${r1(x)} ${r1(y + 6)}) rotate(-4)`}>
              <rect x={-54} y={-12} width={108} height={30} rx={10} fill={FUNDA_S} />
              <rect x={-54} y={-15} width={108} height={30} rx={10} fill={FUNDA} />
              <rect x={30} y={-10} width={18} height={18} rx={6} fill={TINTA} />
              <circle cx={39} cy={-1} r={4} fill="#59e1ff" />
              <path d="M -46 -10 L 14 -10" stroke="rgba(255,255,255,.4)" strokeWidth={3.5} strokeLinecap="round" />
            </g>
            <rect x={r1(x - 17)} y={r1(y - 13)} width={34} height={10} rx={3} fill="#fff" />
            <rect x={r1(x - 14)} y={r1(y + 19)} width={28} height={8} rx={3} fill="#fff" />
          </g>
        );
      case 'dientes':
        return (
          <g>
            <rect x={r1(x - 25)} y={r1(y - 6)} width={50} height={24} rx={11} fill={BOCA} />
            <rect x={r1(x - 21)} y={r1(y - 3)} width={42} height={18} rx={8} fill="#fff" />
            <path d={`M ${r1(x - 19)} ${r1(y + 6)} L ${r1(x + 19)} ${r1(y + 6)} M ${r1(x - 7)} ${r1(y - 2)} L ${r1(x - 7)} ${r1(y + 14)} M ${r1(x + 7)} ${r1(y - 2)} L ${r1(x + 7)} ${r1(y + 14)}`} stroke="#d9cfe8" strokeWidth={2.8} strokeLinecap="round" />
          </g>
        );
      default:
        // su sonrisa: un poco de lado, enseñando los dientes de arriba, con hoyuelo
        return (
          <g>
            <path d={`M ${r1(x - 21)} ${r1(y - 2)} Q ${r1(x + 1)} ${r1(y + 20)} ${r1(x + 23)} ${r1(y - 6)} Q ${r1(x + 2)} ${r1(y + 4)} ${r1(x - 21)} ${r1(y - 2)} Z`} fill={BOCA} />
            <path d={`M ${r1(x - 17)} ${r1(y)} Q ${r1(x + 2)} ${r1(y + 5)} ${r1(x + 19)} ${r1(y - 4)} L ${r1(x + 17)} ${r1(y + 1)} Q ${r1(x + 2)} ${r1(y + 10)} ${r1(x - 15)} ${r1(y + 4)} Z`} fill="#fff" />
            <path d={`M ${r1(x + 24)} ${r1(y - 11)} Q ${r1(x + 28)} ${r1(y - 7)} ${r1(x + 26)} ${r1(y - 1)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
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
  const nota = (x: number, y: number, rot: number, sc: number, c: string, op: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${r1(sc * 100) / 100})`} opacity={r1(cl(op) * 100) / 100}>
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
  /** Lo que va pegado a la cara (coordenadas de la cara). */
  const efCara = () => (
    <g key="efCara">
      {P.rubor > 0.01 &&
        [-1, 1].map((l) => (
          <g key={`rubor${l}`} opacity={r1(cl(P.rubor) * 100) / 100}>
            <ellipse cx={r1(l * 52 + fx)} cy={r1(28 + fy * 0.5)} rx={22} ry={12} fill="#ff4f78" opacity={0.6} />
            {[-9, 0, 9].map((d) => (
              <line key={`ruborR${l}${d}`} x1={r1(l * 52 + fx + d - 4)} y1={r1(34 + fy * 0.5)} x2={r1(l * 52 + fx + d + 4)} y2={r1(22 + fy * 0.5)} stroke="#e02d5a" strokeWidth={3.2} strokeLinecap="round" />
            ))}
          </g>
        ))}
      {P.sudor > 0.01 && (
        <g key="sudor" opacity={r1(cl(P.sudor * 1.5) * 100) / 100}>
          {gota(76, -52 + ((f % 50) / 50) * 16, 0.95 * cl(0.5 + P.sudor * 0.5), 'sudor1')}
          {P.sudor > 0.5 && gota(-78, -24 + (((f + 23) % 50) / 50) * 12, 0.7, 'sudor2')}
        </g>
      )}
      {G.humo > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1, 2].map((i) => {
            const u = ((f + i * 8 + (l > 0 ? 4 : 0)) % 24) / 24;
            const x = l * (110 + u * 30 + Math.sin(u * 7 + i) * 6);
            const y = -20 - u * 110;
            const rr = 9 + u * 18;
            return (
              <g key={`humo${l}${i}`} opacity={r1(G.humo * (1 - u * 0.75) * 100) / 100}>
                <circle cx={r1(x)} cy={r1(y + 5)} r={r1(rr)} fill="#b9b0e6" />
                <circle cx={r1(x)} cy={r1(y)} r={r1(rr)} fill="#efeaff" />
              </g>
            );
          }),
        )}
      {G.lagrima > 0.01 && gota(50 + fx, 10 + G.lagrima * 10, 0.5 * cl(G.lagrima * 1.4), 'lagrima')}
    </g>
  );

  /** Las orejas con sus auriculares (coordenadas de la cara). */
  const oreja = (l: number) => (
    <g key={`oreja${l}`}>
      <ellipse cx={l * 86} cy={12} rx={14} ry={20} fill={PIEL_S} transform="translate(0 4)" />
      <ellipse cx={l * 86} cy={12} rx={14} ry={20} fill={PIEL} />
      <ellipse cx={l * 88} cy={12} rx={6.5} ry={11} fill={PIEL_S} />
    </g>
  );
  const ledOn = G.led > 0.2 || P.musica > 0.05 ? (f % 24 < 14 ? 1 : 0.3) : 0;
  const auricular = (l: number, x: number, y: number, ang: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)})`}>
      <rect x={-4} y={2} width={9} height={28} rx={4.5} fill={CASCO_S} transform="translate(1 3)" />
      <rect x={-4} y={2} width={9} height={28} rx={4.5} fill={CASCO} />
      <circle cx={0} cy={3} r={10} fill={CASCO_S} />
      <circle cx={0} cy={0} r={10} fill={CASCO} />
      <circle cx={-3} cy={-3} r={3} fill="rgba(255,255,255,.95)" />
      {ledOn > 0 && <circle cx={l * 3} cy={24} r={2.6} fill="#2ef0a4" opacity={ledOn} />}
    </g>
  );

  /** Los efectos sueltos (px del dibujo, las mismas coordenadas que las manos). */
  const efectos = () => {
    const bocaX = fx * CAB;
    const bocaY = caraY + 48 * CAB;
    const cimaY = caraY - 112 * CAB;
    const bi = brazos[0];
    return (
      <g key="efectos">
        {G.spray > 0.001 && G.spray < 1 && (
          <g key="spray">
            {Array.from({length: 7}, (_, i) => {
              const a = (i / 7) * Math.PI * 2 + 0.3;
              const d = 62 + G.spray * 120;
              return <circle key={`nube${i}`} cx={r1(bocaX + Math.cos(a) * d * 0.9)} cy={r1(bocaY + 20 + Math.sin(a) * d * 0.6)} r={r1(14 + G.spray * 26)} fill="#efeaff" opacity={r1(0.75 * (1 - G.spray) * 100) / 100} />;
            })}
            {Array.from({length: 12}, (_, i) => {
              const a = (i / 12) * Math.PI * 2 + (i % 2) * 0.2;
              const d = 50 + G.spray * (190 + (i % 3) * 40);
              return <circle key={`gotita${i}`} cx={r1(bocaX + Math.cos(a) * d)} cy={r1(bocaY + Math.sin(a) * d * 0.8 + G.spray * G.spray * 60)} r={r1(9 - G.spray * 4)} fill="#bfeeff" opacity={r1((1 - G.spray * 0.8) * 100) / 100} />;
            })}
          </g>
        )}
        {G.auris > 0.5 &&
          [-1, 1].map((l) => {
            // los auriculares saltan de las orejas, dan una vuelta en el aire y vuelven ¡plop!
            const u = G.auK;
            const x = l * (90 * CAB + Math.sin(Math.PI * u) * 90);
            const y = caraY + 10 * CAB - Math.sin(Math.PI * u) * 230;
            return auricular(l, x, y, u * 720 * l, `auriVuela${l}`);
          })}
        {G.resopla > 0.001 && G.resopla < 1 &&
          [0, 1, 2].map((i) => {
            const u = cl(G.resopla * 1.3 - i * 0.12);
            const x = bocaX + 24 + u * (70 + i * 34);
            const y = bocaY + 6 - u * (20 + i * 22);
            return (
              <g key={`uf${i}`} opacity={u > 0 ? r1((1 - G.resopla) * 100) / 100 : 0}>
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
        {P.musica > 0.05 &&
          [0, 1].map((i) => {
            const u = ((f + i * 22) % 44) / 44;
            return nota(100 * CAB + 20 + u * 60, caraY - u * 150, 10 + Math.sin(u * 6) * 14, 0.6 + 0.3 * Math.sin(Math.PI * u), COLORES[(i + 1) % 4], P.musica * Math.min(1, Math.sin(Math.PI * u) * 2.2), `musica${i}`);
          })}
        {G.chispas > 0.001 && G.chispas < 1 && (
          <g key="chispas">
            {G.chispas < 0.16 && <circle cx={r1(G.chX)} cy={r1(G.chY)} r={r1(16 + G.chispas * 90)} fill="#fff6c8" opacity={0.9} />}
            {G.chispas < 0.6 &&
              [0, 1, 2, 3, 4].map((i) => {
                const a = (i / 5) * Math.PI * 2 + 0.6;
                const r0 = 30 + G.chispas * 50;
                return <line key={`golpe${i}`} x1={r1(G.chX + Math.cos(a) * r0)} y1={r1(G.chY + Math.sin(a) * r0)} x2={r1(G.chX + Math.cos(a) * (r0 + 22))} y2={r1(G.chY + Math.sin(a) * (r0 + 22))} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={r1((1 - G.chispas / 0.6) * 100) / 100} />;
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
              <g key={`salta${i}`} opacity={r1(G.gotas * (1 - u) * 100) / 100}>
                {gota(l * (120 + u * 110), caraY - 80 - Math.sin(u * Math.PI) * 70 + u * 60, 0.7, `saltaG${i}`)}
              </g>
            );
          })}
        {G.lineas > 0.01 &&
          [-1, 1].map((l) =>
            [0, 1].map((i) => (
              <path key={`raya${l}${i}`} d={`M ${l * (160 + i * 26)} ${r1(caraY - 50 + i * 14)} Q ${l * (176 + i * 26)} ${r1(caraY + 10)} ${l * (160 + i * 26)} ${r1(caraY + 70 - i * 14)}`}
                stroke="#fff" strokeWidth={7 - i * 2} fill="none" strokeLinecap="round" opacity={r1(G.lineas * (0.8 - i * 0.25) * 100) / 100} />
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
                stroke={i % 2 ? '#c9bff2' : '#ffffff'} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={r1(G.zzz * Math.sin(Math.PI * u) * 100) / 100} />
            );
          })}
        {G.notis > 0.01 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            // las notificaciones le dan vueltas a la cabeza
            const a = f * 0.14 + (i / 6) * Math.PI * 2;
            const x = Math.cos(a) * 210 * G.notis;
            const y = caraY - 150 + Math.sin(a) * 48 - Math.sin(f / 6 + i) * 10;
            const delante = Math.sin(a) > 0;
            const c = COLORES[i % 6];
            return (
              <g key={`noti${i}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(Math.sin(a * 1.3 + i) * 18)}) scale(${delante ? 1 : 0.8})`} opacity={r1(cl(G.notis * 1.5) * 100) / 100}>
                {i % 3 === 0 ? (
                  <g>
                    <rect x={-36} y={-20} width={72} height={40} rx={20} fill={oscurece(c)} transform="translate(0 5)" />
                    <rect x={-36} y={-20} width={72} height={40} rx={20} fill={c} />
                    <path d="M -12 18 L -20 30 L -2 20 Z" fill={c} />
                    {[-14, 0, 14].map((dx) => <circle key={`notiP${i}${dx}`} cx={dx} cy={0} r={4.5} fill="#fff" />)}
                  </g>
                ) : i % 3 === 1 ? (
                  <g>
                    <path d={CORAZON} fill="#c23a6e" transform="translate(0 4) scale(1.2)" />
                    <path d={CORAZON} fill="#ff5c9a" transform="scale(1.2)" />
                    <ellipse cx={-10} cy={-14} rx={4} ry={3} fill="rgba(255,255,255,.7)" />
                  </g>
                ) : (
                  <g>
                    <circle cx={0} cy={4} r={24} fill="#b8283a" />
                    <circle cx={0} cy={0} r={24} fill="#ff4d5e" />
                    <g transform={`scale(${esp} 1)`}>
                      <text x={0} y={9} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={i === 2 ? 22 : 30} fill="#fff">{i === 2 ? '99+' : '!'}</text>
                    </g>
                  </g>
                )}
              </g>
            );
          })}
        {G.movil > 0.5 && (
          <g key="movilVuela">
            {movilSvg(G.mvX, G.mvY, G.mvR, true, 'movilVuelaM')}
            {zumbido(G.mvX, G.mvY, G.vibraM, 'zumbidoVuela')}
          </g>
        )}
        {G.flash > 0.001 && G.flash < 1 && (
          <g key="flash">
            <circle cx={r1(bi.hx)} cy={r1(bi.hy - 70)} r={r1(30 + G.flash * 170)} fill="#ffffff" opacity={r1(0.85 * (1 - G.flash) * 100) / 100} />
            {Array.from({length: 8}, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              const r0 = 40 + G.flash * 120;
              return <line key={`flashR${i}`} x1={r1(bi.hx + Math.cos(a) * r0)} y1={r1(bi.hy - 70 + Math.sin(a) * r0)} x2={r1(bi.hx + Math.cos(a) * (r0 + 40))} y2={r1(bi.hy - 70 + Math.sin(a) * (r0 + 40))} stroke="#fff6c8" strokeWidth={8} strokeLinecap="round" opacity={r1((1 - G.flash) * 100) / 100} />;
            })}
          </g>
        )}
        {G.corazones > 0.01 &&
          Array.from({length: 6}, (_, i) => {
            const u = ((f + i * 7) % 40) / 40;
            const l = i % 2 ? 1 : -1;
            const x = bi.hx - 120 + l * (20 + u * 60) + Math.sin(u * 7 + i) * 14;
            const y = bi.hy - 110 - u * 260;
            const sc = 0.7 + 0.5 * Math.sin(Math.PI * u);
            return (
              <g key={`corazon${i}`} transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(sc * 100) / 100})`} opacity={r1(G.corazones * Math.min(1, Math.sin(Math.PI * u) * 2) * 100) / 100}>
                <path d={CORAZON} fill="#c23a6e" transform="translate(0 4)" />
                <path d={CORAZON} fill="#ff5c9a" />
                <ellipse cx={-9} cy={-12} rx={4} ry={3} fill="rgba(255,255,255,.7)" />
              </g>
            );
          })}
      </g>
    );
  };

  /** Un bocadillo con texto (el texto no se refleja al voltearse). */
  const bocadillo = (txt: string, c: string) => {
    const w = 40 + txt.length * 17;
    const cola = 'M 14 22 L 26 46 L -4 26 Z';
    return (
      <g>
        <g transform="translate(0 6)" fill={oscurece(c, 0.7)}>
          <rect x={r1(-w / 2)} y={-30} width={w} height={60} rx={30} />
          <path d={cola} />
        </g>
        <rect x={r1(-w / 2)} y={-30} width={w} height={60} rx={30} fill={c} />
        <path d={cola} fill={c} />
        <g transform={`scale(${esp} 1)`}>
          <text x={0} y={11} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={30} fill={TINTA}>{txt}</text>
        </g>
        <path d={`M ${r1(-w / 2 + 14)} -15 Q ${r1(-w / 2 + 22)} -24 ${r1(-w / 2 + 40)} -24`} stroke="rgba(255,255,255,.55)" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** Lo que flota sin girar con el cuerpo: el visor de REC, el contador de visitas, la foto, el bocadillo y los rótulos. */
  const efFijos = () => {
    const rt = G.rotT;
    const pop = (v: number) => (v < 1 ? reboteC(cl(v)) : 1);
    const kg = G.kg;
    return (
      <g key="efFijos">
        {G.rec > 0.01 && (
          <g key="rec" transform={`translate(${r1(-262 + Math.sin((kg - 12) * 0.16) * 24)} -700) scale(${r1(pop(G.rec) * 82) / 100})`} opacity={r1(cl(G.rec * 2) * 100) / 100}>
            <rect x={-128} y={-88} width={256} height={176} rx={18} fill="#ffffff" opacity={0.07} />
            {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b2], i) => (
              <path key={`esquina${i}`} d={`M ${a * 124} ${b2 * 50} L ${a * 124} ${b2 * 84} L ${a * 84} ${b2 * 84}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            <path d="M -14 0 L 14 0 M 0 -14 L 0 14" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
            <circle cx={-94} cy={-56} r={11} fill="#ff4d5e" opacity={f % 16 < 10 ? 1 : 0.25} />
            <g transform={`scale(${esp} 1)`}>
              <text x={esp * -76} y={-46} textAnchor={esp > 0 ? 'start' : 'end'} fontFamily={F.titulo} fontWeight={700} fontSize={28} fill="#fff">REC</text>
              <text x={esp * 112} y={-46} textAnchor={esp > 0 ? 'end' : 'start'} fontFamily={F.titulo} fontWeight={700} fontSize={24} fill="#fff">{`00:${String(Math.min(59, Math.max(0, Math.floor((kg - 6) / 6)))).padStart(2, '0')}`}</text>
            </g>
          </g>
        )}
        {G.vistas > 0.01 && (
          <g key="vistas" transform={`translate(-250 -860) scale(${r1(pop(G.vistas) * 100) / 100})`}>
            <rect x={-118} y={-36} width={236} height={72} rx={36} fill={TINTA} opacity={0.9} transform="translate(0 6)" />
            <rect x={-118} y={-36} width={236} height={72} rx={36} fill="#3b1685" />
            <g transform={`translate(${esp * -76} 0)`}>
              <ellipse cx={0} cy={0} rx={22} ry={13} fill="#fff" />
              <circle cx={0} cy={0} r={8} fill="#59e1ff" />
              <circle cx={0} cy={0} r={4} fill={TINTA} />
            </g>
            <g transform={`scale(${esp} 1)`}>
              <text x={22} y={13} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={40} fill="#fff">{VISTAS[Math.min(VISTAS.length - 1, Math.floor(G.views * VISTAS.length))]}</text>
            </g>
          </g>
        )}
        {G.foto > 0.01 && (
          <g key="foto" transform={`translate(${r1(G.fotoX)} ${r1(G.fotoY)}) rotate(${r1(G.fotoR)}) scale(${r1(pop(G.foto) * esp * 100) / 100} ${r1(pop(G.foto) * 100) / 100})`} opacity={r1(cl(G.foto * 3) * 100) / 100}>
            <rect x={-86} y={-104} width={172} height={212} rx={16} fill="#c9bff2" transform="translate(0 8)" />
            <rect x={-86} y={-104} width={172} height={212} rx={16} fill="#fffdf5" />
            <rect x={-72} y={-90} width={144} height={150} rx={10} fill="#3b1685" />
            {/* la foto: él con morritos y la V */}
            <path d="M -60 60 Q 0 30 60 60 Z" fill={GRIS} />
            <ellipse cx={0} cy={-4} rx={40} ry={44} fill={PIEL} />
            <path d="M -46 -10 C -52 -60 -20 -72 0 -72 C 30 -72 54 -58 46 -10 C 40 -40 16 -46 -6 -38 C -22 -52 -38 -40 -46 -10 Z" fill={PELO} />
            <path d="M -22 -52 L -30 -78 M 6 -60 L 8 -86 M 30 -54 L 42 -76" stroke={PELO} strokeWidth={9} strokeLinecap="round" />
            <path d="M -24 -4 L -8 -4 M 8 -4 L 24 -4" stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
            <circle cx={-16} cy={1} r={4} fill={IRIS} />
            <circle cx={16} cy={1} r={4} fill={IRIS} />
            <path d="M 10 -20 L 28 -24" stroke={CEJA} strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={4} cy={22} rx={9} ry={7} fill={LABIO} />
            <rect x={44} y={-8} width={9} height={26} rx={4.5} fill={PIEL} transform="rotate(-12 48 10)" />
            <rect x={55} y={-8} width={9} height={26} rx={4.5} fill={PIEL} transform="rotate(12 60 10)" />
            <circle cx={54} cy={20} r={11} fill={PIEL} />
            <g transform={`scale(${esp} 1)`}>
              <text x={-6} y={92} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={22} fill={TINTA}>#morritos</text>
            </g>
            <path d={CORAZON} fill="#ff5c9a" transform="translate(66 84) scale(0.45)" />
          </g>
        )}
        {G.bocadillo && G.bocT > 0.001 && G.bocT < 1 && (
          <g key="bocadillo" transform={`translate(-250 ${r1(-640 - G.bocT * 20)}) scale(${r1((G.bocT < 0.15 ? reboteC(G.bocT / 0.15) : 1) * 100) / 100})`} opacity={r1((G.bocT > 0.85 ? (1 - G.bocT) / 0.15 : 1) * 100) / 100}>
            {bocadillo(G.bocadillo, '#ffd23f')}
          </g>
        )}
        {G.rotulo && rt > 0.001 && rt < 1 && (
          <g key="rotulo" transform={`translate(${r1(G.rotX)} ${r1(G.rotY - rt * 24)}) rotate(-6) scale(${r1((rt < 0.2 ? reboteC(rt / 0.2) : 1) * 100) / 100})`} opacity={r1((rt > 0.8 ? (1 - rt) / 0.2 : 1) * 100) / 100}>
            <g transform={`scale(${esp} 1)`}>
              <text x={0} y={8} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={G.rotTam} fill={oscurece(G.rotC, 0.45)} stroke={oscurece(G.rotC, 0.45)} strokeWidth={14} strokeLinejoin="round">{G.rotulo}</text>
              <text x={0} y={0} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={G.rotTam} fill={G.rotC}>{G.rotulo}</text>
            </g>
          </g>
        )}
      </g>
    );
  };

  // ─────────── el cuerpo: sudadera, capucha recogida, cordones y mochila ───────────
  const torso = `M -98 ${r1(hem)} C -104 ${r1(hem - 80)} -110 ${r1(sy + 90)} -108 ${r1(sy + 40)} Q -106 ${r1(sy + 4)} -64 ${r1(sy - 6)} L 64 ${r1(sy - 6)} Q 106 ${r1(sy + 4)} 108 ${r1(sy + 40)} C 110 ${r1(sy + 90)} 104 ${r1(hem - 80)} 98 ${r1(hem)} Q 0 ${r1(hem + 12)} -98 ${r1(hem)} Z`;
  const bolsilloC = `M -64 ${r1(hem - 30)} L -52 ${r1(hem - 108)} Q 0 ${r1(hem - 120)} 52 ${r1(hem - 108)} L 64 ${r1(hem - 30)} Z`;
  const mochR = cl(bal * 0.35 + P.inclina * 0.3, -16, 16) + Math.sin(fa) * 4 * P.anda;
  const conMochila = P.mochila && !P.sentado;
  // los cordones de la sudadera (con la capucha bajada): se columpian con lo que hace el cuerpo
  const cuerdas = () => {
    if (capuT > 0.3) return null;
    const off = cl(bal * 0.8 - G.rot * 1.2, -40, 40);
    const bd = brazos[1];
    return (
      <g key="cuerdas" opacity={r1(cl(1 - capuT * 3) * 100) / 100}>
        {[-1, 1].map((l) => {
          const x0 = l * 15;
          const y0 = sy + 16;
          const tira = l > 0 && bd.mano === 'cordon';
          const x1 = tira ? bd.hx - 10 : l * 20 + off;
          const y1 = tira ? bd.hy + 18 : y0 + 118 + Math.abs(off) * 0.2 - lev * 0.3;
          return (
            <g key={`cuerda${l}`}>
              <path d={`M ${x0} ${r1(y0)} Q ${r1(x0 + l * 4 + off * 0.3)} ${r1((y0 + y1) / 2)} ${r1(x1)} ${r1(y1)}`} stroke={GRIS_S} strokeWidth={7} fill="none" strokeLinecap="round" transform="translate(2 3)" />
              <path d={`M ${x0} ${r1(y0)} Q ${r1(x0 + l * 4 + off * 0.3)} ${r1((y0 + y1) / 2)} ${r1(x1)} ${r1(y1)}`} stroke={RAYA} strokeWidth={6} fill="none" strokeLinecap="round" />
              <rect x={r1(x1 - 5)} y={r1(y1 - 2)} width={10} height={20} rx={5} fill="#c9c6e2" transform={`rotate(${r1(-off * 0.4)} ${r1(x1)} ${r1(y1)})`} />
            </g>
          );
        })}
      </g>
    );
  };
  const x0 = q.x + G.dx * sE * esp;
  const y0 = q.y - q.salto - G.salto * sE;

  return (
    <g transform={`translate(${r1(x0)} ${r1(y0)}) scale(${r1(esp * sE * sqX * 1000) / 1000} ${r1(sE * sqY * 1000) / 1000})`}>
      <defs>
        <linearGradient id={gradPelo} gradientUnits="userSpaceOnUse" x1={0} y1={-140} x2={0} y2={40}>
          <stop offset="0%" stopColor={PELO_C} />
          <stop offset="45%" stopColor={PELO} />
          <stop offset="100%" stopColor={PELO_M} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={r1(124 - (q.salto / sE + G.salto) * 0.35)} ry={18} fill="rgba(0,0,0,.22)" />
      {pierna(-1)}
      {pierna(1)}
      <g transform={`translate(0 ${r1(-bote)}) rotate(${r1(P.inclina)} 0 ${hipY})`}>
        {/* la mochila mostaza, colgada del hombro izquierdo (a la derecha de la pantalla), por detrás */}
        {conMochila && (
          <g key="mochila" transform={`translate(146 ${r1(sy + 136)}) rotate(${r1(8 + mochR)} -40 -120)`}>
            <path d="M -40 -118 Q -36 -150 0 -150 Q 36 -150 40 -118" stroke={MOCHI_S} strokeWidth={12} fill="none" strokeLinecap="round" />
            <rect x={-66} y={-118} width={132} height={220} rx={44} fill={MOCHI_S} transform="translate(0 10)" />
            <rect x={-66} y={-118} width={132} height={220} rx={44} fill={MOCHI} />
            <path d="M -50 -96 Q 0 -116 50 -96" stroke={MOCHI_S} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="3 7" />
            <rect x={-48} y={6} width={96} height={78} rx={24} fill={MARINO} />
            <path d="M -40 18 L 40 18" stroke={RAYA} strokeWidth={4} strokeLinecap="round" strokeDasharray="5 6" />
            <rect x={34} y={12} width={10} height={18} rx={4} fill="#e3ddfa" />
            <path d="M 50 -90 Q 60 -20 52 60" stroke="rgba(255,255,255,.3)" strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d="M 0 -62 Q 18 -50 30 -60" stroke={MOCHI_C} strokeWidth={5} fill="none" strokeLinecap="round" />
            {/* el llavero: un mando de consola que se columpia */}
            <g transform={`translate(52 -40) rotate(${r1(cl(bal * 0.9 - mochR * 2, -50, 50))})`}>
              <line x1={0} y1={0} x2={0} y2={30} stroke="#e3ddfa" strokeWidth={4} strokeLinecap="round" />
              <rect x={-20} y={30} width={40} height={24} rx={12} fill="#c9c6e2" transform="translate(0 3)" />
              <rect x={-20} y={30} width={40} height={24} rx={12} fill={CASCO} />
              <path d="M -12 42 L -4 42 M -8 38 L -8 46" stroke={MARINO} strokeWidth={3} strokeLinecap="round" />
              <circle cx={9} cy={39} r={3} fill="#ff4d5e" />
              <circle cx={13} cy={45} r={3} fill="#2ef0a4" />
            </g>
          </g>
        )}
        {/* la sudadera gris jaspeada, oversize */}
        <path d={torso} fill={GRIS_S} transform="translate(0 12)" />
        <path d={torso} fill={GRIS} />
        <path d={`M 46 ${r1(sy - 6)} L 64 ${r1(sy - 6)} Q 106 ${r1(sy + 4)} 108 ${r1(sy + 40)} C 110 ${r1(sy + 90)} 104 ${r1(hem - 80)} 98 ${r1(hem)} L 60 ${r1(hem + 6)} C 78 ${r1(hem - 90)} 76 ${r1(sy + 50)} 46 ${r1(sy - 6)} Z`} fill={GRIS_S} opacity={0.4} />
        {JASPE.map(([a, b2, t], i) => (
          <circle key={`mota${i}`} cx={r1((a - 0.5) * 184)} cy={r1(mix(sy + 16, hem - 34, b2))} r={2.6} fill={t ? GRIS_C : GRIS_S} opacity={0.55} />
        ))}
        <path d={`M -96 ${r1(sy + 30)} Q -84 ${r1(sy + 4)} -48 ${r1(sy)}`} stroke="rgba(255,255,255,.32)" strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* el bolsillo canguro */}
        <path d={bolsilloC} fill={GRIS_S} opacity={0.35} transform="translate(0 4)" />
        <path d={bolsilloC} fill={GRIS} />
        <path d={`M -64 ${r1(hem - 30)} L -52 ${r1(hem - 108)} M 64 ${r1(hem - 30)} L 52 ${r1(hem - 108)}`} stroke={GRIS_O} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
        <path d={`M -48 ${r1(hem - 104)} Q 0 ${r1(hem - 116)} 48 ${r1(hem - 104)}`} stroke={GRIS_S} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="2 6" />
        {enBolsillo && (
          <g transform={`translate(-52 ${r1(hem - 92)}) rotate(-28)`}>
            <rect x={-13} y={-34} width={26} height={44} rx={8} fill={FUNDA_S} transform="translate(0 4)" />
            <rect x={-13} y={-34} width={26} height={44} rx={8} fill={FUNDA} />
            <rect x={-8} y={-29} width={10} height={10} rx={3} fill={TINTA} />
          </g>
        )}
        {enBolsillo && <path d={`M -64 ${r1(hem - 30)} L -52 ${r1(hem - 108)}`} stroke={GRIS} strokeWidth={10} strokeLinecap="round" />}
        {/* la cinturilla de canalé */}
        <rect x={-100} y={r1(hem - 24)} width={200} height={30} rx={14} fill={GRIS_R} />
        {Array.from({length: 13}, (_, i) => (
          <line key={`canaleC${i}`} x1={-84 + i * 14} y1={r1(hem - 20)} x2={-84 + i * 14} y2={r1(hem + 2)} stroke={GRIS_S} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
        ))}
        {/* la capucha recogida en la nuca */}
        {capuT < 0.5 && (
          <g key="capuchaNuca" opacity={r1(cl(1 - capuT * 2) * 100) / 100}>
            <path d={`M -82 ${r1(sy + 10)} C -98 ${r1(sy - 34)} -60 ${r1(sy - 68)} 0 ${r1(sy - 66)} C 60 ${r1(sy - 68)} 98 ${r1(sy - 34)} 82 ${r1(sy + 10)} C 56 ${r1(sy + 28)} 30 ${r1(sy + 6)} 0 ${r1(sy + 8)} C -30 ${r1(sy + 6)} -56 ${r1(sy + 28)} -82 ${r1(sy + 10)} Z`} fill={GRIS_S} transform="translate(0 8)" />
            <path d={`M -82 ${r1(sy + 10)} C -98 ${r1(sy - 34)} -60 ${r1(sy - 68)} 0 ${r1(sy - 66)} C 60 ${r1(sy - 68)} 98 ${r1(sy - 34)} 82 ${r1(sy + 10)} C 56 ${r1(sy + 28)} 30 ${r1(sy + 6)} 0 ${r1(sy + 8)} C -30 ${r1(sy + 6)} -56 ${r1(sy + 28)} -82 ${r1(sy + 10)} Z`} fill={GRIS} />
            <path d={`M -70 ${r1(sy - 2)} C -76 ${r1(sy - 34)} -40 ${r1(sy - 52)} 0 ${r1(sy - 50)}`} stroke={GRIS_S} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
            <path d={`M 70 ${r1(sy - 2)} C 76 ${r1(sy - 34)} 40 ${r1(sy - 52)} 0 ${r1(sy - 50)}`} stroke={GRIS_S} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
            <path d={`M -78 ${r1(sy - 16)} Q -70 ${r1(sy - 50)} -36 ${r1(sy - 60)}`} stroke="rgba(255,255,255,.3)" strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        )}
        {/* cuello */}
        <ellipse cx={0} cy={r1(sy + 4)} rx={34} ry={14} fill={GRIS_O} />
        <rect x={-19} y={r1(cuello - 30)} width={38} height={r1(Math.max(0, sy - cuello + 34))} fill={PIEL} />
        <ellipse cx={0} cy={r1(sy)} rx={26} ry={9} fill={PIEL_S} />
        <ellipse cx={0} cy={r1(cuello + 4)} rx={26} ry={10} fill={PIEL_S} opacity={0.8} />
        <path d={`M -36 ${r1(sy + 4)} Q 0 ${r1(sy + 24)} 36 ${r1(sy + 4)}`} stroke={GRIS_R} strokeWidth={7} fill="none" strokeLinecap="round" />
        {cuerdas()}
        {/* el asa de la mochila, por encima del hombro */}
        {conMochila && (
          <g key="asa">
            <path d={`M 50 ${r1(sy - 8)} C 72 ${r1(sy + 30)} 86 ${r1(sy + 90)} 94 ${r1(sy + 160)}`} stroke={MOCHI_S} strokeWidth={32} fill="none" strokeLinecap="round" transform="translate(0 5)" />
            <path d={`M 50 ${r1(sy - 8)} C 72 ${r1(sy + 30)} 86 ${r1(sy + 90)} 94 ${r1(sy + 160)}`} stroke={MOCHI} strokeWidth={28} fill="none" strokeLinecap="round" />
            <rect x={66} y={r1(sy + 70)} width={30} height={16} rx={6} fill="#e3ddfa" transform={`rotate(16 81 ${r1(sy + 78)})`} />
            <path d={`M 56 ${r1(sy - 2)} C 72 ${r1(sy + 28)} 80 ${r1(sy + 60)} 84 ${r1(sy + 80)}`} stroke="rgba(255,255,255,.35)" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        )}
        {/* la cabeza */}
        <g transform={cabT}>
          {peloAtras()}
          {oreja(-1)}
          {oreja(1)}
          <path d={CARA_D} fill={PIEL_S} transform="translate(0 9)" />
          <path d={CARA_D} fill={PIEL} />
          <path d="M 52 -72 Q 92 -20 72 44 Q 54 82 16 96 Q 60 60 66 0 Q 68 -42 52 -72 Z" fill={PIEL_S} opacity={0.3} />
          {[-1, 1].map((l) => (
            <ellipse key={`mejilla${l}`} cx={r1(l * 52 + fx)} cy={r1(30 + fy * 0.5)} rx={r1(14 + G.mofletes * 8)} ry={r1(7 + G.mofletes * 5)} fill={MEJILLA} opacity={0.3} />
          ))}
          {PECAS.map(([x, y], i) => (
            <circle key={`peca${i}`} cx={r1(x + fx)} cy={r1(y + fy * 0.5)} r={i % 3 ? 2.2 : 2.8} fill={PECA} opacity={0.6} />
          ))}
          {ojo(-1)}
          {ojo(1)}
          <path d={`M ${r1(fx * 1.2 - 5)} ${r1(14 + fy * 0.7)} Q ${r1(fx * 1.2 + 4)} ${r1(30 + fy * 0.7)} ${r1(fx * 1.2 + 11)} ${r1(22 + fy * 0.7)}`} stroke={PIEL_S} strokeWidth={5.5} fill="none" strokeLinecap="round" />
          <circle cx={r1(fx * 1.2 - 1)} cy={r1(16 + fy * 0.7)} r={2.8} fill="rgba(255,255,255,.5)" />
          {bocaSvg()}
          {luzCara > 0.02 && <ellipse cx={r1(-20 + fx)} cy={36} rx={74} ry={56} fill="#7ff3ff" opacity={r1(0.13 * luzCara * 100) / 100} />}
          {peloDelante()}
          {ceja(-1)}
          {ceja(1)}
          {P.cascos && capuT < 0.5 && G.auris < 0.5 && [-1, 1].map((l) => auricular(l, l * 90, 10, l * 8, `auri${l}`))}
          {capuchaSvg()}
          {efCara()}
        </g>
        {G.graba > 0.01 ? (
          // el móvil de «graba» va entre los brazos y los puños
          <g key="brazosGraba">
            {brazos.map((b) => brazoSvg(b))}
            {movilGraba()}
            {brazos.map((b) => manoSvg(b))}
          </g>
        ) : (
          brazos.map((b) => (
            <g key={`brazoMano${b.lado}`}>
              {brazoSvg(b)}
              {manoSvg(b)}
            </g>
          ))
        )}
        {efectos()}
      </g>
      {efFijos()}
    </g>
  );
};
