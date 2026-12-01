/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Otto: pulpo profesor. Manto (la «cabeza») grande y redondo con motitas, ojos enormes
// con cejas, pajarita cian y ocho tentáculos con ventosas que nunca están quietos: seis
// de apoyo (andan, se enroscan y ondulan cada uno a su ritmo) y dos que hacen de brazos.
// Cambia de color con la emoción: coral de normal, rojo si se enfada, azul si está triste,
// blanco si se asusta y arcoíris cuando se ríe. Sabio, cariñoso y algo despistado: le
// encanta hacer varias cosas a la vez. Coordenadas locales: apoyo en (0, 0).
import React from 'react';
import {random} from '../remotion';
import {aclara, cicloAndar, oscurece, usePersonaje, type Expresion, type Ficha, type Gesto, type PropsPersonaje} from '../nucleo';

export const FICHA: Ficha = {
  nombre: 'Otto',
  alto: 585,
  ancho: 500,
  extras: {
    color: "'coral' | 'rojo' | 'azul' | 'blanco' | 'arcoiris': fuerza el color de la piel (si no, lo pone la expresión)",
    sujeta: "'tiza' | 'libro' | 'taza' | 'lupa': lo lleva enroscado en el tentáculo izquierdo",
    camuflaje: '0..1: se funde con el fondo y solo se le ven los ojos',
    ondula: '0..2: cuánto se mueven los tentáculos (1 por defecto)',
  },
  gags: {
    // los comunes, a su manera
    estornudo: {descripcion: 'a… a… (se hincha y echa el manto atrás) ¡ACHÍS!: sale despedido hacia atrás con gotitas y una bocanada de tinta, la pajarita le gira como una hélice, se queda mareado y se frota la boca', dur: 62, pico: 22},
    baile: {descripcion: 'bailecito de victoria: contoneo con saltitos, brazos de discoteca, una ola por las seis patas, motitas de colores y notas musicales', dur: 72, pico: 30},
    aplauso: {descripcion: 'aplaude con seis tentáculos a la vez, de arcoíris, con chispazos en cada palmada', dur: 56, pico: 25},
    reverencia: {descripcion: 'floritura teatral con un tentáculo y el otro al pecho, se dobla hasta abajo y se incorpora con un guiño y el pulgar arriba', dur: 70, pico: 32},
    bostezo: {descripcion: 'se estira de puntillas con los brazos al cielo, bosteza enorme con lagrimitas, se tapa la boca y se despierta de una sacudida', dur: 72, pico: 30},
    agobio: {descripcion: 'demasiada información: se agarra la cabeza, ojos en espiral, colores a lo loco, humo y sudor; se sacude como un perro mojado y se coloca la pajarita', dur: 78, pico: 34},
    // los suyos
    tinta: {descripcion: 'se asusta, suelta una nube de tinta que lo tapa entero y asoman los ojos', dur: 64, pico: 30},
    nudo: {descripcion: 'se hace un nudo con los dos brazos, forcejea y lo deshace avergonzado', dur: 66, pico: 26},
    camuflaje: {descripcion: 'se camufla del color del fondo y solo se le ven los ojos parpadeando', dur: 78, pico: 40},
    malabares: {descripcion: 'hace malabares con taza, libro y tiza; los lanza demasiado alto y no vuelven', dur: 72, pico: 20},
  },
  muestras: {
    'color rojo (aunque esté feliz)': {extra: {color: 'rojo'}},
    'color arcoíris': {extra: {color: 'arcoiris'}},
    'sujeta la taza': {extra: {sujeta: 'taza'}},
    'sujeta el libro': {extra: {sujeta: 'libro'}},
    'sujeta la tiza': {extra: {sujeta: 'tiza'}},
    'sujeta la lupa': {extra: {sujeta: 'lupa'}, expresion: 'piensa'},
    'camuflado': {extra: {camuflaje: 1}},
    'tentáculos inquietos (ondula 2)': {extra: {ondula: 2}},
  },
};

type V = [number, number];
type RGB = [number, number, number];

const TINTA = '#23103f';
const BOCA = '#5a1236';
const LENGUA = '#ff6f91';
const IRIS = '#7c4dff';
const CREMA = '#ffe9cf';
const CREMA_S = '#eebf97';
const PAJARITA = '#22d3ff';
const ROSA = '#ff4f9a';
const AMARILLO = '#ffd23f';

const PIV = -200; // pivote del manto (donde nacen los tentáculos)
const OJO_Y = -335;
const BOCA_Y = -262;

// el manto: cúpula ancha arriba y faldón ondulado abajo
const MANTO =
  'M 0 -570 C 120 -570 186 -486 184 -392 C 182 -304 162 -240 134 -206 Q 104 -186 64 -193 Q 32 -182 0 -189 Q -32 -182 -64 -193 Q -104 -186 -134 -206 C -162 -240 -182 -304 -184 -392 C -186 -486 -120 -570 0 -570 Z';
const MOTAS: [number, number, number][] = [
  [-92, -490, 15], [-38, -530, 9], [24, -542, 12], [80, -502, 17], [122, -434, 10], [-130, -424, 11],
  [-64, -452, 7], [44, -474, 7], [142, -364, 8], [-148, -352, 7], [104, -548, 6], [-6, -500, 6],
];

// ─────────────────────────── color ───────────────────────────

