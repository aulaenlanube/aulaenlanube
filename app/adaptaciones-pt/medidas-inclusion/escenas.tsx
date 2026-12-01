"use client";

// ════════════════════════════════════════════════════════════════════════════
// Escenas con los personajes del estudio de shorts para la guía de medidas de
// nivel III y IV. Reparto fijo en toda la página (y en el vídeo):
//   Otto  · el PT (ocho brazos: los apoyos)     Mateo · tutor de 3.º ESO
//   Lucía · profesora de Matemáticas             Nico  · alumno con NEE (ACIS)
//   Irene · altas capacidades                    Yago  · recién llegado
//   Dani  · compañero acompañante / PDC          Alba  · 1.º de Bachillerato
//
// Coordenadas: unidades de los personajes (un chaval mide ~700 a escala 1).
// Las escenas se ven a ~0,4-0,6, así que todo texto va a 44 o más (≥ 18 px).
// Lo que entra con el tiempo (bocadillos, marcas) se calcula con el fotograma;
// el fotograma `quieto` (sin movimiento) es siempre el de la escena completa.
// ════════════════════════════════════════════════════════════════════════════

import type { ReactNode } from "react";
import Escena, { type Actor } from "./_personajes/Escena";

export type L = "es" | "ca";
/** Texto en el idioma de la versión que se pinta. */
const tr = <T,>(l: L, es: T, ca: T): T => (l === "es" ? es : ca);

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0 → 1 entre los fotogramas t y t + d. */
const entra = (f: number, t: number, d = 10) => cl((f - t) / d);

const TXT = "var(--dg-tinta)";
const SUAVE = "var(--dg-suave)";
const PAPEL = "var(--dg-papel)";
const tono = (t: string, k: "linea" | "fuerte" | "suave" | "borde") => `var(--dg-${t}-${k})`;

/** Suelo del aula y, si hace falta, la pizarra. */
function Aula({ ancho, suelo, pizarra }: { ancho: number; suelo: number; pizarra?: { x: number; y: number; w: number; h: number } }) {
  return (
    <g>
      <rect x={0} y={suelo - 4} width={ancho} height={8} rx={4} fill={tono("gris", "borde")} />
      {pizarra ? (
        <g>
          <rect x={pizarra.x} y={pizarra.y} width={pizarra.w} height={pizarra.h} rx={18} fill="#1f3b33" stroke="#8a6a3f" strokeWidth={14} />
          <rect x={pizarra.x + 40} y={pizarra.y + pizarra.h - 6} width={pizarra.w - 80} height={16} rx={6} fill="#8a6a3f" />
        </g>
      ) : null}
    </g>
  );
}

/** Bocadillo con su rabito hacia quien habla. Entra (se funde y sube) en el fotograma t. */
function Bocadillo({
  f,
  t,
  x,
  y,
  w,
  lineas,
  colaX,
  colaY,
  color = "azul",
  tam = 46,
}: {
  f: number;
  t: number;
  x: number;
  y: number;
  w: number;
  lineas: string[];
  colaX: number;
  colaY: number;
  color?: string;
  tam?: number;
}) {
  const k = entra(f, t, 8);
  if (k <= 0) return null;
  const h = 40 + lineas.length * (tam + 12);
  const bx = cl(colaX, x + 50, x + w - 50);
  return (
    <g opacity={k} transform={`translate(0 ${(1 - k) * 24})`}>
      <path d={`M ${bx - 28} ${y + h - 2} L ${colaX} ${colaY} L ${bx + 28} ${y + h - 2} Z`} fill={PAPEL} stroke={tono(color, "linea")} strokeWidth={5} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx={32} fill={PAPEL} stroke={tono(color, "linea")} strokeWidth={5} />
      <rect x={bx - 26} y={y + h - 8} width={52} height={12} fill={PAPEL} />
      {lineas.map((l, i) => (
        <text key={l} x={x + w / 2} y={y + 20 + tam + i * (tam + 12)} textAnchor="middle" fontSize={tam} fontWeight={800} fill={TXT}>
          {l}
        </text>
      ))}
    </g>
  );
}

