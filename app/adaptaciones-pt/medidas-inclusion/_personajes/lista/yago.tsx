/* eslint-disable */
// Copia literal de ~/edutorregrosa/estudio/shorts (personajes/<id>/Personaje.tsx y el núcleo):
// no se retoca aquí; si cambia allí, se vuelve a copiar (imports → ../remotion, ../nucleo, ../tema).
// Yago: 16 años, 1.º de Bachillerato. Deportista, impulsivo y leal: habla rápido y alto, se enfada pronto y se le pasa
// pronto. Personaje FICTICIO (no se parece a nadie real), para la serie «Caso de aula» de OposicionesIA: tiene que poder
// estar serio, triste, preocupado o agobiado con dignidad, sin que su aspecto sea el chiste.
// Piel morena; pelo negro RIZADO corto arriba (rizos que rebotan con retraso y dos rizos sueltos en la frente que hacen
// de muelle) con DEGRADADO en los lados; una raya rapada en la ceja derecha; cara juvenil de mandíbula marcada, sin
// mofletes de bebé. Camiseta NEGRA bajo una camisa de FRANELA NARANJA QUEMADO abierta (cuadros con rayas oscuras y
// grises, mangas remangadas, bolsillo de pecho y botones), muñequera gris en la derecha, VAQUEROS NEGROS rotos en las
// rodillas con pespunte naranja y BOTAS gris carbón con suela de goma y cordones naranjas. Lleva el BALÓN de baloncesto
// bajo el brazo izquierdo (o el MONOPATÍN, o nada).
// Mismo esqueleto e interfaz que el humano de serie (persona.tsx + rigs.tsx: IK de brazos y piernas, sentado, manos,
// claves y extras), dibujado con medidas de adulto y escalado a sus 16 años (K = 0,87, cabeza ×1,10): pies en (0, 0),
// hombros en (±84, −454), manos en reposo en (−113, −261) y (99, −252), cara en (0, −590), lo alto de los rizos en −725.
// Los 6 gags comunes a su manera y cuatro propios: giro, patinazo, choca y canasta.
import React from 'react';
import {Easing, random, useCurrentFrame} from '../remotion';
import {POSE_P, aclara, bocaHabla, oscurece, vida, type Expresion, type Ficha, type Gesto, type PoseP, type PropsPersonaje} from '../nucleo';
import {F} from '../tema';

/** Se dibuja con las medidas del humano de serie y se encoge a sus 16 años. */
const K = 0.87;
/** La cabeza, algo más grande que la del adulto (adolescente, no niño). */
const CAB = 1.1;
/** De px del dibujo a px de Yago (lo que ven las escenas). */
const e = (v: number) => Math.round(v * K);

export const FICHA: Ficha = {
  nombre: 'Yago',
  alto: 725,
  ancho: 300,
  extras: {
    lleva: 'balon|monopatin|nada: lo que lleva en la mano izquierda (por defecto, el balón bajo el brazo)',
    bota: '0..1: bota el balón sin parar con la izquierda (con lleva "balon")',
    patina: '0..1: va subido al monopatín (las piernas flexionadas sobre la tabla; con anda > 0 salen rayas de velocidad)',
    bolsillos: 'true: las manos en los bolsillos de los vaqueros y lo que lleva, en el suelo (escenas serias o tristes)',
    mecha: '0..1: se le enciende la mecha: la cara se le pone roja y le sale humo de las orejas (con enfado)',
    sentado: 'true: sentado (silla, banco, escalón), con las piernas colgando',
    balancea: '0..1: balancea las piernas (sentado)',
    manoIzq: 'obj|abierta|puño|pulgar|saluda|dedo|paz|pistola|helado (obj = lo que lleva)',
    manoDer: 'abierta|puño|pulgar|saluda|dedo|paz|pistola|helado|balon',
    mDx: 'px locales: dónde va la mano derecha (y mDy, mIx, mIy; hombros en ±84, −454; manos en reposo en −113, −261 y 99, −252; cara en 0, −590; pies en 0, 0): la mano llega justo ahí y el codo se dobla solo',
    ondea: '0..1: agita la mano (con mano "saluda")',
    rasca: '0..1: se rasca la cabeza (mano derecha, llévala con mDx/mDy)',
    asiente: '0..1: asiente',
    rubor: '0..1: se sonroja (mejillas encendidas con rayitas)',
    sudor: '0..1: suda (gotas en las sienes)',
    cejas: '−1..1: sube o baja las cejas',
    parpado: '0..1: entorna los ojos',
    boca: 'sonrisa|abierta|risa|o|plana|mueca|lengua|triste|ladina|dientes|silba|tiembla: fuerza una boca',
    ojos: 'normal|feliz|sorpresa|cerrados|apretados|espiral|guiño: fuerza unos ojos',
    gag: 'nombre de un gag de FICHA.gags para dispararlo',
  },
  gags: {
    estornudo: {descripcion: 'a… a… ¡ACHÍS! en el codo: el retroceso le hace soltar el balón, que sale disparado hacia arriba dando vueltas; él lo busca con la mirada y lo caza a ciegas con la izquierda, con los rizos de punta', dur: 72, pico: 30},
    baile: {descripcion: 'baile de vestuario: hombros y cabeza al ritmo, el índice arriba en cada tiempo («¡somos los mejores!») con el balón en alto, una vuelta completa sobre sí mismo y pose final con guiño', dur: 84, pico: 26},
    aplauso: {descripcion: 'se pinza el balón entre las rodillas para tener las manos libres y aplaude con ganas, las últimas por encima de la cabeza con chispitas… hasta que el balón se le escurre, bota y lo caza al vuelo', dur: 66, pico: 25},
    reverencia: {descripcion: 'reverencia de final de partido con la mano en el pecho y el balón tendido hacia el público; se incorpora de golpe, lanza el balón al aire, lo recoge sin mirar y remata con pistolita y guiño', dur: 78, pico: 22},
    bostezo: {descripcion: 'se estira con el balón en alto y bosteza enorme con lagrimita… se le escurre el balón y le cae en la cabeza, ¡TOC!, con estrellitas dando vueltas; lo caza al rebote y se frota los rizos', dur: 80, pico: 31},
    agobio: {descripcion: 'demasiado a la vez: libros, un despertador y exámenes con «?» le dan vueltas a la cabeza; manos a la cabeza, ojos en espiral, sudor y humo; se sacude como un perro mojado y resopla', dur: 84, pico: 30},
    giro: {descripcion: 'gira el balón en el dedo: lo lanza, lo caza con la punta del índice y lo hace girar con rayas de velocidad y la lengua fuera; se tambalea, lo salva, pone cara de crack y lo lanza alto para recogerlo', dur: 96, pico: 44},
    patinazo: {descripcion: 'se sube al monopatín con estilo, la tabla sale disparada y él se queda en el aire moviendo los brazos como un molino; aterriza a la pata coja y lo disimula silbando: ¡CONTROLADO!', dur: 92, pico: 34},
    choca: {descripcion: 'saludo de colegas con un amigo invisible: choca arriba, choca abajo, puño… ¡y PUM, el puño explota en chispas!; se da cuenta de que no había nadie, se pone colorado y se rasca la nuca', dur: 84, pico: 46},
    canasta: {descripcion: 'bota dos veces, se agacha, salta y tira: el balón sale del cuadro con estela; aguanta la respiración con la muñeca en el aire… ¡TRIPLE!, confeti y salto de celebración; el balón vuelve botando', dur: 100, pico: 41},
  },
  muestras: {
    'con el monopatín': {extra: {lleva: 'monopatin'}, expresion: 'feliz'},
    patinando: {extra: {lleva: 'nada', patina: 1}, anda: 1, inclina: 5, expresion: 'risa', gesto: 'explica'},
    'bota el balón': {extra: {bota: 1}, expresion: 'feliz', miraX: -0.3, miraY: 0.5},
    'manos en los bolsillos': {extra: {bolsillos: true}, expresion: 'triste'},
    'sin nada': {extra: {lleva: 'nada'}, expresion: 'neutra', gesto: 'explica'},
    sentado: {extra: {sentado: true}, expresion: 'neutra'},
    'se le enciende la mecha': {extra: {mecha: 1}, expresion: 'enfado', gesto: 'explica'},
    'se rasca la cabeza': {extra: {rasca: 1, mDx: e(96), mDy: e(-790), manoDer: 'abierta'}, expresion: 'duda', miraY: -0.6},
    sonrojado: {extra: {rubor: 1}, miraX: -0.7, miraY: 0.6, expresion: 'feliz'},
    sudando: {extra: {sudor: 1}, expresion: 'miedo'},
  },
};

// ─────────────────────────── paleta ───────────────────────────

const TINTA = '#23103f';
const BOCA = '#4e1626';
const LENGUA = '#ff7b8a';
const LABIO = '#a8574a';
const PIEL = '#b97a4f';
const PIEL_S = '#93583a';
const PIEL_C = aclara(PIEL, 0.25);
const MEJILLA = '#e0705e';
const PELO = '#2f2140';
const PELO_O = '#1f1530';
const PELO_M = '#3b2a52';
const PELO_C = '#56406f';
const CEJA = '#231733';
const IRIS = '#6a3a1c';
const IRIS_C = '#b0723c';
// la camiseta negra (tinta, nunca negro puro)
const CAMI = '#2c2542';
const CAMI_S = '#1c1730';
const CAMI_C = '#4a4166';
// la franela naranja quemado con cuadros oscuros y grises
const FRAN = '#c9581f';
const FRAN_S = oscurece(FRAN, 0.72);
const FRAN_C = '#ec8040';
const FRAN_O = '#8c3712';
const FRAN_G = '#a7a1b6';
const BOTON = '#e8e2f2';
// vaqueros negros, pespunte naranja
const VAQ = '#3d3753';
const VAQ_S = '#28233b';
const VAQ_C = '#5a5274';
const PESPUNTE = '#e0904a';
const HILO = '#ece6f4';
// botas gris carbón, suela de goma
const BOTA = '#5a5468';
const BOTA_S = '#3c3748';
const BOTA_C = '#7b7490';
const SUELA = '#caa070';
const SUELA_S = '#a17748';
// el balón
const BAL = '#ff8b2c';
const BAL_S = '#c45d16';
const BAL_C = '#ffb36b';
const COSTURA = '#5a260e';
// el monopatín
const TABLA = '#4b4560';
const TABLA_S = '#332e44';
const RUEDA = '#efeaf8';
const RUEDA_S = '#bdb6d2';
const EJE = '#aaa4bc';
// la muñequera
const MUNE = '#aaa4bc';
const MUNE_S = '#7f7993';
const COLORES = ['#ffd23f', '#59e1ff', '#ff7ac6', '#2ef0a4', '#b592ff', '#ff8a3d'];
/** Radio del balón (px del dibujo). */
const BR = 52;

// ─────────────────────────── utilidades ───────────────────────────

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const lin = (k: number, a: number, b: number) => cl((k - a) / (b - a));
/** 0 → 1 → 0 entre a y b (seno). */
const ventana = (k: number, a: number, b: number) => (k <= a || k >= b ? 0 : Math.sin(Math.PI * lin(k, a, b)));
/** Avance 0..1 de un efecto entre dos fotogramas (0 fuera). */
const tramo = (k: number, a: number, b: number) => (k > a && k < b ? (k - a) / (b - a) : 0);
const r1 = (v: number) => Math.round(v * 10) / 10;
const op = (v: number) => r1(cl(v) * 100) / 100;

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

// ─────────────────────────── el balón y el monopatín ───────────────────────────

/** El balón de baloncesto: volumen sin contorno, costuras que giran y brillo arriba a la izquierda.
 *  `aplasta` (0..1) lo achata contra el suelo al botar. */
const balonSvg = (x: number, y: number, giro: number, clave: string, aplasta = 0) => (
  <g key={clave} transform={`translate(${r1(x)} ${r1(y + BR * aplasta * 0.3)}) scale(${r1((1 + aplasta * 0.3) * 100) / 100} ${r1((1 - aplasta * 0.3) * 100) / 100})`}>
    <circle cx={0} cy={6} r={BR} fill={BAL_S} />
    <circle cx={0} cy={0} r={BR} fill={BAL} />
    <path d={`M ${-BR * 0.62} ${BR * 0.42} A ${BR} ${BR} 0 0 0 ${BR * 0.75} ${BR * 0.35}`} fill="none" stroke={BAL_S} strokeWidth={12} opacity={0.35} strokeLinecap="round" />
    {[[-20, -14], [14, -26], [26, 12], [-8, 24], [-30, 10], [6, 2]].map(([px, py], i) => (
      <circle key={`${clave}p${i}`} cx={px} cy={py} r={2.2} fill={BAL_S} opacity={0.55} />
    ))}
    <g transform={`rotate(${r1(giro)})`}>
      <path d={`M 0 ${-BR} L 0 ${BR}`} stroke={COSTURA} strokeWidth={4.5} strokeLinecap="round" />
      <path d={`M ${-BR} 0 L ${BR} 0`} stroke={COSTURA} strokeWidth={4.5} strokeLinecap="round" />
      <path d={`M ${-BR * 0.72} ${-BR * 0.7} Q ${-BR * 0.25} 0 ${-BR * 0.72} ${BR * 0.7}`} stroke={COSTURA} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <path d={`M ${BR * 0.72} ${-BR * 0.7} Q ${BR * 0.25} 0 ${BR * 0.72} ${BR * 0.7}`} stroke={COSTURA} strokeWidth={4.5} fill="none" strokeLinecap="round" />
    </g>
    <path d={`M ${-BR * 0.66} ${-BR * 0.3} Q ${-BR * 0.6} ${-BR * 0.72} ${-BR * 0.2} ${-BR * 0.82}`} stroke="rgba(255,255,255,.42)" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={-BR * 0.5} cy={-BR * 0.52} r={4} fill={BAL_C} />
  </g>
);

/** El monopatín visto por debajo (en la mano o de pie): tabla con gráfico naranja y gris, ejes y ruedas. */
const tablaSvg = (x: number, y: number, rot: number, clave: string) => (
  <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})`}>
    <rect x={-33} y={-148} width={66} height={300} rx={33} fill={TABLA_S} transform="translate(0 8)" />
    <rect x={-33} y={-148} width={66} height={300} rx={33} fill={TABLA} />
    {/* el gráfico: tres galones naranjas y una raya gris */}
    {[-40, -10, 20].map((o, i) => (
      <path key={`${clave}g${i}`} d={`M -22 ${o + 14} L 0 ${o} L 22 ${o + 14}`} stroke={i === 1 ? FRAN_C : FRAN} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ))}
    <path d="M 0 52 L 0 92" stroke={FRAN_G} strokeWidth={6} strokeLinecap="round" />
    {[-100, 100].map((ey) => (
      <g key={`${clave}e${ey}`}>
        <rect x={-42} y={ey - 8} width={84} height={16} rx={8} fill={EJE} />
        <rect x={-14} y={ey - 13} width={28} height={26} rx={9} fill={oscurece(EJE, 0.8)} />
        {[-1, 1].map((l) => (
          <g key={`${clave}r${ey}${l}`}>
            <rect x={l * 46 - 9} y={ey - 14} width={18} height={30} rx={8} fill={RUEDA_S} />
            <rect x={l * 46 - 9} y={ey - 16} width={18} height={30} rx={8} fill={RUEDA} />
          </g>
        ))}
      </g>
    ))}
    <path d="M -22 -128 Q -26 -40 -22 60" stroke="rgba(255,255,255,.28)" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

/** El monopatín de perfil (en el suelo, bajo los pies o volando): las ruedas tocan y = 0. `rueda` gira los radios. */
const tablaPerfil = (x: number, y: number, rot: number, rueda: number, clave: string) => (
  <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)} 0 -30)`}>
    <path d="M -164 -66 Q -150 -44 -124 -44 L 124 -44 Q 150 -44 164 -66" stroke={TABLA_S} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 6)" />
    <path d="M -164 -66 Q -150 -44 -124 -44 L 124 -44 Q 150 -44 164 -66" stroke={TABLA} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -160 -72 Q -148 -51 -124 -51 L 124 -51 Q 148 -51 160 -72" stroke={TINTA} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M -120 -42 L 120 -42" stroke={FRAN} strokeWidth={3.5} strokeLinecap="round" />
    {[-1, 1].map((l) => (
      <g key={`${clave}${l}`}>
        <path d={`M ${l * 100 - 14} -37 L ${l * 100 + 14} -37 L ${l * 100 + 6} -24 L ${l * 100 - 6} -24 Z`} fill={EJE} stroke={EJE} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={l * 100} cy={-14} r={15} fill={RUEDA_S} transform="translate(0 2)" />
        <circle cx={l * 100} cy={-15} r={15} fill={RUEDA} />
        <path d={`M ${r1(l * 100 + Math.cos(rueda) * 9)} ${r1(-15 + Math.sin(rueda) * 9)} L ${r1(l * 100 - Math.cos(rueda) * 9)} ${r1(-15 - Math.sin(rueda) * 9)}`} stroke={RUEDA_S} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={l * 100} cy={-15} r={4} fill={EJE} />
      </g>
    ))}
  </g>
);

