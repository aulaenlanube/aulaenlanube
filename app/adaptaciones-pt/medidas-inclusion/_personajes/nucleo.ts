/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// ─────────────────────────── contrato común de personajes ───────────────────────────
// Un personaje (persona, animal, robot, objeto con cara, criatura…) es un
// componente que pinta un <g> de SVG y entiende SIEMPRE la misma pose genérica:
// expresión, gesto, habla, mirada, salto, inclinación, andar y hacia dónde mira.
// Así una escena lo dirige igual sea quien sea:
//
//   <Gata base={{x: 540, y: 1500, s: 0.8}} semilla="gata1" claves={[
//     {t: g('k1', 0.2), p: {gesto: 'saluda', expresion: 'feliz'}},
//     {t: g('k2'), p: {habla: 1}},  {t: g('k2', 1.4), p: {habla: 0, gesto: 'senala', miraX: 0.8}},
//   ]} />
//
// (x, y) es el punto de apoyo: los pies (o la base) en coordenadas de pantalla;
// la cabeza queda hacia y negativa. s = escala; FICHA.alto dice cuántos px mide a s = 1.
// Cada personaje traduce la pose genérica a su propio esqueleto con usePersonaje()
// (orejas, cola, antena, ruedas…) y añade vida propia: respira, parpadea, se mece.
import {Easing, random, useCurrentFrame} from './remotion';

export type Expresion = 'neutra' | 'feliz' | 'risa' | 'sorpresa' | 'piensa' | 'duda' | 'triste' | 'orgullo' | 'enfado' | 'miedo';
export const EXPRESIONES: Expresion[] = ['neutra', 'feliz', 'risa', 'sorpresa', 'piensa', 'duda', 'triste', 'orgullo', 'enfado', 'miedo'];

/** reposo · saluda (mano arriba, vaivén) · senala (brazo extendido hacia miraX) · pulgar · celebra (brazos arriba) ·
 *  explica (manos abiertas delante) · encoge (hombros, palmas arriba) · piensa (mano a la barbilla). */
export type Gesto = 'reposo' | 'saluda' | 'senala' | 'pulgar' | 'celebra' | 'explica' | 'encoge' | 'piensa';
export const GESTOS: Gesto[] = ['reposo', 'saluda', 'senala', 'pulgar', 'celebra', 'explica', 'encoge', 'piensa'];

export type PoseP = {
  x: number;
  y: number;
  s: number;
  expresion: Expresion;
  gesto: Gesto;
  /** 0..1: la boca se mueve sola, como si hablara. */
  habla: number;
  /** −1..1: hacia dónde mira (iris y cara). */
  miraX: number;
  miraY: number;
  /** px hacia arriba (un saltito de alegría, un respingo). */
  salto: number;
  /** grados: todo el cuerpo. */
  inclina: number;
  /** grados: solo la cabeza. */
  cabeza: number;
  /** 0..1: ciclo de andar (o de rodar, reptar, volar: lo que haga ese personaje para desplazarse). */
  anda: number;
  /** true: mira hacia la izquierda (espejo). */
  voltea: boolean;
  /** Campos propios de un personaje (ver su FICHA.extras), p. ej. {cola: 1, sentado: true}. */
  extra?: Record<string, number | string | boolean | undefined>;
};

export const POSE_P: PoseP = {
  x: 540, y: 1500, s: 1, expresion: 'feliz', gesto: 'reposo', habla: 0,
  miraX: 0, miraY: 0, salto: 0, inclina: 0, cabeza: 0, anda: 0, voltea: false,
};

export type ClaveP = {t: number; p: Partial<PoseP>; dur?: number; curva?: 'suave' | 'rebote'};
export type PropsPersonaje = {base?: Partial<PoseP>; claves?: ClaveP[]; semilla?: string};

/** Lo que el catálogo y las escenas necesitan saber de un personaje. */
export type Ficha = {
  nombre: string;
  /** px de alto a escala 1, de los pies a lo más alto. */
  alto: number;
  /** px de ancho a escala 1. */
  ancho: number;
  /** Campos extra de la pose que entiende, con qué hacen: {cola: 'número 0..1: la cola se agita'}. */
  extras?: Record<string, string>;
  /** Gags: animaciones graciosas de una vez, con nombre. Se disparan con una clave
   *  {t: g('k2'), p: {extra: {gag: 'estornudo'}}} y duran `dur` fotogramas desde ese instante
   *  (dentro del componente: hace('gag') dice cuántos fotogramas lleva). Todos los personajes
   *  tienen los de GAGS_COMUNES y, además, los suyos. `pico`: el fotograma del gag que mejor
   *  lo cuenta en una imagen fija (el que enseña la guía); si falta, el 45 % de `dur`. */
  gags?: Record<string, Gag>;
  /** Estados propios para la guía: cómo se ve cada extra, con nombre.
   *  {'con matraz': {extra: {matraz: 1}}, 'orejas tiesas': {extra: {orejas: -1}, expresion: 'sorpresa'}} */
  muestras?: Record<string, Partial<PoseP>>;
};