/** Rótulo con el nombre y el papel de cada personaje, bajo sus pies. */
function Rotulo({ x, y, nombre, papel, color }: { x: number; y: number; nombre: string; papel: string; color: string }) {
  return (
    <g>
      <text x={x} y={y} textAnchor="middle" fontSize={46} fontWeight={900} fill={tono(color, "fuerte")}>
        {nombre}
      </text>
      <text x={x} y={y + 52} textAnchor="middle" fontSize={44} fontWeight={600} fill={SUAVE}>
        {papel}
      </text>
    </g>
  );
}

/** Hoja de papel con título y renglones (examen, ficha, tarjeta). */
function Hoja({
  x,
  y,
  w,
  h,
  titulo,
  lineas,
  color = "gris",
  k = 1,
  tam = 46,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  titulo: string;
  lineas: string[];
  color?: string;
  k?: number;
  tam?: number;
}) {
  if (k <= 0) return null;
  return (
    <g opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>
      <rect x={x} y={y} width={w} height={h} rx={20} fill={PAPEL} stroke={tono(color, "linea")} strokeWidth={6} />
      <rect x={x} y={y} width={w} height={74} rx={20} fill={tono(color, "suave")} />
      <text x={x + 30} y={y + 52} fontSize={tam + 2} fontWeight={900} fill={tono(color, "fuerte")}>
        {titulo}
      </text>
      {lineas.map((l, i) => (
        <text key={l} x={x + 30} y={y + 74 + 58 + i * (tam + 16)} fontSize={tam} fontWeight={600} fill={TXT}>
          {l}
        </text>
      ))}
    </g>
  );
}

/** Marco común de las escenas: tarjeta con la escena y su pie. */
function Marco({ children, pie }: { children: ReactNode; pie?: ReactNode }) {
  return (
    <figure className="rounded-2xl border border-zinc-200 p-3 dark:border-white/10" style={{ background: "var(--dg-fondo)" }}>
      {children}
      {pie ? <figcaption className="mt-2 text-center text-base font-semibold text-zinc-700 dark:text-zinc-300">{pie}</figcaption> : null}
    </figure>
  );
}

// ── 1 · Portada: el equipo ──────────────────────────────────────────────────

export function EscenaEquipo({ l }: { l: L }) {
  const suelo = 760;
  const actores: Actor[] = [
    { id: "otto", x: 250, y: suelo, s: 0.78, base: { gesto: "saluda", habla: 1, expresion: "feliz" }, claves: [{ t: 75, p: { gesto: "explica" } }, { t: 150, p: { habla: 0, gesto: "reposo" } }] },
    { id: "mateo", x: 620, y: suelo, s: 0.82, base: { gesto: "reposo", miraX: -0.6 }, claves: [{ t: 160, p: { gesto: "pulgar", miraX: 0 } }] },
    { id: "lucia", x: 920, y: suelo, s: 0.82, base: { gesto: "reposo", miraX: -0.6 }, claves: [{ t: 175, p: { gesto: "saluda", miraX: 0 } }, { t: 215, p: { gesto: "reposo" } }] },
    { id: "nico", x: 1200, y: suelo, s: 0.86, base: { gesto: "reposo", miraX: -0.7, voltea: true }, claves: [{ t: 190, p: { expresion: "risa", salto: 18 }, curva: "rebote" }, { t: 205, p: { salto: 0 } }] },
    { id: "irene", x: 1440, y: suelo, s: 0.86, base: { gesto: "reposo", miraX: -0.7, voltea: true }, claves: [{ t: 200, p: { gesto: "celebra" } }, { t: 235, p: { gesto: "reposo" } }] },
  ];
  return (
    <Marco>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={980}
        etiqueta={tr(l, "Otto, el PT, presenta al equipo: Mateo, el tutor; Lucía, profesora de Matemáticas; y el alumnado, Nico e Irene.", "Otto, el PT, presenta l'equip: Mateo, el tutor; Lucía, professora de Matemàtiques; i l'alumnat, Nico i Irene.")}
        actores={actores}
        fondo={() => <Aula ancho={1640} suelo={suelo} />}
        frente={(f) => (
          <>
            <Bocadillo f={f} t={10} x={40} y={14} w={640} lineas={tr(l, ["Nivel III y IV:", "qué, quién y cómo"], ["Nivell III i IV:", "què, qui i com"])} colaX={250} colaY={250} />
            <Rotulo x={250} y={suelo + 66} nombre="Otto" papel="PT" color="morado" />
            <Rotulo x={620} y={suelo + 66} nombre="Mateo" papel={tr(l, "tutor", "tutor")} color="azul" />
            <Rotulo x={920} y={suelo + 66} nombre="Lucía" papel={tr(l, "Matemáticas", "Matemàtiques")} color="verde" />
            <Rotulo x={1200} y={suelo + 66} nombre="Nico" papel={tr(l, "3.º ESO", "3r ESO")} color="ambar" />
            <Rotulo x={1440} y={suelo + 66} nombre="Irene" papel={tr(l, "3.º ESO", "3r ESO")} color="rosa" />
          </>
        )}
      />
    </Marco>
  );
}