// ─────────────────────────── pose (la del humano de serie) ───────────────────────────

type Boca = 'sonrisa' | 'abierta' | 'risa' | 'o' | 'plana' | 'mueca' | 'lengua' | 'triste' | 'ladina' | 'dientes' | 'silba' | 'tiembla' | 'bostezo' | 'grande' | 'pff';
type Ojos = 'normal' | 'feliz' | 'sorpresa' | 'cerrados' | 'apretados' | 'espiral' | 'guiño';
/** Las manos del humano de serie y las suyas: «obj» es lo que lleva (balón, monopatín o nada), «balon» un balón en la
 *  mano (giro, canasta), «giro» el balón girando en la punta del índice y «bolsillo» la mano metida en el vaquero. */
type Mano = 'abierta' | 'puño' | 'pulgar' | 'saluda' | 'dedo' | 'paz' | 'pistola' | 'helado' | 'obj' | 'balon' | 'tabla' | 'giro' | 'bolsillo';
type Lleva = 'balon' | 'monopatin' | 'nada';

type Pose = {
  x: number; y: number; s: number; salto: number; inclina: number; cabeza: number; miraX: number; miraY: number;
  cejas: number; parpado: number; ceno: number; asim: number; emx: number; emy: number;
  mIx: number; mIy: number; mDx: number; mDy: number;
  anda: number; balancea: number; ondea: number; rasca: number; asiente: number;
  rubor: number; sudor: number; habla: number; bocaFija: number; encorva: number;
  patina: number; bota: number; bolsi: number; mecha: number;
  boca: Boca; ojos: Ojos; manoIzq: Mano; manoDer: Mano; sentado: boolean; voltea: boolean; lleva: Lleva;
  expr: Expresion; // la expresión que pide la escena (las micro-manías no la pisan)
};

const NUM: (keyof Pose)[] = ['x', 'y', 's', 'salto', 'inclina', 'cabeza', 'miraX', 'miraY', 'cejas', 'parpado', 'ceno', 'asim', 'emx', 'emy',
  'mIx', 'mIy', 'mDx', 'mDy', 'anda', 'balancea', 'ondea', 'rasca', 'asiente', 'rubor', 'sudor', 'habla', 'bocaFija', 'encorva',
  'patina', 'bota', 'bolsi', 'mecha'];

// (en px del dibujo: hombros en ±96, −522; manos en reposo en −130, −300 y 114, −290)
const POSE_BASE: Pose = {
  x: 0, y: 0, s: 1, salto: 0, inclina: 0, cabeza: 0, miraX: 0, miraY: 0, cejas: 0, parpado: 0, ceno: 0, asim: 0, emx: 0, emy: 0,
  mIx: -130, mIy: -300, mDx: 114, mDy: -290, anda: 0, balancea: 0, ondea: 0, rasca: 0, asiente: 0,
  rubor: 0, sudor: 0, habla: 0, bocaFija: 0, encorva: 0, patina: 0, bota: 0, bolsi: 0, mecha: 0,
  boca: 'sonrisa', ojos: 'normal', manoIzq: 'obj', manoDer: 'abierta', sentado: false, voltea: false, lleva: 'balon',
  expr: 'feliz',
};
const CAMPOS = Object.keys(POSE_BASE);
/** Los que no se copian tal cual de `extra`. */
const APARTE = ['sentado', 'lleva', 'bolsi', 'expr', 'bocaFija'];
/** Los extras que llegan en px de Yago y se pasan a px del dibujo. */
const EN_PX = ['mIx', 'mIy', 'mDx', 'mDy'];
const REPOSO_I = [-130, -300];
const REPOSO_D = [114, -290];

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
  enfado: {boca: 'dientes', ojos: 'normal', cejas: -0.6, parpado: 0.28, ceno: 1.4, asim: 0, emx: 0, emy: 0},
  miedo: {boca: 'tiembla', ojos: 'sorpresa', cejas: 1, parpado: 0, ceno: -1.1, asim: 0, emx: 0, emy: 0},
};

// Gestos: los destinos de mano del humano de serie (px del dibujo). Lo que lleva va en la mano izquierda: la derecha es
// la que saluda, señala y hace el pulgar; al celebrar levanta el balón y al pensar se lleva el dedo a la barbilla.
const GESTO: Record<Gesto, Partial<Pose>> = {
  reposo: {mIx: -130, mIy: -300, mDx: 114, mDy: -290, manoIzq: 'obj', manoDer: 'abierta', ondea: 0, rasca: 0},
  saluda: {mIx: -130, mIy: -300, mDx: 178, mDy: -700, manoIzq: 'obj', manoDer: 'saluda', ondea: 1, rasca: 0},
  senala: {mIx: -130, mIy: -300, mDx: 330, mDy: -560, manoIzq: 'obj', manoDer: 'dedo', ondea: 0, rasca: 0},
  pulgar: {mIx: -130, mIy: -300, mDx: 172, mDy: -470, manoIzq: 'obj', manoDer: 'pulgar', ondea: 0, rasca: 0},
  celebra: {mIx: -172, mIy: -740, mDx: 172, mDy: -760, manoIzq: 'obj', manoDer: 'puño', ondea: 0, rasca: 0},
  explica: {mIx: -150, mIy: -400, mDx: 150, mDy: -400, manoIzq: 'obj', manoDer: 'abierta', ondea: 0, rasca: 0},
  encoge: {mIx: -212, mIy: -440, mDx: 212, mDy: -440, manoIzq: 'obj', manoDer: 'abierta', ondea: 0, rasca: 0},
  piensa: {mIx: -130, mIy: -300, mDx: 50, mDy: -516, manoIzq: 'obj', manoDer: 'dedo', ondea: 0, rasca: 0},
};

/** De la pose genérica a la suya (como aPersona en rigs.tsx: `extra` se reparte sobre la pose). */
const aYago = (p: PoseP): Partial<Pose> => {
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
  if ('lleva' in x) propios.lleva = x.lleva === 'monopatin' || x.lleva === 'nada' ? x.lleva : 'balon';
  if ('bolsillos' in x) {
    const b = !!x.bolsillos && !no(x.bolsillos);
    propios.bolsi = b ? 1 : 0;
    if (b) {
      // las manos libres se meten en los bolsillos (la que hace el gesto, no)
      if (!['celebra', 'explica', 'encoge'].includes(p.gesto) && !('manoIzq' in x)) Object.assign(g, {mIx: -72, mIy: -262, manoIzq: 'bolsillo'});
      if (p.gesto === 'reposo' && !('manoDer' in x)) Object.assign(g, {mDx: 72, mDy: -262, manoDer: 'bolsillo'});
    }
  }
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
  // cuerpo: desplazamiento, salto, inclinación, estirón (+ estira, − aplasta), rodillas, hombros, cabeza, vuelta (0..1)
  dx: number; salto: number; rot: number; estira: number; agacha: number; hunde: number; cabY: number; cab: number; vuelta: number;
  // brazos: peso hacia el destino de cada mano y qué mano pone
  bI: number; iX: number; iY: number; bD: number; dX: number; dY: number; manoI: Mano | ''; manoD: Mano | '';
  // pies: alzado, desplazamiento lateral y subido a la tabla (0..1)
  pieI: number; pieD: number; pieIx: number; pieDx: number; sube: number;
  // cara (con su peso)
  mK: number; mX: number; mY: number; cK: number; cejas: number; ceno: number; asim: number; pK: number; parpado: number;
  ojos: Ojos | ''; boca: Boca | ''; abre: number; rubor: number; sudor: number; mofletes: number;
  // rizos: viento (px a los lados) y de punta (0..1)
  viento: number; eriza: number;
  // efectos
  spray: number; notas: number; chispas: number; chX: number; chY: number; humo: number; lagrima: number; gotas: number;
  lineas: number; zzz: number; resopla: number; mareo: number; confeti: number; orbita: number; aspas: number;
  // lo que lleva, suelto (posición, giro y achatado al botar)
  suelto: number; sX: number; sY: number; sR: number; sS: number;
  // un balón suelto (giro, canasta), con estela
  bola: number; bX: number; bY: number; bR: number; bS: number; estela: number;
  // el monopatín del patinazo (de perfil)
  tabla: number; tX: number; tY: number; tR: number;
  // el balón girando en el dedo (0..1)
  giro: number;
  // un rótulo de cómic (texto, avance 0..1, posición, tamaño y color)
  rotulo: string; rotT: number; rotX: number; rotY: number; rotTam: number; rotC: string;
};

const G0: GL = {
  dx: 0, salto: 0, rot: 0, estira: 0, agacha: 0, hunde: 0, cabY: 0, cab: 0, vuelta: 0,
  bI: 0, iX: -130, iY: -300, bD: 0, dX: 114, dY: -290, manoI: '', manoD: '',
  pieI: 0, pieD: 0, pieIx: 0, pieDx: 0, sube: 0,
  mK: 0, mX: 0, mY: 0, cK: 0, cejas: 0, ceno: 0, asim: 0, pK: 0, parpado: 0, ojos: '', boca: '', abre: 0, rubor: 0, sudor: 0, mofletes: 0,
  viento: 0, eriza: 0,
  spray: 0, notas: 0, chispas: 0, chX: 0, chY: 0, humo: 0, lagrima: 0, gotas: 0, lineas: 0, zzz: 0, resopla: 0, mareo: 0, confeti: 0, orbita: 0, aspas: 0,
  suelto: 0, sX: 0, sY: 0, sR: 0, sS: 0,
  bola: 0, bX: 0, bY: 0, bR: 0, bS: 0, estela: 0,
  tabla: 0, tX: 0, tY: 0, tR: 0,
  giro: 0,
  rotulo: '', rotT: 0, rotX: 0, rotY: 0, rotTam: 60, rotC: '#ffe45c',
};

/** Dónde va el centro de lo que lleva en la mano: bajo el brazo con la mano baja, en la palma con la mano alta. */
const centroObj = (hx: number, hy: number, lado: number) => {
  const t = lin(-hy, 380, 480);
  return [hx + lado * 10 * (1 - t), hy - mix(50, 62, t)];
};