const rgb = (c: string): RGB => {
  const v = parseInt(c.replace('#', ''), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};
const hex = (c: number[]) => `#${c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`;
const mezclaC = (a: number[], b: number[], k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const hsl = (h: number, s: number, l: number): RGB => {
  const hh = ((h % 360) + 360) % 360;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + hh / 30) % 12;
    return (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
  };
  return [f(0), f(8), f(4)];
};

type NombreColor = 'coral' | 'rojo' | 'azul' | 'blanco' | 'arcoiris';
const COLORES: Record<NombreColor, [RGB, RGB]> = {
  coral: [rgb('#ff7ac6'), rgb('#ff8a3d')],
  rojo: [rgb('#ff4a5c'), rgb('#e8262c')],
  azul: [rgb('#6c9dff'), rgb('#3d5ce6')],
  blanco: [rgb('#ffffff'), rgb('#dcd4ff')],
  arcoiris: [rgb('#ff7ac6'), rgb('#ff8a3d')],
};

// ─────────────────────────── expresiones y gestos ───────────────────────────

type Ojos = 'normal' | 'feliz' | 'rendija' | 'apretados' | 'espiral';
type TipoBoca = 'sonrisa' | 'risa' | 'o' | 'plana' | 'triste' | 'mueca' | 'ladeada' | 'dientes' | 'tiembla' | 'lengua' | 'bostezo';

// cejas: altura · ceno: + enfado, − pena · asim: una ceja sube y otra baja · guino: párpado extra del ojo izquierdo
// tam: tamaño de los ojos · agita/rapido: amplitud y velocidad del ondular de los tentáculos
// rizoP: cuánto se enroscan las puntas de las patas · abre: lo abiertas que están · estira: + estira el manto, − lo aplasta
// lagrima, sudor, vapor, arrugas (de la frente), brillo (destello de orgullo) · mX/mY: hacia dónde se le va la mirada
type Ex = {
  ojos: Ojos; boca: TipoBoca; color: NombreColor;
  cejas: number; ceno: number; asim: number; parpado: number; guino: number; pupila: number; tam: number; rubor: number; tiembla: number; ladeaE: number;
  agita: number; rapido: number; rizoP: number; abre: number; estira: number;
  lagrima: number; sudor: number; vapor: number; arrugas: number; brillo: number; mX: number; mY: number;
};
const E0 = {cejas: 0, ceno: 0, asim: 0, parpado: 0, guino: 0, pupila: 1, tam: 1, rubor: 0.25, tiembla: 0, ladeaE: 0, agita: 1, rapido: 1, rizoP: 140, abre: 1, estira: 0, lagrima: 0, sudor: 0, vapor: 0, arrugas: 0, brillo: 0, mX: 0, mY: 0};
const EX: Record<Expresion, Ex> = {
  neutra: {...E0, ojos: 'normal', boca: 'plana', color: 'coral', parpado: 0.1},
  feliz: {...E0, ojos: 'normal', boca: 'sonrisa', color: 'coral', cejas: 0.35, pupila: 1.1, rubor: 0.6, ladeaE: -2, agita: 1.2, rizoP: 165, estira: 0.02},
  risa: {...E0, ojos: 'feliz', boca: 'risa', color: 'arcoiris', cejas: 0.5, rubor: 0.8, agita: 1.7, rapido: 1.8, rizoP: 190, abre: 1.05, estira: 0.04},
  sorpresa: {...E0, ojos: 'normal', boca: 'o', color: 'coral', cejas: 1.3, pupila: 0.85, tam: 1.18, rubor: 0.15, agita: 0.6, rizoP: 235, abre: 1.12, estira: 0.07, arrugas: 1},
  piensa: {...E0, ojos: 'normal', boca: 'lengua', color: 'coral', cejas: 0.3, ceno: 0.2, asim: 0.9, parpado: 0.2, rubor: 0.15, ladeaE: 5, agita: 0.7, rizoP: 150, mX: 0.45, mY: -0.65},
  duda: {...E0, ojos: 'normal', boca: 'mueca', color: 'coral', cejas: 0.3, ceno: 0.35, asim: -1, parpado: 0.1, guino: 0.3, rubor: 0.15, ladeaE: 9, agita: 0.8, rizoP: 120, sudor: 0.8, mX: -0.3},
  triste: {...E0, ojos: 'normal', boca: 'triste', color: 'azul', cejas: -0.1, ceno: -1, parpado: 0.38, pupila: 1.3, rubor: 0.1, ladeaE: 4, agita: 0.35, rapido: 0.6, rizoP: 40, abre: 1.18, estira: -0.06, lagrima: 1, mY: 0.35},
  orgullo: {...E0, ojos: 'normal', boca: 'ladeada', color: 'coral', cejas: 0.55, parpado: 0.55, rubor: 0.55, ladeaE: -7, rizoP: 175, estira: 0.04, brillo: 1},
  enfado: {...E0, ojos: 'rendija', boca: 'dientes', color: 'rojo', cejas: -0.6, ceno: 1.2, parpado: 0.28, rubor: 0, ladeaE: -2, agita: 1.3, rapido: 2.2, rizoP: 90, abre: 1.08, estira: -0.02, vapor: 1},
  miedo: {...E0, ojos: 'normal', boca: 'tiembla', color: 'blanco', cejas: 1.1, ceno: -0.9, pupila: 0.55, tam: 1.2, rubor: 0, tiembla: 1, agita: 0.5, rapido: 2.5, rizoP: 320, abre: 0.72, estira: 0.05, sudor: 1},
};

// Un brazo-tentáculo, en el marco del brazo DERECHO (el izquierdo es su espejo): nace en (110, −226),
// pasa cerca del control (cx, cy), llega a (tx, ty) y desde ahí la punta se enrosca rz grados en lg px.
type Brazo = {cx: number; cy: number; tx: number; ty: number; rz: number; lg: number};
type Mano = 'punta' | 'dedo' | 'pulgar' | 'palma';
const B_REPOSO: Brazo = {cx: 200, cy: -190, tx: 222, ty: -82, rz: -170, lg: 85};
const B_RASCA: Brazo = {cx: 330, cy: -450, tx: 72, ty: -592, rz: -70, lg: 55};
const B_SUSTO: Brazo = {cx: 300, cy: -330, tx: 262, ty: -505, rz: 120, lg: 70};
const B_ARRIBA: Brazo = {cx: 275, cy: -370, tx: 232, ty: -560, rz: 75, lg: 70};
const B_ENCOGE: Brazo = {cx: 232, cy: -200, tx: 288, ty: -268, rz: -150, lg: 75};
const B_PAJARITA: Brazo = {cx: 200, cy: -120, tx: 64, ty: -178, rz: -70, lg: 38};
const B_NUCA: Brazo = {cx: 330, cy: -420, tx: 168, ty: -520, rz: -80, lg: 50};
// poses de los gags comunes
const B_ANTICIPA: Brazo = {cx: 250, cy: -290, tx: 250, ty: -400, rz: 100, lg: 60};
const B_FROTA: Brazo = {cx: 200, cy: -140, tx: 44, ty: -250, rz: -50, lg: 40};
const B_DISCO_ARRIBA: Brazo = {cx: 250, cy: -400, tx: 290, ty: -600, rz: -40, lg: 60};
const B_DISCO_ABAJO: Brazo = {cx: 240, cy: -170, tx: 300, ty: -130, rz: -130, lg: 70};
const B_PECHO: Brazo = {cx: 150, cy: -100, tx: 12, ty: -150, rz: 120, lg: 45};
const B_FLORITURA_ARRIBA: Brazo = {cx: 280, cy: -380, tx: 262, ty: -525, rz: 120, lg: 70};
const B_FLORITURA_ABAJO: Brazo = {cx: 300, cy: -170, tx: 352, ty: -110, rz: -230, lg: 95};
const B_ESTIRA: Brazo = {cx: 250, cy: -420, tx: 215, ty: -720, rz: 50, lg: 60};
const B_TAPA: Brazo = {cx: 220, cy: -200, tx: 30, ty: -318, rz: -20, lg: 50};
const B_SUJETA: Brazo = {cx: 250, cy: -180, tx: 258, ty: -300, rz: -250, lg: 85};
const B_CABEZA: Brazo = {cx: 290, cy: -300, tx: 198, ty: -445, rz: -150, lg: 60};

type Ge = {I: Brazo; D: Brazo; manoI: Mano; manoD: Mano; ondea: number; rasca: number; hunde: number; ladea: number; salta: number; agitaB: number};
const G0 = {I: B_REPOSO, D: B_REPOSO, manoI: 'punta' as Mano, manoD: 'punta' as Mano, ondea: 0, rasca: 0, hunde: 0, ladea: 0, salta: 0, agitaB: 0};
const GE: Record<Gesto, Ge> = {
  reposo: G0,
  saluda: {...G0, D: {cx: 300, cy: -310, tx: 262, ty: -500, rz: 60, lg: 70}, ondea: 1, ladea: -4},
  senala: {...G0, D: {cx: 235, cy: -305, tx: 352, ty: -338, rz: -12, lg: 80}, manoD: 'dedo', ladea: 3},
  pulgar: {...G0, D: {cx: 205, cy: -300, tx: 262, ty: -318, rz: -80, lg: 52}, manoD: 'pulgar', ladea: -4},
  celebra: {...G0, I: B_ARRIBA, D: B_ARRIBA, salta: 1, agitaB: 1},
  explica: {...G0, I: {cx: 205, cy: -165, tx: 268, ty: -212, rz: -125, lg: 70}, D: {cx: 250, cy: -255, tx: 305, ty: -372, rz: -110, lg: 70}, manoI: 'palma', manoD: 'palma'},
  encoge: {...G0, I: B_ENCOGE, D: B_ENCOGE, manoI: 'palma', manoD: 'palma', hunde: 14, ladea: 9},
  piensa: {...G0, I: {cx: 190, cy: -115, tx: 42, ty: -208, rz: 62, lg: 42}, D: B_RASCA, rasca: 1, ladea: 7},
};
const CAMPOS_B = ['cx', 'cy', 'tx', 'ty', 'rz', 'lg'] as const;

// Las seis patas: dónde nacen bajo el manto, dónde tocan el suelo y si van detrás.
const PATAS = [
  {bx: -96, gx: -218, atras: false, largo: 95},
  {bx: -58, gx: -142, atras: true, largo: 80},
  {bx: -20, gx: -64, atras: false, largo: 66},
  {bx: 20, gx: 64, atras: false, largo: 66},
  {bx: 58, gx: 142, atras: true, largo: 80},
  {bx: 96, gx: 218, atras: false, largo: 95},
];

// dónde se hace el nudo (a su derecha, contra el fondo, para que se lea)
const NUDO: V = [250, -168];

// nube de tinta: [x, y, radio]
const NUBE: [number, number, number][] = [
  [0, -345, 190], [-150, -250, 128], [152, -258, 130], [-118, -470, 128], [120, -478, 122], [0, -582, 110],
  [-205, -112, 100], [205, -112, 100], [0, -140, 150], [-98, -46, 96], [98, -46, 96], [-236, -338, 82], [240, -366, 80],
];

// ─────────────────────────── utilidades ───────────────────────────

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const num = (v: unknown) => (typeof v === 'number' ? v : v === true ? 1 : 0);
const rad = (g: number) => (g * Math.PI) / 180;
const lerp = (a: number, b: number, w: number) => a + (b - a) * w;
const tramo = (k: number, a: number, b: number) => cl((k - a) / (b - a));
const suave = (t: number) => t * t * (3 - 2 * t);
const saleRebote = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
/** Sube de a a b, se mantiene y baja de c a d (0 fuera). */
const env = (k: number, a: number, b: number, c: number, d: number) => (k < 0 ? 0 : suave(tramo(k, a, b)) * (1 - suave(tramo(k, c, d))));
const pico = (k: number, c: number, a: number) => (k < 0 ? 0 : Math.max(0, 1 - Math.abs(k - c) / a));
const mezB = (a: Brazo, b: Brazo, w: number): Brazo =>
  w <= 0 ? a : {cx: lerp(a.cx, b.cx, w), cy: lerp(a.cy, b.cy, w), tx: lerp(a.tx, b.tx, w), ty: lerp(a.ty, b.ty, w), rz: lerp(a.rz, b.rz, w), lg: lerp(a.lg, b.lg, w)};
const f1 = (v: number) => Math.round(v * 10) / 10;

/** La parte de una elipse que queda por debajo de y = y0 (párpados sin clipPath). */
const debajo = (cx: number, cy: number, rx: number, ry: number, y0: number, fill: string) => {
  if (y0 >= cy + ry) return null;
  if (y0 <= cy - ry) return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} />;
  const d = rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
  return <path d={`M ${cx - d} ${y0} L ${cx + d} ${y0} A ${rx} ${ry} 0 ${y0 < cy ? 1 : 0} 1 ${cx - d} ${y0} Z`} fill={fill} />;
};

const bez = (a: V, c: V, b: V, t: number): V => {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};

const remuestrea = (pts: V[], n: number): V[] => {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const S = L[L.length - 1] || 1;
  const o: V[] = [];
  let j = 0;
  for (let i = 0; i < n; i++) {
    const l = (S * i) / (n - 1);
    while (j < L.length - 2 && L[j + 1] < l) j++;
    const k = (l - L[j]) / (L[j + 1] - L[j] || 1);
    o.push([lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)]);
  }
  return o;
};

/** Línea central de un tentáculo: curva de la base al objetivo pasando cerca del control y,
 *  desde ahí, la punta enroscándose `rizo` grados (cada vez más cerrada) a lo largo de `largo` px. */
const lineaTentaculo = (b: V, c: V, t: V, rizo: number, largo: number, suelo = Infinity): V[] => {
  const pts: V[] = [];
  for (let i = 0; i <= 12; i++) pts.push(bez(b, c, t, i / 12));
  let a = Math.atan2(t[1] - c[1], t[0] - c[0]);
  let [x, y] = t;
  const nR = 8;
  const W = nR + (0.35 * nR * (nR - 1)) / 2;
  for (let i = 0; i < nR; i++) {
    a += (rad(rizo) * (1 + 0.35 * i)) / W;
    const l = (largo / nR) * (1 - i * 0.05);
    x += Math.cos(a) * l;
    y += Math.sin(a) * l;
    pts.push([x, y]);
  }
  return remuestrea(pts.map(([px, py]) => [px, Math.min(py, suelo)] as V), 26);
};

const curva = (pts: V[], ini: 'M' | 'L') => {
  let d = `${ini} ${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q ${f1(pts[i][0])} ${f1(pts[i][1])} ${f1(mx)} ${f1(my)}`;
  }
  const u = pts[pts.length - 1];
  return `${d} L ${f1(u[0])} ${f1(u[1])}`;
};

/** Contorno de un tentáculo que se afina de h0 a h1 (medio grosor), con la punta redonda. */
const formaTentaculo = (pts: V[], h0: number, h1: number) => {
  const n = pts.length;
  const L = [0];
  for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const S = L[n - 1] || 1;
  const hs = L.map((l) => h0 + (h1 - h0) * Math.pow(l / S, 0.8));
  const nor = pts.map((_, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const d = Math.hypot(dx, dy) || 1;
    return [-dy / d, dx / d] as V;
  });
  const iz = pts.map((p, i) => [p[0] + nor[i][0] * hs[i], p[1] + nor[i][1] * hs[i]] as V);
  const de = pts.map((p, i) => [p[0] - nor[i][0] * hs[i], p[1] - nor[i][1] * hs[i]] as V);
  const u = de[n - 1];
  const d = `${curva(iz, 'M')} A ${f1(h1)} ${f1(h1)} 0 0 0 ${f1(u[0])} ${f1(u[1])} ${curva([...de].reverse(), 'L')} Z`;
  // hacia qué lado se enrosca la punta: ahí van las ventosas
  let giro = 0;
  for (let i = Math.floor(n * 0.45); i < n - 2; i++) {
    const ax = pts[i + 1][0] - pts[i][0];
    const ay = pts[i + 1][1] - pts[i][1];
    const bx = pts[i + 2][0] - pts[i + 1][0];
    const by = pts[i + 2][1] - pts[i + 1][1];
    giro += ax * by - ay * bx;
  }
  return {d, hs, nor, L, S, lado: giro >= 0 ? 1 : -1};
};

/** Estrellita de cuatro puntas. */
const estrella = (x: number, y: number, r: number) =>
  `M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z`;

// ─────────────────────────── cosas que sujeta ───────────────────────────