// ── 2 · Adecuación personalizada: una unidad, tres niveles de amplitud ──────

export function EscenaTresNiveles({ l }: { l: L }) {
  const suelo = 820;
  const pz = { x: 450, y: 60, w: 860, h: 520 };
  const filas = [
    { t: 30, txt: tr(l, "Lo esencial", "L'essencial"), sub: tr(l, "todos lo logran", "tots ho aconsegueixen"), c: "#86efac" },
    { t: 70, txt: tr(l, "Lo de la unidad", "El de la unitat"), sub: tr(l, "el grupo", "el grup"), c: "#fde68a" },
    { t: 110, txt: tr(l, "Para ir más allá", "Per a anar més enllà"), sub: tr(l, "quien puede", "qui pot"), c: "#f9a8d4" },
  ];
  return (
    <Marco pie={tr(l, "Misma unidad didáctica, varios niveles de amplitud.", "Mateixa unitat didàctica, diversos nivells d'amplitud.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={900}
        duracion={300}
        quieto={250}
        maxAncho={900}
        etiqueta={tr(l, "Lucía explica en la pizarra una unidad en tres niveles: lo esencial, lo de la unidad y para ir más allá.", "Lucía explica a la pissarra una unitat en tres nivells: l'essencial, el de la unitat i per a anar més enllà.")}
        actores={[
          { id: "lucia", x: 270, y: suelo, s: 0.86, base: { gesto: "senala", habla: 1, miraX: 0.8 }, claves: [{ t: 150, p: { gesto: "explica", miraX: 0.2 } }, { t: 220, p: { habla: 0 } }] },
          { id: "nico", x: 1420, y: suelo + 40, s: 0.62, base: { voltea: true, miraY: -0.4 } },
          { id: "irene", x: 1560, y: suelo + 40, s: 0.62, base: { voltea: true, miraY: -0.4 }, claves: [{ t: 120, p: { expresion: "orgullo" } }] },
        ]}
        fondo={(f) => (
          <>
            <Aula ancho={1640} suelo={suelo} pizarra={pz} />
            {filas.map((r, i) => {
              const k = entra(f, r.t, 12);
              return (
                <g key={r.txt} opacity={k}>
                  <rect x={pz.x + 50} y={pz.y + 50 + i * 150} width={(pz.w - 100) * k} height={120} rx={14} fill="none" stroke={r.c} strokeWidth={5} strokeDasharray="14 10" />
                  <text x={pz.x + 90} y={pz.y + 128 + i * 150} fontSize={56} fontWeight={900} fill={r.c}>
                    {r.txt}
                  </text>
                </g>
              );
            })}
          </>
        )}
      />
    </Marco>
  );
}

// ── 3 · Accesibilidad con medios comunes: el examen accesible ───────────────

export function EscenaExamen({ l }: { l: L }) {
  const suelo = 820;
  return (
    <Marco pie={tr(l, "Cambia la forma, no lo que se evalúa.", "Canvia la forma, no el que s'avalua.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={900}
        duracion={300}
        quieto={250}
        maxAncho={760}
        etiqueta={tr(l, "Lucía entrega a Nico un examen con enunciados partidos, letra grande y más tiempo; Nico levanta el pulgar.", "Lucía dona a Nico un examen amb enunciats partits, lletra gran i més temps; Nico alça el polze.")}
        actores={[
          { id: "lucia", x: 240, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 120, p: { habla: 0, gesto: "reposo" } }] },
          { id: "nico", x: 1260, y: suelo, s: 0.84, base: { voltea: true, expresion: "duda", miraX: -0.5 }, claves: [{ t: 150, p: { expresion: "feliz", gesto: "pulgar" } }] },
        ]}
        fondo={() => <Aula ancho={1500} suelo={suelo} />}
        frente={(f) => (
          <>
            <Hoja
              x={470}
              y={90}
              w={560}
              h={560}
              titulo={tr(l, "Examen · Tema 3", "Examen · Tema 3")}
              color="azul"
              k={entra(f, 20, 12)}
              lineas={tr(l, ["1a. Lee la tabla.", "1b. ¿Cuál es menor?", "2. Ordénalos.", "Pista: ← menor"], ["1a. Llig la taula.", "1b. Quina és menor?", "2. Ordena-les.", "Pista: ← menor"])}
            />
            <g opacity={entra(f, 70, 10)}>
              <rect x={470} y={690} width={560} height={84} rx={42} fill={tono("verde", "suave")} stroke={tono("verde", "linea")} strokeWidth={5} />
              <text x={750} y={747} textAnchor="middle" fontSize={46} fontWeight={800} fill={tono("verde", "fuerte")}>
                {tr(l, "⏱ Más tiempo", "⏱ Més temps")}
              </text>
            </g>
          </>
        )}
      />
    </Marco>
  );
}

// ── 4 · Refuerzo pedagógico: dos docentes en el aula ────────────────────────

export function EscenaRefuerzo({ l }: { l: L }) {
  const suelo = 940;
  return (
    <Marco pie={tr(l, "Docencia compartida: dos docentes, un mismo grupo.", "Docència compartida: dos docents, un mateix grup.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={1020}
        duracion={300}
        quieto={250}
        maxAncho={900}
        etiqueta={tr(l, "Lucía explica al grupo mientras Mateo, el segundo docente, trabaja junto a Nico y Dani dentro del aula.", "Lucía explica al grup mentre Mateo, el segon docent, treballa al costat de Nico i Dani dins de l'aula.")}
        actores={[
          { id: "lucia", x: 230, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 160, p: { habla: 0 } }] },
          { id: "dani", x: 830, y: suelo + 30, s: 0.66, base: { miraX: 0.6 } },
          { id: "nico", x: 1080, y: suelo + 30, s: 0.68, base: { miraX: 0.6, expresion: "piensa" }, claves: [{ t: 170, p: { expresion: "feliz" } }] },
          { id: "mateo", x: 1400, y: suelo, s: 0.84, base: { voltea: true, gesto: "explica", habla: 0, miraX: -0.6 }, claves: [{ t: 90, p: { habla: 1 } }, { t: 200, p: { habla: 0, gesto: "pulgar" } }] },
        ]}
        fondo={() => <Aula ancho={1640} suelo={suelo} />}
        frente={(f) => (
          <>
            <Bocadillo f={f} t={95} x={1000} y={10} w={620} lineas={tr(l, ["¿Lo hacemos", "juntos?"], ["Ho fem", "junts?"])} colaX={1380} colaY={210} color="ambar" />
            <Bocadillo f={f} t={15} x={20} y={10} w={560} lineas={tr(l, ["Todos: ejercicio 4"], ["Tots: exercici 4"])} colaX={240} colaY={210} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 5 · Enriquecimiento curricular ──────────────────────────────────────────

export function EscenaReto({ l }: { l: L }) {
  const suelo = 820;
  return (
    <Marco pie={tr(l, "Más profundidad, no más ejercicios.", "Més profunditat, no més exercicis.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Irene recibe una tarjeta de reto: investigar y presentar al grupo, en lugar de hacer más ejercicios.", "Irene rep una targeta de repte: investigar i presentar-ho al grup, en lloc de fer més exercicis.")}
        actores={[
          { id: "irene", x: 300, y: suelo, s: 0.88, base: { expresion: "piensa", gesto: "piensa", miraX: 0.6 }, claves: [{ t: 150, p: { expresion: "risa", gesto: "celebra" } }, { t: 230, p: { gesto: "reposo", expresion: "orgullo" } }] },
        ]}
        fondo={() => <Aula ancho={1500} suelo={suelo} />}
        frente={(f) => (
          <Hoja
            x={620}
            y={130}
            w={830}
            h={520}
            titulo={tr(l, "Reto · Tema 3", "Repte · Tema 3")}
            color="rosa"
            k={entra(f, 25, 12)}
            lineas={tr(l, ["¿Por qué −40 °C es igual", "en Celsius y Fahrenheit?", "1. Investiga la fórmula.", "2. Explícalo al grupo."], ["Per què −40 °C és igual", "en Celsius i Fahrenheit?", "1. Investiga la fórmula.", "2. Explica-ho al grup."])}
          />
        )}
      />
    </Marco>
  );
}

// ── 6 · Recién llegado: acogida y lengua ────────────────────────────────────

export function EscenaAcogida({ l }: { l: L }) {
  const suelo = 820;
  const palabras = [
    { t: 60, x: 700, y: 330, txt: "aula" },
    { t: 90, x: 820, y: 440, txt: tr(l, "patio", "pati") },
    { t: 120, x: 640, y: 550, txt: "biblioteca" },
  ];
  return (
    <Marco pie={tr(l, "El grupo de referencia, primero; la lengua, también en todas las materias.", "El grup de referència, primer; la llengua, també en totes les matèries.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Dani, el compañero acompañante, saluda a Yago, que acaba de llegar, y le enseña el instituto con palabras clave.", "Dani, el company acompanyant, saluda Yago, que acaba d'arribar, i li ensenya l'institut amb paraules clau.")}
        actores={[
          { id: "dani", x: 280, y: suelo, s: 0.84, base: { gesto: "saluda", habla: 1, miraX: 0.7 }, claves: [{ t: 80, p: { gesto: "senala" } }, { t: 180, p: { habla: 0, gesto: "reposo" } }] },
          { id: "yago", x: 1260, y: suelo, s: 0.84, base: { voltea: true, expresion: "duda", miraX: -0.6 }, claves: [{ t: 160, p: { expresion: "feliz", gesto: "saluda" } }, { t: 220, p: { gesto: "reposo" } }] },
        ]}
        fondo={() => <Aula ancho={1500} suelo={suelo} />}
        frente={(f) => (
          <>
            <Bocadillo f={f} t={10} x={60} y={10} w={700} lineas={tr(l, ["¡Hola! Bon dia!"], ["Hola! Bon dia!"])} colaX={300} colaY={180} color="verde" />
            {palabras.map((p) => {
              const k = entra(f, p.t, 10);
              return (
                <g key={p.txt} opacity={k}>
                  <rect x={p.x - 20} y={p.y - 62} width={p.txt.length * 30 + 40} height={84} rx={20} fill={tono("ambar", "suave")} stroke={tono("ambar", "linea")} strokeWidth={4} />
                  <text x={p.x} y={p.y} fontSize={52} fontWeight={800} fill={tono("ambar", "fuerte")}>
                    {p.txt}
                  </text>
                </g>
              );
            })}
          </>
        )}
      />
    </Marco>
  );
}

// ── 7 · Participación (nivel III): autorregistro con el tutor ───────────────

export function EscenaAutorregistro({ l }: { l: L }) {
  const suelo = 820;
  const luces = [
    { c: "#ef4444", txt: tr(l, "Me cuesta", "Em costa") },
    { c: "#f59e0b", txt: "Regular" },
    { c: "#22c55e", txt: tr(l, "Bien", "Bé") },
  ];
  return (
    <Marco pie={tr(l, "Cinco minutos al día: Nico se valora y el tutor lo acompaña.", "Cinc minuts al dia: Nico es valora i el tutor l'acompanya.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Mateo, el tutor, revisa con Nico su autorregistro de semáforo; hoy Nico marca verde.", "Mateo, el tutor, revisa amb Nico el seu autoregistre de semàfor; hui Nico marca verd.")}
        actores={[
          { id: "mateo", x: 250, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 120, p: { habla: 0, gesto: "reposo" } }, { t: 200, p: { gesto: "pulgar" } }] },
          { id: "nico", x: 1270, y: suelo, s: 0.84, base: { voltea: true, expresion: "piensa", miraX: -0.6 }, claves: [{ t: 150, p: { expresion: "risa", gesto: "celebra" } }, { t: 220, p: { gesto: "reposo", expresion: "feliz" } }] },
        ]}
        fondo={() => <Aula ancho={1500} suelo={suelo} />}
        frente={(f) => (
          <>
            <Bocadillo f={f} t={10} x={40} y={10} w={600} lineas={tr(l, ["¿Cómo ha ido hoy?"], ["Com ha anat hui?"])} colaX={260} colaY={180} />
            <g>
              <rect x={540} y={250} width={420} height={470} rx={28} fill={PAPEL} stroke={tono("gris", "linea")} strokeWidth={6} />
              {luces.map((l, i) => {
                const activa = i === 2 ? entra(f, 140, 8) : 0;
                return (
                  <g key={l.txt}>
                    <circle cx={630} cy={330 + i * 140} r={50} fill={l.c} opacity={0.3 + 0.7 * (i === 2 ? activa : 0.4)} />
                    <text x={710} y={347 + i * 140} fontSize={46} fontWeight={800} fill={TXT}>
                      {l.txt}
                    </text>
                  </g>
                );
              })}
            </g>
          </>
        )}
      />
    </Marco>
  );
}

// ── 8 · ACIS: mismo tema, otro peldaño ──────────────────────────────────────

export function EscenaACIS({ l }: { l: L }) {
  const suelo = 820;
  return (
    <Marco pie={tr(l, "La ACIS sale de la unidad del grupo: mismo contexto, otro referente.", "L'ACIS ix de la unitat del grup: mateix context, un altre referent.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={900}
        etiqueta={tr(l, "Lucía enseña dos fichas del mismo tema, temperaturas: la del grupo de 3.º ESO y la de Nico con referente de 5.º de Primaria.", "Lucía mostra dues fitxes del mateix tema, temperatures: la del grup de 3r d'ESO i la de Nico amb referent de 5é de Primària.")}
        actores={[
          { id: "lucia", x: 220, y: suelo, s: 0.84, base: { gesto: "senala", habla: 1, miraX: 0.8 }, claves: [{ t: 150, p: { gesto: "explica" } }, { t: 220, p: { habla: 0 } }] },
          { id: "nico", x: 1460, y: suelo, s: 0.84, base: { voltea: true, miraX: -0.6, expresion: "piensa" }, claves: [{ t: 170, p: { expresion: "feliz", gesto: "pulgar" } }] },
        ]}
        fondo={() => <Aula ancho={1640} suelo={suelo} />}
        frente={(f) => (
          <>
            <Hoja x={440} y={60} w={760} h={330} titulo={tr(l, "Grupo · 3.º ESO", "Grup · 3r ESO")} color="azul" k={entra(f, 20, 12)} lineas={tr(l, ["Temperaturas: enteros", "y operaciones combinadas"], ["Temperatures: enters", "i operacions combinades"])} />
            <Hoja x={440} y={430} w={760} h={330} titulo={tr(l, "Nico · ACIS (5.º Prim.)", "Nico · ACIS (5é Prim.)")} color="ambar" k={entra(f, 70, 12)} lineas={tr(l, ["Temperaturas: ordenar", "y sumar con el termómetro"], ["Temperatures: ordenar", "i sumar amb el termòmetre"])} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 9 · Medios específicos o singulares: los brazos de Otto ─────────────────

export function EscenaMedios({ l }: { l: L }) {
  const suelo = 820;
  const cosas = [
    { t: 30, x: 70, y: 120, txt: tr(l, "Pictogramas", "Pictogrames") },
    { t: 60, x: 1000, y: 120, txt: "Comunicador" },
    { t: 90, x: 70, y: 380, txt: tr(l, "Emisora FM", "Emissora FM") },
    { t: 120, x: 1000, y: 380, txt: tr(l, "Atril y lupa", "Faristol i lupa") },
  ];
  return (
    <Marco pie={tr(l, "Medios singulares: los propone el informe y los organiza el PAP.", "Mitjans singulars: els proposa l'informe i els organitza el PAP.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Otto, el PT, rodeado de medios específicos: pictogramas, comunicador, emisora FM, atril y lupa.", "Otto, el PT, envoltat de mitjans específics: pictogrames, comunicador, emissora FM, faristol i lupa.")}
        actores={[{ id: "otto", x: 750, y: suelo, s: 0.92, base: { gesto: "explica", habla: 1 }, claves: [{ t: 160, p: { habla: 0, gesto: "celebra" } }, { t: 230, p: { gesto: "reposo" } }] }]}
        fondo={() => <Aula ancho={1500} suelo={suelo} />}
        frente={(f) =>
          cosas.map((c) => {
            const k = entra(f, c.t, 10);
            return (
              <g key={c.txt} opacity={k} transform={`translate(0 ${(1 - k) * 20})`}>
                <rect x={c.x} y={c.y} width={430} height={100} rx={26} fill={tono("morado", "suave")} stroke={tono("morado", "linea")} strokeWidth={5} />
                <text x={c.x + 215} y={c.y + 66} textAnchor="middle" fontSize={48} fontWeight={800} fill={tono("morado", "fuerte")}>
                  {c.txt}
                </text>
              </g>
            );
          })
        }
      />
    </Marco>
  );
}

// ── 10 · Apoyo especializado dentro del aula ────────────────────────────────

export function EscenaApoyoDentro({ l }: { l: L }) {
  const suelo = 820;
  return (
    <Marco pie={tr(l, "El apoyo de PT, preferentemente dentro del grupo.", "El suport de PT, preferentment dins del grup.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={900}
        etiqueta={tr(l, "Lucía explica al grupo y Otto, el PT, apoya a Nico en su mesa, en la misma clase.", "Lucía explica al grup i Otto, el PT, dona suport a Nico a la seua taula, en la mateixa classe.")}
        actores={[
          { id: "lucia", x: 230, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 140, p: { habla: 0 } }] },
          { id: "nico", x: 960, y: suelo, s: 0.8, base: { miraX: 0.6, expresion: "duda" }, claves: [{ t: 170, p: { expresion: "feliz" } }] },
          { id: "otto", x: 1370, y: suelo, s: 0.72, base: { voltea: true, gesto: "explica", habla: 0 }, claves: [{ t: 80, p: { habla: 1 } }, { t: 190, p: { habla: 0, gesto: "celebra" } }, { t: 240, p: { gesto: "reposo" } }] },
        ]}
        fondo={() => <Aula ancho={1640} suelo={suelo} />}
        frente={(f) => (
          <>
            <Bocadillo f={f} t={10} x={20} y={10} w={560} lineas={tr(l, ["Ejercicio 4, todos"], ["Exercici 4, tots"])} colaX={240} colaY={210} />
            <Bocadillo f={f} t={85} x={980} y={10} w={640} lineas={tr(l, ["Tu ejercicio 4,", "con el termómetro"], ["El teu exercici 4,", "amb el termòmetre"])} colaX={1330} colaY={330} color="morado" />
          </>
        )}
      />
    </Marco>
  );
}

// ── 11 · Bachillerato: exención de calificación ─────────────────────────────

export function EscenaBachillerato({ l }: { l: L }) {
  const suelo = 820;
  return (
    <Marco pie={tr(l, "Exento de calificación no es exento de clase.", "Exempt de qualificació no és exempt de classe.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={900}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Alba, de 1.º de Bachillerato, pregunta si sigue viniendo a clase; Mateo le responde que sí, con adaptaciones.", "Alba, de 1r de Batxillerat, pregunta si continua venint a classe; Mateo li respon que sí, amb adaptacions.")}
        actores={[
          { id: "alba", x: 300, y: suelo, s: 0.86, base: { gesto: "encoge", habla: 1, expresion: "duda", miraX: 0.6 }, claves: [{ t: 90, p: { habla: 0, gesto: "reposo" } }, { t: 180, p: { expresion: "feliz" } }] },
          { id: "mateo", x: 1220, y: suelo, s: 0.84, base: { voltea: true, gesto: "reposo", miraX: -0.6 }, claves: [{ t: 95, p: { habla: 1, gesto: "explica" } }, { t: 190, p: { habla: 0, gesto: "pulgar" } }] },
        ]}
        fondo={() => <Aula ancho={1500} suelo={suelo} />}
        frente={(f) => (
          <>
            <Bocadillo f={f} t={10} x={20} y={10} w={700} lineas={tr(l, ["¿Y sigo viniendo", "a clase?"], ["I continue venint", "a classe?"])} colaX={320} colaY={190} color="rosa" />
            <Bocadillo f={f} t={100} x={800} y={10} w={680} lineas={tr(l, ["Sí, y con", "adaptaciones"], ["Sí, i amb", "adaptacions"])} colaX={1200} colaY={190} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 12 · Cierre: todo el equipo ─────────────────────────────────────────────

export function EscenaCierre({ l }: { l: L }) {
  const suelo = 760;
  const todos: Actor[] = [
    { id: "lucia", x: 160, y: suelo, s: 0.7 },
    { id: "mateo", x: 400, y: suelo, s: 0.7 },
    { id: "nico", x: 620, y: suelo, s: 0.72 },
    { id: "otto", x: 870, y: suelo, s: 0.62, base: { habla: 1 }, claves: [{ t: 110, p: { habla: 0 } }] },
    { id: "irene", x: 1110, y: suelo, s: 0.72 },
    { id: "yago", x: 1320, y: suelo, s: 0.72 },
    { id: "dani", x: 1530, y: suelo, s: 0.7 },
  ];
  const actores = todos.map((a, i) => ({
    ...a,
    base: { gesto: "reposo" as const, ...a.base },
    claves: [...(a.claves ?? []), { t: 120 + i * 8, p: { gesto: "celebra" as const, expresion: "risa" as const } }, { t: 220, p: { gesto: "reposo" as const, expresion: "feliz" as const } }],
  }));
  return (
    <Marco>
      <Escena
        sufijo={l}
        ancho={1700}
        alto={820}
        duracion={300}
        quieto={170}
        maxAncho={1000}
        etiqueta={tr(l, "Todo el equipo celebra: la medida se decide en equipo y se vive en el aula.", "Tot l'equip ho celebra: la mesura es decideix en equip i es viu a l'aula.")}
        actores={actores}
        fondo={() => <Aula ancho={1700} suelo={suelo} />}
        frente={(f) => <Bocadillo f={f} t={10} x={420} y={4} w={900} lineas={tr(l, ["Se decide en equipo,", "se vive en el aula"], ["Es decideix en equip,", "es viu a l'aula"])} colaX={870} colaY={340} color="morado" />}
      />
    </Marco>
  );
}
