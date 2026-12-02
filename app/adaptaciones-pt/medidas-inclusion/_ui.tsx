import type { CSSProperties, ReactNode } from "react";

// ════════════════════════════════════════════════════════════════════════════
// Piezas HTML de la guía, en el mundo de los personajes (clases da-* de
// _estilo/estilo.css). Siguen las reglas de docs/paginas-para-video.md:
// un bloque (<section data-bloque>) = una idea = una pantalla de 1100×620;
// nada por debajo de 16 px; cada fila con su propio texto; todo a la vista.
// Tonos: nivel III = amarillo, nivel IV = lila, el mapa = cian, errores = magenta.
// ════════════════════════════════════════════════════════════════════════════

export type Nivel = "III" | "IV";

/** Los tonos que piden las piezas (mismos nombres que las de _video, mapeados al mundo). */
const COLOR = {
  azul: "#22d3ff",
  cian: "#22d3ff",
  verde: "#2ef0a4",
  ambar: "#ffd23f",
  amarillo: "#ffd23f",
  morado: "#9b7bff",
  lila: "#9b7bff",
  rosa: "#ff2d95",
  magenta: "#ff2d95",
  naranja: "#ff8a3d",
  gris: "#b8acd9",
} as const;
export type Tono = keyof typeof COLOR;

const NIVEL_COLOR: Record<Nivel, string> = { III: COLOR.amarillo, IV: COLOR.lila };
const CANTO_TITULO: Record<string, string> = { [COLOR.amarillo]: "#a4531b", [COLOR.lila]: "#5b2bd6", [COLOR.cian]: "#1d5fb8", [COLOR.magenta]: "#9c1660", [COLOR.verde]: "#11806a" };

const varC = (c: string, extra?: CSSProperties): CSSProperties => ({ ["--c" as string]: c, ...extra });

/** El color del antetítulo sale de su texto: «Nivel III…» amarillo, «Nivel IV…» lila, lo demás cian. */
function colorEtiqueta(etiqueta?: string): string {
  if (!etiqueta) return COLOR.cian;
  if (/^Nivell? IV/.test(etiqueta)) return COLOR.lila;
  if (/^Nivell? III/.test(etiqueta)) return COLOR.amarillo;
  if (/equivoc/i.test(etiqueta)) return COLOR.magenta;
  if (/document/i.test(etiqueta)) return COLOR.verde;
  return COLOR.cian;
}

export function Pildora({ c = COLOR.cian, children, className = "" }: { c?: string; children: ReactNode; className?: string }) {
  return (
    <span className={`da-pildora ${className}`} style={varC(c)}>
      {children}
    </span>
  );
}

// ── Bloque: la unidad de grabación ──────────────────────────────────────────

export function Bloque({
  id,
  etiqueta,
  titulo,
  entradilla,
  junto,
  children,
}: {
  id?: string;
  etiqueta?: string;
  titulo: string;
  entradilla?: ReactNode;
  junto?: ReactNode;
  /** Se acepta por compatibilidad: la columna de la escena mide siempre 600. */
  anchoJunto?: number;
  children?: ReactNode;
}) {
  const c = colorEtiqueta(etiqueta);
  const cabecera = (
    <>
      {etiqueta ? <Pildora c={c}>{etiqueta}</Pildora> : null}
      <h2 className="da-h2 mt-3" style={{ ["--canto-titulo" as string]: CANTO_TITULO[c] ?? "#5b2bd6" }}>
        {titulo}
      </h2>
      {entradilla ? <p className="da-entradilla">{entradilla}</p> : null}
    </>
  );
  return (
    <section id={id} data-bloque className="da-bloque">
      {junto ? (
        <div className="da-junto">
          <div className="min-w-0">
            {cabecera}
            {children ? <div className="mt-4">{children}</div> : null}
          </div>
          <div className="min-w-0">{junto}</div>
        </div>
      ) : (
        <>
          {cabecera}
          {children ? <div className="mt-5">{children}</div> : null}
        </>
      )}
    </section>
  );
}

/** Bloque-aviso: la idea que hay que retener, en un panel tintado que brilla. */
export function Aviso({ titulo, tono = "ambar", children }: { titulo: string; tono?: Tono; children: ReactNode }) {
  const c = COLOR[tono];
  return (
    <section data-bloque className="da-bloque">
      <div className="da-panel da-panel--color" style={varC(c, { padding: "26px 30px" })}>
        <h3 className="da-ft" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.1, color: "#fff", textShadow: `0 3px 0 ${CANTO_TITULO[c] ?? "#5b2bd6"}` }}>
          {titulo}
        </h3>
        <div className="mt-3" style={{ fontSize: 19, lineHeight: 1.5 }}>
          {children}
        </div>
      </div>
    </section>
  );
}