const gagL = (nombre: string, k: number, lleva: Lleva): GL => {
  const g: GL = {...G0};
  const conBalon = lleva === 'balon';
  switch (nombre) {
    case 'estornudo': {
      // a… (0-6) a… (9-24) ¡ACHÍS! (27) en el codo: el retroceso le hace soltar lo que lleva, que sale disparado hacia
      // arriba dando vueltas (27-48); lo sigue con la mirada y lo caza a ciegas con la izquierda (48); colorado (46-70)
      g.estira = kf(k, [[0, 0], [6, 0.03], [9, 0.02], [24, 0.08], [27, -0.13, 'o'], [32, 0.04], [37, -0.04], [42, 0]]);
      g.cabY = kf(k, [[0, 0], [6, -6], [9, -4], [24, -12], [27, 12, 'o'], [33, 5], [42, 0]]);
      g.cab = kf(k, [[0, 0], [6, -6], [9, -3], [24, -14], [27, 10, 'o'], [35, 2], [46, 0]]);
      g.rot = kf(k, [[0, 0], [24, -6], [27, 7, 'o'], [34, -2], [42, 0]]);
      g.dx = kf(k, [[25, 0], [29, -26, 'o'], [40, -14], [58, 0]]);
      g.salto = kf(k, [[26, 0], [30, 30, 'o'], [35, 0, 'i'], [38, 6, 'o'], [41, 0, 'i']]);
      g.eriza = kf(k, [[25, 0], [28, 1.2, 'o'], [38, 0.6], [50, 0]]);
      const vuela = k >= 27 && k < 48;
      g.suelto = vuela ? 1 : 0;
      g.sX = kf(k, [[27, -140], [38, -90], [48, -170]]);
      g.sY = k < 38 ? kf(k, [[27, -350], [38, -1050, 'o']]) : kf(k, [[38, -1050], [48, -652, 'i']]);
      g.sR = (k - 27) * 26;
      g.mK = kf(k, [[0, 0], [5, 1], [58, 1], [64, 0]]);
      g.mX = vuela ? -0.45 : 0;
      g.mY = k < 27 ? -0.9 : vuela ? cl((g.sY + 720) / 300, -1, 1) : -0.2;
      g.pK = k < 26 ? kf(k, [[0, 0], [6, 0.5], [9, 0.35], [24, 0.8]]) : 0;
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [6, 1], [64, 1], [70, 0]]);
      g.cejas = k < 26 ? 1.1 : k < 50 ? 1.1 : 0.3;
      g.ceno = k < 26 ? -0.5 : 0;
      g.ojos = k < 26 ? '' : k < 31 ? 'apretados' : k < 50 ? 'sorpresa' : '';
      g.boca = k < 10 ? 'o' : k < 34 ? 'grande' : k < 50 ? 'o' : k < 66 ? 'ladina' : '';
      g.abre = k < 26 ? kf(k, [[10, 0.1], [24, 0.75]]) : kf(k, [[26, 1], [31, 1], [34, 0.5]]);
      g.spray = tramo(k, 27, 43);
      // el brazo derecho: el codo delante de la boca y luego la manga por la nariz
      g.bD = kf(k, [[0, 0], [10, 1], [60, 1], [68, 0]]);
      const frota = k >= 50 && k < 60 ? Math.sin((k - 50) * 1.1) : 0;
      g.dX = kf(k, [[0, 114], [12, 170], [22, -20], [26, -52, 'o'], [34, -52], [42, 150], [50, 34], [60, 34], [68, 114]]) + frota * 26;
      g.dY = kf(k, [[0, -290], [12, -430], [22, -600], [26, -616, 'o'], [34, -616], [42, -430], [50, -636], [60, -636], [68, -290]]);
      g.manoD = 'puño';
      // la izquierda: suelta lo que lleva y sube a cazarlo a ciegas
      g.bI = kf(k, [[24, 0], [28, 1], [58, 1], [66, 0]]);
      g.iX = kf(k, [[24, -130], [29, -210], [40, -180], [48, -170], [56, -150], [66, -130]]);
      g.iY = kf(k, [[24, -300], [29, -430], [40, -560], [48, -590], [56, -420], [66, -300]]);
      g.manoI = vuela ? 'abierta' : 'obj';
      g.chispas = tramo(k, 47, 58);
      g.chX = -170;
      g.chY = -660;
      g.rubor = kf(k, [[50, 0], [55, 0.6], [64, 0.6], [72, 0]]);
      g.rotulo = '¡ACHÍS!';
      g.rotT = tramo(k, 26, 48);
      g.rotX = 230;
      g.rotY = -960;
      g.rotTam = 64;
      g.rotC = '#9fe8ff';
      break;
    }
    case 'baile': {
      // coge impulso (0-6); hombros y cabeza al ritmo con el índice arriba en cada tiempo y el balón en alto (6-56);
      // vuelta completa sobre sí mismo (58-68); pose final con pistolita y guiño (68-80)
      const on = kf(k, [[0, 0], [6, 1], [54, 1], [58, 0]]);
      const b = Math.max(0, k - 6);
      const sw = Math.sin((Math.PI * b) / 8);
      const sube = 0.5 + 0.5 * Math.sin((Math.PI * b) / 4 - Math.PI / 2);
      const fin = kf(k, [[64, 0], [69, 1], [78, 1], [84, 0]]);
      g.rot = sw * 5 * on;
      g.cab = -sw * 9 * on + Math.sin((Math.PI * b) / 4) * 3 * on;
      g.salto = Math.abs(sw) * 14 * on + kf(k, [[58, 0], [62, 34, 'o'], [68, 0, 'i']]) + kf(k, [[68, 0], [71, 12, 'o'], [74, 0, 'i']]);
      g.agacha = kf(k, [[0, 0], [4, 18], [6, 0]]) + (1 - Math.abs(sw)) * 12 * on + kf(k, [[54, 0], [57, 20], [59, 0]]) + kf(k, [[68, 0], [70, 14], [74, 0]]);
      g.estira = (Math.abs(sw) - 0.5) * 0.05 * on;
      g.pieI = Math.max(0, sw) * 36 * on;
      g.pieD = Math.max(0, -sw) * 36 * on;
      g.pieIx = -Math.max(0, sw) * 12 * on;
      g.pieDx = Math.max(0, -sw) * 12 * on;
      g.vuelta = lin(k, 58, 68);
      g.lineas = ventana(k, 57, 69) * 0.8;
      g.bD = kf(k, [[0, 0], [6, 1], [76, 1], [84, 0]]);
      g.bI = g.bD;
      g.dX = mix(150 + sw * 10, 200, fin);
      g.dY = mix(mix(-470, -820, sube), -560, fin);
      g.manoD = fin > 0.5 ? 'pistola' : sube > 0.4 ? 'dedo' : 'puño';
      g.iX = mix(-175 + sw * 18, -180, fin);
      g.iY = mix(-610 + sw * 26, -740, fin);
      g.manoI = 'obj';
      g.viento = sw * 30 * on + Math.sin(g.vuelta * Math.PI * 2) * 30;
      g.eriza = Math.abs(sw) * 0.4 * on;
      g.notas = kf(k, [[6, 0], [12, 1], [56, 1], [62, 0]]);
      g.ojos = k < 6 ? '' : k < 68 ? 'feliz' : k < 80 ? 'guiño' : '';
      g.boca = k < 6 ? '' : k < 68 ? 'risa' : k < 80 ? 'ladina' : '';
      g.chispas = tramo(k, 68, 80);
      g.chX = 250;
      g.chY = -640;
      g.rubor = 0.2 * on;
      break;
    }
    case 'aplauso': {
      // se agacha y se pinza lo que lleva entre las rodillas (0-9); aplaude cada 7 fotogramas desde el 11 (las tres
      // últimas, arriba); se le escurre (48), bota (53) y lo caza al vuelo con la izquierda (58)
      const P = 7;
      const c = k - 11;
      const palmas = c >= 0 && k < 46;
      const u = palmas ? (c % P) / P : 0;
      const sep = palmas ? 100 * Math.sin(Math.PI * u) : 0;
      const cy = kf(k, [[11, -470], [29, -480], [35, -780, 'o'], [46, -780]]);
      const cx = kf(k, [[29, 0], [35, 10, 'o'], [46, 10]]);
      g.pieIx = kf(k, [[0, 0], [6, 24], [48, 24], [54, 0]]);
      g.pieDx = -g.pieIx;
      g.agacha = kf(k, [[0, 0], [5, 60], [10, 10], [48, 10], [54, 0]]);
      g.suelto = k >= 5 && k < 58 ? 1 : 0;
      g.sX = k < 48 ? kf(k, [[5, -34], [9, -10]]) : kf(k, [[48, -10], [58, -60]]);
      g.sY = k < 48 ? kf(k, [[5, -260], [9, -215]]) : k < 53 ? kf(k, [[48, -215], [53, -54, 'i']]) : kf(k, [[53, -54], [58, -320, 'o']]);
      g.sR = k < 48 ? 0 : (k - 48) * 18;
      g.sS = ventana(k, 51, 55) * 0.7 + (k >= 9 && k < 48 ? 0.12 : 0);
      g.bI = kf(k, [[0, 0], [3, 1], [60, 1], [66, 0]]);
      g.bD = kf(k, [[4, 0], [9, 1], [56, 1], [62, 0]]);
      if (k < 11) {
        g.iX = kf(k, [[0, -130], [5, -24], [11, -22]]);
        g.iY = kf(k, [[0, -300], [5, -270], [11, -470]]);
        g.dX = kf(k, [[0, 114], [8, 150], [11, 22]]);
        g.dY = kf(k, [[0, -290], [8, -400], [11, -470]]);
      } else if (palmas) {
        g.iX = cx - 22 - sep;
        g.dX = cx + 22 + sep;
        g.iY = cy;
        g.dY = cy;
      } else {
        g.iX = kf(k, [[46, -12], [52, -60], [58, -50], [66, -130]]);
        g.iY = kf(k, [[46, -780], [52, -330], [58, -270], [66, -300]]);
        g.dX = kf(k, [[46, 32], [60, 114]]);
        g.dY = kf(k, [[46, -780], [60, -290]]);
      }
      g.rot = kf(k, [[29, 0], [35, -5], [46, -5], [52, 0]]);
      g.cab = kf(k, [[29, 0], [35, -6], [46, -6], [50, 4], [58, 4], [62, 0]]);
      g.manoI = k < 5 || k >= 58 ? 'obj' : 'abierta';
      g.manoD = 'abierta';
      g.salto = palmas ? Math.sin(Math.PI * u) * 12 : 0;
      g.estira = palmas && u < 0.25 ? -0.035 : 0;
      g.chispas = palmas ? Math.min(0.99, (c % P) / 9) : 0;
      g.chX = cx;
      g.chY = cy - (k > 32 ? 40 : 10);
      g.mK = kf(k, [[44, 0], [48, 1], [60, 1], [64, 0]]);
      g.mX = -0.3;
      g.mY = 1;
      g.ojos = k < 9 ? '' : k < 47 ? 'feliz' : k < 58 ? 'sorpresa' : '';
      g.boca = k < 9 ? '' : k < 47 ? 'risa' : k < 58 ? 'o' : k < 64 ? 'sonrisa' : '';
      g.cK = kf(k, [[0, 0], [5, 1], [58, 1], [64, 0]]);
      g.cejas = k < 47 ? 0.9 : 1.2;
      g.rubor = kf(k, [[8, 0], [14, 0.35], [46, 0.35], [54, 0]]);
      break;
    }
    case 'reverencia': {
      // floritura (0-8), baja con la mano en el pecho y lo que lleva tendido hacia el público (8-22) y aguanta con los
      // ojos cerrados (22-44); se incorpora de golpe (44-50), lo lanza al aire (50), lo recoge sin mirar (64) y remata
      // con pistolita y guiño (64-76)
      g.estira = kf(k, [[0, 0], [8, 0.05], [16, -0.03], [22, 0], [44, 0], [50, 0.05], [56, -0.02], [60, 0]]);
      g.salto = kf(k, [[0, 0], [8, 10], [14, 0]]) + kf(k, [[46, 0], [50, 16, 'o'], [55, 0, 'i']]);
      g.hunde = kf(k, [[0, 0], [8, -6], [20, 60], [44, 60], [52, -8, 'o'], [58, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -6], [20, 40], [44, 40], [52, -4], [58, 0]]);
      g.cab = kf(k, [[0, 0], [8, -4], [20, 14], [44, 14], [49, -12, 'o'], [56, 3], [62, 0]]);
      g.rot = kf(k, [[0, 0], [8, -3], [20, 6], [44, 6], [52, 0]]);
      g.viento = kf(k, [[44, 0], [49, -50, 'o'], [55, 14], [62, 0]]);
      g.eriza = kf(k, [[46, 0], [49, 0.7, 'o'], [58, 0]]);
      g.bD = kf(k, [[0, 0], [6, 1], [66, 1], [74, 0]]);
      g.dX = kf(k, [[0, 114], [8, 235], [13, 200], [22, -10], [44, -10], [54, 200], [64, 200], [74, 114]]);
      g.dY = kf(k, [[0, -290], [8, -720], [13, -660], [22, -440], [44, -440], [54, -600], [64, -600], [74, -290]]);
      g.manoD = k < 48 ? 'abierta' : 'pistola';
      g.bI = kf(k, [[0, 0], [8, 1], [70, 1], [78, 0]]);
      g.iX = kf(k, [[0, -130], [10, -180], [22, -255], [44, -255], [50, -220], [56, -180], [64, -160], [70, -150], [78, -130]]);
      g.iY = kf(k, [[0, -300], [10, -420], [22, -360], [44, -360], [50, -480], [56, -500], [64, -560], [70, -420], [78, -300]]);
      const vuela = k >= 50 && k < 64;
      g.manoI = vuela ? 'abierta' : 'obj';
      g.suelto = vuela ? 1 : 0;
      g.sX = kf(k, [[50, -220], [57, -150], [64, -160]]);
      g.sY = k < 57 ? kf(k, [[50, -542], [57, -1000, 'o']]) : kf(k, [[57, -1000], [64, -622, 'i']]);
      g.sR = (k - 50) * 30;
      g.pieDx = kf(k, [[10, 0], [20, -34], [44, -34], [52, 0]]);
      g.pieD = kf(k, [[10, 0], [20, 16], [44, 16], [52, 0]]);
      g.mK = kf(k, [[0, 0], [10, 1], [62, 1], [68, 0]]);
      g.mY = k < 44 ? 1 : vuela ? -0.6 : 0;
      g.mX = k < 50 ? 0 : 0.6;
      g.cK = kf(k, [[0, 0], [8, 1], [70, 1], [76, 0]]);
      g.cejas = k < 44 ? 0.5 : 0.9;
      g.ojos = k < 12 ? '' : k < 44 ? 'cerrados' : k < 64 ? '' : k < 76 ? 'guiño' : '';
      g.boca = k < 44 ? 'sonrisa' : k < 50 ? 'o' : k < 64 ? 'sonrisa' : k < 76 ? 'ladina' : '';
      g.lineas = kf(k, [[46, 0], [48, 0.7], [54, 0.7], [57, 0]]);
      g.chispas = tramo(k, 63, 76);
      g.chX = -160;
      g.chY = -650;
      g.rubor = kf(k, [[20, 0], [26, 0.3], [44, 0.3], [50, 0]]);
      break;
    }
    case 'bostezo': {
      // coge aire (0-6), se estira con lo que lleva en alto y bosteza (6-30)… se le escurre (26) y le cae en la cabeza,
      // ¡TOC! (31), con estrellitas; lo caza al rebote (46) y se frota los rizos (38-56)
      g.agacha = kf(k, [[0, 0], [6, 12], [10, 0]]);
      g.estira = kf(k, [[0, 0], [6, -0.04], [14, 0.1, 'o'], [26, 0.1], [31, -0.08, 'o'], [36, 0.02], [40, 0]]);
      g.salto = kf(k, [[6, 0], [14, 14, 'o'], [26, 14], [31, 0, 'i']]);
      g.rot = k >= 14 && k < 26 ? Math.sin(k * 1.7) * 1.5 : 0;
      g.cabY = kf(k, [[0, 0], [14, -12], [26, -12], [31, 14, 'o'], [36, 4], [44, 0]]);
      g.cab = kf(k, [[0, 0], [14, -5], [26, -5], [31, 6], [40, -4], [50, 4], [60, 0]]);
      g.bI = kf(k, [[0, 0], [6, 1], [54, 1], [62, 0]]);
      g.iX = kf(k, [[0, -130], [14, -90], [26, -90], [32, -120], [46, -160], [54, -140], [62, -130]]);
      g.iY = kf(k, [[0, -300], [6, -340], [14, -920], [26, -920], [32, -700], [46, -560], [54, -420], [62, -300]]);
      const vuela = k >= 26 && k < 46;
      g.manoI = vuela ? 'abierta' : 'obj';
      g.suelto = vuela ? 1 : 0;
      g.sX = kf(k, [[26, -90], [31, -10], [38, -80], [46, -160]]);
      g.sY = k < 31 ? kf(k, [[26, -982], [31, -872, 'i']]) : k < 38 ? kf(k, [[31, -872], [38, -1010, 'o']]) : kf(k, [[38, -1010], [46, -622, 'i']]);
      g.sR = (k - 26) * 20;
      g.sS = ventana(k, 30, 34) * 0.6;
      g.bD = kf(k, [[0, 0], [6, 1], [64, 1], [72, 0]]);
      const frota = k >= 38 && k < 56 ? 1 : 0;
      g.dX = kf(k, [[0, 114], [14, 90], [26, 90], [32, 104], [38, 98], [56, 98], [64, 114]]) + Math.sin((k - 38) * 1.4) * 10 * frota;
      g.dY = kf(k, [[0, -290], [6, -330], [14, -920], [26, -920], [32, -820], [38, -800], [56, -800], [64, -290]]) + Math.cos((k - 38) * 1.4) * 6 * frota;
      g.manoD = k < 26 ? 'puño' : 'abierta';
      g.ojos = k < 6 ? '' : k < 31 ? 'cerrados' : k < 36 ? 'apretados' : k < 50 ? 'espiral' : '';
      g.pK = k < 6 ? kf(k, [[0, 0], [6, 0.5]]) : 0;
      g.parpado = 1;
      g.cK = kf(k, [[0, 0], [8, 1], [64, 1], [72, 0]]);
      g.cejas = k < 31 ? 0.9 : 0.6;
      g.boca = k < 6 ? '' : k < 31 ? 'bostezo' : k < 36 ? 'o' : k < 58 ? 'mueca' : k < 72 ? 'sonrisa' : '';
      g.abre = kf(k, [[6, 0.1], [16, 1, 'o'], [28, 1], [31, 0.3]]);
      g.lagrima = kf(k, [[20, 0], [28, 1], [50, 1], [56, 0]]);
      g.mareo = kf(k, [[31, 0], [34, 1], [52, 1], [58, 0]]);
      g.eriza = kf(k, [[31, 0], [33, 1, 'o'], [44, 0.3], [52, 0]]);
      g.chispas = tramo(k, 30, 42);
      g.chX = 0;
      g.chY = -880;
      g.rubor = kf(k, [[44, 0], [50, 0.4], [62, 0.4], [70, 0]]);
      g.rotulo = '¡TOC!';
      g.rotT = tramo(k, 30, 52);
      g.rotX = 190;
      g.rotY = -980;
      g.rotTam = 62;
      g.rotC = '#ffd23f';
      break;
    }
    case 'agobio': {
      // se asusta (0-8); libros, un despertador y exámenes le dan vueltas a la cabeza: manos a la cabeza (8-44),
      // SACUDIDA de perro mojado (44-56) con los rizos de punta, resopla aliviado (56-84)
      const tension = kf(k, [[0, 0], [8, 1], [42, 1], [45, 0]]);
      const sac = k >= 44 && k < 57 ? Math.sin((k - 44) * 1.5) * (1 - (k - 44) / 13) : 0;
      g.bI = kf(k, [[0, 0], [8, 1], [60, 1], [70, 0]]);
      g.bD = g.bI;
      g.iX = kf(k, [[0, -130], [8, -110], [44, -110], [48, -210], [56, -210], [64, -130]]);
      g.iY = kf(k, [[0, -300], [8, -740], [44, -740], [48, -440], [56, -440], [64, -300]]);
      g.dX = kf(k, [[0, 114], [8, 110], [44, 110], [48, 210], [56, 210], [64, 114]]);
      g.dY = kf(k, [[0, -290], [8, -760], [44, -760], [48, -440], [56, -440], [64, -290]]);
      g.manoI = 'obj';
      g.manoD = 'abierta';
      g.cab = Math.sin(k * 1.9) * 4 * tension + sac * 18;
      g.rot = sac * 6;
      g.dx = sac * 10;
      g.agacha = 16 * tension;
      g.hunde = 12 * tension;
      g.estira = -0.03 * tension + kf(k, [[56, 0], [60, 0.05], [64, 0]]);
      g.viento = sac * 60;
      g.eriza = kf(k, [[44, 0], [50, 1.3, 'o'], [64, 1], [74, 0]]);
      g.ojos = k < 8 ? 'sorpresa' : k < 44 ? 'espiral' : k < 56 ? 'apretados' : k < 64 ? 'cerrados' : '';
      g.boca = k < 8 ? 'o' : k < 44 ? 'tiembla' : k < 56 ? 'dientes' : k < 64 ? 'pff' : k < 78 ? 'sonrisa' : '';
      g.cK = kf(k, [[0, 0], [6, 1], [60, 1], [68, 0]]);
      g.cejas = k < 44 ? 1 : k < 56 ? -0.6 : 0.4;
      g.ceno = k < 44 ? -0.8 : 0;
      g.sudor = kf(k, [[4, 0], [10, 1], [60, 1], [68, 0]]);
      g.gotas = kf(k, [[44, 0], [46, 1], [55, 1], [58, 0]]);
      g.humo = kf(k, [[12, 0], [18, 1], [42, 1], [48, 0]]);
      g.orbita = kf(k, [[4, 0], [12, 1], [44, 1], [52, 0]]);
      g.lineas = kf(k, [[43, 0], [45, 1], [54, 1], [57, 0]]);
      g.resopla = tramo(k, 57, 74);
      break;
    }
    case 'giro': {
      // le pasa el balón a la derecha (o lo saca de la nada, ¡pop!) (0-8), lo lanza (10) y lo caza con la punta del índice
      // (18): gira con rayas de velocidad y la lengua fuera (18-40), cara de crack (40-60) con un tambaleo que salva
      // (44-54); lo lanza alto (60) y lo recoge (76); lo devuelve bajo el brazo (o ¡pop!, desaparece) (76-96)
      const w = ventana(k, 44, 54);
      g.bD = kf(k, [[0, 0], [5, 1], [88, 1], [96, 0]]);
      g.dX = (conBalon
        ? kf(k, [[0, 114], [6, 16], [10, 100], [16, 140], [60, 140], [64, 120], [70, 120], [76, 130], [84, 16], [96, 114]])
        : kf(k, [[0, 114], [6, 100], [10, 100], [16, 140], [60, 140], [64, 120], [70, 120], [76, 130], [84, 130], [94, 114]])) + Math.sin((k - 44) * 1.2) * 16 * w;
      g.dY = conBalon
        ? kf(k, [[0, -290], [6, -470], [10, -450], [16, -600], [60, -600], [64, -520], [70, -560], [76, -600], [84, -470], [96, -290]])
        : kf(k, [[0, -290], [6, -480], [10, -450], [16, -600], [60, -600], [64, -520], [70, -560], [76, -600], [84, -560], [94, -290]]);
      const sueltaD = conBalon ? 84 : 80;
      g.manoD = k < 6 ? 'abierta' : k < 10 ? 'balon' : k < 18 ? 'dedo' : k < 60 ? 'giro' : k < 76 ? 'abierta' : k < sueltaD ? 'balon' : 'abierta';
      g.giro = k >= 18 && k < 60 ? 1 : 0;
      const t1 = k >= 10 && k < 18;
      const t2 = k >= 60 && k < 76;
      g.bola = t1 || t2 ? 1 : 0;
      g.bX = t1 ? kf(k, [[10, 103], [18, 140]]) : kf(k, [[60, 140], [68, 130], [76, 130]]);
      g.bY = t1
        ? (k < 14 ? kf(k, [[10, -508], [14, -860, 'o']]) : kf(k, [[14, -860], [18, -704, 'i']]))
        : (k < 68 ? kf(k, [[60, -704], [68, -1080, 'o']]) : kf(k, [[68, -1080], [76, -662, 'i']]));
      g.bR = k * 30;
      if (conBalon) {
        g.bI = kf(k, [[0, 0], [4, 1], [90, 1], [96, 0]]);
        g.iX = kf(k, [[0, -130], [6, -16], [14, -190], [40, -200], [48, -250], [60, -250], [70, -180], [76, -60], [84, -16], [96, -130]]);
        g.iY = kf(k, [[0, -300], [6, -470], [14, -480], [40, -480], [48, -560], [60, -560], [70, -470], [76, -470], [84, -470], [96, -300]]);
        g.manoI = k < 6 || k >= 84 ? 'obj' : 'abierta';
      }
      g.rot = Math.sin((k - 44) * 1.2) * 4 * w;
      g.salto = kf(k, [[74, 0], [78, 12, 'o'], [82, 0, 'i']]);
      g.mK = kf(k, [[0, 0], [6, 1], [88, 1], [94, 0]]);
      g.mX = 0.55;
      g.mY = g.bola ? cl((g.bY + 560) / 260, -1, 1) : k < 60 ? -0.75 : 0;
      g.cK = kf(k, [[0, 0], [6, 1], [88, 1], [94, 0]]);
      g.cejas = k < 18 ? 0.8 : k < 40 ? -0.1 : k < 60 ? 0.5 : 0.8;
      g.ceno = k >= 18 && k < 40 ? 0.45 : 0;
      g.asim = k >= 40 && k < 60 ? 1.2 : 0;
      g.pK = kf(k, [[38, 0], [42, 1], [58, 1], [62, 0]]);
      g.parpado = 0.35;
      g.boca = k < 18 ? 'o' : k < 40 ? 'lengua' : k < 60 ? 'ladina' : k < 76 ? 'o' : k < 90 ? 'sonrisa' : '';
      g.ojos = k >= 76 && k < 88 ? 'feliz' : '';
      g.chispas = tramo(k, 40, 56) || (conBalon ? 0 : tramo(k, 5, 16) || tramo(k, 79, 92));
      g.chX = k < 30 ? 100 : k < 70 ? 140 : 130;
      g.chY = k < 30 ? -540 : k < 70 ? -760 : -660;
      break;
    }
    case 'patinazo': {
      // la tabla (la suya, que suelta, o una que llega rodando) (0-10); se sube de un salto (10-16) y rueda con estilo
      // (16-26); la tabla sale disparada (26) y se queda en el aire moviendo los brazos como un molino (28-48); aterriza
      // a la pata coja (44-56); la tabla vuelve dando vueltas a su mano (56) o se pierde de vista; lo disimula silbando
      // y vuelve a su sitio como si nada (56-92): ¡CONTROLADO!
      const conTabla = lleva === 'monopatin';
      g.tabla = conTabla ? (k >= 3 && k < 56 ? 1 : 0) : k < 50 ? 1 : 0;
      if (conTabla) {
        g.tX = k < 26 ? kf(k, [[3, -160], [10, -20]]) : k < 33 ? kf(k, [[26, -20], [33, 400, 'o']]) : kf(k, [[33, 400], [44, 250], [56, -138]]);
        g.tY = k < 26 ? kf(k, [[3, -200], [10, 0, 'i']]) : k < 44 ? kf(k, [[33, 0], [44, -640, 'o']]) : kf(k, [[44, -640], [56, -300, 'i']]);
        g.tR = k < 26 ? kf(k, [[3, -90], [10, 0]]) : kf(k, [[33, 0], [56, -450]]);
      } else {
        g.tX = k < 26 ? kf(k, [[0, -720], [10, -20, 'o']]) : k < 33 ? kf(k, [[26, -20], [33, 400, 'o']]) : kf(k, [[33, 400], [50, 950]]);
        g.tY = k < 33 ? 0 : k < 41 ? kf(k, [[33, 0], [41, -380, 'o']]) : kf(k, [[41, -380], [50, -120, 'i']]);
        g.tR = k < 33 ? 0 : kf(k, [[33, 0], [50, -300]]);
        g.pieI = kf(k, [[6, 0], [9, 22], [11, 0]]);
      }
      g.salto = kf(k, [[10, 0], [13, 36, 'o'], [16, 0, 'i']]) + kf(k, [[26, 0], [30, 70, 'o'], [38, 40], [44, 0, 'i']]);
      g.sube = kf(k, [[11, 0], [14, 1], [26, 1], [28, 0]]);
      g.dx = kf(k, [[16, 0], [26, 60], [34, 80], [70, 80], [90, 0]]);
      g.agacha = kf(k, [[14, 0], [17, 16], [26, 16], [28, 0]]) + kf(k, [[43, 0], [45, 18], [50, 0]]);
      g.estira = kf(k, [[26, 0], [29, 0.08], [34, 0], [43, 0], [45, -0.08], [49, 0]]);
      g.rot = k < 26 ? kf(k, [[16, 0], [20, 4]]) : kf(k, [[26, 4], [30, -12], [36, 8], [42, -6], [48, 7], [53, -4], [58, 0]]);
      g.pieI += kf(k, [[42, 0], [45, 46], [54, 46], [58, 0]]);
      // vuelve a su sitio andando como si nada
      const vuelve = ventana(k, 70, 90);
      g.pieI += Math.max(0, Math.sin((k - 70) * 0.62)) * 22 * vuelve;
      g.pieD = Math.max(0, -Math.sin((k - 70) * 0.62)) * 22 * vuelve;
      g.aspas = kf(k, [[27, 0], [30, 1], [48, 1], [55, 0]]);
      const wa = (k - 28) * 0.8;
      g.bI = kf(k, [[0, 0], [3, 1], [86, 1], [92, 0]]);
      g.bD = kf(k, [[0, 0], [8, 1], [84, 1], [92, 0]]);
      g.iX = mix(kf(k, [[0, -130], [4, -160], [16, -205], [46, -205], [56, -130]]), -170 + Math.cos(wa) * 110, g.aspas);
      g.iY = mix(kf(k, [[0, -300], [4, -330], [16, -470], [46, -470], [56, -310], [92, -300]]), -600 + Math.sin(wa) * 110, g.aspas);
      g.dX = mix(kf(k, [[0, 114], [16, 220], [46, 210], [58, 100], [84, 100], [92, 114]]), 170 + Math.cos(wa + Math.PI) * 110, g.aspas);
      g.dY = mix(kf(k, [[0, -290], [16, -480], [46, -480], [58, -740], [84, -740], [92, -290]]), -600 + Math.sin(wa + Math.PI) * 110, g.aspas);
      g.manoI = conTabla ? (k < 3 || k >= 56 ? 'obj' : 'abierta') : 'obj';
      g.manoD = 'abierta';
      g.viento = Math.sin(k * 0.9) * 26 * g.aspas;
      g.eriza = kf(k, [[26, 0], [29, 1.2, 'o'], [44, 0.8], [56, 0]]);
      g.lineas = g.aspas * 0.7;
      g.mK = kf(k, [[0, 0], [4, 1], [86, 1], [92, 0]]);
      g.mX = k < 26 ? 0.2 : k < 56 ? 0.85 : -0.6;
      g.mY = k < 26 ? 0.6 : k < 56 ? -0.3 : -0.7;
      g.cK = kf(k, [[0, 0], [4, 1], [86, 1], [92, 0]]);
      g.cejas = k < 26 ? 0.3 : k < 56 ? 1.2 : 0.6;
      g.ceno = k >= 26 && k < 56 ? -0.5 : 0;
      g.pK = kf(k, [[14, 0], [17, 1], [25, 1], [27, 0]]);
      g.parpado = 0.35;
      g.ojos = k >= 26 && k < 56 ? 'sorpresa' : '';
      g.boca = k < 16 ? 'sonrisa' : k < 26 ? 'ladina' : k < 56 ? 'grande' : k < 88 ? 'silba' : '';
      g.abre = 1;
      g.sudor = kf(k, [[46, 0], [52, 1], [76, 1], [86, 0]]);
      g.rubor = kf(k, [[56, 0], [62, 0.45], [82, 0.45], [88, 0]]);
      g.notas = kf(k, [[58, 0], [62, 0.6], [84, 0.6], [88, 0]]);
      g.rotulo = '¡CONTROLADO!';
      g.rotT = tramo(k, 56, 88);
      g.rotX = 40;
      g.rotY = -990;
      g.rotTam = 52;
      g.rotC = '#9fe8ff';
      break;
    }
    case 'choca': {
      // saludo de colegas con un amigo invisible (a su derecha): choca arriba (10), choca abajo (22), puño (34)… ¡y PUM!,
      // el puño explota en chispas (44); mira a los lados: no había nadie (48-60); colorado, se rasca la nuca (60-80)
      g.bD = kf(k, [[0, 0], [6, 1], [78, 1], [84, 0]]);
      const rasca = k >= 64 && k < 78 ? 1 : 0;
      g.dX = kf(k, [[0, 114], [8, 230], [12, 236], [18, 240], [22, 244], [28, 200], [34, 262], [38, 190], [44, 272], [54, 272], [60, 140], [64, 100], [76, 100], [84, 114]]) + Math.sin((k - 64) * 1.5) * 10 * rasca;
      g.dY = kf(k, [[0, -290], [8, -780], [12, -790], [18, -420], [22, -300], [28, -450], [34, -540], [38, -560], [44, -620], [54, -620], [60, -500], [64, -760], [76, -760], [84, -290]]) + Math.cos((k - 64) * 1.5) * 6 * rasca;
      g.manoD = k >= 28 && k < 42 ? 'puño' : 'abierta';
      g.dx = kf(k, [[0, 0], [8, 18], [54, 18], [64, 0]]);
      g.rot = kf(k, [[0, 0], [8, 4], [54, 4], [60, 0]]);
      g.salto = kf(k, [[8, 0], [10, 12, 'o'], [13, 0, 'i']]) + kf(k, [[20, 0], [22, 10, 'o'], [25, 0, 'i']]) + kf(k, [[32, 0], [34, 10, 'o'], [37, 0, 'i']]) + kf(k, [[42, 0], [45, 30, 'o'], [50, 0, 'i']]);
      g.agacha = kf(k, [[16, 0], [22, 18], [26, 0]]) + kf(k, [[38, 0], [41, 14], [43, 0]]);
      g.hunde = kf(k, [[58, 0], [64, 10], [76, 10], [82, 0]]);
      const seg = k < 21 ? 0 : k < 33 ? 1 : k < 43 ? 2 : 3;
      g.chispas = [tramo(k, 9, 20), tramo(k, 21, 32), tramo(k, 33, 42), tramo(k, 43, 60)][seg];
      g.chX = [272, 280, 300, 316][seg];
      g.chY = [-830, -290, -560, -640][seg];
      g.mK = kf(k, [[0, 0], [4, 1], [78, 1], [84, 0]]);
      g.mX = k < 48 ? 0.8 : k < 60 ? kf(k, [[48, 0.8], [52, -0.9], [56, 0.9], [60, 0]]) : -0.4;
      g.mY = k < 48 ? (k >= 16 && k < 26 ? 0.6 : -0.2) : k < 60 ? 0 : 0.5;
      g.cK = kf(k, [[0, 0], [4, 1], [78, 1], [84, 0]]);
      g.cejas = k < 48 ? 0.5 : k < 60 ? 1.1 : 0.4;
      const toque = ventana(k, 8, 14) + ventana(k, 20, 26) + ventana(k, 32, 38) + ventana(k, 43, 52);
      g.ojos = k < 48 ? (toque > 0.2 ? 'feliz' : '') : '';
      g.boca = k < 48 ? 'risa' : k < 60 ? 'mueca' : k < 80 ? 'ladina' : '';
      g.rubor = kf(k, [[52, 0], [58, 0.8], [76, 0.8], [84, 0]]);
      g.sudor = kf(k, [[54, 0], [58, 0.5], [70, 0.5], [76, 0]]);
      g.eriza = kf(k, [[43, 0], [46, 0.8, 'o'], [56, 0]]);
      g.rotulo = '¡PUM!';
      g.rotT = tramo(k, 43, 64);
      g.rotX = 300;
      g.rotY = -900;
      g.rotTam = 66;
      g.rotC = '#ffd23f';
      break;
    }
    case 'canasta': {
      // le pasa el balón a la derecha (o ¡pop!) (0-8); bota dos veces (10-24); se agacha y apunta (24-36); salta y tira
      // (36-40): el balón sale del cuadro con estela (40-58); aguanta la respiración con la muñeca en el aire (48-66);
      // ¡TRIPLE! (66): confeti y saltos de celebración; el balón vuelve botando a su mano (84-94)
      g.bD = kf(k, [[0, 0], [5, 1], [88, 1], [94, 0]]);
      g.dX = kf(k, [[0, 114], [6, conBalon ? 16 : 100], [10, 150], [24, 150], [30, 150], [36, 150], [40, 178], [60, 178], [66, 172], [84, 172], [94, 114]]);
      g.dY = kf(k, [[0, -290], [6, -470], [10, -400], [24, -400], [30, -520], [36, -520], [40, -930], [60, -910], [66, -760], [84, -760], [94, -290]]) + (ventana(k, 10, 13.5) + ventana(k, 17, 20.5)) * 34;
      g.manoD = k < 6 ? 'abierta' : k < 10 ? 'balon' : k < 24 ? 'abierta' : k < 40 ? 'balon' : k < 66 ? 'abierta' : k < 84 ? 'puño' : 'abierta';
      const bota = k >= 10 && k < 24;
      const tiro = k >= 40 && k < 58;
      const vuelve = conBalon && k >= 84 && k < 94;
      g.bola = bota || tiro || vuelve ? 1 : 0;
      if (bota) {
        g.bX = 158;
        g.bY = kf(k, [[10, -451], [13.5, -54, 'i'], [17, -451, 'o'], [20.5, -54, 'i'], [24, -451, 'o']]);
        g.bS = (ventana(k, 12.5, 14.5) + ventana(k, 19.5, 21.5)) * 0.7;
      } else if (tiro) {
        g.bX = kf(k, [[40, 178], [58, 640]]);
        g.bY = kf(k, [[40, -992], [58, -1800, 'o']]);
        g.estela = 1;
      } else {
        g.bX = kf(k, [[84, 600], [94, -160]]);
        g.bY = k < 88.5 ? kf(k, [[84, -560], [88.5, -54, 'i']]) : kf(k, [[88.5, -54], [94, -320, 'o']]);
        g.bS = ventana(k, 87.5, 89.5) * 0.7;
      }
      g.bR = k * 24;
      if (conBalon) {
        g.bI = kf(k, [[0, 0], [4, 1], [96, 1], [100, 0]]);
        g.iX = kf(k, [[0, -130], [6, -16], [12, -150], [24, -150], [30, 70], [36, 70], [40, -170], [50, -160], [66, -172], [84, -172], [90, -150], [94, -150], [100, -130]]);
        g.iY = kf(k, [[0, -300], [6, -470], [12, -420], [24, -420], [30, -470], [36, -470], [40, -560], [50, -470], [66, -740], [84, -740], [90, -280], [94, -270], [100, -300]]);
        g.manoI = k < 6 || k >= 94 ? 'obj' : k >= 66 && k < 84 ? 'puño' : 'abierta';
      } else {
        g.bI = kf(k, [[60, 0], [66, 1], [84, 1], [92, 0]]);
        g.iX = -172;
        g.iY = -740;
        g.manoI = 'obj';
      }
      g.agacha = kf(k, [[24, 0], [32, 44], [36, 44], [40, 0, 'o']]) + kf(k, [[64, 0], [66, 16], [68, 0]]);
      g.salto = kf(k, [[36, 0], [42, 90, 'o'], [48, 0, 'i']]) + kf(k, [[66, 0], [70, 50, 'o'], [75, 0, 'i']]) + kf(k, [[78, 0], [81, 24, 'o'], [85, 0, 'i']]);
      g.estira = kf(k, [[30, 0], [34, -0.05], [38, 0.1, 'o'], [44, 0], [47, -0.08], [51, 0]]);
      g.rot = kf(k, [[46, 0], [52, 3], [64, 3], [68, 0]]);
      g.pieD = kf(k, [[48, 0], [52, 14], [64, 14], [67, 0]]);
      g.viento = Math.sin((k - 66) * 0.8) * 24 * ventana(k, 66, 86);
      g.eriza = kf(k, [[38, 0], [41, 0.8, 'o'], [50, 0.2], [66, 0.2], [69, 1, 'o'], [84, 0]]);
      g.mK = kf(k, [[0, 0], [5, 1], [94, 1], [100, 0]]);
      g.mX = k < 24 ? 0.3 : k < 66 ? 0.7 : k < 84 ? 0 : -0.5;
      g.mY = k < 10 ? -0.2 : k < 24 ? 0.7 : k < 66 ? -1 : k < 84 ? -0.4 : 0.5;
      g.cK = kf(k, [[0, 0], [5, 1], [92, 1], [98, 0]]);
      g.cejas = k < 24 ? 0.5 : k < 40 ? -0.1 : k < 66 ? 1.1 : 0.6;
      g.ceno = k >= 24 && k < 40 ? 0.5 : 0;
      g.mofletes = kf(k, [[48, 0], [52, 0.8], [64, 0.8], [66, 0]]);
      g.boca = k < 24 ? 'sonrisa' : k < 40 ? 'lengua' : k < 48 ? 'o' : k < 66 ? 'pff' : k < 88 ? 'risa' : 'sonrisa';
      g.ojos = k >= 66 && k < 86 ? 'feliz' : '';
      g.sudor = kf(k, [[50, 0], [56, 0.6], [64, 0.6], [68, 0]]);
      g.confeti = tramo(k, 66, 100);
      g.chispas = conBalon ? 0 : tramo(k, 5, 16);
      g.chX = 100;
      g.chY = -540;
      g.rotulo = '¡TRIPLE!';
      g.rotT = tramo(k, 66, 96);
      g.rotX = 0;
      g.rotY = -1010;
      g.rotTam = 76;
      g.rotC = '#ffd23f';
      break;
    }
  }
  return g;
};

