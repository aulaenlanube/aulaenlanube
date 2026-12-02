import type { ReactNode } from "react";

// ════════════════════════════════════════════════════════════════════════════
// Kit SVG del mundo de los personajes («divulgación animada»). Lo usan las
// escenas (cliente, con fotograma) y las figuras (servidor, con animación CSS):
// por eso aquí no hay hooks ni nada de cliente.
//
// Reglas del estilo, las mismas que los personajes:
//  · Sin contornos. Volumen = «canto» (la misma forma, más oscura, 10 px más
//    abajo en escenas, 5-6 px en figuras) + un brillo blanco arriba.
//  · Todo redondeado, colores planos y saturados sobre índigo profundo.
//  · Lo que emite luz lleva halo (círculos concéntricos translúcidos: nada de
//    desenfoques, que agotan la memoria del navegador que graba).
//  · Nada aleatorio: posiciones con hash(semilla).
// ════════════════════════════════════════════════════════════════════════════

export const P = {
  noche: "#0b0726",
  profundo: "#150a33",
  morado: "#2a0f63",
  morado2: "#3b1685",
  violeta: "#5b2bd6",
  lila: "#9b7bff",
  magenta: "#ff2d95",
  rosa: "#ff7ac6",
  cian: "#22d3ff",
  azul: "#2f6bff",
  cielo: "#5ab8ff",
  verde: "#2ef0a4",
  amarillo: "#ffd23f",
  naranja: "#ff8a3d",
  rojo: "#ff4d6d",
  blanco: "#ffffff",
  tinta: "#1a0f3f",
  canto: "#12062e",
  papelCanto: "#b9a8f0",
  texto: "#efeaff",
  suave: "#c9bdf5",
} as const;

/** Tonos con nombre para las piezas (mismo criterio en toda la página: III = amarillo, IV = lila). */
export const TONOS = {
  cian: P.cian,
  verde: P.verde,
  amarillo: P.amarillo,
  lila: P.lila,
  magenta: P.magenta,
  rosa: P.rosa,
  naranja: P.naranja,
  cielo: P.cielo,
  gris: "#b8acd9",
} as const;
export type Tono = keyof typeof TONOS;