const Objeto: React.FC<{tipo: string; x: number; y: number; rot?: number; esc?: number; f: number}> = ({tipo, x, y, rot = 0, esc = 1, f}) => {
  const t = `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${esc})`;
  switch (tipo) {
    case 'tiza':
      return (
        <g transform={t}>
          <rect x={-36} y={-6} width={72} height={20} rx={10} fill="#c9c0ea" />
          <rect x={-36} y={-11} width={72} height={20} rx={10} fill="#fbf8ff" />
          <rect x={18} y={-11} width={18} height={20} rx={9} fill="#ffe6f3" />
          <line x1={-26} y1={-5} x2={8} y2={-5} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          <circle cx={42} cy={4} r={3} fill="#fbf8ff" opacity={0.6} />
        </g>
      );
    case 'libro':
      return (
        <g transform={t}>
          <rect x={-38} y={-46} width={76} height={92} rx={12} fill={oscurece('#9b7bff')} transform="translate(0 8)" />
          <rect x={26} y={-40} width={16} height={84} rx={6} fill={CREMA} />
          {[-26, -12, 2, 16, 30].map((yy) => (
            <line key={`hoja${yy}`} x1={30} y1={yy} x2={40} y2={yy} stroke={CREMA_S} strokeWidth={2} strokeLinecap="round" />
          ))}
          <rect x={-38} y={-46} width={70} height={92} rx={12} fill="#9b7bff" />
          <rect x={-38} y={-46} width={14} height={92} rx={7} fill={oscurece('#9b7bff', 0.85)} />
          {/* un átomo en la tapa */}
          <g stroke={AMARILLO} strokeWidth={4} fill="none">
            <ellipse cx={4} cy={0} rx={20} ry={8} />
            <ellipse cx={4} cy={0} rx={20} ry={8} transform="rotate(60 4 0)" />
            <ellipse cx={4} cy={0} rx={20} ry={8} transform="rotate(-60 4 0)" />
          </g>
          <circle cx={4} cy={0} r={4.5} fill={AMARILLO} />
          <path d="M -16 -38 Q 6 -42 24 -38" stroke="rgba(255,255,255,.45)" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'taza':
      return (
        <g transform={t}>
          {[0, 1].map((i) => {
            const k = ((f + i * 17) % 34) / 34;
            return (
              <path key={`vaho${i}`} d={`M ${-8 + i * 16} ${-38 - k * 40} q -8 -10 0 -20 q 8 -10 0 -20`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55 * Math.sin(k * Math.PI)} />
            );
          })}
          <circle cx={32} cy={2} r={16} stroke="#d6c7ee" strokeWidth={9} fill="none" transform="translate(0 6)" />
          <circle cx={32} cy={2} r={16} stroke="#fff6ea" strokeWidth={9} fill="none" />
          <rect x={-30} y={-32} width={60} height={64} rx={14} fill="#d6c7ee" transform="translate(0 8)" />
          <rect x={-30} y={-32} width={60} height={64} rx={14} fill="#fff6ea" />
          <ellipse cx={0} cy={-28} rx={26} ry={6} fill="#a8622f" />
          <rect x={-30} y={-4} width={60} height={12} fill={PAJARITA} />
          <path d="M -20 -18 L -20 20" stroke="rgba(255,255,255,.9)" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'lupa':
      return (
        <g transform={t}>
          <rect x={-8} y={20} width={16} height={52} rx={8} fill="#8a4f2c" />
          <circle cx={0} cy={-12} r={36} fill="#bdf4ff" opacity={0.4} />
          <circle cx={0} cy={-8} r={36} stroke={oscurece(AMARILLO)} strokeWidth={12} fill="none" />
          <circle cx={0} cy={-12} r={36} stroke={AMARILLO} strokeWidth={12} fill="none" />
          <path d="M -20 -28 A 24 24 0 0 1 2 -38" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      );
    default:
      return null;
  }
};

// ─────────────────────────── el personaje ───────────────────────────

export const Personaje: React.FC<PropsPersonaje> = (props) => {
  const semilla = props.semilla ?? 'otto';
  const {f, p, r, ra, vida, boca, hace} = usePersonaje({...props, semilla}, (q) => {
    const {ojos, boca: tb, color, ...numeros} = EX[q.expresion] ?? EX.feliz;
    const g = GE[q.gesto] ?? GE.reposo;
    const x = q.extra ?? {};
    const nombre: NombreColor = typeof x.color === 'string' && x.color in COLORES ? (x.color as NombreColor) : color;
    const [ca, cb] = COLORES[nombre];
    const brazos: Record<string, number> = {};
    for (const c of CAMPOS_B) {
      brazos[`I${c}`] = g.I[c];
      brazos[`D${c}`] = g.D[c];
    }
    return {
      ...numeros, ojosT: ojos, bocaT: tb,
      cAr: ca[0], cAg: ca[1], cAb: ca[2], cBr: cb[0], cBg: cb[1], cBb: cb[2], arco: nombre === 'arcoiris' ? 1 : 0,
      ...brazos, manoI: g.manoI, manoD: g.manoD, ondea: g.ondea, rasca: g.rasca, hunde: g.hunde, ladea: g.ladea, salta: g.salta, agitaB: g.agitaB,
      camu: cl(num(x.camuflaje)), ondula: x.ondula === undefined ? 1 : cl(num(x.ondula), 0, 2),
      sujeta: typeof x.sujeta === 'string' ? x.sujeta : '',
      // si el brazo izquierdo no gesticula, levanta lo que sujeta a la altura del pecho
      sujetaW: typeof x.sujeta === 'string' && x.sujeta !== '' && ['reposo', 'saluda', 'senala', 'pulgar'].includes(q.gesto) ? 1 : 0,
      giro: q.voltea ? -1 : 1,
    };
  });
  const n = (k: string) => (typeof r[k] === 'number' ? (r[k] as number) : 0);
  const na = (k: string) => (typeof ra[k] === 'number' ? (ra[k] as number) : 0);
  const id = semilla.replace(/[^a-zA-Z0-9_-]/g, '');

  const s = Math.max(0.01, p.s);
  const giro = n('giro');
  const gx = (giro < 0 ? -1 : 1) * Math.max(0.12, Math.abs(giro));
  const andar = cicloAndar(f, p.anda, semilla);
  const andarA = cicloAndar(f - 2, na('anda'), semilla);
  const ond = n('ondula');
  const resp = vida.respira;
  const sujeta = typeof r.sujeta === 'string' ? r.sujeta : '';

  // ── estado de la cara y el cuerpo (lo que los gags y las manías pueden tocar) ──
  let cejas = n('cejas');
  let ceno = n('ceno');
  let asim = n('asim');
  let parpado = n('parpado');
  let guino = n('guino');
  let pupila = n('pupila');
  let tam = n('tam');
  let rubor = n('rubor');
  const tiembla = n('tiembla');
  let agita = n('agita') * ond;
  let rapido = n('rapido');
  let rizoP = n('rizoP');
  const abre = n('abre');
  let estira = n('estira');
  const lagrima = n('lagrima');
  let sudor = n('sudor');
  let vapor = n('vapor');
  const arrugas = n('arrugas');
  let brillo = n('brillo');
  let ojosT = r.ojosT as Ojos;
  let bocaT = r.bocaT as TipoBoca;
  let top: number[] = [n('cAr'), n('cAg'), n('cAb')];
  let bot: number[] = [n('cBr'), n('cBg'), n('cBb')];
  let arco = n('arco');
  let camu = n('camu');
  let mx = p.miraX + n('mX');
  let my = p.miraY + n('mY');
  let salto = 0;
  let inclina = 0;
  let hunde = n('hunde');
  let parpadeoExtra = 0;
  let ojosEncima = 0;
  let bowRot = 0;
  let onda = 0; // las motitas laten (cambio de color)
  let chispas = 0; // estrellitas al deshacer el nudo
  let palmada = 0; // chispazos de las palmadas
  let nudoVisible = false;
  const rizoPata = [0, 0, 0, 0, 0, 0];
  const alzaPata = [0, 0, 0, 0, 0, 0];
  let desplX = 0; // el cuerpo entero se desplaza (retroceso, contoneo)
  let patina = 0; // las patas resbalan hacia delante
  let angExtra = 0; // giro extra del manto
  let tiemblaExtra = 0;
  let mareo = 0; // pupilas que dan vueltas y estrellitas
  let bostezoA = 0; // lo abierta que está la boca del bostezo
  let lagrimaB = 0;
  let notas = 0;
  let gotasAgobio = 0;
  let sacudida = 0;
  const patasOver: ((Brazo & {w: number}) | null)[] = [null, null, null, null, null, null];
  const brazoDe = (pre: 'I' | 'D'): Brazo => ({cx: n(`${pre}cx`), cy: n(`${pre}cy`), tx: n(`${pre}tx`), ty: n(`${pre}ty`), rz: n(`${pre}rz`), lg: n(`${pre}lg`)});
  let brI = brazoDe('I');
  let brD = brazoDe('D');
  let manoI = r.manoI as Mano;
  let manoD = r.manoD as Mano;

  brI = mezB(brI, B_SUJETA, n('sujetaW'));

  // rasca la cabeza en «piensa» (y en la manía), cada brazo con su vaivén
  if (n('rasca') > 0) brD = {...brD, tx: brD.tx + Math.sin(f / 2.2) * 12 * n('rasca'), rz: brD.rz + Math.sin(f / 2.2 + 1) * 14 * n('rasca')};

  // ── gags ──
  const gag = typeof r.gag === 'string' ? r.gag : '';
  const kG = hace('gag');
  const durG = FICHA.gags?.[gag]?.dur ?? 0;
  const enGag = gag !== '' && kG >= 0 && kG <= durG;
  const kDe = (nombre: string) => (enGag && gag === nombre ? kG : -1);
  const kT = kDe('tinta');
  const kN = kDe('nudo');
  const kA = kDe('aplauso');
  const kC = kDe('camuflaje');
  const kM = kDe('malabares');

  if (kT >= 0) {
    // respingo → ¡puf! nube de tinta → asoman los ojos → se disipa y sonríe cortado
    const susto = env(kT, 0, 4, 46, 56);
    top = mezclaC(top, COLORES.blanco[0], susto);
    bot = mezclaC(bot, COLORES.blanco[1], susto);
    arco *= 1 - susto;
    tam = lerp(tam, 1.22, susto);
    pupila = lerp(pupila, 0.5, susto);
    cejas = lerp(cejas, 1.1, susto);
    ceno = lerp(ceno, -0.9, susto);
    parpado = lerp(parpado, 0, susto);
    ojosT = 'normal';
    bocaT = kT < 48 ? 'o' : 'sonrisa';
    const brinco = Math.sin(Math.PI * tramo(kT, 0, 13));
    salto += brinco * 60;
    estira += brinco * 0.1;
    rizoP = lerp(rizoP, 320, susto);
    const bw = env(kT, 0, 4, 9, 15); // los brazos se recogen antes de que la nube crezca
    brI = mezB(brI, B_SUSTO, bw);
    brD = mezB(brD, B_SUSTO, bw);
    ojosEncima = env(kT, 9, 12, 46, 52);
    mx = lerp(mx, kT < 30 ? -0.85 : 0.85, env(kT, 17, 20, 41, 45));
    parpadeoExtra = Math.max(pico(kT, 26, 3), pico(kT, 38, 3));
    rubor = lerp(rubor, 1, env(kT, 48, 52, 58, 64));
  }

  if (kN >= 0) {
    // lleva los dos brazos a un lado, se lía, forcejea sudando, ¡pop!, y se rasca la nuca avergonzado
    const cruza = env(kN, 0, 10, 40, 43);
    const forcejea = env(kN, 10, 14, 36, 40);
    const pop = env(kN, 41, 44, 47, 55);
    const verg = env(kN, 48, 53, 60, 66);
    const jit = Math.sin(kN * 1.5) * 9 * forcejea;
    // las puntas salen del nudo por arriba, retorciéndose
    brI = mezB(brI, {cx: 0, cy: -70,tx: -NUDO[0] + 10 - jit, ty: NUDO[1] + 4 + jit * 0.5, rz: 150 + jit * 4, lg: 75}, cruza);
    brD = mezB(brD, {cx: 250, cy: -120, tx: NUDO[0] + 12 + jit, ty: NUDO[1] + 2 - jit * 0.5, rz: -150 - jit * 4, lg: 75}, cruza);
    brI = mezB(brI, {cx: 300, cy: -300, tx: 300, ty: -470, rz: 80, lg: 70}, pop);
    brD = mezB(brD, {cx: 300, cy: -300, tx: 300, ty: -470, rz: 80, lg: 70}, pop);
    brD = mezB(brD, {...B_NUCA, tx: B_NUCA.tx + Math.sin(kN * 1.6) * 10}, verg);
    nudoVisible = cruza > 0.8;
    inclina += Math.sin(kN * 1.3) * 5 * forcejea;
    my = lerp(my, 0.75, cruza);
    mx = lerp(lerp(mx, 0.9, cruza), -0.7, verg);
    asim = lerp(asim, -1, forcejea);
    cejas = lerp(cejas, 0.4, forcejea);
    ceno = lerp(ceno, -0.4, forcejea);
    sudor = Math.max(sudor, forcejea);
    if (forcejea > 0.5) bocaT = 'tiembla';
    if (pop > 0.5) bocaT = 'o';
    if (verg > 0.4) bocaT = 'sonrisa';
    const sonrojo = Math.max(forcejea, verg);
    rubor = lerp(rubor, 1, sonrojo);
    top = mezclaC(top, rgb('#ff4f8a'), 0.35 * sonrojo);
    chispas = pop;
    salto += Math.sin(Math.PI * tramo(kN, 41, 50)) * 30;
  }

  if (kA >= 0) {
    // seis tentáculos por parejas: los brazos con las patas de fuera a los lados, y las dos de
    // atrás por encima de la cabeza; se sostiene con las dos del centro
    const w = env(kA, 0, 7, 46, 56);
    const fa = Math.max(0, kA - 7);
    const abierto = Math.abs(Math.cos((fa * Math.PI) / 7));
    const gap = 6 + 50 * abierto;
    palmada = w > 0.6 && abierto < 0.3 ? 1 - abierto / 0.3 : 0;
    arco = Math.max(arco, w);
    if (w > 0.5) {
      bocaT = 'risa';
      ojosT = 'feliz';
    }
    rubor = lerp(rubor, 0.9, w);
    const bA: Brazo = {cx: 330, cy: -560, tx: 282, ty: -408 - gap / 2, rz: 0, lg: 24};
    brI = mezB(brI, bA, w);
    brD = mezB(brD, bA, w);
    for (const l of [-1, 1]) {
      patasOver[l < 0 ? 0 : 5] = {cx: l * 330, cy: -120, tx: l * 282, ty: -352 + gap / 2, rz: 0, lg: 24, w};
      patasOver[l < 0 ? 1 : 4] = {cx: l * 270, cy: -720, tx: l * (12 + gap / 2), ty: -664, rz: 0, lg: 22, w};
    }
    salto += (1 - abierto) * 12 * w;
  }

  if (kC >= 0) {
    // se agazapa mirando a los lados, se funde con el fondo, ojos que parpadean, ¡tachán!
    const agazapa = env(kC, 0, 8, 58, 66);
    estira -= 0.07 * agazapa;
    hunde += 12 * agazapa;
    parpado = lerp(parpado, 0.42, env(kC, 0, 5, 20, 26));
    mx = lerp(mx, kC < 6 ? -0.75 : 0.75, env(kC, 1, 3, 9, 12));
    camu = Math.max(camu, env(kC, 10, 22, 58, 65));
    onda = Math.max(onda, env(kC, 6, 10, 20, 26), env(kC, 56, 60, 66, 72));
    mx = lerp(mx, kC < 38 ? -0.85 : 0.85, env(kC, 26, 29, 50, 53));
    parpadeoExtra = Math.max(pico(kC, 33, 3), pico(kC, 46, 3), pico(kC, 51, 3));
    const tachan = env(kC, 60, 63, 70, 78);
    salto += Math.sin(Math.PI * tramo(kC, 59, 70)) * 34;
    if (tachan > 0.3) bocaT = 'ladeada';
    brillo = Math.max(brillo, tachan);
    parpado = lerp(parpado, 0.5, tachan);
    brD = mezB(brD, B_ARRIBA, tachan);
  }

  // objetos en el aire de los malabares
  const malabares: {tipo: string; x: number; y: number; rot: number; op: number}[] = [];
  if (kM >= 0) {
    const w = env(kM, 0, 6, 62, 72);
    const juega = env(kM, 2, 8, 46, 50);
    const th = (kM * 2 * Math.PI) / 26;
    const brM = (ph: number): Brazo => ({cx: 250, cy: -290, tx: 205, ty: -392 - 60 * Math.max(0, Math.sin(th + ph)), rz: -115, lg: 55});
    brD = mezB(brD, brM(0), juega);
    brI = mezB(brI, brM(Math.PI), juega);
    const lanza = env(kM, 45, 48, 55, 60);
    brI = mezB(brI, B_ARRIBA, lanza);
    brD = mezB(brD, B_ARRIBA, lanza);
    const encoge = env(kM, 60, 63, 68, 72);
    brI = mezB(brI, B_ENCOGE, encoge);
    brD = mezB(brD, B_ENCOGE, encoge);
    hunde += 12 * encoge;
    my = lerp(my, -0.95, w);
    mx = lerp(mx, Math.cos(th) * 0.6, juega);
    bocaT = kM < 46 ? 'lengua' : kM < 60 ? 'o' : 'ladeada';
    asim = lerp(asim, -1, encoge);
    const sube = Math.max(0, kM - 47);
    ['taza', 'libro', 'tiza'].forEach((tipo, j) => {
      const a = th + (j * 2 * Math.PI) / 3;
      const aparece = tramo(kM, 1 + j * 3, 5 + j * 3);
      if (aparece <= 0) return;
      malabares.push({tipo, x: 175 * Math.cos(a), y: -600 + 150 * Math.sin(a) - sube * sube * 14, rot: (a * 180) / Math.PI * 1.5, op: aparece * (1 - tramo(kM, 55, 60))});
    });
  }

  // ── gags comunes, a la manera de Otto ──
  const kE = kDe('estornudo');
  const kB = kDe('baile');
  const kR = kDe('reverencia');
  const kBo = kDe('bostezo');
  const kAg = kDe('agobio');

  if (kE >= 0) {
    // a… a… (se hincha y echa el manto atrás, temblando) → ¡ACHÍS! (sale despedido hacia atrás,
    // ráfaga de gotitas y una bocanada de tinta, la pajarita gira como una hélice) → mareado → se frota
    const aa = suave(tramo(kE, 0, 18)) * (1 - tramo(kE, 19, 21));
    const temblor = kE < 19 ? Math.sin(kE * 2.3) * aa : 0;
    estira += 0.11 * aa;
    angExtra -= 8 * aa + temblor * 2;
    my = lerp(my, -0.75, aa);
    parpado = lerp(parpado, 0.55 + 0.12 * temblor, aa);
    cejas = lerp(cejas, 0.9, aa);
    ceno = lerp(ceno, -0.5, aa);
    if (aa > 0.2) bocaT = 'o';
    brI = mezB(brI, B_ANTICIPA, aa);
    brD = mezB(brD, B_ANTICIPA, aa);
    const golpe = env(kE, 19, 21, 25, 33);
    if (kE >= 19 && kE < 27) {
      ojosT = 'apretados';
      bocaT = 'bostezo';
      bostezoA = 0.75;
    }
    estira -= 0.17 * golpe;
    angExtra += 12 * golpe;
    my = lerp(my, 0.4, golpe);
    desplX -= 70 * suave(tramo(kE, 19, 22)) * (1 - suave(tramo(kE, 30, 52)));
    patina += 34 * golpe;
    salto += 26 * Math.sin(Math.PI * tramo(kE, 19, 30));
    brI = mezB(brI, B_SUSTO, golpe);
    brD = mezB(brD, B_SUSTO, golpe);
    rizoP = lerp(rizoP, 260, golpe);
    bowRot += 360 * saleRebote(tramo(kE, 20, 34));
    // aturdido
    mareo = env(kE, 27, 31, 46, 52);
    angExtra += Math.sin(kE * 0.55) * 7 * mareo;
    if (mareo > 0.4) bocaT = 'mueca';
    asim = lerp(asim, 0.8, mareo);
    // se frota la boca con la punta de un tentáculo, cortado
    const frota = env(kE, 44, 48, 56, 62);
    brD = mezB(brD, {...B_FROTA, tx: B_FROTA.tx + Math.sin(kE * 1.5) * 12}, frota);
    if (frota > 0.4) bocaT = 'sonrisa';
    rubor = lerp(rubor, 0.9, frota);
    mx = lerp(mx, -0.5, frota);
  }

  if (kB >= 0) {
    // bailecito de victoria: contoneo a contratiempo, saltitos, brazos de discoteca alternos,
    // una ola que recorre las seis patas y las motitas encendidas como luces de fiesta
    const w = env(kB, 0, 6, 62, 72);
    const t = (kB / 24) * 2 * Math.PI;
    const s1 = Math.sin(t);
    inclina += 9 * s1 * w;
    desplX += 16 * s1 * w;
    angExtra -= 9 * s1 * w;
    salto += 22 * Math.abs(Math.sin(t)) * w;
    estira += 0.06 * w * (Math.abs(Math.sin(t)) - 0.4);
    const arriba = (s1 + 1) / 2;
    brD = mezB(brD, mezB(B_DISCO_ABAJO, B_DISCO_ARRIBA, arriba), w);
    brI = mezB(brI, mezB(B_DISCO_ABAJO, B_DISCO_ARRIBA, 1 - arriba), w);
    for (let i = 0; i < 6; i++) {
      const ola = Math.max(0, Math.sin(kB / 3.2 - i * 0.9));
      rizoPata[i] += 150 * w * ola;
      alzaPata[i] += 26 * w * ola;
    }
    if (w > 0.4) {
      ojosT = 'feliz';
      bocaT = 'risa';
    }
    rubor = lerp(rubor, 0.9, w);
    onda = Math.max(onda, w);
    notas = w;
    bowRot += 12 * Math.sin(t * 2) * w;
  }

  if (kR >= 0) {
    // reverencia teatral: floritura con un tentáculo y el otro al pecho, se dobla hasta el suelo,
    // y se incorpora con un guiño y el pulgar arriba
    const pre = env(kR, 0, 7, 14, 22);
    const baja = env(kR, 8, 22, 40, 50);
    const guina = env(kR, 46, 50, 60, 68);
    estira += 0.06 * pre - 0.13 * baja;
    hunde += 60 * baja;
    inclina += 15 * baja;
    angExtra += 10 * baja;
    my = lerp(my, 0.9, baja);
    if (baja > 0.5) {
      ojosT = 'feliz';
      bocaT = 'sonrisa';
    }
    brD = mezB(brD, B_PECHO, Math.max(pre, baja));
    brI = mezB(brI, mezB(B_FLORITURA_ARRIBA, B_FLORITURA_ABAJO, suave(tramo(kR, 8, 22))), Math.max(pre, baja));
    for (const i of [2, 3]) rizoPata[i] += 90 * baja; // «cruza las piernas»
    salto += 14 * Math.sin(Math.PI * tramo(kR, 44, 54));
    guino = Math.max(guino, 1.2 * guina);
    if (guina > 0.4) bocaT = 'ladeada';
    brillo = Math.max(brillo, guina);
    brD = mezB(brD, GE.pulgar.D, guina);
    if (guina > 0.5) manoD = 'pulgar';
    rubor = lerp(rubor, 0.8, Math.max(baja, guina));
  }

  if (kBo >= 0) {
    // se estira de puntillas con los brazos al cielo, bosteza enorme (lagrimita), se tapa la
    // boca con educación, se le cierran los ojos y se despierta de una sacudida de cabeza
    const estiraB = env(kBo, 0, 12, 18, 28);
    const abreB = env(kBo, 12, 24, 40, 50);
    const tapa = env(kBo, 34, 40, 50, 56);
    const sueno = env(kBo, 46, 52, 60, 66);
    estira += 0.14 * estiraB + 0.06 * abreB;
    salto += 18 * estiraB;
    rizoP = lerp(rizoP, 50, estiraB);
    brI = mezB(brI, B_ESTIRA, estiraB);
    brD = mezB(brD, B_ESTIRA, estiraB);
    angExtra -= 6 * abreB;
    if (estiraB > 0.35 || abreB > 0.3) ojosT = 'apretados';
    bostezoA = Math.max(bostezoA, abreB);
    if (abreB > 0.05) bocaT = 'bostezo';
    lagrimaB = env(kBo, 20, 26, 52, 60);
    brI = mezB(brI, B_TAPA, tapa);
    parpado = lerp(parpado, 0.72, sueno);
    cejas = lerp(cejas, -0.15, sueno);
    if (sueno > 0.3 && abreB < 0.3) bocaT = 'plana';
    const despierta = env(kBo, 62, 64, 68, 72);
    angExtra += Math.sin(kBo * 1.6) * 10 * despierta;
    tiemblaExtra += 3 * despierta;
  }

  if (kAg >= 0) {
    // demasiada información: se agarra la cabeza, ojos en espiral, los colores se le disparan,
    // echa humo y suda; se sacude como un perro mojado y, aliviado, se coloca la pajarita
    const sube = env(kAg, 0, 12, 48, 52);
    sacudida = env(kAg, 49, 51, 56, 60);
    const alivio = env(kAg, 58, 62, 72, 78);
    const jit = Math.sin(kAg * 1.7) * 9 * sube;
    brI = mezB(brI, {...B_CABEZA, tx: B_CABEZA.tx - jit}, sube);
    brD = mezB(brD, {...B_CABEZA, tx: B_CABEZA.tx + jit}, sube);
    if (sube > 0.5) {
      ojosT = 'espiral';
      bocaT = 'tiembla';
    }
    cejas = lerp(cejas, 1, sube);
    ceno = lerp(ceno, -0.9, sube);
    sudor = Math.max(sudor, sube);
    vapor = Math.max(vapor, env(kAg, 12, 18, 48, 54));
    gotasAgobio = sube;
    agita += 2.2 * sube;
    rapido = lerp(rapido, 3, sube);
    tiemblaExtra += 3.5 * sube;
    onda = Math.max(onda, sube);
    const loco = env(kAg, 14, 18, 44, 50);
    const [ca, cb] = COLORES[(['rojo', 'azul', 'blanco', 'coral'] as NombreColor[])[Math.floor(kAg / 4) % 4]];
    top = mezclaC(top, ca, 0.6 * loco);
    bot = mezclaC(bot, cb, 0.6 * loco);
    angExtra += Math.sin(kAg * 2.3) * 16 * sacudida;
    inclina += Math.sin(kAg * 2.3 + 0.6) * 7 * sacudida;
    if (sacudida > 0.3) ojosT = 'apretados';
    brD = mezB(brD, B_PAJARITA, alivio);
    bowRot += Math.sin(kAg * 0.5) * 12 * alivio;
    if (alivio > 0.4) bocaT = 'sonrisa';
    parpado = lerp(parpado, 0.35, alivio);
  }

  // ── micro-manías: cada 4-7 s, a destiempo según la semilla, una cosita sutil ──
  const lm = 130 + Math.floor(random(`${semilla}-lm`) * 80);
  const fm = f + Math.floor(random(`${semilla}-om`) * lm);
  const im = Math.floor(fm / lm);
  const tm = fm - im * lm;
  const qm = random(`${semilla}-mania${im}`);
  const ladoM = random(`${semilla}-ml${im}`) < 0.5 ? -1 : 1;
  const wm = tm < 40 ? Math.sin((tm / 40) * Math.PI) : 0;
  const quieto = p.anda < 0.1 && !enGag;
  const izqLibre = quieto && ['reposo', 'saluda', 'senala', 'pulgar'].includes(p.gesto) && !sujeta;
  const derLibre = quieto && p.gesto === 'reposo';
  if (!enGag && wm > 0) {
    if (qm < 0.22 && izqLibre) brI = mezB(brI, {...B_RASCA, tx: B_RASCA.tx + Math.sin(f / 2.2) * 12}, wm);
    else if (qm < 0.42 && derLibre) {
      brD = mezB(brD, B_PAJARITA, wm);
      bowRot += Math.sin(tm * 0.45) * 14 * wm;
    } else if (qm < 0.62) {
      mx += ladoM * 0.7 * wm;
      my -= 0.25 * wm;
    } else if (qm < 0.82) onda = Math.max(onda, wm);
    else rizoPata[ladoM < 0 ? 0 : 5] += 250 * wm;
  }

  mx = cl(mx, -1, 1);
  my = cl(my, -1, 1);
  agita = Math.max(0, agita);
  const fx = mx * 16;
  const fy = my * 10;

  // ── inercias, bote y aplastamiento ──
  const vy = ((p.salto - na('salto')) / s + (andar.bote - andarA.bote)) / 2; // + = sube
  const vx = ((p.x - na('x')) / s / 2) * (gx < 0 ? -1 : 1); // + = avanza
  const saltoTot = p.salto / s + salto;
  const enAire = saltoTot > 4;
  if (enAire) estira += cl(Math.abs(vy) * 0.012, 0, 0.1);
  if (saltoTot < 30 && vy < -1.5) estira -= 0.07;
  const saltito = n('salta') * Math.abs(Math.sin(f / 5.5)) * 22;
  const bote = andar.bote + saltito;
  const tiembleX = (tiembla + tiemblaExtra) * Math.sin(f * 1.9) * 3;

  // el manto: sube y baja, se ladea y se estira sobre el pivote donde nacen los tentáculos
  const mY = -bote + hunde - resp * 1.5;
  const ang = p.cabeza + n('ladea') + n('ladeaE') + vida.mece * 2.2 + mx * 3 - cl(vx * 0.8, -12, 12) + Math.sin(andar.fase * 2) * 2 * p.anda + angExtra;
  const sxM = 1 - estira * 0.6;
  const syM = 1 + estira + resp * 0.012;
  const tM = `translate(0 ${f1(mY)}) rotate(${f1(ang)} 0 ${PIV}) translate(0 ${PIV}) scale(${sxM.toFixed(4)} ${syM.toFixed(4)}) translate(0 ${-PIV})`;
  const enManto = (x: number, y: number): V => {
    const X = x * sxM;
    const Y = (y - PIV) * syM;
    const a = rad(ang);
    return [X * Math.cos(a) - Y * Math.sin(a), PIV + X * Math.sin(a) + Y * Math.cos(a) + mY];
  };

  // ── colores de este fotograma (y el arcoíris que corre por el cuerpo) ──
  const paradas = [0, 0.25, 0.5, 0.75, 1].map((o) => {
    const base = mezclaC(top, bot, o);
    return hex(arco > 0.01 ? mezclaC(base, hsl(o * 300 - f * 7, 0.95, 0.62), arco) : base);
  });
  const idPiel = `otto-piel-${id}`;
  const idSombra = `otto-sombra-${id}`;
  const idAtras = `otto-atras-${id}`;
  const gradiente = (gid: string, k: number) => (
    <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={0} y1={-590} x2={0} y2={0}>
      {paradas.map((c, i) => (
        <stop key={`${gid}-${i}`} offset={i / 4} stopColor={k === 1 ? c : oscurece(c, k)} />
      ))}
    </linearGradient>
  );
  const colMedio = hex(mezclaC(top, bot, 0.35));
  const colCeja = hex(mezclaC(rgb(TINTA), mezclaC(top, bot, 0.5), 0.28));
  const motaC = oscurece(colMedio, 0.8);

  // ── tentáculos ──
  const tentaculo = (key: string, pts: V[], h0: number, h1: number, relleno: string, conSombra = true) => {
    const t = formaTentaculo(pts, h0, h1);
    const ventosas: React.ReactNode[] = [];
    for (let i = 0; i < pts.length; i++) {
      const k = t.L[i] / t.S;
      if (k < 0.3 || k > 0.96 || i % 2 === 1) continue;
      const h = t.hs[i];
      const cx = pts[i][0] + t.nor[i][0] * h * 0.5 * t.lado;
      const cy = pts[i][1] + t.nor[i][1] * h * 0.5 * t.lado;
      const rr = h * 0.46;
      ventosas.push(
        <g key={`${key}-v${i}`}>
          <circle cx={f1(cx)} cy={f1(cy + 2)} r={f1(rr)} fill={CREMA_S} />
          <circle cx={f1(cx)} cy={f1(cy)} r={f1(rr)} fill={CREMA} />
          <circle cx={f1(cx)} cy={f1(cy + rr * 0.1)} r={f1(rr * 0.42)} fill={CREMA_S} opacity={0.8} />
        </g>,
      );
    }
    const brilloPts = pts.slice(2, Math.floor(pts.length * 0.55)).map((q, i) => [q[0] - t.nor[i + 2][0] * t.hs[i + 2] * 0.5 * t.lado, q[1] - t.nor[i + 2][1] * t.hs[i + 2] * 0.5 * t.lado] as V);
    return (
      <g key={key}>
        {conSombra && <path d={t.d} fill={`url(#${idSombra})`} transform="translate(0 10)" />}
        {conSombra && <circle cx={f1(pts[0][0])} cy={f1(pts[0][1] + 10)} r={h0} fill={`url(#${idSombra})`} />}
        <circle cx={f1(pts[0][0])} cy={f1(pts[0][1])} r={h0} fill={relleno} />
        <path d={t.d} fill={relleno} />
        {brilloPts.length > 2 && <path d={curva(brilloPts, 'M')} stroke="rgba(255,255,255,.32)" strokeWidth={h0 * 0.28} fill="none" strokeLinecap="round" />}
        {ventosas}
        {ond > 1.2 &&
          [-1, 1].map((l) => {
            // rayitas de movimiento junto a la punta: tentáculos inquietos (ondula > 1)
            const u = pts[pts.length - 3];
            const q = t.nor[pts.length - 3];
            const tx = pts[pts.length - 1][0] - pts[pts.length - 5][0];
            const ty = pts[pts.length - 1][1] - pts[pts.length - 5][1];
            const d = Math.hypot(tx, ty) || 1;
            const ox = u[0] + q[0] * l * 38;
            const oy = u[1] + q[1] * l * 38;
            return (
              <line key={`${key}-mov${l}`} x1={f1(ox - (tx / d) * 18)} y1={f1(oy - (ty / d) * 18)} x2={f1(ox + (tx / d) * 18)} y2={f1(oy + (ty / d) * 18)} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={Math.min(0.85, (ond - 1.2) * 1.1)} />
            );
          })}
      </g>
    );
  };

  const pata = (i: number) => {
    const P = PATAS[i];
    const out = Math.sign(P.gx);
    const fase = vida.r * 7 + i * 1.9;
    const ola = Math.sin((f * rapido) / 11 + fase);
    const ola2 = Math.sin((f * rapido) / 7.3 + fase * 1.7);
    const ph = andar.fase + (i % 2) * Math.PI + i * 0.3;
    const alza = Math.max(0, Math.sin(ph)) * p.anda * 40;
    const gX = P.gx * abre + Math.cos(ph) * 26 * p.anda + ola * 9 * agita - cl(vx * 1.5, -30, 30) + patina;
    const gY = -14 - alza - alzaPata[i] + cl(vy * 3, -45, 55) + (ola2 < 0 ? ola2 * 4 * agita : 0);
    let b: Brazo = {cx: P.bx + (gX - P.bx) * 0.12 + ola * 6 * agita, cy: gY - 6, tx: gX, ty: gY, rz: -out * (rizoP + rizoPata[i] + ola2 * 38 * agita), lg: P.largo};
    const ov = patasOver[i];
    if (ov) b = mezB(b, ov, ov.w);
    const B = enManto(P.bx, -238);
    const pts = lineaTentaculo(B, [b.cx, b.cy], [b.tx, b.ty], b.rz, b.lg, enAire || ov ? Infinity : -8);
    return tentaculo(`pata${i}`, pts, 30, 7.5,`url(#${P.atras ? idAtras : idPiel})`, !P.atras);
  };

  const brazo = (lado: -1 | 1) => {
    const b0 = lado < 0 ? brI : brD;
    const fase = vida.r * 5 + (lado < 0 ? 0 : 2.1);
    const ag = agita + n('agitaB') * 2;
    let tx = b0.tx + Math.sin(f / 17 + fase) * 6 * ond + Math.sin(f / 3.1 + fase) * 10 * n('agitaB');
    let ty = b0.ty + Math.cos(f / 21 + fase) * 6 * ond;
    let rz = b0.rz + Math.sin((f * rapido) / 13 + fase) * 16 * ag;
    if (lado > 0 && n('ondea') > 0) {
      tx += Math.sin(f / 2.8) * 28 * n('ondea');
      rz += Math.sin(f / 2.8 - 0.8) * 45 * n('ondea');
    }
    // se balancean al andar si cuelgan
    const cuelga = cl((ty + 200) / 100);
    ty += Math.sin(andar.fase + (lado < 0 ? 0 : Math.PI)) * 16 * p.anda * cuelga;
    const B = enManto(lado * 110, -226);
    const C = enManto(lado * b0.cx, b0.cy);
    const T = enManto(lado * tx, ty);
    // inercia: la punta se queda atrás al saltar y al avanzar
    const iy = cl(vy * 2.4, -30, 40);
    const ix = -cl(vx * 1.3, -30, 30);
    C[0] += ix * 0.5;
    C[1] += iy * 0.5;
    T[0] += ix;
    T[1] += iy;
    const pts = lineaTentaculo(B, C, T, rz * lado, b0.lg, enAire ? Infinity : -8);
    return {pts, lado, mano: lado < 0 ? manoI : manoD, T};
  };
  const brazos = [brazo(-1), brazo(1)];

  const brazoSvg = (b: ReturnType<typeof brazo>) => {
    const {pts, lado, mano} = b;
    const u = pts[pts.length - 1];
    const v = pts[pts.length - 3];
    const extra: React.ReactNode[] = [];
    if (mano === 'pulgar') {
      // puño enroscado donde la punta se levanta
      const [px, py] = b.T;
      extra.push(
        <g key={`puno${lado}`}>
          <circle cx={f1(px)} cy={f1(py + 8)} r={29} fill={`url(#${idSombra})`} />
          <circle cx={f1(px)} cy={f1(py)} r={29} fill={`url(#${idPiel})`} />
          {[-12, 0, 12].map((dy) => (
            <path key={`dedoP${dy}`} d={`M ${f1(px + 4)} ${f1(py + dy)} h 18`} stroke={CREMA} strokeWidth={7} strokeLinecap="round" />
          ))}
          <path d={`M ${f1(px - 16)} ${f1(py - 10)} q 6 -11 17 -12`} stroke="rgba(255,255,255,.45)" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={estrella(u[0] + 26, u[1] - 18, 13)} fill={AMARILLO} opacity={0.6 + 0.4 * Math.sin(f / 4)} />
        </g>,
      );
    }
    if (mano === 'dedo') {
      const a = Math.atan2(u[1] - v[1], u[0] - v[0]);
      extra.push(
        <g key={`senal${lado}`} stroke={AMARILLO} strokeWidth={5} strokeLinecap="round" opacity={0.75}>
          {[-0.5, 0, 0.5].map((da) => (
            <line key={`rayo${lado}${da}`} x1={f1(u[0] + Math.cos(a + da) * 22)} y1={f1(u[1] + Math.sin(a + da) * 22)} x2={f1(u[0] + Math.cos(a + da) * 38)} y2={f1(u[1] + Math.sin(a + da) * 38)} />
          ))}
        </g>,
      );
    }
    return (
      <g key={`brazo${lado}`}>
        {tentaculo(`tent${lado}`, pts, 26, 8, `url(#${idPiel})`)}
        {extra}
      </g>
    );
  };

  // lo que sujeta: dentro del rizo del tentáculo izquierdo
  const sujetaSvg = () => {
    if (!sujeta || enGag) return null;
    const pts = brazos[0].pts;
    const rizo = pts.slice(14);
    const cx = rizo.reduce((a, q) => a + q[0], 0) / rizo.length;
    const cy = rizo.reduce((a, q) => a + q[1], 0) / rizo.length;
    const a = Math.atan2(pts[14][1] - pts[10][1], pts[14][0] - pts[10][0]);
    const rot = sujeta === 'taza' ? 0 : sujeta === 'lupa' ? (a * 180) / Math.PI - 90 : (a * 180) / Math.PI;
    return <Objeto tipo={sujeta} x={cx} y={cy - 6} rot={rot} f={f} esc={1.25} />;
  };

  // ── la cara ──
  const lidComun = Math.max(parpado, vida.parpadeo, parpadeoExtra);
  const ojo = (lado: 1 | -1, key: string) => {
    const cx = lado * 64 + fx;
    const cy = OJO_Y + fy;
    if (ojosT === 'feliz') {
      return (
        <g key={key}>
          <path d={`M ${cx - 28} ${cy + 12} Q ${cx} ${cy - 28} ${cx + 28} ${cy + 12}`} stroke={TINTA} strokeWidth={11} fill="none" strokeLinecap="round" />
          <line x1={cx + lado * 30} y1={cy + 2} x2={cx + lado * 42} y2={cy - 6} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    }
    if (ojosT === 'apretados') {
      // > <: aprieta los ojos (estornudo, bostezo, sacudida)
      return (
        <g key={key}>
          <path d={`M ${cx - lado * 24} ${cy - 18} L ${cx + lado * 16} ${cy} L ${cx - lado * 24} ${cy + 18}`} stroke={TINTA} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1={cx - lado * 30} y1={cy - 26} x2={cx - lado * 40} y2={cy - 34} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    }
    const lid = cl(Math.max(lidComun, parpado + (lado < 0 ? guino : 0)));
    const rx = 44 * tam;
    const ry = 52 * tam;
    if (ojosT === 'espiral') {
      // ojos en espiral que giran (agobio)
      const pts: V[] = [];
      for (let a = 0; a < 4.2 * Math.PI; a += 0.35) {
        const rr = 3 + a * 2.55;
        const g = a + f * 0.35 * lado;
        pts.push([cx + Math.cos(g) * rr, cy + Math.sin(g) * rr * 1.1]);
      }
      return (
        <g key={key}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" />
          <path d={curva(pts, 'M')} stroke={IRIS} strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={5} fill={TINTA} />
        </g>
      );
    }
    if (lid > 0.92) {
      // ojo cerrado (guiño, parpadeo): una curvita con pestañas
      return (
        <g key={key}>
          <path d={`M ${cx - 28} ${cy + 6} Q ${cx} ${cy + 24} ${cx + 28} ${cy + 6}`} stroke={TINTA} strokeWidth={9} fill="none" strokeLinecap="round" />
          <line x1={cx + lado * 28} y1={cy + 6} x2={cx + lado * 40} y2={cy} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    }
    const y0 = cy - ry + 2 * ry * lid;
    const ix = cx + mx * 12 + Math.cos(f * 0.45 * lado) * 12 * mareo;
    const iy = cy + my * 15 + 3 + Math.sin(f * 0.45 * lado) * 12 * mareo;
    const ri = 27;
    const rp = 12.5 * pupila;
    const media = y0 <= cy - ry ? 0 : rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
    return (
      <g key={key}>
        {debajo(cx, cy, rx, ry, y0, '#fff')}
        {debajo(ix, iy, ri, ri, y0, IRIS)}
        {debajo(ix, iy + 8, ri * 0.72, ri * 0.55, y0, aclara(IRIS, 0.3))}
        {ojosT === 'rendija' ? debajo(ix, iy, 15, 5.5, y0, TINTA) : debajo(ix, iy, rp, rp, y0, TINTA)}
        {iy - 10 > y0 + 5 && <circle cx={ix + 9} cy={iy - 10} r={7.5} fill="#fff" />}
        {iy + 9 > y0 + 3 && <circle cx={ix - 9} cy={iy + 9} r={3.5} fill="rgba(255,255,255,.8)" />}
        {lid > 0.06 ? (
          media > 0 && <line x1={cx - media} y1={y0} x2={cx + media} y2={y0} stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
        ) : (
          <g>
            <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`} stroke={TINTA} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.85} />
            {[-28, -52].map((g) => {
              const a = rad(lado > 0 ? g : 180 - g);
              const x0 = cx + Math.cos(a) * rx;
              const y1 = cy + Math.sin(a) * ry;
              return <line key={`pestana${lado}${g}`} x1={x0} y1={y1} x2={x0 + Math.cos(a) * 14} y2={y1 + Math.sin(a) * 14} stroke={TINTA} strokeWidth={5} strokeLinecap="round" />;
            })}
          </g>
        )}
      </g>
    );
  };

  const ceja = (lado: 1 | -1) => {
    const alza = cejas + asim * lado * 0.5;
    const cx = lado * 64 + fx * 1.05;
    const cy = -408 - alza * 18 + fy * 0.6 - (tam - 1) * 56;
    const dentro = cy + ceno * 13;
    const fuera = cy - ceno * 4;
    return <path key={`ceja${lado}`} d={`M ${cx - lado * 28} ${dentro} Q ${cx} ${cy - 12} ${cx + lado * 29} ${fuera}`} stroke={colCeja} strokeWidth={13} fill="none" strokeLinecap="round" />;
  };

  const nx = fx * 1.05;
  const ny = BOCA_Y + fy * 0.6;
  const bocaSvg = () => {
    const trazo = {stroke: BOCA, strokeWidth: 7, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
    const abre = boca > 0.03 ? 0.7 + 0.6 * boca : 1;
    const abierta = (forma: React.ReactNode) => <g transform={`translate(0 ${ny}) scale(1 ${abre}) translate(0 ${-ny})`}>{forma}</g>;
    switch (bocaT) {
      case 'risa':
        return abierta(
          <g>
            <path d={`M ${nx - 34} ${ny - 8} Q ${nx} ${ny + 40} ${nx + 34} ${ny - 8} Q ${nx} ${ny - 2} ${nx - 34} ${ny - 8} Z`} fill={BOCA} stroke={BOCA} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={nx} cy={ny + 20} rx={14} ry={7} fill={LENGUA} />
            <rect x={nx - 13} y={ny - 6} width={11} height={9} rx={3} fill="#fff" />
            <rect x={nx + 2} y={ny - 6} width={11} height={9} rx={3} fill="#fff" />
          </g>,
        );
      case 'o':
        return abierta(
          <g>
            <ellipse cx={nx} cy={ny + 4} rx={15} ry={19} fill={BOCA} />
            <ellipse cx={nx} cy={ny + 14} rx={9} ry={5} fill={LENGUA} />
          </g>,
        );
      case 'bostezo': {
        // bocaza abierta de par en par: campanilla, lengua y dos paletas
        const a = Math.max(0.25, bostezoA);
        const rxB = 18 + 22 * a;
        const ryB = 12 + 44 * a;
        const cyB = ny - 8 + ryB * 0.1; // sube un poco para que la pajarita no la tape
        return (
          <g>
            <ellipse cx={nx} cy={cyB} rx={rxB} ry={ryB} fill={BOCA} />
            <ellipse cx={nx} cy={cyB + ryB * 0.55} rx={rxB * 0.62} ry={ryB * 0.32} fill={LENGUA} />
            <ellipse cx={nx} cy={cyB - ryB * 0.62} rx={5} ry={7 * a + 2} fill={LENGUA} />
            <rect x={nx - 12} y={cyB - ryB + 1} width={10} height={8} rx={3} fill="#fff" />
            <rect x={nx + 2} y={cyB - ryB + 1} width={10} height={8} rx={3} fill="#fff" />
          </g>
        );
      }
      case 'dientes':
        return abierta(
          <g>
            <rect x={nx - 30} y={ny - 12} width={60} height={28} rx={12} fill={BOCA} />
            <rect x={nx - 24} y={ny - 7} width={48} height={18} rx={7} fill="#fff" />
            <line x1={nx - 22} y1={ny + 2} x2={nx + 22} y2={ny + 2} stroke={BOCA} strokeWidth={3} />
            {[-12, 0, 12].map((dx) => (
              <line key={`diente${dx}`} x1={nx + dx} y1={ny - 6} x2={nx + dx} y2={ny + 10} stroke={BOCA} strokeWidth={2.5} />
            ))}
          </g>,
        );
      default: {
        let linea = `M ${nx - 18} ${ny} Q ${nx} ${ny + 7} ${nx + 18} ${ny}`;
        if (bocaT === 'sonrisa') linea = `M ${nx - 28} ${ny - 6} Q ${nx} ${ny + 24} ${nx + 28} ${ny - 6}`;
        if (bocaT === 'triste') linea = `M ${nx - 22} ${ny + 10} Q ${nx} ${ny - 10} ${nx + 22} ${ny + 10}`;
        if (bocaT === 'mueca') linea = `M ${nx - 24} ${ny + 4} Q ${nx - 12} ${ny - 7} ${nx} ${ny + 2} Q ${nx + 12} ${ny + 11} ${nx + 24} ${ny - 5}`;
        if (bocaT === 'ladeada') linea = `M ${nx - 22} ${ny - 1} Q ${nx + 4} ${ny + 14} ${nx + 28} ${ny - 12}`;
        if (bocaT === 'lengua') linea = `M ${nx - 20} ${ny} Q ${nx} ${ny + 8} ${nx + 20} ${ny - 2}`;
        if (bocaT === 'tiembla') {
          const tb = Math.sin(f * 1.7) * 2;
          linea = `M ${nx - 24} ${ny + tb} Q ${nx - 18} ${ny - 9} ${nx - 12} ${ny} Q ${nx - 6} ${ny + 9} ${nx} ${ny - tb} Q ${nx + 6} ${ny - 9} ${nx + 12} ${ny} Q ${nx + 18} ${ny + 9} ${nx + 24} ${ny + tb}`;
        }
        return (
          <g>
            {boca > 0.03 && (
              <g>
                <ellipse cx={nx} cy={ny + 4 + boca * 8} rx={15 + boca * 7} ry={5 + boca * 14} fill={BOCA} />
                <ellipse cx={nx} cy={ny + 8 + boca * 15} rx={9 + boca * 3} ry={3 + boca * 4} fill={LENGUA} />
              </g>
            )}
            {bocaT === 'lengua' && <ellipse cx={nx + 13} cy={ny + 9} rx={8} ry={10} fill={LENGUA} transform={`rotate(-20 ${nx + 13} ${ny + 9})`} />}
            <path d={linea} {...trazo} />
            {bocaT === 'ladeada' && <path d={`M ${nx + 26} ${ny - 16} q 6 2 6 8`} {...trazo} strokeWidth={4} />}
          </g>
        );
      }
    }
  };

  const gota = (x: number, y: number, r0: number, color: string, key: string, op = 1) => (
    <g key={key} opacity={op}>
      <path d={`M ${x} ${y - r0 * 1.9} Q ${x + r0} ${y - r0 * 0.4} ${x + r0} ${y + r0 * 0.2} A ${r0} ${r0} 0 0 1 ${x - r0} ${y + r0 * 0.2} Q ${x - r0} ${y - r0 * 0.4} ${x} ${y - r0 * 1.9} Z`} fill={color} />
      <ellipse cx={x - r0 * 0.35} cy={y - r0 * 0.1} rx={r0 * 0.22} ry={r0 * 0.4} fill="rgba(255,255,255,.75)" />
    </g>
  );

  const pajarita = () => {
    const x0 = fx * 0.3;
    const y0 = -196;
    const ala = (l: number) => `M ${x0} ${y0} Q ${x0 + l * 22} ${y0 - 32} ${x0 + l * 54} ${y0 - 29} Q ${x0 + l * 66} ${y0} ${x0 + l * 54} ${y0 + 29} Q ${x0 + l * 22} ${y0 + 32} ${x0} ${y0} Z`;
    const rot = bowRot + cl(vy * 1.4, -14, 14) + vida.mece * 3 + Math.sin(andar.fase) * 6 * p.anda;
    return (
      <g transform={`rotate(${f1(rot)} ${x0} ${y0})`}>
        {[-1, 1].map((l) => (
          <path key={`alaS${l}`} d={ala(l)} fill={oscurece(PAJARITA)} stroke={oscurece(PAJARITA)} strokeWidth={8} strokeLinejoin="round" transform="translate(0 8)" />
        ))}
        {[-1, 1].map((l) => (
          <path key={`ala${l}`} d={ala(l)} fill={PAJARITA} stroke={PAJARITA} strokeWidth={8} strokeLinejoin="round" />
        ))}
        {[-1, 1].map((l) =>
          [
            [34, -12],
            [46, 8],
            [26, 12],
          ].map(([dx, dy]) => <circle key={`lunar${l}${dx}`} cx={x0 + l * dx} cy={y0 + dy} r={4.5} fill="#fff" opacity={0.6} />),
        )}
        <rect x={x0 - 14} y={y0 - 16} width={28} height={32} rx={11} fill={oscurece(PAJARITA, 0.82)} />
        <path d={`M ${x0 - 8} ${y0 - 8} L ${x0 - 8} ${y0 + 6}`} stroke="rgba(255,255,255,.5)" strokeWidth={4} strokeLinecap="round" />
        <path d={`M ${x0 - 50} ${y0 - 14} Q ${x0 - 40} ${y0 - 26} ${x0 - 24} ${y0 - 22}`} stroke="rgba(255,255,255,.6)" strokeWidth={5} fill="none" strokeLinecap="round" />
        {brillo > 0.05 && <path d={estrella(x0 + 58, y0 - 30, 18 * brillo * (0.8 + 0.2 * Math.sin(f / 3)))} fill="#fff" />}
      </g>
    );
  };

  const vapores = () =>
    vapor < 0.05
      ? null
      : [-1, 1].flatMap((l) =>
          [0, 1, 2].map((j) => {
            const k = ((f + j * 12 + (l > 0 ? 6 : 0)) % 36) / 36;
            return <circle key={`vapor${l}${j}`} cx={l * (92 + k * 40)} cy={-540 - k * 90} r={12 + k * 20} fill="#fff" opacity={vapor * 0.7 * (1 - k)} />;
          }),
        );

  const cara = (soloOjos: boolean) => (
    <g>
      {!soloOjos && (
        <>
          {[-1, 1].map((l) => (
            <g key={`moflete${l}`}>
              <ellipse cx={l * 112 + fx * 0.8} cy={-268 + fy * 0.5} rx={25} ry={14} fill={ROSA} opacity={rubor * 0.7} />
              {[-8, 2, 12].map((dx, j) => (
                <circle key={`peca${l}${j}`} cx={l * (106 + dx) + fx * 0.8} cy={-282 + fy * 0.5 + (j === 1 ? 9 : 0)} r={2.6} fill={oscurece(colMedio, 0.7)} opacity={0.5} />
              ))}
            </g>
          ))}
          {arrugas > 0.05 &&
            [0, 1].map((j) => (
              <path key={`arruga${j}`} d={`M ${-40 + fx} ${-478 - j * 16} Q ${fx} ${-490 - j * 16} ${40 + fx} ${-478 - j * 16}`} stroke={oscurece(colMedio, 0.75)} strokeWidth={5} fill="none" strokeLinecap="round" opacity={arrugas * 0.7} />
            ))}
        </>
      )}
      {ojo(-1, 'ojoI')}
      {ojo(1, 'ojoD')}
      {!soloOjos && (
        <>
          {ceja(-1)}
          {ceja(1)}
          {bocaSvg()}
          {lagrima > 0.05 && gota(-66 + fx, OJO_Y + 62 + fy + ((f % 50) / 50) * 26, 9, '#8fdcff', 'lagrima', lagrima * (1 - ((f % 50) / 50) ** 3))}
          {sudor > 0.05 && gota(128 + fx * 0.5, -452 + ((f % 40) / 40) * 30, 15, '#9fe4ff', 'sudor', sudor)}
          {vapores()}
          {lagrimaB > 0.05 &&
            [-1, 1].map((l) => gota(l * 112 + fx, OJO_Y + 4 + fy + tramo(kBo, 24, 56) * 40, 10, '#8fdcff', `lagrimaB${l}`, lagrimaB))}
        </>
      )}
    </g>
  );

  const manto = (
    <g transform={tM}>
      <path d={MANTO} fill={`url(#${idSombra})`} transform="translate(0 12)" />
      <path d={MANTO} fill={`url(#${idPiel})`} />
      {MOTAS.map(([x, y, rr], i) => {
        // cromatóforos: con «onda» las motitas laten y se encienden de colores
        const pul = 1 + onda * 0.45 * Math.sin(f / 2.2 + i * 1.3);
        const col = onda > 0.01 ? hex(mezclaC(rgb(motaC), hsl(f * 14 + i * 47, 0.95, 0.65), onda)) : motaC;
        return (
          <g key={`mota${i}`}>
            <circle cx={x + fx * 0.25} cy={y} r={f1(rr * pul)} fill={col} opacity={0.7 + 0.3 * onda} />
            <circle cx={x + fx * 0.25 - rr * 0.3} cy={y - rr * 0.3} r={f1(rr * 0.3 * pul)} fill="rgba(255,255,255,.35)" />
          </g>
        );
      })}
      <path d="M -136 -400 Q -128 -506 -50 -546" stroke="rgba(255,255,255,.4)" strokeWidth={16} fill="none" strokeLinecap="round" />
      <ellipse cx={-14} cy={-552} rx={11} ry={6} fill="rgba(255,255,255,.35)" />
      {cara(false)}
      {pajarita()}
    </g>
  );

  // ── la nube de tinta ──
  const nube = () => {
    if (kT < 8) return null;
    const dis = suave(tramo(kT, 42, 60));
    const bolas = NUBE.map(([x, y, R], i) => {
      const g0 = 8 + i * 0.45;
      const cre = saleRebote(tramo(kT, g0, g0 + 7));
      const rr = Math.max(0, R * cre * (1 - dis * 0.55) * (1 + 0.04 * Math.sin(f / 3.2 + i * 1.7)));
      return {x: x * (1 + dis * 0.5), y: y - dis * (70 + i * 7), rr, i};
    });
    const gotas = kT < 24
      ? [0, 1, 2, 3, 4, 5, 6, 7].map((j) => {
          const a = (j / 8) * Math.PI * 2 + 0.3;
          const d = (kT - 8) * 22;
          return <circle key={`salpica${j}`} cx={Math.cos(a) * (140 + d)} cy={-320 + Math.sin(a) * (120 + d) + (kT - 8) ** 2 * 0.8} r={Math.max(0, 13 - (kT - 8) * 0.6)} fill="#2a1650" />;
        })
      : null;
    return (
      <g opacity={1 - dis}>
        {bolas.map((b) => <circle key={`nubeS${b.i}`} cx={b.x} cy={b.y + 14} r={b.rr} fill="#150a30" />)}
        {bolas.map((b) => <circle key={`nube${b.i}`} cx={b.x} cy={b.y} r={b.rr} fill="#2a1650" />)}
        {bolas.filter((b) => b.rr > 70).map((b) => (
          <path key={`nubeB${b.i}`} d={`M ${b.x - b.rr * 0.7} ${b.y - b.rr * 0.15} A ${b.rr * 0.72} ${b.rr * 0.72} 0 0 1 ${b.x - b.rr * 0.15} ${b.y - b.rr * 0.7}`} stroke="rgba(190,160,255,.35)" strokeWidth={10} fill="none" strokeLinecap="round" />
        ))}
        {gotas}
      </g>
    );
  };

  // el nudo: un lazo trenzado de tres vueltas (trébol), dibujado a tramos para que se crucen
  const nudoSvg = () => {
    if (!nudoVisible) return null;
    const c = enManto(NUDO[0], NUDO[1]);
    const K = 20 + Math.sin(kN * 1.5) * 1.5;
    const giroN = Math.sin(kN * 0.9) * 8;
    const punto = (t: number): V => [c[0] + (Math.sin(t) + 2 * Math.sin(2 * t)) * K, c[1] + (Math.cos(t) - 2 * Math.cos(2 * t)) * K * 0.9];
    const tramoN = (a: number, b: number) => {
      const pts: V[] = [];
      for (let i = 0; i <= 14; i++) pts.push(punto(a + ((b - a) * i) / 14));
      return curva(pts, 'M');
    };
    const tercio = (2 * Math.PI) / 3;
    const todo = tramoN(0, 2 * Math.PI);
    return (
      <g transform={`rotate(${f1(giroN)} ${f1(c[0])} ${f1(c[1])})`}>
        <path d={todo} stroke={`url(#${idSombra})`} strokeWidth={30} fill="none" strokeLinecap="round" transform="translate(0 9)" />
        {[0, 1, 2].map((j) => (
          <g key={`hebra${j}`}>
            <path d={tramoN(j * tercio - 0.5, j * tercio + tercio * 0.62)} stroke={oscurece(colMedio, 0.62)} strokeWidth={32} fill="none" strokeLinecap="round" />
            <path d={tramoN(j * tercio - 0.5, j * tercio + tercio * 0.62)} stroke={`url(#${idPiel})`} strokeWidth={25} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => {
          const q = punto((j * 2 * Math.PI) / 9 + 0.2);
          return <circle key={`ventosaN${j}`} cx={f1(q[0])} cy={f1(q[1])} r={5.5} fill={CREMA} />;
        })}
        <path d={tramoN(3.6, 4.4)} stroke="rgba(255,255,255,.45)" strokeWidth={6} fill="none" strokeLinecap="round" transform="translate(-3 -5)" />
      </g>
    );
  };

  const chispasSvg = () => {
    const out: React.ReactNode[] = [];
    if (chispas > 0.05) {
      const c = enManto(NUDO[0], NUDO[1]);
      const d = tramo(kN, 41, 52) * 150;
      [0, 1, 2, 3, 4].forEach((j) => {
        const a = -Math.PI / 4 + (j - 2) * 0.6;
        out.push(<path key={`chispa${j}`} d={estrella(c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d, 26 * chispas)} fill={AMARILLO} />);
      });
    }
    if (palmada > 0.05) {
      const puntos: V[] = [[-282, -382], [282, -382], [0, -664]];
      puntos.forEach(([x, y], j) =>
        [-1, 0, 1].forEach((k) => {
          const a = (j === 2 ? -Math.PI / 2 : j === 0 ? Math.PI : 0) + k * 0.7;
          out.push(
            <line key={`palma${j}${k}`} x1={x + Math.cos(a) * 30} y1={y + Math.sin(a) * 30} x2={x + Math.cos(a) * (30 + 24 * palmada)} y2={y + Math.sin(a) * (30 + 24 * palmada)} stroke={AMARILLO} strokeWidth={6} strokeLinecap="round" />,
          );
        }),
      );
    }
    return out;
  };

  // efectos de los gags comunes, en el espacio del manto (salen de la boca, de la cabeza…)
  const efectosManto = () => {
    const out: React.ReactNode[] = [];
    // ¡ACHÍS!: ráfaga de gotitas, bocanada de tinta y rayitas de golpe
    if (kE >= 19 && kE < 38) {
      const t = tramo(kE, 19, 34);
      const d = 30 + 250 * (1 - (1 - t) ** 3);
      const op = 1 - tramo(kE, 29, 38);
      for (let j = 0; j < 12; j++) {
        const a = (j / 12) * Math.PI * 2 + 0.2;
        const rr = Math.max(2, 10 - t * 6) * (j % 3 === 0 ? 1.3 : 1);
        out.push(<circle key={`achis${j}`} cx={f1(nx + Math.cos(a) * d * 1.15)} cy={f1(ny + Math.sin(a) * d * 0.8 + t * t * 60)} r={f1(rr)} fill="#c9f1ff" opacity={op} />);
      }
      [[-18, 0, 26], [16, -8, 22], [2, 14, 30]].forEach(([dx, dy, R], j) => {
        const g = saleRebote(tramo(kE, 19 + j, 25 + j));
        // la bocanada de tinta sale disparada hacia un lado, lejos de la cara
        out.push(<circle key={`bocanada${j}`} cx={f1(nx + 70 + dx + t * 150)} cy={f1(ny + 50 + dy + t * 40)} r={f1(R * g)} fill="#2a1650" opacity={0.9 * op} />);
      });
      const golpe = 1 - tramo(kE, 19, 28);
      [-1, 1].forEach((l) =>
        [0, 1, 2].forEach((j) => {
          const a = rad(l > 0 ? -30 + j * 30 : 210 - j * 30);
          out.push(<line key={`golpe${l}${j}`} x1={f1(Math.cos(a) * 205)} y1={f1(-380 + Math.sin(a) * 205)} x2={f1(Math.cos(a) * (205 + 50 * golpe))} y2={f1(-380 + Math.sin(a) * (205 + 50 * golpe))} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={golpe} />);
        }),
      );
    }
    // mareo: tres estrellitas dando vueltas sobre la cabeza
    if (mareo > 0.05) {
      for (let j = 0; j < 3; j++) {
        const a = f * 0.22 + (j * 2 * Math.PI) / 3;
        const delante = Math.sin(a) > 0 ? 1 : 0.75;
        out.push(<path key={`mareo${j}`} d={estrella(Math.cos(a) * 120, -610 + Math.sin(a) * 26, 20 * delante * mareo)} fill={AMARILLO} />);
      }
    }
    // agobio: gotas de sudor que salen disparadas de la cabeza
    if (gotasAgobio > 0.05) {
      for (let j = 0; j < 4; j++) {
        const t = ((kAg + j * 7) % 22) / 22;
        const l = j % 2 ? 1 : -1;
        out.push(gota(l * (150 + t * 90), -470 - Math.sin(Math.PI * t) * 70 + t * 80, 12, '#9fe4ff', `gotaAg${j}`, gotasAgobio * (1 - t)));
      }
    }
    // la sacudida: gotas en todas direcciones
    if (sacudida > 0.05) {
      const d = 170 + 150 * tramo(kAg, 49, 60);
      for (let j = 0; j < 9; j++) {
        const a = (j / 9) * Math.PI * 2;
        out.push(<circle key={`sacude${j}`} cx={f1(Math.cos(a) * d)} cy={f1(-380 + Math.sin(a) * d * 0.9)} r={9} fill="#bfeaff" opacity={sacudida} />);
      }
    }
    return out;
  };

  // notas musicales del baile, subiendo a los lados
  const notasSvg = () => {
    if (notas < 0.05) return null;
    const cols = [AMARILLO, PAJARITA, '#ff7ac6', '#8bff7a', AMARILLO];
    return [0, 1, 2, 3, 4].map((j) => {
      const t = ((kB + j * 11) % 40) / 40;
      const l = j % 2 ? 1 : -1;
      const x = l * (215 + 35 * Math.sin(t * 6 + j));
      const y = -300 - t * 380;
      const col = cols[j];
      const figura = (c: string) =>
        j % 2 ? (
          <g>
            <ellipse cx={0} cy={0} rx={14} ry={10} fill={c} transform="rotate(-20)" />
            <ellipse cx={36} cy={-8} rx={14} ry={10} fill={c} transform="rotate(-20 36 -8)" />
            <line x1={12} y1={-3} x2={12} y2={-52} stroke={c} strokeWidth={6} strokeLinecap="round" />
            <line x1={48} y1={-11} x2={48} y2={-60} stroke={c} strokeWidth={6} strokeLinecap="round" />
            <line x1={12} y1={-52} x2={48} y2={-60} stroke={c} strokeWidth={11} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={0} cy={0} rx={14} ry={10} fill={c} transform="rotate(-20)" />
            <line x1={12} y1={-3} x2={12} y2={-50} stroke={c} strokeWidth={6} strokeLinecap="round" />
            <path d="M 12 -50 q 18 8 12 28" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      return (
        <g key={`nota${j}`} opacity={notas * Math.sin(Math.PI * t)} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.sin(t * 8 + j) * 15)}) scale(1.15)`}>
          <g transform="translate(0 5)">{figura(oscurece(col))}</g>
          {figura(col)}
          <ellipse cx={-4} cy={-3} rx={4} ry={2.5} fill="rgba(255,255,255,.6)" />
        </g>
      );
    });
  };

  const cuerpoOp = 1 - 0.93 * camu;
  const encima = Math.max(ojosEncima, camu);

  return (
    <g transform={`translate(${f1(p.x + tiembleX * s)} ${f1(p.y)}) scale(${(gx * s).toFixed(4)} ${s.toFixed(4)})`}>
      <defs>
        {gradiente(idPiel, 1)}
        {gradiente(idSombra, 0.72)}
        {gradiente(idAtras, 0.84)}
      </defs>
      <ellipse cx={f1(desplX)} cy={4} rx={Math.max(80, 235 - saltoTot * 0.4)} ry={22} fill="rgba(0,0,0,.22)" opacity={1 - camu * 0.8} />
      <g transform={`translate(${f1(desplX)} ${f1(-saltoTot)}) rotate(${f1(p.inclina + inclina + vida.mece * 1.2 + Math.sin(andar.fase) * 2 * p.anda)})`}>
        <g opacity={cuerpoOp}>
          {pata(1)}
          {pata(4)}
          {pata(0)}
          {pata(5)}
          {pata(2)}
          {pata(3)}
          {manto}
          {sujetaSvg()}
          {brazoSvg(brazos[0])}
          {nudoSvg()}
          {brazoSvg(brazos[1])}
        </g>
        {chispasSvg()}
        <g transform={tM}>{efectosManto()}</g>
        {notasSvg()}
        {nube()}
        {encima > 0.01 && (
          <g transform={tM} opacity={encima}>
            {cara(true)}
          </g>
        )}
        {malabares.map((o, j) => (
          <g key={`malabar${j}`} opacity={o.op}>
            <Objeto tipo={o.tipo} x={o.x} y={o.y} rot={o.rot} f={f} esc={1.35} />
          </g>
        ))}
      </g>
    </g>
  );
};