// ─────────────────────────── micro-manías (cada 4-7 s, a destiempo según la semilla) ───────────────────────────

type Mania = 'bote' | 'rizo' | 'mira' | 'hombros' | '';
const MANIAS: Mania[] = ['bote', 'rizo', 'mira', 'hombros'];
const DUR_MANIA = 46;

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

/** Lo que la escena deja tocar a una manía: la mano derecha (libre y en reposo), el balón (bajo el brazo, en reposo)
 *  y la cabeza y los hombros (quieto). Ninguna toca la cara (boca, cejas, párpados). */
type Permiso = {manoD: boolean; bote: boolean; quieto: boolean};

/** La manía `tipo` cuando lleva k fotogramas. Si lo que usa está ocupado, se cambia por otra. */
const maniaEn = (tipo: Mania, k: number, ok: Permiso): GL => {
  const g: GL = {...G0};
  if (k < 0 || k > DUR_MANIA || !tipo) return g;
  let t: Mania = tipo;
  if (t === 'bote' && !ok.bote) t = 'rizo';
  if (t === 'rizo' && !ok.manoD) t = 'mira';
  if ((t === 'mira' || t === 'hombros') && !ok.quieto) t = '';
  switch (t) {
    case 'bote': {
      // un bote distraído del balón: lo suelta, bota y vuelve a la mano sin mirarlo apenas
      g.bI = kf(k, [[0, 0], [5, 1], [26, 1], [32, 0]]);
      g.iX = -140;
      g.iY = kf(k, [[0, -300], [6, -330], [9, -276], [18, -276], [22, -300]]);
      const fuera = k >= 8 && k < 20;
      g.manoI = fuera ? 'abierta' : 'obj';
      g.suelto = fuera ? 1 : 0;
      g.sX = -150;
      g.sY = k < 14 ? kf(k, [[8, -346], [14, -54, 'i']]) : kf(k, [[14, -54], [20, -326, 'o']]);
      g.sR = (k - 8) * 8;
      g.sS = ventana(k, 13, 15) * 0.7;
      g.mK = ventana(k, 4, 26) * 0.8;
      g.mX = -0.5;
      g.mY = 0.8;
      break;
    }
    case 'rizo': {
      // se enrolla un rizo de la frente en el dedo
      g.bD = kf(k, [[0, 0], [10, 1], [34, 1], [44, 0]]);
      g.dX = 42 + Math.sin(k * 0.7) * 8;
      g.dY = -780 + Math.cos(k * 0.7) * 6;
      g.manoD = 'dedo';
      g.cab = kf(k, [[6, 0], [14, -6], [34, -6], [42, 0]]);
      g.viento = Math.sin(k * 0.7) * 10 * ventana(k, 10, 36);
      break;
    }
    case 'mira': {
      // le ha parecido oír algo: mira de reojo a un lado y vuelve
      const lado = k < 24 ? 1 : -1;
      g.mK = ventana(k, 2, 44);
      g.mX = 0.95 * lado;
      g.mY = -0.1;
      g.cab = kf(k, [[0, 0], [8, 7], [20, 7], [28, -6], [38, -6], [46, 0]]);
      break;
    }
    case 'hombros': {
      // estira el cuello y hace crujir los hombros, como antes de un partido
      g.hunde = kf(k, [[0, 0], [8, -12], [14, 2], [22, -12], [28, 2], [34, 0]]);
      g.cab = kf(k, [[0, 0], [10, -9], [22, 9], [34, 0]]);
      g.cabY = kf(k, [[0, 0], [8, -4], [14, 0], [22, -4], [28, 0]]);
      break;
    }
  }
  return g;
};