export type Gag = {descripcion: string; dur: number; pico?: number};

/** El repertorio común: TODOS los personajes del catálogo saben hacer estos gags, cada uno a su
 *  manera (con manos, alas, tentáculos o tapas), así una escena se los puede pedir a cualquiera.
 *  Cada personaje tiene además los suyos propios. */
export const GAGS_COMUNES: Record<string, string> = {
  estornudo: 'a… a… ¡ACHÍS!: se le va la cabeza atrás, estornuda con retroceso y vuelve aturdido',
  baile: 'bailecito de victoria a su manera, con saltitos, contoneo y notas musicales',
  aplauso: 'aplaude entusiasmado (con manos, alas, tentáculos o lo que tenga), con chispitas de alegría',
  reverencia: 'reverencia teatral de agradecimiento o despedida, y se incorpora con un guiño',
  bostezo: 'se estira y bosteza enorme, con lagrimita, y se recompone',
  agobio: 'demasiada información: suda, se le ponen los ojos en espiral o le sale humo, y se recompone de una sacudida',
};

/** El fotograma de un gag que enseña la guía. */
export const picoGag = (g: Gag) => g.pico ?? Math.round(g.dur * 0.45);

// ─────────────────────────── motor de claves ───────────────────────────

const suaveC = Easing.inOut(Easing.cubic);
const reboteC = Easing.out(Easing.back(1.7));
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

type Valor = number | string | boolean;
type Plano = Record<string, Valor>;

const mezclar = (a: Plano, b: Plano, k: number): Plano => {
  const o: Plano = {...b};
  for (const c in b) if (typeof b[c] === 'number' && typeof a[c] === 'number') o[c] = (a[c] as number) + ((b[c] as number) - (a[c] as number)) * k;
  return o;
};

/** Pose en el fotograma f: cada clave arranca desde donde iba la anterior (los números se
 *  interpolan con su curva y duración; lo demás cambia en el instante de la clave). */
export const interpolarClaves = <T extends Plano>(f: number, base: T, claves: {t: number; p: Partial<T>; dur?: number; curva?: string}[]): T => {
  const cs = [...claves].sort((a, b) => a.t - b.t);
  let desde: Plano = base;
  let objetivo: Plano = base;
  let t0 = -1e9;
  let dur = 1;
  let curva = suaveC;
  for (const c of cs) {
    if (c.t > f) break;
    desde = mezclar(desde, objetivo, curva(cl((c.t - t0) / dur)));
    objetivo = {...objetivo, ...(c.p as Plano)};
    t0 = c.t;
    dur = c.dur ?? 10;
    curva = c.curva === 'rebote' ? reboteC : suaveC;
  }
  return mezclar(desde, objetivo, curva(cl((f - t0) / dur))) as T;
};

const aplanar = (p: PoseP): Plano => {
  const {extra, ...resto} = p;
  return {...resto, ...(extra ?? {})} as Plano;
};

/**
 * El corazón de cada personaje. Traduce la pose genérica (y sus claves) al
 * esqueleto propio con `traducir` (p. ej. gesto «saluda» → brazo a 150°), y lo
 * interpola en el tiempo. Devuelve:
 *   p     la pose genérica en este fotograma (expresión, gesto… ya resueltos)
 *   r     el esqueleto propio interpolado (números suaves entre claves)
 *   ra    el esqueleto 2 fotogramas antes (para inercias: pelo, orejas, cola)
 *   vida  respiración, parpadeo y vaivén propios según la semilla
 *   boca  0..1: apertura de la boca si habla
 */
export const usePersonaje = <R extends Plano>(props: PropsPersonaje, traducir: (p: PoseP) => R) => {
  const f = useCurrentFrame();
  const semilla = props.semilla ?? 'personaje';
  const base: PoseP = {...POSE_P, ...props.base};
  // claves genéricas → claves del esqueleto, llevando el estado acumulado
  let estado = base;
  const claves = [...(props.claves ?? [])].sort((a, b) => a.t - b.t).map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: {...aplanar(estado), ...traducir(estado)}};
  });
  const r0 = {...aplanar(base), ...traducir(base)};
  const todo = interpolarClaves(f, r0, claves);
  const antes = interpolarClaves(f - 2, r0, claves);
  const p = {...base, ...pick(todo)} as PoseP;
  /** Fotogramas desde la última clave que dio valor a ese campo (Infinity si ninguna aún).
   *  Para animaciones de una vez: const k = hace('gag'); if (r.gag === 'estornudo' && k < 30) … */
  const ordenadas = [...(props.claves ?? [])].sort((a, b) => a.t - b.t);
  const hace = (campo: string) => {
    let t = -Infinity;
    for (const c of ordenadas) {
      if (c.t > f) break;
      if (campo in c.p || (c.p.extra && campo in c.p.extra)) t = c.t;
    }
    return f - t;
  };
  return {f, p, r: todo as R & Plano, ra: antes as R & Plano, vida: vida(f, semilla), boca: bocaHabla(f, p.habla, semilla), hace};
};