// ── color ───────────────────────────────────────────────────────────────────
const hex = (c: string) => {
  const n = parseInt(c.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const aHex = (r: number, g: number, b: number) =>
  "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
/** Más oscuro (el canto). */
export const oscuro = (c: string, k = 0.55) => {
  const [r, g, b] = hex(c);
  return aHex(r * k, g * k, b * k);
};
/** Más claro (el brillo). */
export const claro = (c: string, k = 0.35) => {
  const [r, g, b] = hex(c);
  return aHex(r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k);
};
/** Mezcla con el morado de fondo (superficies tintadas). */
export const tinte = (c: string, k = 0.28) => {
  const [r, g, b] = hex(c);
  const [r2, g2, b2] = hex(P.morado);
  return aHex(r2 + (r - r2) * k, g2 + (g - g2) * k, b2 + (b - b2) * k);
};

/** Número entre 0 y 1, siempre el mismo para la misma semilla. */
export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

/** Ancho aproximado de un texto (Fredoka 600 ≈ 0,58 em; Nunito 800 ≈ 0,56 em). */
export const anchoTexto = (t: string, tam: number, k = 0.58) => t.length * tam * k;

// ── luz y cielo ─────────────────────────────────────────────────────────────

/** Halo de luz: círculos concéntricos translúcidos (detrás de lo que ilumina). */
export function Halo({ x, y, r, c, fuerza = 1 }: { x: number; y: number; r: number; c: string; fuerza?: number }) {
  return (
    <g opacity={fuerza} pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={c} opacity={0.06} />
      <circle cx={x} cy={y} r={r * 0.72} fill={c} opacity={0.08} />
      <circle cx={x} cy={y} r={r * 0.46} fill={c} opacity={0.12} />
    </g>
  );
}

/** Destello de cuatro puntas. */
export function Destello({ x, y, s = 1, c = P.blanco, o = 0.9 }: { x: number; y: number; s?: number; c?: string; o?: number }) {
  const e = 18 * s;
  return (
    <path
      d={`M ${x} ${y - e} Q ${x + e * 0.16} ${y - e * 0.16} ${x + e} ${y} Q ${x + e * 0.16} ${y + e * 0.16} ${x} ${y + e} Q ${x - e * 0.16} ${y + e * 0.16} ${x - e} ${y} Q ${x - e * 0.16} ${y - e * 0.16} ${x} ${y - e} Z`}
      fill={c}
      opacity={o}
    />
  );
}

/**
 * Estrellas que titilan. Con `f` (escenas) titilan con el fotograma; sin `f`
 * (figuras) llevan la clase da-titila y titilan por CSS si el navegador anima.
 */
export function Estrellas({ ancho, alto, n = 40, semilla = "e", f, escala = 1 }: { ancho: number; alto: number; n?: number; semilla?: string; f?: number; escala?: number }) {
  const cols = [P.blanco, P.blanco, P.lila, P.cian, P.rosa];
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const x = hash(`${semilla}x${i}`) * ancho;
        const y = hash(`${semilla}y${i}`) * alto;
        const prof = 0.35 + hash(`${semilla}p${i}`) * 0.65;
        const tit = f === undefined ? 0.8 : 0.35 + 0.65 * Math.abs(Math.sin(f / (16 + hash(`${semilla}t${i}`) * 30) + i));
        const c = cols[i % cols.length];
        return i % 9 === 0 ? (
          <Destello key={`${semilla}d${i}`} x={x} y={y} s={0.5 * prof * escala} c={c} o={0.85 * tit} />
        ) : (
          <circle key={`${semilla}c${i}`} cx={x} cy={y} r={(1.1 + prof * 2.4) * escala} fill={c} opacity={tit * prof} />
        );
      })}
    </g>
  );
}

// ── superficies con volumen ─────────────────────────────────────────────────

