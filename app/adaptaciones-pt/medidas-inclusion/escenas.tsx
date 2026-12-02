"use client";

// ════════════════════════════════════════════════════════════════════════════
// Escenas con los personajes del estudio de shorts. Todo lo que les rodea
// (aula, pizarra, pupitres, hojas, bocadillos, objetos) se dibuja con el kit de
// _estilo/kit.tsx, en el mismo estilo que ellos: sin contornos, con canto y
// brillo, colores planos sobre índigo.
//
// Reparto fijo en toda la página (y en el vídeo):
//   Otto  · el PT (ocho brazos: los apoyos)     Mateo · tutor de 3.º ESO
//   Lucía · profesora de Matemáticas             Nico  · alumno con NEE (ACIS)
//   Irene · altas capacidades                    Yago  · recién llegado
//   Dani  · compañero acompañante / PDC          Alba  · 1.º de Bachillerato
//
// Coordenadas: unidades de los personajes (un chaval mide ~700 a escala 1).
// Las escenas se ven a ~0,37-0,6, así que todo texto va a 44 o más. Lo que
// entra con el tiempo se calcula con el fotograma; el fotograma `quieto` (sin
// movimiento) es siempre el de la escena completa.
// ════════════════════════════════════════════════════════════════════════════

import type { ReactNode } from "react";
import Escena, { type Actor } from "./_personajes/Escena";
import { Aula, AtrilLupa, Auriculares, Bocadillo, Destello, Halo, Hoja, P, Pastilla, Pizarra, Pupitre, RelojArena, Rotulo, Semaforo, Tableta } from "./_estilo/kit";

export type L = "es" | "ca";
/** Texto en el idioma de la versión que se pinta. */
const tr = <T,>(l: L, es: T, ca: T): T => (l === "es" ? es : ca);

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0 → 1 entre los fotogramas t y t + d, frenando al llegar. */
const entra = (f: number, t: number, d = 10) => {
  const k = cl((f - t) / d);
  return 1 - Math.pow(1 - k, 3);
};
const flota = (f: number, fase: number, amp = 8) => Math.sin(f / 24 + fase) * amp;

/** Banderines de fiesta colgados de lado a lado (las escenas de grupo). */
function Banderines({ ancho, y, f }: { ancho: number; y: number; f: number }) {
  const cols = [P.magenta, P.amarillo, P.cian, P.verde, P.naranja, P.lila];
  const n = Math.floor(ancho / 110);
  return (
    <g>
      <path d={`M 20 ${y} Q ${ancho / 2} ${y + 70} ${ancho - 20} ${y}`} stroke="#6a45d8" strokeWidth={6} fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const x = 20 + t * (ancho - 40);
        const yy = y + 70 * 2 * t * (1 - t) + 2;
        const g = Math.sin(f / 14 + i) * 5;
        return <path key={`ban${i}`} d={`M ${x - 26} ${yy} L ${x + 26} ${yy} L ${x} ${yy + 58} Z`} fill={cols[i % cols.length]} transform={`rotate(${g} ${x} ${yy})`} />;
      })}
    </g>
  );
}

/** Marco común: la escena dentro de una tarjeta del mundo y su pie. */
function Marco({ children, pie }: { children: ReactNode; pie?: ReactNode }) {
  return (
    <figure className="da-figura">
      {children}
      {pie ? <figcaption>{pie}</figcaption> : null}
    </figure>
  );
}

// ── 1 · Portada: el equipo ──────────────────────────────────────────────────