// ── Ficha, pasos y ejemplo ──────────────────────────────────────────────────

/**
 * La ficha de una medida: qué es, para quién, quién decide y qué papeles pide.
 * Cada fila: una píldora corta (<dt>, se repite en todas las fichas) y su
 * texto (<dd>), que es lo que enfoca la cámara.
 */
export function Ficha({ nivel, filas }: { nivel: Nivel; filas: { t: string; d: ReactNode }[] }) {
  return (
    <dl className="da-ficha">
      {filas.map((f) => (
        <div key={f.t} className="da-ficha-fila">
          <dt>
            <Pildora c={NIVEL_COLOR[nivel]}>{f.t}</Pildora>
          </dt>
          <dd>{f.d}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Pasos para llevar la medida al aula: nodos numerados que brillan. */
export function Pasos({ nivel, pasos, columnas = 2 }: { nivel: Nivel; pasos: { t: string; d: ReactNode }[]; columnas?: 1 | 2 }) {
  return (
    <ol className={`da-pasos ${columnas === 2 ? "da-pasos--2" : ""}`}>
      {pasos.map((p, i) => (
        <li key={p.t} className="da-paso">
          <span aria-hidden className="da-nodo" style={varC(NIVEL_COLOR[nivel])}>
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className="da-paso-t">{p.t}</p>
            <p className="da-paso-d">{p.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** «En 3.º B, con Nico…»: el ejemplo concreto, en tarjeta blanca (como las preguntas de los shorts). */
export function Ejemplo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="da-ejemplo da-panel da-panel--blanco">
      <Pildora c={COLOR.verde}>{titulo}</Pildora>
      <p>{children}</p>
    </div>
  );
}

// ── Tarjetas, columnas y casillas ───────────────────────────────────────────

export function Tarjeta({
  titulo,
  tono = "cian",
  antetitulo,
  className = "",
  children,
}: {
  titulo: string;
  tono?: Tono;
  antetitulo?: string;
  className?: string;
  children?: ReactNode;
}) {
  const c = COLOR[tono];
  return (
    <div className={`da-panel da-panel--color min-w-0 ${className}`} style={varC(c)}>
      {antetitulo ? <p className="da-antetitulo">{antetitulo}</p> : null}
      <h3 className={antetitulo ? "mt-1" : ""}>{titulo}</h3>
      {children ? <div className="mt-2" style={{ fontSize: 16, lineHeight: 1.45 }}>{children}</div> : null}
    </div>
  );
}

export type Columna = { titulo: string; antetitulo?: string; tono: Tono; puntos: ReactNode[] };

export function DosColumnas({ a, b, centro = "→" }: { a: Columna; b: Columna; centro?: string }) {
  const col = (x: Columna) => {
    const c = COLOR[x.tono];
    return (
      <div className="da-panel da-panel--color min-w-0" style={varC(c)}>
        {x.antetitulo ? <Pildora c={c}>{x.antetitulo}</Pildora> : null}
        <h3 className="mt-3" style={{ fontSize: 28 }}>
          {x.titulo}
        </h3>
        <ul>
          {x.puntos.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    );
  };
  return (
    <div className="da-dos">
      {col(a)}
      <div className="da-flecha" aria-hidden>
        <Pildora c="#ffffff">{centro}</Pildora>
      </div>
      {col(b)}
    </div>
  );
}

export function Checklist({ items }: { items: { texto: ReactNode; detalle?: ReactNode }[] }) {
  return (
    <ul className="da-casillas">
      {items.map((it, i) => (
        <li key={i} className="da-casilla">
          <span aria-hidden className="da-casilla-caja">
            ✓
          </span>
          <span>
            <span className="da-casilla-t">{it.texto}</span>
            {it.detalle ? <span className="da-casilla-d block">{it.detalle}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ── Tabla resumen ───────────────────────────────────────────────────────────

const valor = (v: string) => (v === "Sí" ? <span className="da-si">Sí</span> : v === "No" ? <span className="da-no">No</span> : v);

export function TablaResumen({ filas, cab }: { cab: [string, string, string, string, string]; filas: { medida: string; nivel: Nivel; informe: string; pap: string; decide: string }[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="da-tabla">
        <thead>
          <tr>
            {cab.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.medida}>
              <td>{f.medida}</td>
              <td>
                <Pildora c={NIVEL_COLOR[f.nivel]} className="!text-[16px] !px-3 !py-0.5">
                  {f.nivel}
                </Pildora>
              </td>
              <td>{valor(f.informe)}</td>
              <td>{valor(f.pap)}</td>
              <td>{f.decide}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