/** Losa: rectángulo redondeado con canto y brillo. `data-caja` para el revisor si lleva texto. */
export function Losa({
  x,
  y,
  w,
  h,
  c,
  r = 18,
  canto = 8,
  brillo = true,
  children,
  caja = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  c: string;
  r?: number;
  canto?: number;
  brillo?: boolean;
  children?: ReactNode;
  caja?: boolean;
}) {
  return (
    <g {...(caja ? { "data-caja": "" } : {})}>
      <rect x={x} y={y + canto} width={w} height={h} rx={r} fill={oscuro(c, 0.42)} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />
      {brillo ? <path d={`M ${x + r * 0.9} ${y + 7} H ${x + Math.min(w * 0.45, w - r)}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={Math.max(3, r * 0.22)} strokeLinecap="round" /> : null}
      {children}
    </g>
  );
}

/** Píldora de neón con texto en tinta (las «Etiqueta» de los shorts). x es el centro salvo ancla="izq". */
export function Pastilla({
  x,
  y,
  texto,
  c = P.cian,
  tam = 18,
  ancla = "centro",
  halo = true,
  clase = "da-ft",
}: {
  x: number;
  y: number;
  texto: string;
  c?: string;
  tam?: number;
  ancla?: "centro" | "izq";
  halo?: boolean;
  clase?: string;
}) {
  const w = anchoTexto(texto, tam) + tam * 1.3;
  const h = tam * 1.7;
  const x0 = ancla === "centro" ? x - w / 2 : x;
  return (
    <g>
      {halo ? <rect x={x0 - 6} y={y - h / 2 - 6} width={w + 12} height={h + 12} rx={(h + 12) / 2} fill={c} opacity={0.16} /> : null}
      <rect x={x0} y={y - h / 2 + tam * 0.22} width={w} height={h} rx={h / 2} fill="#000" opacity={0.3} />
      <rect x={x0} y={y - h / 2} width={w} height={h} rx={h / 2} fill={c} />
      <text x={x0 + w / 2} y={y + tam * 0.36} textAnchor="middle" fontSize={tam} fontWeight={600} fill={P.tinta} className={clase}>
        {texto}
      </text>
    </g>
  );
}

/** Nodo que brilla con su número. */
export function Nodo({ cx, cy, r = 18, c, n, tam }: { cx: number; cy: number; r?: number; c: string; n?: string | number; tam?: number }) {
  return (
    <g>
      <Halo x={cx} y={cy} r={r * 2.4} c={c} />
      <circle cx={cx} cy={cy + r * 0.22} r={r} fill={oscuro(c, 0.45)} />
      <circle cx={cx} cy={cy} r={r} fill={c} />
      <circle cx={cx - r * 0.32} cy={cy - r * 0.36} r={r * 0.26} fill="#fff" opacity={0.5} />
      {n !== undefined ? (
        <text x={cx} y={cy + (tam ?? r) * 0.36} textAnchor="middle" fontSize={tam ?? r} fontWeight={700} fill={P.tinta} className="da-ft">
          {n}
        </text>
      ) : null}
    </g>
  );
}

/** Línea de puntos gordos (como la Punteada de los shorts). */
export function Puntos({ d, c = P.amarillo, grosor = 7, paso = 16, an }: { d: string; c?: string; grosor?: number; paso?: number; an?: object }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`0.1 ${paso}`} {...an} />;
}

// ── el aula ─────────────────────────────────────────────────────────────────

/** Pared, ventana con luna y suelo-plataforma con su halo: el fondo de todas las escenas. */
export function Aula({ ancho, alto, suelo, f = 0, semilla = "aula", ventana = true, uid }: { ancho: number; alto: number; suelo: number; f?: number; semilla?: string; ventana?: boolean; uid: string }) {
  const id = `pared-${uid}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c1068" />
          <stop offset="100%" stopColor="#170940" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={ancho} height={alto} fill={`url(#${id})`} />
      <Estrellas ancho={ancho} alto={suelo - 80} n={26} semilla={semilla} f={f} escala={2.2} />
      {/* zócalo */}
      <rect x={0} y={suelo - 150} width={ancho} height={20} fill="#3b1685" opacity={0.55} />
      {ventana ? <Ventana x={ancho - 330} y={70} w={250} h={300} f={f} /> : null}
      {/* suelo: plataforma de luz */}
      <ellipse cx={ancho / 2} cy={suelo + 34} rx={ancho * 0.56} ry={70} fill={P.violeta} opacity={0.18} />
      <rect x={0} y={suelo} width={ancho} height={alto - suelo} fill="#24105a" />
      <rect x={0} y={suelo} width={ancho} height={10} fill="#4a24a8" />
      <ellipse cx={ancho / 2} cy={suelo + 4} rx={ancho * 0.42} ry={26} fill={P.lila} opacity={0.18} />
    </g>
  );
}

/** Ventana de noche: marco con canto, cristal índigo, luna y estrellas. */
export function Ventana({ x, y, w, h, f = 0 }: { x: number; y: number; w: number; h: number; f?: number }) {
  const lunaY = y + h * 0.36 + Math.sin(f / 40) * 3;
  return (
    <g>
      <rect x={x - 16} y={y - 16 + 12} width={w + 32} height={h + 32} rx={26} fill="#1a0a42" />
      <rect x={x - 16} y={y - 16} width={w + 32} height={h + 32} rx={26} fill="#6a45d8" />
      <rect x={x} y={y} width={w} height={h} rx={16} fill="#0d0830" />
      <Halo x={x + w * 0.62} y={lunaY} r={90} c={P.amarillo} fuerza={0.9} />
      <circle cx={x + w * 0.62} cy={lunaY} r={34} fill={P.amarillo} />
      <circle cx={x + w * 0.62 + 14} cy={lunaY - 10} r={30} fill="#0d0830" />
      <Destello x={x + w * 0.25} y={y + h * 0.25} s={0.7} c={P.blanco} o={0.6 + 0.3 * Math.sin(f / 9)} />
      <Destello x={x + w * 0.3} y={y + h * 0.7} s={0.45} c={P.cian} o={0.5 + 0.3 * Math.sin(f / 11 + 2)} />
      <rect x={x + w / 2 - 7} y={y} width={14} height={h} fill="#6a45d8" />
      <rect x={x} y={y + h / 2 - 7} width={w} height={14} fill="#6a45d8" />
      <path d={`M ${x + 18} ${y + 14} H ${x + w * 0.35}`} stroke="#fff" strokeOpacity={0.25} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
}

/** Pizarra verde con marco de madera y canto; los rótulos van por children (encima). */
export function Pizarra({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x - 22} y={y - 22 + 14} width={w + 44} height={h + 44} rx={30} fill="#5a2f17" />
      <rect x={x - 22} y={y - 22} width={w + 44} height={h + 44} rx={30} fill="#c9783c" />
      <path d={`M ${x - 2} ${y - 13} H ${x + w * 0.4}`} stroke="#ffd2a3" strokeOpacity={0.55} strokeWidth={7} strokeLinecap="round" />
      <rect x={x} y={y} width={w} height={h} rx={16} fill="#1d6b57" />
      <rect x={x} y={y + h * 0.55} width={w} height={h * 0.45} rx={16} fill="#185b4a" opacity={0.6} />
      {/* marcas de tiza mal borradas */}
      <path d={`M ${x + w * 0.62} ${y + h * 0.82} q 40 -16 90 4 t 80 -6`} stroke="#e9fff6" strokeOpacity={0.1} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M ${x + w * 0.1} ${y + h * 0.9} q 60 -12 120 0`} stroke="#e9fff6" strokeOpacity={0.08} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* repisa con tizas */}
      <rect x={x + 30} y={y + h + 8} width={w - 60} height={22} rx={10} fill="#a85f2c" />
      <rect x={x + 70} y={y + h + 2} width={46} height={12} rx={6} fill="#fff" />
      <rect x={x + 130} y={y + h + 2} width={34} height={12} rx={6} fill={P.amarillo} />
      <rect x={x + w - 160} y={y + h - 6} width={70} height={22} rx={8} fill={P.rosa} />
      <rect x={x + w - 160} y={y + h + 4} width={70} height={12} rx={4} fill="#8a3f6a" />
      {children}
    </g>
  );
}

/** Pupitre visto de frente: tablero con canto, faldón y patas redondeadas. */
export function Pupitre({ x, y, w = 300, c = "#ffb067", cosas = true }: { x: number; y: number; w?: number; c?: string; cosas?: boolean }) {
  // (x, y) = centro del borde superior del tablero.
  const x0 = x - w / 2;
  return (
    <g>
      <ellipse cx={x} cy={y + 168} rx={w * 0.55} ry={16} fill="#000" opacity={0.25} />
      <rect x={x0 + 26} y={y + 30} width={20} height={138} rx={10} fill="#4a24a8" />
      <rect x={x0 + w - 46} y={y + 30} width={20} height={138} rx={10} fill="#4a24a8" />
      <rect x={x0 + 10} y={y + 26} width={w - 20} height={70} rx={14} fill={oscuro(c, 0.62)} />
      <rect x={x0} y={y + 10} width={w} height={34} rx={14} fill={oscuro(c, 0.45)} />
      <rect x={x0} y={y} width={w} height={34} rx={14} fill={c} />
      <path d={`M ${x0 + 18} ${y + 8} H ${x0 + w * 0.5}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={6} strokeLinecap="round" />
      {cosas ? (
        <g>
          <rect x={x0 + 40} y={y - 26} width={86} height={28} rx={6} fill={P.cian} />
          <rect x={x0 + 40} y={y - 26} width={86} height={9} rx={4} fill={claro(P.cian, 0.4)} />
          <rect x={x0 + 46} y={y - 50} width={74} height={26} rx={6} fill={P.magenta} />
          <rect x={x + w * 0.12} y={y - 8} width={70} height={10} rx={5} fill={P.amarillo} transform={`rotate(-12 ${x + w * 0.12} ${y})`} />
        </g>
      ) : null}
    </g>
  );
}

/** Hoja de papel: blanca, esquina doblada, canto lila y cabecera en píldora. */
export function Hoja({
  x,
  y,
  w,
  h,
  titulo,
  lineas,
  c = P.cian,
  tam = 46,
  k = 1,
  giro = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  titulo: string;
  lineas: string[];
  c?: string;
  tam?: number;
  k?: number;
  giro?: number;
}) {
  if (k <= 0) return null;
  const pliegue = 54;
  return (
    <g opacity={Math.min(1, k * 1.4)} transform={`translate(0 ${(1 - k) * 40}) rotate(${giro} ${x + w / 2} ${y + h / 2})`}>
      <path d={`M ${x + 28} ${y + 14} H ${x + w - pliegue} L ${x + w} ${y + pliegue + 14} V ${y + h - 14} Q ${x + w} ${y + h + 14} ${x + w - 28} ${y + h + 14} H ${x + 28} Q ${x} ${y + h + 14} ${x} ${y + h - 14} V ${y + 42} Q ${x} ${y + 14} ${x + 28} ${y + 14} Z`} fill={P.papelCanto} />
      <path d={`M ${x + 28} ${y} H ${x + w - pliegue} L ${x + w} ${y + pliegue} V ${y + h - 28} Q ${x + w} ${y + h} ${x + w - 28} ${y + h} H ${x + 28} Q ${x} ${y + h} ${x} ${y + h - 28} V ${y + 28} Q ${x} ${y} ${x + 28} ${y} Z`} fill="#fff" />
      <path d={`M ${x + w - pliegue} ${y} L ${x + w - pliegue} ${y + pliegue - 12} Q ${x + w - pliegue} ${y + pliegue} ${x + w - pliegue + 12} ${y + pliegue} L ${x + w} ${y + pliegue} Z`} fill="#ddd3fb" />
      <Pastilla x={x + 34} y={y + 62} texto={titulo} c={c} tam={tam} ancla="izq" halo={false} />
      {lineas.map((l, i) => (
        <text key={`${titulo}-l${i}`} x={x + 40} y={y + 160 + i * (tam + 20)} fontSize={tam} fontWeight={800} fill={P.tinta} className="da-fx">
          {l}
        </text>
      ))}
    </g>
  );
}

/** Bocadillo blanco con canto lila y rabito hacia quien habla. Entra con k (0→1). */
export function Bocadillo({
  x,
  y,
  w,
  lineas,
  colaX,
  colaY,
  k = 1,
  tam = 48,
  acento = P.magenta,
}: {
  x: number;
  y: number;
  w: number;
  lineas: string[];
  colaX: number;
  colaY: number;
  k?: number;
  tam?: number;
  acento?: string;
}) {
  if (k <= 0) return null;
  const h = 44 + lineas.length * (tam + 12);
  const bx = Math.min(Math.max(colaX, x + 60), x + w - 60);
  const s = 0.85 + 0.15 * Math.min(1, k);
  return (
    <g opacity={Math.min(1, k * 1.5)} transform={`translate(${bx} ${y + h}) scale(${s}) translate(${-bx} ${-(y + h)})`}>
      <rect x={x} y={y + 12} width={w} height={h} rx={36} fill={P.papelCanto} />
      <path d={`M ${bx - 30} ${y + h - 4} L ${colaX} ${colaY} L ${bx + 34} ${y + h - 4} Z`} fill="#fff" strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx={36} fill="#fff" />
      <rect x={x + 26} y={y + 14} width={70} height={10} rx={5} fill={acento} />
      {lineas.map((l, i) => (
        <text key={`b${i}-${l}`} x={x + w / 2} y={y + 30 + tam + i * (tam + 12)} textAnchor="middle" fontSize={tam} fontWeight={600} fill={P.tinta} className="da-ft">
          {l}
        </text>
      ))}
    </g>
  );
}

/** Rótulo bajo los pies de un personaje: nombre en píldora y papel debajo. */
export function Rotulo({ x, y, nombre, papel, c }: { x: number; y: number; nombre: string; papel: string; c: string }) {
  return (
    <g>
      <Pastilla x={x} y={y} texto={nombre} c={c} tam={46} />
      <text x={x} y={y + 92} textAnchor="middle" fontSize={44} fontWeight={800} fill={P.suave} className="da-fx">
        {papel}
      </text>
    </g>
  );
}

// ── objetos (medios y apoyos) ───────────────────────────────────────────────

/** Tableta con una rejilla de pictogramas de colores (comunicador / agenda visual). */
export function Tableta({ x, y, s = 1, f = 0 }: { x: number; y: number; s?: number; f?: number }) {
  const cols = [P.amarillo, P.cian, P.verde, P.rosa, P.naranja, P.lila];
  const activo = Math.floor(f / 20) % 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-70 + 12} width={220} height={150} rx={22} fill="#120634" />
      <rect x={-110} y={-70} width={220} height={150} rx={22} fill="#3a2a7a" />
      <rect x={-94} y={-56} width={188} height={122} rx={12} fill="#0d0830" />
      {cols.map((c, i) => {
        const cx = -62 + (i % 3) * 62;
        const cy = -24 + Math.floor(i / 3) * 58;
        return (
          <g key={`pic${i}`}>
            <rect x={cx - 24} y={cy - 22} width={48} height={44} rx={10} fill={c} opacity={i === activo ? 1 : 0.75} />
            <circle cx={cx} cy={cy - 4} r={8} fill={P.tinta} opacity={0.7} />
            <rect x={cx - 12} y={cy + 8} width={24} height={6} rx={3} fill={P.tinta} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
}

/** Cascos con emisora FM (ondas que laten). */
export function Auriculares({ x, y, s = 1, f = 0 }: { x: number; y: number; s?: number; f?: number }) {
  const o = (i: number) => 0.25 + 0.6 * Math.max(0, Math.sin(f / 8 - i));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -70 20 Q -70 -70 0 -70 Q 70 -70 70 20" stroke="#4a24a8" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M -70 14 Q -70 -76 0 -76 Q 70 -76 70 14" stroke={P.lila} strokeWidth={14} fill="none" strokeLinecap="round" />
      <rect x={-96} y={4 + 10} width={50} height={72} rx={22} fill={oscuro(P.magenta)} />
      <rect x={-96} y={4} width={50} height={72} rx={22} fill={P.magenta} />
      <rect x={46} y={4 + 10} width={50} height={72} rx={22} fill={oscuro(P.magenta)} />
      <rect x={46} y={4} width={50} height={72} rx={22} fill={P.magenta} />
      {[0, 1, 2].map((i) => (
        <path key={`onda${i}`} d={`M ${112 + i * 18} ${10 - i * 8} q ${14 + i * 4} ${30 + i * 8} 0 ${60 + i * 16}`} stroke={P.cian} strokeWidth={8} fill="none" strokeLinecap="round" opacity={o(i)} />
      ))}
    </g>
  );
}

/** Lupa sobre un atril con una hoja de letra grande. */
export function AtrilLupa({ x, y, s = 1, f = 0 }: { x: number; y: number; s?: number; f?: number }) {
  const dx = Math.sin(f / 22) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -90 70 L -70 -60 H 70 L 90 70 Z" fill="#6a3a1c" transform="translate(0 12)" />
      <path d="M -90 70 L -70 -60 H 70 L 90 70 Z" fill="#c9783c" />
      <rect x={-56} y={-48} width={112} height={96} rx={10} fill="#fff" />
      <text x={0} y={14} textAnchor="middle" fontSize={56} fontWeight={700} fill={P.tinta} className="da-ft">
        Aa
      </text>
      <g transform={`translate(${30 + dx} -6)`}>
        <rect x={34} y={30} width={22} height={64} rx={11} fill={P.naranja} transform="rotate(-40 45 62)" />
        <circle cx={0} cy={0} r={46} fill={P.cian} opacity={0.25} />
        <circle cx={0} cy={0} r={46} fill="none" stroke={P.cian} strokeWidth={14} />
        <path d="M -24 -20 q 10 -12 26 -12" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} />
      </g>
    </g>
  );
}

/** Reloj de arena: «más tiempo». */
export function RelojArena({ x, y, s = 1, f = 0 }: { x: number; y: number; s?: number; f?: number }) {
  const k = (f % 90) / 90;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 30) * 4})`}>
      <rect x={-56} y={-86 + 8} width={112} height={22} rx={10} fill={oscuro(P.naranja)} />
      <rect x={-56} y={-86} width={112} height={22} rx={10} fill={P.naranja} />
      <rect x={-56} y={64 + 8} width={112} height={22} rx={10} fill={oscuro(P.naranja)} />
      <rect x={-56} y={64} width={112} height={22} rx={10} fill={P.naranja} />
      <path d="M -40 -64 H 40 Q 40 -20 6 0 Q 40 20 40 64 H -40 Q -40 20 -6 0 Q -40 -20 -40 -64 Z" fill={P.cian} opacity={0.22} />
      <path d={`M ${-30 + 18 * k} ${-50 + 40 * k} H ${30 - 18 * k} L 0 -4 Z`} fill={P.amarillo} />
      <path d={`M -32 60 H 32 L ${12 - 10 * k} ${50 - 26 * k} H ${-12 + 10 * k} Z`} fill={P.amarillo} />
      <rect x={-2} y={-4} width={4} height={56} fill={P.amarillo} opacity={0.8} />
    </g>
  );
}

/** Semáforo de autorregistro: la luz `activa` (0-2) brilla. Coordenadas absolutas (sin transform). */
export function Semaforo({ x, y, s = 1, activa, textos }: { x: number; y: number; s?: number; activa: number; textos: [string, string, string] }) {
  const cols = [P.rojo, P.amarillo, P.verde];
  const X = (v: number) => x + v * s;
  const Y = (v: number) => y + v * s;
  return (
    <g>
      <rect x={X(-130)} y={Y(4)} width={420 * s} height={480 * s} rx={40 * s} fill="#12062e" />
      <rect x={X(-130)} y={Y(-10)} width={420 * s} height={480 * s} rx={40 * s} fill="#3a2a7a" />
      {cols.map((c, i) => (
        <g key={`luz${i}`}>
          {i === activa ? <Halo x={X(-30)} y={Y(70 + i * 150)} r={110 * s} c={c} /> : null}
          <circle cx={X(-30)} cy={Y(78 + i * 150)} r={52 * s} fill="#0d0830" />
          <circle cx={X(-30)} cy={Y(70 + i * 150)} r={52 * s} fill={c} opacity={i === activa ? 1 : 0.28} />
          {i === activa ? <circle cx={X(-46)} cy={Y(52 + i * 150)} r={13 * s} fill="#fff" opacity={0.6} /> : null}
          <text x={X(46)} y={Y(86 + i * 150)} fontSize={48 * s} fontWeight={600} fill={i === activa ? "#fff" : P.suave} className="da-ft">
            {textos[i]}
          </text>
        </g>
      ))}
    </g>
  );
}