export function EscenaEquipo({ l }: { l: L }) {
  const suelo = 720;
  const actores: Actor[] = [
    { id: "otto", x: 250, y: suelo, s: 0.78, base: { gesto: "saluda", habla: 1, expresion: "feliz" }, claves: [{ t: 75, p: { gesto: "explica" } }, { t: 150, p: { habla: 0, gesto: "reposo" } }] },
    { id: "mateo", x: 620, y: suelo, s: 0.8, base: { gesto: "reposo", miraX: -0.6 }, claves: [{ t: 160, p: { gesto: "pulgar", miraX: 0 } }] },
    { id: "lucia", x: 920, y: suelo, s: 0.8, base: { gesto: "reposo", miraX: -0.6 }, claves: [{ t: 175, p: { gesto: "saluda", miraX: 0 } }, { t: 215, p: { gesto: "reposo" } }] },
    { id: "nico", x: 1200, y: suelo, s: 0.84, base: { gesto: "reposo", miraX: -0.7, voltea: true }, claves: [{ t: 190, p: { expresion: "risa", salto: 18 }, curva: "rebote" }, { t: 205, p: { salto: 0 } }] },
    { id: "irene", x: 1440, y: suelo, s: 0.84, base: { gesto: "reposo", miraX: -0.7, voltea: true }, claves: [{ t: 200, p: { gesto: "celebra" } }, { t: 235, p: { gesto: "reposo" } }] },
  ];
  return (
    <Marco>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={920}
        duracion={300}
        quieto={260}
        maxAncho={1000}
        etiqueta={tr(l, "Otto, el PT, presenta al equipo: Mateo, el tutor; Lucía, profesora de Matemáticas; y el alumnado, Nico e Irene.", "Otto, el PT, presenta l'equip: Mateo, el tutor; Lucía, professora de Matemàtiques; i l'alumnat, Nico i Irene.")}
        actores={actores}
        fondo={(f) => (
          <>
            <Aula ancho={1640} alto={920} suelo={suelo} f={f} uid={`equipo-${l}`} ventana={false} semilla="equipo" />
            <Banderines ancho={1640} y={26} f={f} />
          </>
        )}
        frente={(f) => (
          <>
            <Bocadillo k={entra(f, 10, 10)} x={24} y={84} w={450} tam={44} lineas={tr(l, ["Nivel III y IV:", "qué, quién y cómo"], ["Nivell III i IV:", "què, qui i com"])} colaX={250} colaY={300} />
            <Rotulo x={250} y={suelo + 70} nombre="Otto" papel="PT" c={P.lila} />
            <Rotulo x={620} y={suelo + 70} nombre="Mateo" papel="tutor" c={P.cian} />
            <Rotulo x={920} y={suelo + 70} nombre="Lucía" papel={tr(l, "Matemáticas", "Matemàtiques")} c={P.verde} />
            <Rotulo x={1200} y={suelo + 70} nombre="Nico" papel={tr(l, "3.º ESO", "3r ESO")} c={P.amarillo} />
            <Rotulo x={1440} y={suelo + 70} nombre="Irene" papel={tr(l, "3.º ESO", "3r ESO")} c={P.rosa} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 2 · Adecuación personalizada: una unidad, tres alturas ──────────────────

export function EscenaTresNiveles({ l }: { l: L }) {
  const suelo = 830;
  const pz = { x: 440, y: 90, w: 820, h: 470 };
  const filas = [
    { t: 30, txt: tr(l, "Lo esencial", "L'essencial"), c: P.verde },
    { t: 70, txt: tr(l, "Lo de la unidad", "El de la unitat"), c: P.amarillo },
    { t: 110, txt: tr(l, "Para ir más allá", "Per a anar més enllà"), c: P.rosa },
  ];
  return (
    <Marco pie={tr(l, "Misma unidad didáctica, varios niveles de amplitud.", "Mateixa unitat didàctica, diversos nivells d'amplitud.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={940}
        duracion={300}
        quieto={250}
        maxAncho={900}
        etiqueta={tr(l, "Lucía explica en la pizarra una unidad en tres niveles: lo esencial, lo de la unidad y para ir más allá.", "Lucía explica a la pissarra una unitat en tres nivells: l'essencial, el de la unitat i per a anar més enllà.")}
        actores={[
          { id: "lucia", x: 250, y: suelo, s: 0.84, base: { gesto: "senala", habla: 1, miraX: 0.8 }, claves: [{ t: 150, p: { gesto: "explica", miraX: 0.2 } }, { t: 220, p: { habla: 0 } }] },
          { id: "nico", x: 1400, y: suelo - 10, s: 0.6, base: { voltea: true, miraY: -0.4 } },
          { id: "irene", x: 1540, y: suelo - 10, s: 0.6, base: { voltea: true, miraY: -0.4 }, claves: [{ t: 120, p: { expresion: "orgullo" } }] },
        ]}
        fondo={(f) => (
          <>
            <Aula ancho={1640} alto={940} suelo={suelo} f={f} uid={`niveles-${l}`} ventana={false} semilla="niveles" />
            <Pizarra x={pz.x} y={pz.y} w={pz.w} h={pz.h}>
              {filas.map((r, i) => {
                const k = entra(f, r.t, 12);
                const y = pz.y + 40 + i * 140;
                return (
                  <g key={`fila${i}`} opacity={k}>
                    <rect x={pz.x + 40} y={y} width={(pz.w - 80) * k} height={112} rx={20} fill={r.c} opacity={0.14} />
                    <rect x={pz.x + 40} y={y} width={(pz.w - 80) * k} height={112} rx={20} fill="none" stroke={r.c} strokeWidth={6} strokeDasharray="2 16" strokeLinecap="round" />
                    <circle cx={pz.x + 100} cy={y + 56} r={22} fill={r.c} />
                    <text x={pz.x + 150} y={y + 74} fontSize={56} fontWeight={600} fill={r.c} className="da-ft">
                      {r.txt}
                    </text>
                  </g>
                );
              })}
            </Pizarra>
          </>
        )}
        frente={() => <Pupitre x={1470} y={suelo - 250} w={330} />}
      />
    </Marco>
  );
}

// ── 3 · Accesibilidad con medios comunes: el examen accesible ───────────────

export function EscenaExamen({ l }: { l: L }) {
  const suelo = 830;
  return (
    <Marco pie={tr(l, "Cambia la forma, no lo que se evalúa.", "Canvia la forma, no el que s'avalua.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={940}
        duracion={300}
        quieto={250}
        maxAncho={760}
        etiqueta={tr(l, "Lucía entrega a Nico un examen con enunciados partidos, letra grande y más tiempo; Nico levanta el pulgar.", "Lucía dona a Nico un examen amb enunciats partits, lletra gran i més temps; Nico alça el polze.")}
        actores={[
          { id: "lucia", x: 220, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 120, p: { habla: 0, gesto: "reposo" } }] },
          { id: "nico", x: 1290, y: suelo, s: 0.8, base: { voltea: true, expresion: "duda", miraX: -0.5 }, claves: [{ t: 150, p: { expresion: "feliz", gesto: "pulgar" } }] },
        ]}
        fondo={(f) => <Aula ancho={1500} alto={940} suelo={suelo} f={f} uid={`examen-${l}`} ventana={false} semilla="examen" />}
        frente={(f) => (
          <>
            <Hoja
              x={430}
              y={100 + flota(f, 1, 4)}
              w={560}
              h={560}
              titulo={tr(l, "Examen · Tema 3", "Examen · Tema 3")}
              c={P.cian}
              k={entra(f, 20, 14)}
              giro={-2}
              lineas={tr(l, ["1a. Lee la tabla.", "1b. ¿Cuál es menor?", "2. Ordénalos.", "Pista: ← menor"], ["1a. Llig la taula.", "1b. Quina és menor?", "2. Ordena-les.", "Pista: ← menor"])}
            />
            <g opacity={entra(f, 70, 10)}>
              <RelojArena x={1080} y={500} s={0.9} f={f} />
              <Pastilla x={1080} y={650} texto={tr(l, "Más tiempo", "Més temps")} c={P.naranja} tam={46} />
            </g>
          </>
        )}
      />
    </Marco>
  );
}

// ── 4 · Refuerzo pedagógico: dos docentes en el aula ────────────────────────

export function EscenaRefuerzo({ l }: { l: L }) {
  const suelo = 950;
  return (
    <Marco pie={tr(l, "Docencia compartida: dos docentes, un mismo grupo.", "Docència compartida: dos docents, un mateix grup.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={1060}
        duracion={300}
        quieto={250}
        maxAncho={900}
        etiqueta={tr(l, "Lucía explica al grupo mientras Mateo, el segundo docente, trabaja junto a Nico y Dani dentro del aula.", "Lucía explica al grup mentre Mateo, el segon docent, treballa al costat de Nico i Dani dins de l'aula.")}
        actores={[
          { id: "lucia", x: 230, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 160, p: { habla: 0 } }] },
          { id: "dani", x: 800, y: suelo - 10, s: 0.66, base: { miraX: 0.6 } },
          { id: "nico", x: 1040, y: suelo - 10, s: 0.68, base: { miraX: 0.6, expresion: "piensa" }, claves: [{ t: 170, p: { expresion: "feliz" } }] },
          { id: "mateo", x: 1400, y: suelo, s: 0.84, base: { voltea: true, gesto: "explica", habla: 0, miraX: -0.6 }, claves: [{ t: 90, p: { habla: 1 } }, { t: 200, p: { habla: 0, gesto: "pulgar" } }] },
        ]}
        fondo={(f) => <Aula ancho={1640} alto={1060} suelo={suelo} f={f} uid={`refuerzo-${l}`} ventana={false} semilla="refuerzo" />}
        frente={(f) => (
          <>
            <Pupitre x={920} y={suelo - 250} w={520} />
            <Bocadillo k={entra(f, 15, 10)} x={30} y={20} w={600} lineas={tr(l, ["Todos: ejercicio 4"], ["Tots: exercici 4"])} colaX={240} colaY={230} acento={P.verde} />
            <Bocadillo k={entra(f, 95, 10)} x={1000} y={20} w={600} lineas={tr(l, ["¿Lo hacemos", "juntos?"], ["Ho fem", "junts?"])} colaX={1360} colaY={250} acento={P.cian} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 5 · Enriquecimiento curricular ──────────────────────────────────────────

export function EscenaReto({ l }: { l: L }) {
  const suelo = 830;
  return (
    <Marco pie={tr(l, "Más profundidad, no más ejercicios.", "Més profunditat, no més exercicis.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={940}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Irene recibe una tarjeta de reto: investigar y presentar al grupo, en lugar de hacer más ejercicios.", "Irene rep una targeta de repte: investigar i presentar-ho al grup, en lloc de fer més exercicis.")}
        actores={[
          { id: "irene", x: 280, y: suelo, s: 0.88, base: { expresion: "piensa", gesto: "piensa", miraX: 0.6 }, claves: [{ t: 150, p: { expresion: "risa", gesto: "celebra" } }, { t: 230, p: { gesto: "reposo", expresion: "orgullo" } }] },
        ]}
        fondo={(f) => <Aula ancho={1500} alto={940} suelo={suelo} f={f} uid={`reto-${l}`} ventana={false} semilla="reto" />}
        frente={(f) => {
          const luz = entra(f, 150, 8);
          return (
            <>
              <Hoja
                x={600}
                y={170 + flota(f, 2, 5)}
                w={840}
                h={540}
                titulo={tr(l, "Reto · Tema 3", "Repte · Tema 3")}
                c={P.rosa}
                k={entra(f, 25, 14)}
                giro={2}
                lineas={tr(l, ["¿Por qué −40 °C es igual", "en Celsius y Fahrenheit?", "1. Investiga la fórmula.", "2. Explícalo al grupo."], ["Per què −40 °C és igual", "en Celsius i Fahrenheit?", "1. Investiga la fórmula.", "2. Explica-ho al grup."])}
              />
              <g opacity={luz} transform={`translate(520 ${110 + flota(f, 4, 6)})`}>
                <Halo x={0} y={0} r={120} c={P.amarillo} />
                <circle cx={0} cy={0} r={48} fill={P.amarillo} />
                <rect x={-22} y={40} width={44} height={34} rx={10} fill={P.lila} />
                <circle cx={-16} cy={-16} r={12} fill="#fff" opacity={0.6} />
                <Destello x={70} y={-50} s={1.3} c={P.amarillo} />
                <Destello x={-74} y={-30} s={0.9} c={P.cian} />
              </g>
            </>
          );
        }}
      />
    </Marco>
  );
}

// ── 6 · Recién llegado: acogida y lengua ────────────────────────────────────

export function EscenaAcogida({ l }: { l: L }) {
  const suelo = 830;
  const palabras = [
    { t: 60, x: 760, y: 330, txt: "aula", c: P.amarillo },
    { t: 90, x: 880, y: 460, txt: tr(l, "patio", "pati"), c: P.cian },
    { t: 120, x: 720, y: 590, txt: "biblioteca", c: P.verde },
  ];
  return (
    <Marco pie={tr(l, "El grupo de referencia, primero; la lengua, también en todas las materias.", "El grup de referència, primer; la llengua, també en totes les matèries.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={940}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Dani, el compañero acompañante, saluda a Yago, que acaba de llegar, y le enseña el instituto con palabras clave.", "Dani, el company acompanyant, saluda Yago, que acaba d'arribar, i li ensenya l'institut amb paraules clau.")}
        actores={[
          { id: "dani", x: 260, y: suelo, s: 0.84, base: { gesto: "saluda", habla: 1, miraX: 0.7 }, claves: [{ t: 80, p: { gesto: "senala" } }, { t: 180, p: { habla: 0, gesto: "reposo" } }] },
          { id: "yago", x: 1260, y: suelo, s: 0.84, base: { voltea: true, expresion: "duda", miraX: -0.6 }, claves: [{ t: 160, p: { expresion: "feliz", gesto: "saluda" } }, { t: 220, p: { gesto: "reposo" } }] },
        ]}
        fondo={(f) => <Aula ancho={1500} alto={940} suelo={suelo} f={f} uid={`acogida-${l}`} ventana={false} semilla="acogida" />}
        frente={(f) => (
          <>
            <Bocadillo k={entra(f, 10, 10)} x={60} y={20} w={640} lineas={tr(l, ["¡Hola! Bon dia!"], ["Hola! Bon dia!"])} colaX={290} colaY={200} acento={P.verde} />
            {palabras.map((p, i) => {
              const k = entra(f, p.t, 10);
              return (
                <g key={`pal${i}`} opacity={k} transform={`translate(0 ${flota(f, i * 2, 7) + (1 - k) * 30})`}>
                  <Pastilla x={p.x} y={p.y} texto={p.txt} c={p.c} tam={54} />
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
  const suelo = 830;
  return (
    <Marco pie={tr(l, "Cinco minutos al día: Nico se valora y el tutor lo acompaña.", "Cinc minuts al dia: Nico es valora i el tutor l'acompanya.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={940}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Mateo, el tutor, revisa con Nico su autorregistro de semáforo; hoy Nico marca verde.", "Mateo, el tutor, revisa amb Nico el seu autoregistre de semàfor; hui Nico marca verd.")}
        actores={[
          { id: "mateo", x: 230, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 120, p: { habla: 0, gesto: "reposo" } }, { t: 200, p: { gesto: "pulgar" } }] },
          { id: "nico", x: 1290, y: suelo, s: 0.82, base: { voltea: true, expresion: "piensa", miraX: -0.6 }, claves: [{ t: 150, p: { expresion: "risa", gesto: "celebra" } }, { t: 220, p: { gesto: "reposo", expresion: "feliz" } }] },
        ]}
        fondo={(f) => <Aula ancho={1500} alto={940} suelo={suelo} f={f} uid={`semaforo-${l}`} ventana={false} semilla="semaforo" />}
        frente={(f) => (
          <>
            <Bocadillo k={entra(f, 10, 10)} x={30} y={20} w={620} lineas={tr(l, ["¿Cómo ha ido hoy?"], ["Com ha anat hui?"])} colaX={250} colaY={190} acento={P.cian} />
            <Semaforo x={640} y={240} s={0.95} activa={f >= 140 ? 2 : 1} textos={tr<[string, string, string]>(l, ["Me cuesta", "Regular", "Bien"], ["Em costa", "Regular", "Bé"])} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 8 · ACIS: mismo tema, otro peldaño ──────────────────────────────────────

export function EscenaACIS({ l }: { l: L }) {
  const suelo = 830;
  return (
    <Marco pie={tr(l, "La ACIS sale de la unidad del grupo: mismo contexto, otro referente.", "L'ACIS ix de la unitat del grup: mateix context, un altre referent.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={940}
        duracion={300}
        quieto={260}
        maxAncho={900}
        etiqueta={tr(l, "Lucía enseña dos fichas del mismo tema, temperaturas: la del grupo de 3.º ESO y la de Nico con referente de 5.º de Primaria.", "Lucía mostra dues fitxes del mateix tema, temperatures: la del grup de 3r d'ESO i la de Nico amb referent de 5é de Primària.")}
        actores={[
          { id: "lucia", x: 210, y: suelo, s: 0.84, base: { gesto: "senala", habla: 1, miraX: 0.8 }, claves: [{ t: 150, p: { gesto: "explica" } }, { t: 220, p: { habla: 0 } }] },
          { id: "nico", x: 1470, y: suelo, s: 0.82, base: { voltea: true, miraX: -0.6, expresion: "piensa" }, claves: [{ t: 170, p: { expresion: "feliz", gesto: "pulgar" } }] },
        ]}
        fondo={(f) => <Aula ancho={1640} alto={940} suelo={suelo} f={f} uid={`acis-${l}`} ventana={false} semilla="acis" />}
        frente={(f) => (
          <>
            <Hoja x={430} y={50 + flota(f, 1, 4)} w={800} h={340} titulo={tr(l, "Grupo · 3.º ESO", "Grup · 3r ESO")} c={P.cian} k={entra(f, 20, 14)} giro={-1.5} lineas={tr(l, ["Temperaturas: enteros", "y operaciones combinadas"], ["Temperatures: enters", "i operacions combinades"])} />
            <Hoja x={470} y={440 + flota(f, 3, 4)} w={800} h={340} titulo={tr(l, "Nico · ACIS (5.º Prim.)", "Nico · ACIS (5é Prim.)")} c={P.amarillo} k={entra(f, 70, 14)} giro={1.5} lineas={tr(l, ["Temperaturas: ordenar", "y sumar con el termómetro"], ["Temperatures: ordenar", "i sumar amb el termòmetre"])} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 9 · Medios específicos o singulares: los brazos de Otto ─────────────────

export function EscenaMedios({ l }: { l: L }) {
  const suelo = 830;
  const cosas = [
    { t: 30, x: 260, y: 330, n: "tableta", txt: tr(l, "Comunicador", "Comunicador"), c: P.amarillo },
    { t: 70, x: 1230, y: 220, n: "cascos", txt: tr(l, "Emisora FM", "Emissora FM"), c: P.magenta },
    { t: 110, x: 1230, y: 660, n: "atril", txt: tr(l, "Atril y lupa", "Faristol i lupa"), c: P.cian },
  ];
  return (
    <Marco pie={tr(l, "Medios singulares: los propone el informe y los organiza el PAP.", "Mitjans singulars: els proposa l'informe i els organitza el PAP.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={940}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Otto, el PT, rodeado de medios específicos: un comunicador con pictogramas, una emisora FM y un atril con lupa.", "Otto, el PT, envoltat de mitjans específics: un comunicador amb pictogrames, una emissora FM i un faristol amb lupa.")}
        actores={[{ id: "otto", x: 740, y: suelo, s: 0.88, base: { gesto: "explica", habla: 1 }, claves: [{ t: 160, p: { habla: 0, gesto: "celebra" } }, { t: 230, p: { gesto: "reposo" } }] }]}
        fondo={(f) => <Aula ancho={1500} alto={940} suelo={suelo} f={f} uid={`medios-${l}`} ventana={false} semilla="medios" />}
        frente={(f) =>
          cosas.map((c, i) => {
            const k = entra(f, c.t, 10);
            const dy = flota(f, i * 2.1, 8) + (1 - k) * 30;
            return (
              <g key={`cosa${i}`} opacity={k} transform={`translate(0 ${dy})`}>
                {c.n === "tableta" ? <Tableta x={c.x} y={c.y - 60} s={1.6} f={f} /> : null}
                {c.n === "cascos" ? <Auriculares x={c.x - 30} y={c.y - 40} s={1.3} f={f} /> : null}
                {c.n === "atril" ? <AtrilLupa x={c.x - 20} y={c.y - 60} s={1.25} f={f} /> : null}
                <Pastilla x={c.x} y={c.y + 150} texto={c.txt} c={c.c} tam={46} />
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
  const suelo = 830;
  return (
    <Marco pie={tr(l, "El apoyo de PT, preferentemente dentro del grupo.", "El suport de PT, preferentment dins del grup.")}>
      <Escena
        sufijo={l}
        ancho={1640}
        alto={940}
        duracion={300}
        quieto={260}
        maxAncho={900}
        etiqueta={tr(l, "Lucía explica al grupo y Otto, el PT, apoya a Nico en su mesa, en la misma clase.", "Lucía explica al grup i Otto, el PT, dona suport a Nico a la seua taula, en la mateixa classe.")}
        actores={[
          { id: "lucia", x: 220, y: suelo, s: 0.84, base: { gesto: "explica", habla: 1, miraX: 0.6 }, claves: [{ t: 140, p: { habla: 0 } }] },
          { id: "nico", x: 930, y: suelo - 10, s: 0.74, base: { miraX: 0.6, expresion: "duda" }, claves: [{ t: 170, p: { expresion: "feliz" } }] },
          { id: "otto", x: 1360, y: suelo, s: 0.72, base: { voltea: true, gesto: "explica", habla: 0 }, claves: [{ t: 80, p: { habla: 1 } }, { t: 190, p: { habla: 0, gesto: "celebra" } }, { t: 240, p: { gesto: "reposo" } }] },
        ]}
        fondo={(f) => <Aula ancho={1640} alto={940} suelo={suelo} f={f} uid={`apoyo-${l}`} ventana={false} semilla="apoyo" />}
        frente={(f) => (
          <>
            <Pupitre x={930} y={suelo - 250} w={360} />
            <Bocadillo k={entra(f, 10, 10)} x={20} y={20} w={580} lineas={tr(l, ["Ejercicio 4, todos"], ["Exercici 4, tots"])} colaX={230} colaY={230} acento={P.verde} />
            <Bocadillo k={entra(f, 85, 10)} x={960} y={20} w={660} lineas={tr(l, ["Tu ejercicio 4,", "con el termómetro"], ["El teu exercici 4,", "amb el termòmetre"])} colaX={1320} colaY={380} acento={P.lila} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 11 · Bachillerato: exención de calificación ─────────────────────────────

export function EscenaBachillerato({ l }: { l: L }) {
  const suelo = 830;
  return (
    <Marco pie={tr(l, "Exento de calificación no es exento de clase.", "Exempt de qualificació no és exempt de classe.")}>
      <Escena
        sufijo={l}
        ancho={1500}
        alto={940}
        duracion={300}
        quieto={260}
        maxAncho={760}
        etiqueta={tr(l, "Alba, de 1.º de Bachillerato, pregunta si sigue viniendo a clase; Mateo le responde que sí, con adaptaciones.", "Alba, de 1r de Batxillerat, pregunta si continua venint a classe; Mateo li respon que sí, amb adaptacions.")}
        actores={[
          { id: "alba", x: 300, y: suelo, s: 0.84, base: { gesto: "encoge", habla: 1, expresion: "duda", miraX: 0.6 }, claves: [{ t: 90, p: { habla: 0, gesto: "reposo" } }, { t: 180, p: { expresion: "feliz" } }] },
          { id: "mateo", x: 1220, y: suelo, s: 0.82, base: { voltea: true, gesto: "reposo", miraX: -0.6 }, claves: [{ t: 95, p: { habla: 1, gesto: "explica" } }, { t: 190, p: { habla: 0, gesto: "pulgar" } }] },
        ]}
        fondo={(f) => <Aula ancho={1500} alto={940} suelo={suelo} f={f} uid={`bach-${l}`} semilla="bach" />}
        frente={(f) => (
          <>
            <Bocadillo k={entra(f, 10, 10)} x={20} y={20} w={680} lineas={tr(l, ["¿Y sigo viniendo", "a clase?"], ["I continue venint", "a classe?"])} colaX={330} colaY={210} acento={P.rosa} />
            <Bocadillo k={entra(f, 100, 10)} x={760} y={430} w={640} lineas={tr(l, ["Sí, y con", "adaptaciones"], ["Sí, i amb", "adaptacions"])} colaX={1150} colaY={330} acento={P.cian} />
          </>
        )}
      />
    </Marco>
  );
}

// ── 12 · Cierre: todo el equipo ─────────────────────────────────────────────

export function EscenaCierre({ l }: { l: L }) {
  const suelo = 800;
  const todos: Actor[] = [
    { id: "lucia", x: 170, y: suelo, s: 0.7 },
    { id: "mateo", x: 410, y: suelo, s: 0.7 },
    { id: "nico", x: 630, y: suelo, s: 0.72 },
    { id: "otto", x: 880, y: suelo, s: 0.62, base: { habla: 1 }, claves: [{ t: 110, p: { habla: 0 } }] },
    { id: "irene", x: 1120, y: suelo, s: 0.72 },
    { id: "yago", x: 1330, y: suelo, s: 0.72 },
    { id: "dani", x: 1540, y: suelo, s: 0.7 },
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
        ancho={1720}
        alto={880}
        duracion={300}
        quieto={170}
        maxAncho={1060}
        etiqueta={tr(l, "Todo el equipo celebra: la medida se decide en equipo y se vive en el aula.", "Tot l'equip ho celebra: la mesura es decideix en equip i es viu a l'aula.")}
        actores={actores}
        fondo={(f) => (
          <>
            <Aula ancho={1720} alto={880} suelo={suelo} f={f} uid={`cierre-${l}`} ventana={false} semilla="cierre" />
            <Banderines ancho={1720} y={20} f={f} />
          </>
        )}
        frente={(f) => (
          <>
            <Bocadillo k={entra(f, 10, 10)} x={440} y={60} w={860} lineas={tr(l, ["Se decide en equipo,", "se vive en el aula"], ["Es decideix en equip,", "es viu a l'aula"])} colaX={880} colaY={400} acento={P.lila} tam={52} />
            {f >= 120
              ? [0, 1, 2, 3, 4, 5].map((i) => (
                  <Destello key={`fiesta${i}`} x={180 + i * 280} y={360 + Math.sin(f / 6 + i) * 30} s={1.2} c={[P.amarillo, P.cian, P.rosa][i % 3]} o={0.5 + 0.5 * Math.abs(Math.sin(f / 5 + i))} />
                ))
              : null}
          </>
        )}
      />
    </Marco>
  );
}