const CLAVES_P = Object.keys(POSE_P);
const pick = (o: Plano) => Object.fromEntries(Object.entries(o).filter(([k]) => CLAVES_P.includes(k)));

// ─────────────────────────── vida propia ───────────────────────────

/** Respira (−1..1), parpadea (0..1, a destiempo y a veces doble) y se mece (−1..1), distinto por semilla. */
export const vida = (f: number, semilla: string) => {
  const r = random(semilla);
  const periodo = 76 + Math.floor(r * 60);
  const fase = (f + Math.floor(r * 300)) % periodo;
  const parpadeo = fase < 5 ? 1 - Math.abs(fase - 2.5) / 2.5 : r > 0.5 && fase > 8 && fase < 13 ? 1 - Math.abs(fase - 10.5) / 2.5 : 0;
  return {r, respira: Math.sin(f / 15 + r * 6), parpadeo, mece: Math.sin(f / 29 + r * 5)};
};

/** Apertura de la boca (0..1) al hablar: sílabas irregulares a ~5 por segundo. */
export const bocaHabla = (f: number, habla: number, semilla: string) => {
  if (habla <= 0.01) return 0;
  const paso = 6;
  const i = Math.floor(f / paso);
  const k = (f % paso) / paso;
  const a = random(`${semilla}-h${i}`);
  const b = random(`${semilla}-h${i + 1}`);
  const v = a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * k));
  return habla * (0.15 + 0.85 * v);
};

/** Ciclo de andar: fase (rad), bote (px) y alzado de cada pie (0..1). */
export const cicloAndar = (f: number, anda: number, semilla = '') => {
  const fase = f / 4.2 + random(semilla) * 6;
  return {
    fase,
    bote: Math.abs(Math.sin(fase)) * 10 * anda,
    izq: Math.max(0, Math.sin(fase)) * anda,
    der: Math.max(0, Math.sin(fase + Math.PI)) * anda,
  };
};

/** Oscilación simple para vaivenes (saludo, cola, antena): amplitud × sin. */
export const vaiven = (f: number, periodo = 16, fase = 0) => Math.sin((f / periodo) * 2 * Math.PI + fase);

// ─────────────────────────── color: volumen sin contornos ───────────────────────────

const hex = (c: string) => {
  const n = parseInt(c.replace('#', '').slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const aHex = (r: number, g: number, b: number) => `#${[r, g, b].map((v) => Math.round(cl(v, 0, 255)).toString(16).padStart(2, '0')).join('')}`;

/** El mismo tono más oscuro: la «sombra» desplazada que da volumen en este estilo (k 0,72 ≈ canto). */
export const oscurece = (c: string, k = 0.72) => {
  const [r, g, b] = hex(c);
  return aHex(r * k, g * k, b * k);
};
/** El mismo tono más claro (brillos, mejillas). */
export const aclara = (c: string, k = 0.35) => {
  const [r, g, b] = hex(c);
  return aHex(r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k);
};

/** Parámetros de cara por expresión, para personajes con cejas y boca dibujadas a mano. */
export const CARA: Record<Expresion, {cejas: number; ceno: number; boca: 'sonrisa' | 'risa' | 'o' | 'plana' | 'triste' | 'mueca'; ojos: 'normal' | 'feliz' | 'grandes' | 'entornados'}> = {
  neutra: {cejas: 0, ceno: 0, boca: 'plana', ojos: 'normal'},
  feliz: {cejas: 0.2, ceno: 0, boca: 'sonrisa', ojos: 'normal'},
  risa: {cejas: 0.3, ceno: 0, boca: 'risa', ojos: 'feliz'},
  sorpresa: {cejas: 1, ceno: 0, boca: 'o', ojos: 'grandes'},
  piensa: {cejas: 0.5, ceno: 0.3, boca: 'mueca', ojos: 'normal'},
  duda: {cejas: 0.6, ceno: 0.5, boca: 'mueca', ojos: 'normal'},
  triste: {cejas: -0.2, ceno: -0.8, boca: 'triste', ojos: 'normal'},
  orgullo: {cejas: 0.3, ceno: 0, boca: 'risa', ojos: 'entornados'},
  enfado: {cejas: -0.6, ceno: 1, boca: 'plana', ojos: 'entornados'},
  miedo: {cejas: 1, ceno: -0.6, boca: 'o', ojos: 'grandes'},
};