// ─────────────────────────── la cabeza (coordenadas de la cara: centro en 0, 0; cuello en 0, 86) ───────────────────────────

const CUELLO_C = 86;
const CARA_D = 'M 0 -100 C 54 -100 84 -66 84 -14 C 84 32 70 72 34 94 Q 0 110 -34 94 C -70 72 -84 32 -84 -14 C -84 -66 -54 -100 0 -100 Z';
/** Rizos de la coronilla: [x, y, radio, peso de la inercia]. De atrás adelante. */
const RIZOS: number[][] = [
  [-74, -76, 20, 0.5], [74, -76, 20, 0.5], [-62, -100, 22, 0.7], [62, -100, 22, 0.7],
  [-40, -112, 23, 0.85], [40, -112, 23, 0.85], [-14, -118, 23, 1], [14, -118, 23, 1],
  [-56, -80, 18, 0.6], [56, -80, 18, 0.6], [-28, -100, 20, 0.8], [28, -100, 20, 0.8], [0, -108, 21, 0.9],
  [-44, -84, 17, 0.7], [44, -84, 17, 0.7], [-14, -88, 17, 0.8], [16, -90, 17, 0.8],
];

// ─────────────────────────── el personaje ───────────────────────────

export const Personaje: React.FC<PropsPersonaje> = (props) => {
  const f = useCurrentFrame();
  const semilla = props.semilla ?? 'yago';
  const sid = semilla.replace(/[^a-zA-Z0-9_-]/g, '_');
  const id = (n: string) => `yago-${n}-${sid}`;

  // claves genéricas → claves de su pose (llevando el estado acumulado, como RigPersona)
  const base: PoseP = {...POSE_P, ...props.base};
  const claves = [...(props.claves ?? [])].sort((a, b) => a.t - b.t);
  let estado = base;
  const cs: Clave[] = claves.map((c) => {
    estado = {...estado, ...c.p, extra: {...(estado.extra ?? {}), ...(c.p.extra ?? {})}};
    return {t: c.t, dur: c.dur, curva: c.curva, p: aYago(estado)};
  });
  const b0: Pose = {...POSE_BASE, ...aYago(base)};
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
    const quieto = x.anda < 0.1 && x.rasca < 0.05 && x.ondea < 0.05 && x.salto < 4 && x.patina < 0.1 && x.bota < 0.05;
    const libre = quieto && !x.sentado && x.bolsi < 0.5;
    return {
      quieto,
      manoD: libre && x.manoDer === 'abierta' && Math.abs(x.mDx - REPOSO_D[0]) < 30 && Math.abs(x.mDy - REPOSO_D[1]) < 40,
      bote: libre && x.lleva === 'balon' && x.manoIzq === 'obj' && Math.abs(x.mIx - REPOSO_I[0]) < 30 && Math.abs(x.mIy - REPOSO_I[1]) < 40,
    };
  };
  const estadoEn = (t: number, x: Pose): GL => {
    const {ng, k} = gagHasta(t);
    const def = FICHA.gags?.[ng];
    if (def && k >= 0 && k <= def.dur) return gagL(ng, k, x.lleva);
    const m = calendario(t, semilla);
    // una manía que empezó con un gag en marcha no aparece a medias al acabar el gag
    if (def && m.k >= 0 && k - m.k <= def.dur && k - m.k + DUR_MANIA >= 0) return {...G0};
    return maniaEn(m.tipo, m.k, permiso(x));
  };
  const G = estadoEn(f, q);
  const Ga = estadoEn(f - 2, qa);

  const s = Math.max(0.01, q.s);
  const esp = q.voltea ? -1 : 1;
  const sE = s * K; // px de pantalla por px del dibujo

  // ── inercia de los rizos y la camisa: muelle amortiguado con lo que hizo el cuerpo ──
  const ancla = (t: number) => {
    const x = t === f ? q : poseT(t);
    const g = t === f ? G : estadoEn(t, x);
    const an = Math.abs(Math.sin(t / 4.2 + r * 6)) * 10 * x.anda * (1 - cl(x.patina));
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
    ondea: q.ondea * (1 - G.bD), rasca: q.rasca * (1 - G.bD), bota: q.bota * (1 - G.bI),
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
  const gk = gagHasta(f);
  const gDef = FICHA.gags?.[gk.ng];
  const enGag = !!gDef && gk.k >= 0 && gk.k <= gDef.dur;

  // ── vida propia y medidas del fotograma (px del dibujo) ──
  const patinaT = cl(P.patina);
  const anda = P.anda * (1 - patinaT);
  const fa = f / 4.2 + r * 6;
  const alzaI = Math.max(0, Math.sin(fa)) * 46 * anda;
  const alzaD = Math.max(0, Math.sin(fa + Math.PI)) * 46 * anda;
  const tiembla = patinaT * P.anda * Math.sin(f * 2.3) * 1.5;
  const bote = Math.abs(Math.sin(fa)) * 10 * anda - G.agacha - patinaT * 14 + tiembla;
  const nod = P.asiente * Math.sin(f / 3.6) * 6;
  const mx = cl(P.miraX, -1, 1);
  const my = cl(P.miraY, -1, 1);
  const hablaCab = P.habla > 0.05 ? Math.sin(f / 4.1) * 2.2 * P.habla : 0;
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
  /** Lo que se sube a la tabla: los pies quedan 48 px más arriba. */
  const subido = Math.max(patinaT, G.sube);

  // squash & stretch: el del gag y el de los saltos (se estira al subir, se aplasta al caer)
  const alto = q.salto / sE + G.salto;
  const altoA = qa.salto / sE + Ga.salto;
  const vS = (alto - altoA) / 2;
  const stretch = alto > 6 ? cl(Math.abs(vS) * 0.012, 0, 0.12) : 0;
  const aplasta = vS < 0 && alto < 30 ? cl(-vS * 0.014, 0, 0.14) * (1 - alto / 30) : 0;
  const sqY = 1 + G.estira + stretch - aplasta;
  const cv = Math.cos(G.vuelta * Math.PI * 2);
  const vueltaX = G.vuelta > 0 && G.vuelta < 1 ? Math.sign(cv || 1) * Math.max(0.12, Math.abs(cv)) : 1;
  const sqX = (1 - G.estira * 0.5 - stretch * 0.5 + aplasta * 0.7) * vueltaX;

  // los rizos: balanceo (px de la cara) y vaivén al andar
  const peloX = (bal + G.viento + Math.sin(fa) * 6 * anda) / CAB;
  const peloY = lev / CAB;
  const cabT = `translate(0 ${r1(cuello)}) rotate(${r1(inclCab)}) scale(${CAB}) translate(0 ${-CUELLO_C})`;

  // lo que lleva: ¿en la mano, botando, en el suelo (manos en los bolsillos) o suelto por un gag?
  const botaOn = P.bota > 0.05 && P.lleva === 'balon' && P.manoIzq === 'obj' && !P.sentado;
  const enSuelo = P.bolsi > 0.5 && P.manoIzq !== 'obj' && G.suelto < 0.5 && P.lleva !== 'nada';
  const resuelve = (m: Mano, lado: number): Mano => {
    if (m !== 'obj') return m;
    if (P.lleva === 'balon') return lado < 0 && botaOn ? 'abierta' : 'balon';
    if (P.lleva === 'monopatin' && patinaT < 0.5 && G.tabla < 0.5) return 'tabla';
    return 'abierta';
  };

  // ─────────── brazos ───────────
  type Brazo = {sx: number; s0: number; ex: number; ey: number; hx: number; hy: number; ang: number; mu: number[]; mano: Mano; lado: number};
  const uBota = (f % 14) / 14;
  const triBota = 1 - Math.abs(2 * uBota - 1); // 0 con el balón en la mano, 1 en el suelo
  const brazo = (lado: 1 | -1): Brazo => {
    const mano = resuelve(lado < 0 ? P.manoIzq : P.manoDer, lado);
    let tx = lado < 0 ? P.mIx : P.mDx;
    let ty = (lado < 0 ? P.mIy : P.mDy) + dyT;
    if (mano === 'saluda') tx += Math.sin(f / 2.6) * 26 * P.ondea;
    if (lado > 0) {
      tx += Math.sin(f / 1.8) * 9 * P.rasca;
      ty += Math.cos(f / 1.8) * 6 * P.rasca;
    }
    if (lado < 0 && botaOn) {
      // bota el balón: la mano empuja hacia abajo cuando el balón vuelve
      tx -= 14 * P.bota;
      ty += (26 * (1 - triBota) ** 2 - 20) * P.bota;
    }
    if (mano === 'giro' && G.giro > 0) tx += Math.sin(f * 0.9) * 3;
    const sx = lado * 96;
    const s0 = -522 + dyT - hombro + hunde;
    const {ex, ey, hx, hy} = ik(sx, s0, tx, ty, 130, 124, lado);
    const ang = Math.atan2(hy - ey, hx - ex);
    const mu = [hx - Math.cos(ang) * 18, hy - Math.sin(ang) * 18];
    return {sx, s0, ex, ey, hx, hy, ang, mu, mano, lado};
  };
  const brazos = [brazo(-1), brazo(1)];

  const brazoSvg = (b: Brazo) => {
    // la manga de franela remangada justo por debajo del codo; de ahí al puño, el antebrazo
    const L = Math.hypot(b.mu[0] - b.ex, b.mu[1] - b.ey) || 1;
    const ux0 = (b.mu[0] - b.ex) / L;
    const uy0 = (b.mu[1] - b.ey) / L;
    const rem = [b.ex + ux0 * 26, b.ey + uy0 * 26];
    const Lb = Math.hypot(b.ex - b.sx, b.ey - b.s0) || 1;
    const bx = (b.ex - b.sx) / Lb;
    const by = (b.ey - b.s0) / Lb;
    const cruz = (t: number, clave: string, w: number, c: string, o: number) => {
      const px = b.sx + (b.ex - b.sx) * t;
      const py = b.s0 + (b.ey - b.s0) * t;
      return <path key={clave} d={`M ${r1(px - by * 21)} ${r1(py + bx * 21)} L ${r1(px + by * 21)} ${r1(py - bx * 21)}`} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />;
    };
    const d = `M ${r1(b.sx)} ${r1(b.s0)} L ${r1(b.ex)} ${r1(b.ey)}`;
    const m0 = [b.ex + (b.mu[0] - b.ex) * 0.62, b.ey + (b.mu[1] - b.ey) * 0.62];
    const m1 = [b.ex + (b.mu[0] - b.ex) * 0.82, b.ey + (b.mu[1] - b.ey) * 0.82];
    return (
      <g key={`brazo${b.lado}`}>
        {/* el antebrazo */}
        <path d={`M ${r1(b.ex)} ${r1(b.ey)} L ${r1(b.mu[0])} ${r1(b.mu[1])}`} stroke={PIEL_S} strokeWidth={33} strokeLinecap="round" transform="translate(0 4)" />
        <path d={`M ${r1(b.ex)} ${r1(b.ey)} L ${r1(b.mu[0])} ${r1(b.mu[1])}`} stroke={PIEL} strokeWidth={31} strokeLinecap="round" />
        <path d={`M ${r1(rem[0] - uy0 * b.lado * 7)} ${r1(rem[1] + ux0 * b.lado * 7)} L ${r1(m1[0] - uy0 * b.lado * 7)} ${r1(m1[1] + ux0 * b.lado * 7)}`} stroke="rgba(255,255,255,.22)" strokeWidth={6} strokeLinecap="round" />
        {/* la muñequera gris (solo la derecha) */}
        {b.lado > 0 && (
          <g key="muneca">
            <path d={`M ${r1(m0[0])} ${r1(m0[1])} L ${r1(m1[0])} ${r1(m1[1])}`} stroke={MUNE_S} strokeWidth={37} strokeLinecap="round" transform="translate(0 3)" />
            <path d={`M ${r1(m0[0])} ${r1(m0[1])} L ${r1(m1[0])} ${r1(m1[1])}`} stroke={MUNE} strokeWidth={36} strokeLinecap="round" />
            <path d={`M ${r1((m0[0] + m1[0]) / 2 - uy0 * 17)} ${r1((m0[1] + m1[1]) / 2 + ux0 * 17)} L ${r1((m0[0] + m1[0]) / 2 + uy0 * 17)} ${r1((m0[1] + m1[1]) / 2 - ux0 * 17)}`} stroke={FRAN} strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
        {/* la manga */}
        <path d={d} stroke={FRAN_S} strokeWidth={48} fill="none" strokeLinecap="round" transform="translate(0 6)" />
        <path d={d} stroke={FRAN} strokeWidth={45} fill="none" strokeLinecap="round" />
        <path d={`M ${r1(b.sx - by * 10)} ${r1(b.s0 + bx * 10)} L ${r1(b.ex - by * 10)} ${r1(b.ey + bx * 10)}`} stroke={FRAN_O} strokeWidth={7} strokeLinecap="round" opacity={0.5} />
        <path d={`M ${r1(b.sx + by * 6)} ${r1(b.s0 - bx * 6)} L ${r1(b.ex + by * 6)} ${r1(b.ey - bx * 6)}`} stroke={FRAN_G} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
        {cruz(0.3, `cuadroA${b.lado}`, 8, FRAN_O, 0.5)}
        {cruz(0.36, `cuadroB${b.lado}`, 2.5, FRAN_G, 0.7)}
        {cruz(0.72, `cuadroC${b.lado}`, 8, FRAN_O, 0.5)}
        {/* el remango: un rollo de tela más clara sobre el codo */}
        <path d={`M ${r1(b.ex - ux0 * 6)} ${r1(b.ey - uy0 * 6)} L ${r1(rem[0])} ${r1(rem[1])}`} stroke={FRAN_S} strokeWidth={50} strokeLinecap="round" transform="translate(0 4)" />
        <path d={`M ${r1(b.ex - ux0 * 6)} ${r1(b.ey - uy0 * 6)} L ${r1(rem[0])} ${r1(rem[1])}`} stroke={FRAN_C} strokeWidth={48} strokeLinecap="round" />
        <path d={`M ${r1(b.ex + ux0 * 10 - uy0 * 22)} ${r1(b.ey + uy0 * 10 + ux0 * 22)} L ${r1(b.ex + ux0 * 10 + uy0 * 22)} ${r1(b.ey + uy0 * 10 - ux0 * 22)}`} stroke={FRAN_S} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        <path d={`M ${r1(b.sx - b.lado * 14)} ${r1(b.s0 - 8)} Q ${r1((b.sx + b.ex) / 2 - b.lado * 22)} ${r1((b.s0 + b.ey) / 2)} ${r1(b.ex - b.lado * 16)} ${r1(b.ey - 6)}`} stroke="rgba(255,255,255,.3)" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /** Lo que sujeta la mano y va por detrás del brazo: el balón bajo el brazo o en la palma, el monopatín. */
  const objMano = (b: Brazo) => {
    if (b.mano === 'balon') {
      const [cx, cy] = centroObj(b.hx, b.hy, b.lado);
      return balonSvg(cx, cy, 18 + bal * 0.3, `balonMano${b.lado}`);
    }
    if (b.mano === 'tabla') return tablaSvg(b.hx + b.lado * 22, b.hy - 20, -b.lado * 6 + bal * 0.1, `tablaMano${b.lado}`);
    return null;
  };
  /** El balón que bota (bajo la mano izquierda, entre la mano y el suelo). */
  const balonBota = () => {
    if (!botaOn) return null;
    const b = brazos[0];
    const cy = mix(b.hy + 56, -BR - 2 + bote, triBota ** 1.2);
    return balonSvg(b.hx + 4, cy, f * 9, 'balonBota', triBota > 0.9 ? (triBota - 0.9) * 6 : 0);
  };

  const manoSvg = (b: Brazo) => {
    const {hx, hy: y, lado, mano} = b;
    const puno = (
      <g>
        <circle cx={r1(hx)} cy={r1(y + 4)} r={22} fill={PIEL_S} />
        <circle cx={r1(hx)} cy={r1(y)} r={21} fill={PIEL} />
        <path d={`M ${r1(hx - 10)} ${r1(y - 7)} Q ${r1(hx)} ${r1(y - 12)} ${r1(hx + 10)} ${r1(y - 7)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <circle cx={r1(hx - 7)} cy={r1(y - 8)} r={4} fill="rgba(255,255,255,.3)" />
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
      case 'giro': {
        // el balón girando en la punta del índice, con rayas de velocidad
        const cy = y - 54 - BR + 2;
        const a = f * 40 * G.giro;
        return (
          <g key={`mano${lado}`}>
            {puno}
            {dedo(0, 0, 40, 'dedoG')}
            {balonSvg(hx, cy, a, 'balonGiro')}
            {[0, 1].map((i) => {
              const a0 = f * 0.5 + i * Math.PI;
              const rr = BR + 14;
              return (
                <path key={`rayaGiro${i}`} d={`M ${r1(hx + Math.cos(a0) * rr)} ${r1(cy + Math.sin(a0) * rr * 0.35)} A ${rr} ${r1(rr * 0.35)} 0 0 1 ${r1(hx + Math.cos(a0 + 1.6) * rr)} ${r1(cy + Math.sin(a0 + 1.6) * rr * 0.35)}`}
                  stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />
              );
            })}
          </g>
        );
      }
      case 'paz':
        return (
          <g key={`mano${lado}`}>
            {puno}
            {dedo(-5, -13, 40, 'dedoV1')}
            {dedo(5, 13, 40, 'dedoV2')}
          </g>
        );
      case 'pistola':
        return (
          <g key={`mano${lado}`}>
            {puno}
            <rect x={r1(lado > 0 ? hx + 8 : hx - 52)} y={r1(y - 14)} width={44} height={13} rx={6.5} fill={PIEL} />
            <rect x={r1(hx - 6 - lado * 6)} y={r1(y - 46)} width={13} height={30} rx={6.5} fill={PIEL} />
            <rect x={r1(lado > 0 ? hx + 30 : hx - 52)} y={r1(y - 14)} width={20} height={5} rx={2.5} fill="rgba(255,255,255,.35)" />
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
      case 'helado':
        return (
          <g key={`mano${lado}`}>
            <path d={`M ${r1(hx - 21)} ${r1(y - 38)} L ${r1(hx + 21)} ${r1(y - 38)} L ${r1(hx)} ${r1(y + 16)} Z`} fill="#e3a45a" stroke="#e3a45a" strokeWidth={4} strokeLinejoin="round" />
            <path d={`M ${r1(hx - 13)} ${r1(y - 28)} L ${r1(hx + 7)} ${r1(y - 6)} M ${r1(hx + 13)} ${r1(y - 28)} L ${r1(hx - 7)} ${r1(y - 6)}`} stroke="#c4843e" strokeWidth={3} strokeLinecap="round" />
            <circle cx={r1(hx)} cy={r1(y - 52)} r={23} fill="#8fd0ff" />
            <circle cx={r1(hx - 7)} cy={r1(y - 79)} r={18} fill="#ffe08a" />
            <circle cx={r1(hx - 13)} cy={r1(y - 85)} r={6} fill="rgba(255,255,255,.6)" />
            {puno}
          </g>
        );
      case 'bolsillo':
        // la mano metida en el bolsillo: solo se ve el borde del bolsillo sobre la muñeca
        return (
          <g key={`mano${lado}`}>
            <path d={`M ${r1(hx - 22)} ${r1(y + 2)} Q ${r1(hx)} ${r1(y + 10)} ${r1(hx + 22)} ${r1(y + 2)}`} stroke={VAQ} strokeWidth={16} fill="none" strokeLinecap="round" />
            <path d={`M ${r1(hx - 20)} ${r1(y + 8)} Q ${r1(hx)} ${r1(y + 15)} ${r1(hx + 20)} ${r1(y + 8)}`} stroke={PESPUNTE} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeDasharray="4 4" />
          </g>
        );
      case 'balon':
      case 'tabla':
        // agarra lo que lleva: el puño con los dedos por encima
        return (
          <g key={`mano${lado}`}>
            {puno}
            {[-9, 3].map((d) => <rect key={`agarra${lado}${d}`} x={r1(hx + d)} y={r1(y - 26)} width={11} height={22} rx={5.5} fill={PIEL} />)}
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

  // ─────────── piernas: vaqueros negros rotos en las rodillas y botas ───────────
  const bota = (x: number, y: number, lado: number) => (
    <g transform={`translate(${r1(x)} ${r1(y + 8)}) scale(${lado} 1)`}>
      <rect x={-25} y={-50} width={50} height={46} rx={13} fill={BOTA_S} transform="translate(0 5)" />
      <rect x={-25} y={-50} width={50} height={46} rx={13} fill={BOTA} />
      <path d="M -30 12 Q -34 -16 -18 -22 L 16 -22 Q 44 -18 50 4 Q 52 16 40 18 L -26 18 Q -34 18 -30 12 Z" fill={BOTA_S} transform="translate(0 6)" />
      <path d="M -30 12 Q -34 -16 -18 -22 L 16 -22 Q 44 -18 50 4 Q 52 16 40 18 L -26 18 Q -34 18 -30 12 Z" fill={BOTA} />
      <rect x={-27} y={-54} width={54} height={11} rx={5.5} fill={BOTA_C} />
      <rect x={-30} y={-58} width={10} height={16} rx={4} fill={BOTA_S} />
      {/* los cordones naranjas cruzados */}
      {[-40, -28, -16].map((cy, i) => (
        <path key={`cordon${i}`} d={`M ${2 + i * 3} ${cy} L ${16 + i * 3} ${cy + 9} M ${16 + i * 3} ${cy} L ${2 + i * 3} ${cy + 9}`} stroke={FRAN_C} strokeWidth={3.6} strokeLinecap="round" />
      ))}
      <path d="M 22 -12 Q 40 -8 44 4" stroke={BOTA_C} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* la suela de goma con su dibujo */}
      <rect x={-36} y={11} width={92} height={19} rx={8} fill={SUELA} />
      <rect x={-34} y={24} width={88} height={6} rx={3} fill={SUELA_S} />
      {[-24, -12, 0, 12, 24, 36].map((tx) => <line key={`taco${tx}`} x1={tx} y1={13} x2={tx} y2={20} stroke={SUELA_S} strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />)}
      <circle cx={-12} cy={-36} r={4} fill="rgba(255,255,255,.35)" />
    </g>
  );
  /** El roto de la rodilla: hilos blancos sobre la piel, atravesado a la pierna. */
  const roto = (x: number, y: number, ang: number, sc: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(ang)}) scale(${sc})`}>
      <ellipse cx={0} cy={0} rx={16} ry={10} fill={HILO} />
      <ellipse cx={0} cy={1} rx={12} ry={6.5} fill={PIEL} />
      <path d="M -12 -1 L 12 -1 M -11 4 L 11 4" stroke={HILO} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M -17 -3 L -21 -6 M -17 3 L -22 4 M 17 -3 L 21 -6 M 17 3 L 22 4" stroke={HILO} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
  /** El pespunte naranja por el lado de fuera de la pierna. */
  const pespunte = (pts: number[][], lado: number, clave: string) => (
    <path key={clave} d={`M ${pts.map((p) => `${r1(p[0] + lado * 18)} ${r1(p[1])}`).join(' L ')}`} stroke={PESPUNTE} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 5" opacity={0.85} />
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
          <line x1={kx} y1={ky} x2={r1(px)} y2={r1(py)} stroke={VAQ_S} strokeWidth={54} strokeLinecap="round" />
          <line x1={kx - lado * 3} y1={ky} x2={r1(px - lado * 3)} y2={r1(py)} stroke={VAQ} strokeWidth={48} strokeLinecap="round" />
          {pespunte([[kx, ky + 20], [px, py - 30]], lado, `pespunteS${lado}`)}
          <line x1={hx} y1={hipY} x2={kx} y2={ky} stroke={VAQ} strokeWidth={70} strokeLinecap="round" />
          {roto(kx, ky - 4, 0, lado < 0 ? 1.1 : 0.8, `rotoS${lado}`)}
          {bota(px, py, lado)}
          <line x1={r1(px)} y1={r1(py - 50)} x2={r1(px)} y2={r1(py - 38)} stroke={VAQ_S} strokeWidth={52} strokeLinecap="round" />
        </g>
      );
    }
    const alza = (lado < 0 ? alzaI : alzaD) + (lado < 0 ? G.pieI : G.pieD);
    const pieX = (lado < 0 ? G.pieIx : G.pieDx) + lado * 16 * subido;
    const {ex, ey, hx: fxp, hy: fyp} = ik(hx, hipY - bote, lado * 46 + pieX, -30 - alza - 48 * subido, 149, 149, lado, 0);
    const ang = Math.atan2(fyp - ey, fxp - ex);
    const angM = Math.atan2(ey - (hipY - bote), ex - hx);
    const c0 = [fxp - Math.cos(ang) * 40, fyp - Math.sin(ang) * 40];
    const c1 = [fxp - Math.cos(ang) * 28, fyp - Math.sin(ang) * 28];
    const d = `M ${hx} ${r1(hipY - bote)} L ${r1(ex)} ${r1(ey)} L ${r1(fxp)} ${r1(fyp)}`;
    return (
      <g key={`pierna${lado}`}>
        <path d={d} stroke={VAQ_S} strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M ${hx + lado * 3} ${r1(hipY - bote)} L ${r1(ex + lado * 3)} ${r1(ey)} L ${r1(fxp + lado * 3)} ${r1(fyp)}`} stroke={VAQ} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {pespunte([[hx, hipY - bote + 14], [ex, ey], [c0[0], c0[1]]], lado, `pespunte${lado}`)}
        <path d={`M ${r1(hx - lado * 6)} ${r1(hipY - bote + 20)} L ${r1(ex - lado * 8)} ${r1(ey - 34)}`} stroke={VAQ_C} strokeWidth={12} strokeLinecap="round" opacity={0.55} />
        {roto(ex - lado * 2, ey + 2, (angM + ang) * 90 / Math.PI - 90, lado < 0 ? 1.1 : 0.8, `roto${lado}`)}
        {bota(fxp, fyp, lado)}
        {/* el bajo del vaquero, por encima de la caña de la bota */}
        <path d={`M ${r1(c0[0])} ${r1(c0[1])} L ${r1(c1[0])} ${r1(c1[1])}`} stroke={VAQ_S} strokeWidth={52} strokeLinecap="round" />
        <path d={`M ${r1(c0[0])} ${r1(c0[1] - 2)} L ${r1(c1[0])} ${r1(c1[1] - 3)}`} stroke={VAQ} strokeWidth={46} strokeLinecap="round" />
        <path d={`M ${r1(c1[0] - 22)} ${r1(c1[1] + 4)} L ${r1(c1[0] + 22)} ${r1(c1[1] + 4)}`} stroke={PESPUNTE} strokeWidth={2.2} strokeLinecap="round" strokeDasharray="4 4" opacity={0.8} />
      </g>
    );
  };

  // ─────────── el pelo (coordenadas de la cara) ───────────
  const gradPelo = id('pelo');
  const gradDeg = id('degradado');
  const eriza = G.eriza;
  /** La masa de detrás: corta y redonda, termina por encima de las orejas (los lados van rapados). */
  const peloAtras = () => {
    const masa = 'M -90 -30 C -100 -100 -58 -136 0 -138 C 58 -136 100 -100 90 -30 C 80 -50 60 -60 0 -62 C -60 -60 -80 -50 -90 -30 Z';
    return (
      <g key="peloAtras" transform={`translate(${r1(peloX * 0.2)} 0)`}>
        <path d={masa} fill={PELO_O} transform="translate(0 8)" />
        <path d={masa} fill={PELO} />
      </g>
    );
  };
  /** El degradado de los lados: del pelo a la piel, con puntitos de pelo rapado. */
  const degradado = () => (
    <g key="degradado">
      {[-1, 1].map((l) => (
        <g key={`deg${l}`}>
          <path d={`M ${l * 86} -76 Q ${l * 92} -32 ${l * 86} 8 L ${l * 72} 8 Q ${l * 70} -36 ${l * 62} -78 Z`} fill={`url(#${gradDeg})`} />
          {Array.from({length: 12}, (_, i) => (
            <circle key={`rapado${l}${i}`} cx={r1(l * (68 + ((i * 7) % 17)))} cy={r1(-72 + ((i * 23) % 62))} r={1.6} fill={PELO} opacity={0.5 - ((i * 23) % 62) / 160} />
          ))}
        </g>
      ))}
      {/* el corte limpio por encima de la oreja */}
      {[-1, 1].map((l) => (
        <path key={`linea${l}`} d={`M ${l * 70} -6 Q ${l * 78} -14 ${l * 86} -8`} stroke={PIEL_S} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.6} />
      ))}
    </g>
  );

  /** El casquete y los rizos de arriba, que rebotan con retraso (y se ponen de punta en los sustos). */
  const peloDelante = () => {
    const casquete = 'M -84 -54 C -92 -104 -54 -132 0 -134 C 54 -132 92 -104 84 -54 C 72 -70 40 -76 0 -76 C -40 -76 -72 -70 -84 -54 Z';
    return (
      <g key="peloDelante">
        <path d="M -60 -66 C -30 -74 30 -74 60 -66" stroke={PIEL_S} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />
        <path d={casquete} fill={PELO_O} transform="translate(0 6)" />
        <path d={casquete} fill={`url(#${gradPelo})`} />
        {RIZOS.map(([x, y, rr, peso], i) => {
          const ox = peloX * peso * 0.55;
          const oy = peloY * peso * 0.5 - eriza * 16 * peso;
          const rad = rr * (1 + eriza * 0.18);
          const cx = x + ox + (eriza * x) * 0.1;
          const cy = y + oy;
          const c = i % 3 === 0 ? PELO : i % 3 === 1 ? PELO_M : PELO_C;
          return (
            <g key={`rizo${i}`}>
              <circle cx={r1(cx)} cy={r1(cy + 5)} r={r1(rad)} fill={PELO_O} />
              <circle cx={r1(cx)} cy={r1(cy)} r={r1(rad)} fill={c} />
              {/* el bucle del rizo */}
              <path d={`M ${r1(cx - rad * 0.5)} ${r1(cy + rad * 0.1)} A ${r1(rad * 0.45)} ${r1(rad * 0.45)} 0 1 1 ${r1(cx + rad * 0.2)} ${r1(cy + rad * 0.4)}`} stroke={i % 3 === 2 ? PELO_M : PELO_C} strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.85} />
              {y < -100 && <circle cx={r1(cx - rad * 0.4)} cy={r1(cy - rad * 0.45)} r={2.6} fill="rgba(255,255,255,.35)" />}
            </g>
          );
        })}
        {/* dos rizos sueltos en la frente: muelles con inercia exagerada */}
        {[[-22, -78, 1], [18, -82, -1]].map(([x0, y0, sg], i) => {
          const tx = x0 + peloX * (1.2 + i * 0.3) + sg * 4;
          const ty = y0 + 34 + peloY * 1.4 + eriza * -44;
          const n = 3;
          const pts = Array.from({length: n * 10 + 1}, (_, j) => {
            const t = j / (n * 10);
            const a = t * n * Math.PI * 2 * sg;
            const rr = 7 * (1 - t * 0.4);
            const bx = x0 + (tx - x0) * t;
            const by = y0 + (ty - y0) * t;
            return `${r1(bx + Math.cos(a) * rr)} ${r1(by + Math.sin(a) * rr * 0.6)}`;
          });
          return (
            <g key={`muelle${i}`}>
              <path d={`M ${pts.join(' L ')}`} stroke={PELO_O} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 3)" />
              <path d={`M ${pts.join(' L ')}`} stroke={PELO_M} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        <path d="M -76 -70 Q -64 -110 -26 -124" stroke="rgba(255,255,255,.22)" strokeWidth={7} fill="none" strokeLinecap="round" />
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
    const rx = sorpresa ? 16 : 14.5;
    const ry = sorpresa ? 20 : 16;
    const y0 = cy - ry + 2 * ry * cl(parpado);
    const ri = sorpresa ? 8 : 10;
    const ix = cx + mx * 4;
    const iy = cy + my * 6 + 2;
    const media = y0 <= cy - ry ? 0 : rx * Math.sqrt(Math.max(0, 1 - ((y0 - cy) / ry) ** 2));
    return (
      <g key={`ojo${lado}`}>
        {debajo(cx, cy, rx, ry, y0, '#fff')}
        {debajo(ix, iy, ri, ri, y0, IRIS)}
        {debajo(ix, iy + 3, ri * 0.62, ri * 0.5, y0, IRIS_C)}
        {debajo(ix, iy, ri / 2, ri / 2, y0, TINTA)}
        {iy - 4.5 > y0 + 3.4 && <circle cx={r1(ix + 4)} cy={r1(iy - 4)} r={3.4} fill="#fff" />}
        {iy + 4 > y0 + 1.6 && <circle cx={r1(ix - 3.6)} cy={r1(iy + 3.6)} r={1.6} fill="rgba(255,255,255,.75)" />}
        {parpado > 0.08 ? (
          media > 0 && <line x1={r1(cx - media)} y1={r1(y0)} x2={r1(cx + media)} y2={r1(y0)} stroke={TINTA} strokeWidth={5.5} strokeLinecap="round" />
        ) : (
          <path d={`M ${r1(cx - rx)} ${r1(cy)} A ${rx} ${ry} 0 0 1 ${r1(cx + rx)} ${r1(cy)}`} stroke={TINTA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
        )}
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
    const x0 = lado * 12 + fx * 1.1;
    const x1 = lado * 50 + fx * 1.1;
    const xm = lado * 30 + fx * 1.1;
    const ym = cy - 6 - alza * 2 + dentro * 0.3;
    const d = `M ${r1(x0)} ${r1(cy + 2 + dentro)} Q ${r1(xm)} ${r1(ym)} ${r1(x1)} ${r1(cy + 2 - dentro * 0.3)}`;
    // la raya rapada (solo en su ceja derecha, a la izquierda de la pantalla): un punto de la curva y su tangente
    const t = 0.62;
    const px = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * xm + t * t * x1;
    const py = (1 - t) ** 2 * (cy + 2 + dentro) + 2 * (1 - t) * t * ym + t * t * (cy + 2 - dentro * 0.3);
    return (
      <g key={`ceja${lado}`}>
        <path d={d} stroke={PELO_O} strokeWidth={12} fill="none" strokeLinecap="round" transform="translate(0 2)" opacity={0.45} />
        <path d={d} stroke={CEJA} strokeWidth={11.5} fill="none" strokeLinecap="round" />
        {lado < 0 && <path d={`M ${r1(px - 2)} ${r1(py - 8)} L ${r1(px + 3)} ${r1(py + 8)}`} stroke={PIEL} strokeWidth={4} strokeLinecap="round" />}
      </g>
    );
  };
  const bocaSvg = () => {
    const x = fx * 1.05;
    const y = 48 + fy * 0.5;
    if (hablando) {
      // habla rápido y alto: la boca se abre más que la de los demás
      const a = bocaA;
      const alegre = P.expr === 'feliz' || P.expr === 'risa' || P.expr === 'orgullo' ? 1 : P.expr === 'triste' || P.expr === 'miedo' ? -1 : 0;
      const w = 16 + a * 4;
      const h = 4 + a * 21;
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
        return <path d={`M ${r1(x - 14)} ${r1(y + 3)} Q ${r1(x)} ${r1(y + 5)} ${r1(x + 14)} ${r1(y + 3)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'mueca':
        return <path d={`M ${r1(x - 15)} ${r1(y + 6)} Q ${r1(x - 2)} ${r1(y - 1)} ${r1(x + 15)} ${r1(y + 1)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'triste':
        return <path d={`M ${r1(x - 15)} ${r1(y + 9)} Q ${r1(x)} ${r1(y - 3)} ${r1(x + 15)} ${r1(y + 9)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
      case 'ladina':
        return (
          <g>
            <path d={`M ${r1(x - 16)} ${r1(y + 4)} Q ${r1(x + 4)} ${r1(y + 12)} ${r1(x + 20)} ${r1(y - 6)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <path d={`M ${r1(x + 20)} ${r1(y - 11)} Q ${r1(x + 25)} ${r1(y - 7)} ${r1(x + 23)} ${r1(y - 1)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        );
      case 'lengua':
        // concentrado: la punta de la lengua asoma por la comisura
        return (
          <g>
            <ellipse cx={r1(x + 12)} cy={r1(y + 9)} rx={8} ry={9} fill={LENGUA} />
            <path d={`M ${r1(x + 12)} ${r1(y + 5)} L ${r1(x + 12)} ${r1(y + 12)}`} stroke="#e85a6c" strokeWidth={2.5} strokeLinecap="round" />
            <path d={`M ${r1(x - 17)} ${r1(y + 4)} Q ${r1(x)} ${r1(y + 8)} ${r1(x + 18)} ${r1(y + 1)}`} stroke={BOCA} strokeWidth={5.5} fill="none" strokeLinecap="round" />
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
      case 'dientes':
        return (
          <g>
            <rect x={r1(x - 26)} y={r1(y - 6)} width={52} height={25} rx={11} fill={BOCA} />
            <rect x={r1(x - 22)} y={r1(y - 3)} width={44} height={19} rx={8} fill="#fff" />
            <path d={`M ${r1(x - 20)} ${r1(y + 6)} L ${r1(x + 20)} ${r1(y + 6)} M ${r1(x - 7)} ${r1(y - 2)} L ${r1(x - 7)} ${r1(y + 15)} M ${r1(x + 7)} ${r1(y - 2)} L ${r1(x + 7)} ${r1(y + 15)}`} stroke="#d9cfe8" strokeWidth={2.8} strokeLinecap="round" />
          </g>
        );
      default:
        // su sonrisa: ancha, de oreja a oreja, enseñando los dientes de arriba
        return (
          <g>
            <path d={`M ${r1(x - 24)} ${r1(y - 4)} Q ${r1(x)} ${r1(y + 22)} ${r1(x + 24)} ${r1(y - 4)} Q ${r1(x)} ${r1(y + 4)} ${r1(x - 24)} ${r1(y - 4)} Z`} fill={BOCA} />
            <path d={`M ${r1(x - 20)} ${r1(y - 1)} Q ${r1(x)} ${r1(y + 5)} ${r1(x + 20)} ${r1(y - 1)} L ${r1(x + 18)} ${r1(y + 4)} Q ${r1(x)} ${r1(y + 10)} ${r1(x - 18)} ${r1(y + 4)} Z`} fill="#fff" />
            <path d={`M ${r1(x - 28)} ${r1(y - 9)} Q ${r1(x - 31)} ${r1(y - 4)} ${r1(x - 28)} ${r1(y + 1)} M ${r1(x + 28)} ${r1(y - 9)} Q ${r1(x + 31)} ${r1(y - 4)} ${r1(x + 28)} ${r1(y + 1)}`} stroke={PIEL_S} strokeWidth={3.5} fill="none" strokeLinecap="round" />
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
  const nota = (x: number, y: number, rot: number, sc: number, c: string, o: number, clave: string) => (
    <g key={clave} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${r1(sc * 100) / 100})`} opacity={op(o)}>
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
  const humoT = Math.max(G.humo, cl(P.mecha));
  /** Lo que va pegado a la cara (coordenadas de la cara). */
  const efCara = () => (
    <g key="efCara">
      {P.rubor > 0.01 &&
        [-1, 1].map((l) => (
          <g key={`rubor${l}`} opacity={op(P.rubor)}>
            <ellipse cx={r1(l * 52 + fx)} cy={r1(30 + fy * 0.5)} rx={22} ry={12} fill="#ff4f6a" opacity={0.55} />
            {[-9, 0, 9].map((d) => (
              <line key={`ruborR${l}${d}`} x1={r1(l * 52 + fx + d - 4)} y1={r1(36 + fy * 0.5)} x2={r1(l * 52 + fx + d + 4)} y2={r1(24 + fy * 0.5)} stroke="#d42a50" strokeWidth={3.2} strokeLinecap="round" />
            ))}
          </g>
        ))}
      {P.sudor > 0.01 && (
        <g key="sudor" opacity={op(P.sudor * 1.5)}>
          {gota(76, -52 + ((f % 50) / 50) * 16, 0.95 * cl(0.5 + P.sudor * 0.5), 'sudor1')}
          {P.sudor > 0.5 && gota(-78, -24 + (((f + 23) % 50) / 50) * 12, 0.7, 'sudor2')}
        </g>
      )}
      {humoT > 0.01 &&
        [-1, 1].map((l) =>
          [0, 1, 2].map((i) => {
            const u = ((f + i * 8 + (l > 0 ? 4 : 0)) % 24) / 24;
            const x = l * (100 + u * 30 + Math.sin(u * 7 + i) * 6);
            const y = 0 - u * 110;
            const rr = 9 + u * 18;
            return (
              <g key={`humo${l}${i}`} opacity={op(humoT * (1 - u * 0.75))}>
                <circle cx={r1(x)} cy={r1(y + 5)} r={r1(rr)} fill="#b9b0e6" />
                <circle cx={r1(x)} cy={r1(y)} r={r1(rr)} fill="#efeaff" />
              </g>
            );
          }),
        )}
      {P.mecha > 0.3 && (
        // la marca de enfado de los dibujos animados, en la sien
        <g key="marcaEnfado" transform={`translate(${r1(58 + fx * 0.5)} -74) scale(${r1((0.8 + 0.2 * Math.abs(Math.sin(f / 4))) * 100) / 100})`} opacity={op((P.mecha - 0.3) * 2)}>
          {[0, 90, 180, 270].map((a) => (
            <path key={`marca${a}`} d="M 4 -14 Q 4 -4 14 -4" stroke="#ff3b4e" strokeWidth={5} fill="none" strokeLinecap="round" transform={`rotate(${a})`} />
          ))}
        </g>
      )}
      {G.lagrima > 0.01 && gota(48 + fx, 10 + G.lagrima * 10, 0.5 * cl(G.lagrima * 1.4), 'lagrima')}
    </g>
  );

  const oreja = (l: number) => (
    <g key={`oreja${l}`}>
      <ellipse cx={l * 84} cy={12} rx={14} ry={20} fill={PIEL_S} transform="translate(0 4)" />
      <ellipse cx={l * 84} cy={12} rx={14} ry={20} fill={PIEL} />
      <ellipse cx={l * 86} cy={12} rx={6.5} ry={11} fill={PIEL_S} />
    </g>
  );

  /** Los efectos que se mueven con el cuerpo (px del dibujo, las mismas coordenadas que las manos). */
  const efectos = () => {
    const bocaX = fx * CAB;
    const bocaY = caraY + 50 * CAB;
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
        {G.resopla > 0.001 && G.resopla < 1 &&
          [0, 1, 2].map((i) => {
            const u = cl(G.resopla * 1.3 - i * 0.12);
            const x = bocaX + 24 + u * (70 + i * 34);
            const y = bocaY + 6 - u * (20 + i * 22);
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
          [0, 1, 2, 3, 4, 5].map((i) => {
            // la sacudida de perro mojado: gotas de sudor que salen despedidas
            const u = ((f + i * 4) % 20) / 20;
            const l = i % 2 ? 1 : -1;
            return (
              <g key={`salta${i}`} opacity={op(G.gotas * (1 - u))}>
                {gota(l * (110 + u * 130), caraY - 60 - Math.sin(u * Math.PI) * 80 + u * 60 + (i % 3) * 20, 0.7, `saltaG${i}`)}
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
        {G.mareo > 0.01 &&
          [0, 1, 2].map((i) => {
            // estrellitas dando vueltas alrededor de la cabeza
            const a = f * 0.22 + (i / 3) * Math.PI * 2;
            const x = Math.cos(a) * 100;
            const y = caraY - 118 * CAB + Math.sin(a) * 24;
            return <g key={`mareo${i}`} opacity={op(G.mareo)}>{estrella4(x, y, 11 + (Math.sin(a) > 0 ? 3 : 0), i % 2 ? '#ffd23f' : '#fff6c8', `mareoE${i}`)}</g>;
          })}
        {G.orbita > 0.01 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            // libros, un despertador y exámenes le dan vueltas a la cabeza
            const a = f * 0.14 + (i / 6) * Math.PI * 2;
            const x = Math.cos(a) * 210 * G.orbita;
            const y = caraY - 140 + Math.sin(a) * 48 - Math.sin(f / 6 + i) * 10;
            const delante = Math.sin(a) > 0;
            const c = COLORES[i % 6];
            return (
              <g key={`orbita${i}`} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(Math.sin(a * 1.3 + i) * 18)}) scale(${delante ? 1 : 0.8})`} opacity={op(G.orbita * 1.5)}>
                {i % 3 === 0 ? (
                  <g>
                    <rect x={-32} y={-24} width={64} height={48} rx={8} fill={oscurece(c)} transform="translate(0 5)" />
                    <rect x={-32} y={-24} width={64} height={48} rx={8} fill={c} />
                    <rect x={-32} y={-24} width={12} height={48} rx={5} fill={oscurece(c, 0.82)} />
                    <rect x={-16} y={-14} width={38} height={10} rx={4} fill="rgba(255,255,255,.75)" />
                    <path d="M -14 8 L 20 8 M -14 15 L 12 15" stroke="rgba(255,255,255,.55)" strokeWidth={3} strokeLinecap="round" />
                  </g>
                ) : i % 3 === 1 ? (
                  <g>
                    <circle cx={-16} cy={-22} r={9} fill={oscurece(c)} />
                    <circle cx={16} cy={-22} r={9} fill={oscurece(c)} />
                    <circle cx={0} cy={4} r={26} fill={oscurece(c)} />
                    <circle cx={0} cy={0} r={26} fill={c} />
                    <circle cx={0} cy={0} r={19} fill="#fffdf5" />
                    <path d={`M 0 0 L 0 -13 M 0 0 L ${r1(Math.cos(f * 0.5) * 10)} ${r1(Math.sin(f * 0.5) * 10)}`} stroke={TINTA} strokeWidth={3.5} strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    <rect x={-25} y={-32} width={50} height={64} rx={7} fill="#c9bff2" transform="translate(0 5)" />
                    <rect x={-25} y={-32} width={50} height={64} rx={7} fill="#fffdf5" />
                    <path d="M -15 -18 L 15 -18 M -15 -8 L 10 -8 M -15 2 L 15 2" stroke="#b6addb" strokeWidth={3} strokeLinecap="round" />
                    <g transform={`scale(${esp} 1)`}>
                      <text x={0} y={28} textAnchor="middle" fontFamily={F.titulo} fontWeight={700} fontSize={26} fill="#ff4d5e">?</text>
                    </g>
                  </g>
                )}
              </g>
            );
          })}
        {patinaT > 0.5 && P.anda > 0.1 &&
          [0, 1, 2].map((i) => {
            // rayas de velocidad por detrás cuando patina
            const u = ((f * 2 + i * 9) % 26) / 26;
            const y = -120 - i * 150;
            const x = -190 - u * 120;
            return <path key={`velocidad${i}`} d={`M ${r1(x)} ${y} L ${r1(x - 80)} ${y}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={op(P.anda * 0.7 * Math.sin(Math.PI * u))} />;
          })}
      </g>
    );
  };

  /** Lo que flota sin girar con el cuerpo: lo que lleva suelto, el balón de los gags con su estela, el confeti y el rótulo. */
  const efFijos = () => {
    const rt = G.rotT;
    const estela = G.estela > 0.5 && G.bola > 0.5
      ? [-0.6, 0, 0.6].map((o, j) => {
        // rayas de velocidad detrás del balón, hacia donde venía
        // la dirección, del fotograma anterior (dentro del vuelo)
        const g2 = gagL(gk.ng, gk.k - 1, P.lleva);
        const dx = g2.bola > 0.5 ? g2.bX - G.bX : -1;
        const dy = g2.bola > 0.5 ? g2.bY - G.bY : 1;
        const L = Math.hypot(dx, dy) || 1;
        const ux1 = dx / L;
        const uy1 = dy / L;
        const nx = -uy1 * BR * o * 0.8;
        const ny = ux1 * BR * o * 0.8;
        const largo = j === 1 ? 170 : 120;
        return (
          <path key={`estela${j}`} d={`M ${r1(G.bX + nx + ux1 * BR * 0.9)} ${r1(G.bY + ny + uy1 * BR * 0.9)} L ${r1(G.bX + nx + ux1 * (BR + largo))} ${r1(G.bY + ny + uy1 * (BR + largo))}`}
            stroke={j === 1 ? '#fff6c8' : '#ffc46b'} strokeWidth={j === 1 ? 12 : 8} strokeLinecap="round" opacity={0.8} />
        );
      })
      : null;
    return (
      <g key="efFijos">
        {G.suelto > 0.5 && P.lleva === 'balon' && balonSvg(G.sX, G.sY, G.sR, 'suelto', G.sS)}
        {G.suelto > 0.5 && P.lleva === 'monopatin' && tablaSvg(G.sX, G.sY, G.sR, 'sueltoT')}
        {estela}
        {G.bola > 0.5 && balonSvg(G.bX, G.bY, G.bR, 'bola', G.bS)}
        {G.confeti > 0.001 && G.confeti < 1 &&
          Array.from({length: 26}, (_, i) => {
            const u = G.confeti;
            const x = ((i * 97) % 640) - 320 + Math.sin(u * 9 + i) * 26;
            const y = -1180 + u * (620 + (i % 5) * 50) + (i % 7) * 18;
            const rot = u * 720 * (i % 2 ? 1 : -1) + i * 30;
            return <rect key={`confeti${i}`} x={r1(x - 7)} y={r1(y - 4)} width={14} height={8} rx={3} fill={COLORES[i % 6]} transform={`rotate(${r1(rot)} ${r1(x)} ${r1(y)})`} opacity={op((1 - u) * 1.6)} />;
          })}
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

  // ─────────── el cuerpo: camiseta negra y franela abierta, con su caída ───────────
  /** La camisa abierta se columpia con lo que hace el cuerpo (los bajos van con retraso). */
  const ond = cl(bal * 0.25 - G.rot * 0.6, -16, 16);
  const hb = hem + 16;
  const torso = `M ${r1(-102 + ond)} ${r1(hb)} C -106 ${r1(hem - 80)} -108 ${r1(sy + 90)} -106 ${r1(sy + 40)} Q -104 ${r1(sy + 4)} -64 ${r1(sy - 6)} L 64 ${r1(sy - 6)} Q 104 ${r1(sy + 4)} 106 ${r1(sy + 40)} C 108 ${r1(sy + 90)} 106 ${r1(hem - 80)} ${r1(102 + ond)} ${r1(hb)} Q ${r1(76 + ond)} ${r1(hb + 6)} ${r1(48 + ond)} ${r1(hb)} L ${r1(-48 + ond)} ${r1(hb)} Q ${r1(-76 + ond)} ${r1(hb + 6)} ${r1(-102 + ond)} ${r1(hb)} Z`;
  const camiseta = `M -40 ${r1(sy - 2)} Q -34 ${r1(sy + 70)} ${r1(-42 + ond * 0.6)} ${r1(hem + 8)} Q 0 ${r1(hem + 14)} ${r1(42 + ond * 0.6)} ${r1(hem + 8)} Q 34 ${r1(sy + 70)} 40 ${r1(sy - 2)} Z`;
  /** Los cuadros de la franela en los dos paneles (sin clipPath: rayas dentro de cada panel). */
  const cuadros = () => {
    const filas: number[] = [];
    for (let y = sy + 34; y < hem; y += 44) filas.push(y);
    return (
      <g key="cuadros">
        {[-1, 1].map((l) => (
          <g key={`panel${l}`}>
            <path d={`M ${l * 78} ${r1(sy + 4)} L ${r1(l * 79 + ond * 0.8)} ${r1(hb - 2)}`} stroke={FRAN_O} strokeWidth={11} strokeLinecap="round" opacity={0.42} />
            {[60, 96].map((x) => (
              <path key={`fino${l}${x}`} d={`M ${l * x} ${r1(sy + 6)} L ${r1(l * x + ond * 0.8)} ${r1(hb - 4)}`} stroke={FRAN_G} strokeWidth={2.5} strokeLinecap="round" opacity={0.65} />
            ))}
            {filas.map((y, i) => {
              const k = (y - sy) / (hem - sy);
              const o = ond * k * 0.8;
              return (
                <g key={`fila${l}${i}`}>
                  <path d={`M ${r1(l * 48 + o)} ${r1(y)} L ${r1(l * 100 + o)} ${r1(y)}`} stroke={FRAN_O} strokeWidth={10} strokeLinecap="round" opacity={0.38} />
                  <path d={`M ${r1(l * 48 + o)} ${r1(y + 15)} L ${r1(l * 100 + o)} ${r1(y + 15)}`} stroke={FRAN_G} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
                </g>
              );
            })}
          </g>
        ))}
      </g>
    );
  };
  const x0 = q.x + G.dx * sE * esp;
  const y0 = q.y - q.salto - G.salto * sE;
  const bD = brazos[1];
  const bI = brazos[0];

  return (
    <g transform={`translate(${r1(x0)} ${r1(y0)}) scale(${r1(esp * sE * sqX * 1000) / 1000} ${r1(sE * sqY * 1000) / 1000})`}>
      <defs>
        <linearGradient id={gradPelo} gradientUnits="userSpaceOnUse" x1={0} y1={-140} x2={0} y2={-50}>
          <stop offset="0%" stopColor={PELO_C} />
          <stop offset="55%" stopColor={PELO} />
          <stop offset="100%" stopColor={PELO_O} />
        </linearGradient>
        <linearGradient id={gradDeg} gradientUnits="userSpaceOnUse" x1={0} y1={-78} x2={0} y2={8}>
          <stop offset="0%" stopColor={PELO} stopOpacity={0.95} />
          <stop offset="55%" stopColor={PELO} stopOpacity={0.45} />
          <stop offset="100%" stopColor={PELO} stopOpacity={0.06} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={r1(124 - (q.salto / sE + G.salto) * 0.35)} ry={18} fill="rgba(0,0,0,.22)" />
      {/* el monopatín bajo los pies (patina) y el del patinazo */}
      {patinaT > 0.02 && <g opacity={op(patinaT * 2)}>{tablaPerfil(0, 0, 0, f * 0.5 * P.anda, 'tablaPatina')}</g>}
      {G.tabla > 0.5 && tablaPerfil(G.tX, G.tY, G.tR, f * 0.6, 'tablaGag')}
      {/* lo que lleva, en el suelo (manos en los bolsillos) */}
      {enSuelo && P.lleva === 'monopatin' && tablaSvg(-215, -160, -8, 'tablaSuelo')}
      {pierna(-1)}
      {pierna(1)}
      {enSuelo && P.lleva === 'balon' && balonSvg(-205, -BR - 2, 10, 'balonSuelo')}
      <g transform={`translate(0 ${r1(-bote)}) rotate(${r1(P.inclina)} 0 ${hipY})`}>
        {/* la franela naranja quemado, abierta */}
        <path d={torso} fill={FRAN_S} transform="translate(0 12)" />
        <path d={torso} fill={FRAN} />
        <path d={`M 46 ${r1(sy - 6)} L 64 ${r1(sy - 6)} Q 104 ${r1(sy + 4)} 106 ${r1(sy + 40)} C 108 ${r1(sy + 90)} 106 ${r1(hem - 80)} ${r1(102 + ond)} ${r1(hb)} L ${r1(62 + ond)} ${r1(hb + 4)} C 80 ${r1(hem - 90)} 78 ${r1(sy + 50)} 46 ${r1(sy - 6)} Z`} fill={FRAN_S} opacity={0.35} />
        {cuadros()}
        <path d={`M -98 ${r1(sy + 30)} Q -86 ${r1(sy + 4)} -50 ${r1(sy)}`} stroke="rgba(255,255,255,.3)" strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* el bolsillo de pecho con su solapa y su botón */}
        <rect x={-94} y={r1(sy + 52)} width={38} height={44} rx={9} fill={FRAN_S} opacity={0.45} transform="translate(0 4)" />
        <rect x={-94} y={r1(sy + 52)} width={38} height={44} rx={9} fill={FRAN} />
        <path d={`M -96 ${r1(sy + 52)} L -54 ${r1(sy + 52)} L -60 ${r1(sy + 68)} Q -75 ${r1(sy + 74)} -90 ${r1(sy + 68)} Z`} fill={FRAN_C} stroke={FRAN_C} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={-75} cy={r1(sy + 66)} r={4} fill={BOTON} />
        {/* la camiseta negra por dentro, con un estampado gris de balón */}
        <path d={camiseta} fill={CAMI} />
        <path d={`M -40 ${r1(sy - 2)} Q -34 ${r1(sy + 70)} ${r1(-42 + ond * 0.6)} ${r1(hem + 8)} L ${r1(-24 + ond * 0.6)} ${r1(hem + 10)} Q -18 ${r1(sy + 70)} -22 ${r1(sy)} Z`} fill={CAMI_S} opacity={0.8} />
        <g transform={`translate(4 ${r1(sy + 104)})`}>
          <circle cx={0} cy={0} r={17} fill="none" stroke={FRAN_G} strokeWidth={4} />
          <path d="M -17 0 L 17 0 M 0 -17 L 0 17 M -12 -12 Q -4 0 -12 12 M 12 -12 Q 4 0 12 12" stroke={FRAN_G} strokeWidth={2.8} fill="none" strokeLinecap="round" />
        </g>
        <path d={`M -28 ${r1(sy + 20)} Q -26 ${r1(sy + 60)} -30 ${r1(sy + 90)}`} stroke={CAMI_C} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* los cantos de la camisa abierta: botones a un lado, ojales al otro */}
        {[-1, 1].map((l) => (
          <path key={`canto${l}`} d={`M ${l * 40} ${r1(sy - 2)} Q ${l * 34} ${r1(sy + 70)} ${r1(l * 42 + ond * 0.6)} ${r1(hem + 8)} L ${r1(l * 44 + ond)} ${r1(hb)}`} stroke={FRAN_S} strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
        {[0, 1, 2, 3].map((i) => {
          const y = sy + 46 + i * 50;
          const o = ond * ((y - sy) / (hem - sy)) * 0.6;
          return (
            <g key={`boton${i}`}>
              <circle cx={r1(50 + o)} cy={r1(y + 2)} r={5} fill={FRAN_S} />
              <circle cx={r1(50 + o)} cy={r1(y)} r={5} fill={BOTON} />
              <path d={`M ${r1(-54 + o)} ${r1(y)} L ${r1(-46 + o)} ${r1(y)}`} stroke={FRAN_O} strokeWidth={3} strokeLinecap="round" />
            </g>
          );
        })}
        {/* el cuello de la camisa, abierto sobre los hombros */}
        {[-1, 1].map((l) => (
          <g key={`solapa${l}`}>
            <path d={`M ${l * 26} ${r1(sy - 8)} L ${l * 70} ${r1(sy - 6)} L ${l * 46} ${r1(sy + 40)} Z`} fill={FRAN_S} stroke={FRAN_S} strokeWidth={6} strokeLinejoin="round" transform="translate(0 5)" />
            <path d={`M ${l * 26} ${r1(sy - 8)} L ${l * 70} ${r1(sy - 6)} L ${l * 46} ${r1(sy + 40)} Z`} fill={FRAN_C} stroke={FRAN_C} strokeWidth={6} strokeLinejoin="round" />
            <path d={`M ${l * 34} ${r1(sy - 4)} L ${l * 60} ${r1(sy - 3)}`} stroke={FRAN_O} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
          </g>
        ))}
        {/* cuello */}
        <rect x={-21} y={r1(cuello - 30)} width={42} height={r1(Math.max(0, sy - cuello + 34))} fill={PIEL} />
        <ellipse cx={0} cy={r1(cuello + 4)} rx={28} ry={10} fill={PIEL_S} opacity={0.8} />
        <path d={`M -26 ${r1(sy - 6)} Q 0 ${r1(sy + 18)} 26 ${r1(sy - 6)}`} stroke={CAMI} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={`M -24 ${r1(sy - 2)} Q 0 ${r1(sy + 20)} 24 ${r1(sy - 2)}`} stroke={CAMI_C} strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.7} />
        {/* la cabeza */}
        <g transform={cabT}>
          {peloAtras()}
          {oreja(-1)}
          {oreja(1)}
          <path d={CARA_D} fill={PIEL_S} transform="translate(0 9)" />
          <path d={CARA_D} fill={PIEL} />
          <path d="M 52 -72 Q 90 -20 72 40 Q 56 78 18 98 Q 60 60 66 0 Q 68 -42 52 -72 Z" fill={PIEL_S} opacity={0.3} />
          {P.mecha > 0.01 && <path d={CARA_D} fill="#ff3b30" opacity={op(0.3 * P.mecha)} />}
          {degradado()}
          {/* los pómulos y la mandíbula: cara de chaval, no de niño */}
          {[-1, 1].map((l) => (
            <g key={`pomulo${l}`}>
              <ellipse cx={r1(l * 52 + fx)} cy={r1(30 + fy * 0.5)} rx={r1(13 + G.mofletes * 9)} ry={r1(6 + G.mofletes * 6)} fill={MEJILLA} opacity={0.28} />
              <path d={`M ${l * 62} 44 Q ${l * 52} 68 ${l * 30} 82`} stroke={PIEL_S} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.35} />
            </g>
          ))}
          <path d="M -40 -78 Q -20 -86 0 -84" stroke={PIEL_C} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} />
          {ojo(-1)}
          {ojo(1)}
          {/* la nariz, ancha */}
          <path d={`M ${r1(fx * 1.2 - 4)} ${r1(10 + fy * 0.7)} Q ${r1(fx * 1.2 + 6)} ${r1(26 + fy * 0.7)} ${r1(fx * 1.2 + 12)} ${r1(28 + fy * 0.7)}`} stroke={PIEL_S} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d={`M ${r1(fx * 1.2 - 12)} ${r1(28 + fy * 0.7)} Q ${r1(fx * 1.2)} ${r1(34 + fy * 0.7)} ${r1(fx * 1.2 + 12)} ${r1(28 + fy * 0.7)}`} stroke={PIEL_S} strokeWidth={5} fill="none" strokeLinecap="round" />
          <circle cx={r1(fx * 1.2 - 2)} cy={r1(16 + fy * 0.7)} r={3} fill="rgba(255,255,255,.4)" />
          {bocaSvg()}
          {peloDelante()}
          {ceja(-1)}
          {ceja(1)}
          {efCara()}
        </g>
        {/* los brazos: lo que sujeta, detrás del brazo; el balón que bota, bajo la mano */}
        {[bI, bD].map((b) => (
          <g key={`brazoMano${b.lado}`}>
            {objMano(b)}
            {b.lado < 0 && balonBota()}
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
