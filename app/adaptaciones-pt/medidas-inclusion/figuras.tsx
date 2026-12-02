import type { ReactNode } from "react";
import { an, BotonRepetir } from "@/app/programacion-ia/_video/svg";
import { Destello, Estrellas, Halo, Losa, Nodo, P, Pastilla, Puntos, oscuro, tinte } from "./_estilo/kit";
import type { L } from "./escenas";

// ════════════════════════════════════════════════════════════════════════════
// Figuras de la guía, en el mundo de los personajes (kit de _estilo/kit.tsx):
// losas con canto y brillo, nodos que brillan, líneas de puntos gordos y
// píldoras de neón sobre índigo. Se pintan 1:1 (texto ≥ 16) y cada pieza entra
// cuando la nombra la voz: `an(tipo, segundos)` sobre el motor común
// (Animaciones.tsx + @keyframes an-* de globals.css). El estado final es el
// dibujo completo. Tonos fijos en toda la página: nivel III = amarillo, IV = lila.
// ════════════════════════════════════════════════════════════════════════════

const tr = <T,>(l: L, es: T, ca: T): T => (l === "es" ? es : ca);

/** Marco común: tarjeta del mundo, el <svg> a escala 1:1 y su botón de repetir. */
function Lamina({ ancho, alto, etiqueta, semilla, children }: { ancho: number; alto: number; etiqueta: string; semilla: string; children: ReactNode }) {
  return (
    <figure className="da-figura" data-anim="">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label={etiqueta} className="mx-auto block" style={{ maxWidth: ancho, minWidth: ancho }}>
          <Estrellas ancho={ancho} alto={alto} n={22} semilla={semilla} />
          {children}
        </svg>
      </div>
      <p className="da-desliza">Desliza el dibujo de lado para verlo entero</p>
      <div className="mt-2 flex justify-end">
        <BotonRepetir />
      </div>
    </figure>
  );
}

/** Losa oscura tintada con título de color y líneas claras (las «cajas» de las figuras). */
function Placa({
  x,
  y,
  w,
  h,
  c,
  titulo,
  lineas = [],
  centro = true,
  tamT = 20,
  cuando,
  tipo = "aparece",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  c: string;
  titulo: string;
  lineas?: string[];
  centro?: boolean;
  tamT?: number;
  cuando?: number;
  tipo?: "aparece" | "surge";
}) {
  const tx = centro ? x + w / 2 : x + 20;
  const ancla = centro ? "middle" : "start";
  return (
    <g {...an(tipo, cuando)}>
      <Losa x={x} y={y} w={w} h={h} c={tinte(c, 0.3)} canto={6} r={18} caja>
        <text x={tx} y={y + 32} textAnchor={ancla} fontSize={tamT} fontWeight={600} fill={c} className="da-ft">
          {titulo}
        </text>
        {lineas.map((l, i) => (
          <text key={`${titulo}-${i}`} x={tx} y={y + 58 + i * 23} textAnchor={ancla} fontSize={16} fontWeight={700} fill={P.texto}>
            {l}
          </text>
        ))}
      </Losa>
    </g>
  );
}

// ── Los cuatro niveles: escalera de losas ───────────────────────────────────
// Peldaños de 245 de ancho cada 262 desde x 10, que suben 65: I 270-370 ·
// II 205 · III 140 · IV 75. Pie a 414.
export function FiguraNiveles({ l }: { l: L }) {
  const p: { t: string; l: [string, string]; c: string }[] = [
    { t: tr(l, "I · Centro", "I · Centre"), l: tr<[string, string]>(l, ["Todo el centro", "y la comunidad"], ["Tot el centre", "i la comunitat"]), c: P.cielo },
    { t: tr(l, "II · Grupo-clase", "II · Grup-classe"), l: tr<[string, string]>(l, ["Todo el grupo", "(DUA, cooperativo)"], ["Tot el grup", "(DUA, cooperatiu)"]), c: P.verde },
    { t: tr(l, "III · Diferenciada", "III · Diferenciada"), l: tr<[string, string]>(l, ["Alumno o grupo que", "necesita algo más"], ["Alumne o grup que", "en necessita més"]), c: P.amarillo },
    { t: tr(l, "IV · Extraordinaria", "IV · Extraordinària"), l: tr<[string, string]>(l, ["Apoyos y medios", "especializados"], ["Suports i mitjans", "especialitzats"]), c: P.lila },
  ];
  return (
    <Lamina
      ancho={1050}
      alto={430}
      semilla={`niveles-${l}`}
      etiqueta={tr(l, "Escalera de los cuatro niveles de respuesta: I centro, II grupo-clase, III respuesta diferenciada y IV extraordinaria con apoyos especializados.", "Escala dels quatre nivells de resposta: I centre, II grup-classe, III resposta diferenciada i IV extraordinària amb suports especialitzats.")}
    >
      <ellipse cx={525} cy={384} rx={520} ry={22} fill={P.violeta} opacity={0.25} />
      {p.map((x, i) => {
        const y = 270 - i * 65;
        const x0 = 10 + i * 262;
        const destacado = i >= 2;
        return (
          <g key={x.t} {...an("surge", 0.2 + i * 0.55)}>
            {destacado ? <Halo x={x0 + 122} y={y + 40} r={170} c={x.c} fuerza={0.8} /> : null}
            <Losa x={x0} y={y} w={245} h={370 - y} c={x.c} canto={9} r={22} caja>
              <text x={x0 + 122} y={y + 36} textAnchor="middle" fontSize={20} fontWeight={600} fill={P.tinta} className="da-ft">
                {x.t}
              </text>
              {x.l.map((t, k) => (
                <text key={`${x.t}-${k}`} x={x0 + 122} y={y + 62 + k * 22} textAnchor="middle" fontSize={16} fontWeight={800} fill={P.tinta} opacity={0.82}>
                  {t}
                </text>
              ))}
            </Losa>
          </g>
        );
      })}
      <g {...an("surge", 3.1)}>
        <Destello x={1010} y={52} s={1.1} c={P.amarillo} />
        <Destello x={790} y={110} s={0.7} c={P.cian} />
      </g>
      <text x={525} y={418} textAnchor="middle" fontSize={18} fontWeight={800} fill={P.suave} {...an("funde", 3.4)}>
        {tr(l, "Se suman: quien recibe nivel IV sigue recibiendo los niveles I, II y III.", "Se sumen: qui rep nivell IV continua rebent els nivells I, II i III.")}
      </text>
    </Lamina>
  );
}

// ── El circuito, de la detección a la revisión ──────────────────────────────
// Serpiente de 8 placas de 220 × 100: fila 1 (y 40) de izquierda a derecha en
// x 10/280/550/820; fila 2 (y 250) de derecha a izquierda. Puntos entre placas.
export function FiguraCircuito({ l }: { l: L }) {
  const cajas: { t: string; l: [string, string]; c: string }[] = [
    { t: "Detectar", l: tr<[string, string]>(l, ["Barreras en el aula", "Equipo docente"], ["Barreres a l'aula", "Equip docent"]), c: P.cielo },
    { t: tr(l, "Niveles I y II", "Nivells I i II"), l: tr<[string, string]>(l, ["Aplicar y anotar", "qué se ha probado"], ["Aplicar i anotar", "què s'ha provat"]), c: P.verde },
    { t: tr(l, "Solicitar", "Sol·licitar"), l: tr<[string, string]>(l, ["La tutora o el tutor", "pide la evaluación"], ["La tutora o el tutor", "demana l'avaluació"]), c: P.cian },
    { t: tr(l, "Evaluar", "Avaluar"), l: tr<[string, string]>(l, ["Orientación: informe", "sociopsicopedagógico"], ["Orientació: informe", "sociopsicopedagògic"]), c: P.amarillo },
    { t: tr(l, "Autorizar", "Autoritzar"), l: tr<[string, string]>(l, ["La dirección", "(o la territorial)"], ["La direcció", "(o la territorial)"]), c: P.naranja },
    { t: tr(l, "Plan (PAP)", "Pla (PAP)"), l: tr<[string, string]>(l, ["Equipo docente,", "PT, AL y familia"], ["Equip docent,", "PT, AL i família"]), c: P.lila },
    { t: "Aplicar", l: tr<[string, string]>(l, ["En el aula, con", "los apoyos del PAP"], ["A l'aula, amb", "els suports del PAP"]), c: P.rosa },
    { t: "Revisar", l: tr<[string, string]>(l, ["Cada trimestre,", "en la evaluación"], ["Cada trimestre,", "en l'avaluació"]), c: P.magenta },
  ];
  const pos = (i: number) => (i < 4 ? { x: 10 + i * 270, y: 40 } : { x: 820 - (i - 4) * 270, y: 250 });
  const paso = 0.42;
  return (
    <Lamina
      ancho={1050}
      alto={410}
      semilla={`circuito-${l}`}
      etiqueta={tr(l, "Circuito de una medida de nivel III extraordinaria o de nivel IV: detectar, niveles I y II, solicitar, evaluar, autorizar, PAP, aplicar y revisar cada trimestre.", "Circuit d'una mesura de nivell III extraordinària o de nivell IV: detectar, nivells I i II, sol·licitar, avaluar, autoritzar, PAP, aplicar i revisar cada trimestre.")}
    >
      {/* los puntos van debajo de las placas */}
      {[0, 1, 2].map((i) => (
        <Puntos key={`a${i}`} d={`M ${230 + i * 270 + 8} 90 L ${280 + i * 270 - 8} 90`} c={P.amarillo} paso={14} an={an("funde", 0.35 + i * paso, 0.3)} />
      ))}
      <Puntos d="M 930 150 L 930 244" c={P.amarillo} paso={14} an={an("funde", 0.35 + 3 * paso, 0.3)} />
      {[0, 1, 2].map((i) => (
        <Puntos key={`b${i}`} d={`M ${820 - i * 270 - 8} 300 L ${770 - i * 270 + 8} 300`} c={P.amarillo} paso={14} an={an("funde", 0.35 + (4 + i) * paso, 0.3)} />
      ))}
      <Puntos d="M 120 244 C 120 200, 120 190, 120 152" c={P.magenta} paso={14} an={an("funde", 3.7, 0.4)} />
      {cajas.map((c, i) => {
        const { x, y } = pos(i);
        return <Placa key={c.t} x={x} y={y} w={220} h={100} c={c.c} titulo={c.t} lineas={c.l} cuando={0.2 + i * paso} />;
      })}
      {cajas.map((c, i) => {
        const { x, y } = pos(i);
        return (
          <g key={`n${c.t}`} {...an("surge", 0.25 + i * paso)}>
            <Nodo cx={x + 12} cy={y + 4} r={16} c={c.c} n={i + 1} tam={17} />
          </g>
        );
      })}
      <g {...an("surge", 3.8)}>
        <Pastilla x={150} y={198} texto={tr(l, "¿No basta? Se vuelve a mirar", "No és prou? Es torna a mirar")} c={P.magenta} tam={16} ancla="izq" />
      </g>
      <text x={525} y={398} textAnchor="middle" fontSize={17} fontWeight={800} fill={P.suave} {...an("funde", 4.1)}>
        {tr(l, "Las medidas ordinarias (III) las decide el equipo docente; aquí van las que piden informe.", "Les mesures ordinàries (III) les decideix l'equip docent; ací van les que demanen informe.")}
      </text>
    </Lamina>
  );
}

// ── ACIS: el desfase de dos cursos ──────────────────────────────────────────
// Filas cada 56 desde y 70; rótulos a la izquierda (x 24) y barras desde x 250.
export function FiguraDesfase({ l }: { l: L }) {
  const filas = [
    { t: tr(l, "3.º ESO (su curso)", "3r ESO (el seu curs)"), w: 600, c: P.cian },
    { t: tr(l, "2.º ESO", "2n ESO"), w: 500, c: "#6a5aa8" },
    { t: tr(l, "1.º ESO", "1r ESO"), w: 400, c: "#6a5aa8" },
    { t: tr(l, "6.º Primaria", "6é Primària"), w: 300, c: "#6a5aa8" },
    { t: tr(l, "5.º Primaria", "5é Primària"), w: 200, c: P.amarillo },
  ];
  return (
    <Lamina
      ancho={1000}
      alto={390}
      semilla={`desfase-${l}`}
      etiqueta={tr(l, "El desarrollo competencial de Nico está en 5.º de Primaria y su curso es 3.º de ESO: un desfase de dos o más cursos, condición de la ACIS.", "El desenvolupament competencial de Nico està en 5é de Primària i el seu curs és 3r d'ESO: un desfasament de dos o més cursos, condició de l'ACIS.")}
    >
      <text x={24} y={38} fontSize={20} fontWeight={600} fill={P.texto} className="da-ft">
        {tr(l, "Nivel de competencia en Matemáticas", "Nivell de competència en Matemàtiques")}
      </text>
      {filas.map((f, i) => {
        const y = 66 + i * 56;
        const viva = f.c !== "#6a5aa8";
        return (
          <g key={f.t}>
            <text x={24} y={y + 21} fontSize={17} fontWeight={800} fill={viva ? f.c : P.suave} {...an("funde", 0.2 + i * 0.25)}>
              {f.t}
            </text>
            <rect x={250} y={y + 4} width={620} height={30} rx={15} fill="#0d0830" />
            <g {...an("barra", 0.25 + i * 0.25, 0.8)}>
              <rect x={250} y={y + 8} width={f.w} height={30} rx={15} fill={oscuro(f.c, 0.5)} />
              <rect x={250} y={y} width={f.w} height={30} rx={15} fill={f.c} />
              <rect x={262} y={y + 6} width={Math.max(20, f.w * 0.35)} height={6} rx={3} fill="#fff" opacity={0.35} />
            </g>
          </g>
        );
      })}
      <g {...an("surge", 1.8)}>
        <Pastilla x={470} y={299} texto={tr(l, "← Nico, hoy", "← Nico, hui")} c={P.amarillo} tam={17} ancla="izq" />
      </g>
      <g {...an("surge", 2.3)}>
        <Puntos d="M 905 84 L 905 302" c={P.magenta} paso={12} grosor={6} />
        <Pastilla x={905} y={193} texto={tr(l, "≥ 2 cursos", "≥ 2 cursos")} c={P.magenta} tam={17} />
      </g>
      <text x={500} y={378} textAnchor="middle" fontSize={17} fontWeight={800} fill={P.suave} {...an("funde", 2.7)}>
        {tr(l, "NEE + desfase de dos o más cursos + informe → la dirección puede autorizar la ACIS.", "NEE + desfasament de dos o més cursos + informe → la direcció pot autoritzar l'ACIS.")}
      </text>
    </Lamina>
  );
}

// ── Programas grupales: dónde está el alumnado del PDC ──────────────────────
// Dos zonas apiladas (cabe en media columna): 500 × 440.
export function FiguraPDC({ l }: { l: L }) {
  const zona = (y: number, c: string, rotulo: string, cuando: number) => (
    <g {...an("funde", cuando, 0.5)}>
      <rect x={10} y={y} width={480} height={200} rx={26} fill={tinte(c, 0.16)} />
      <rect x={10} y={y} width={480} height={200} rx={26} fill="none" stroke={c} strokeOpacity={0.5} strokeWidth={3} strokeDasharray="1 12" strokeLinecap="round" />
      <Pastilla x={34} y={y + 26} texto={rotulo} c={c} tam={16} ancla="izq" halo={false} />
    </g>
  );
  return (
    <Lamina
      ancho={500}
      alto={440}
      semilla={`pdc-${l}`}
      etiqueta={tr(l, "El alumnado del Programa de Diversificación Curricular cursa los ámbitos en un grupo reducido y el resto de materias con su grupo de referencia.", "L'alumnat del Programa de Diversificació Curricular cursa els àmbits en un grup reduït i la resta de matèries amb el seu grup de referència.")}
    >
      {zona(10, P.cian, tr(l, "Con su grupo de referencia", "Amb el seu grup de referència"), 0.2)}
      <Placa x={30} y={56} w={440} h={64} c={P.cian} titulo={tr(l, "Resto de materias", "Resta de matèries")} lineas={tr(l, ["Educación Física, optativas…"], ["Educació Física, optatives…"])} cuando={0.5} tamT={19} />
      <Placa x={30} y={132} w={440} h={64} c={P.cian} titulo={tr(l, "Tutoría", "Tutoria")} lineas={tr(l, ["Su tutor o tutora de siempre"], ["El seu tutor o tutora de sempre"])} cuando={0.8} tamT={19} />
      {zona(225, P.amarillo, tr(l, "En grupo reducido (PDC)", "En grup reduït (PDC)"), 1.2)}
      <Placa x={30} y={271} w={440} h={64} c={P.amarillo} titulo={tr(l, "Ámbito lingüístico y social", "Àmbit lingüístic i social")} lineas={tr(l, ["Lengua, Geografía e Historia…"], ["Llengua, Geografia i Història…"])} cuando={1.5} tamT={19} />
      <Placa x={30} y={347} w={440} h={64} c={P.amarillo} titulo={tr(l, "Ámbito científico-tecnológico", "Àmbit cientificotecnològic")} lineas={tr(l, ["Matemáticas, Ciencias…"], ["Matemàtiques, Ciències…"])} cuando={1.8} tamT={19} />
    </Lamina>
  );
}

// ── Seis maneras de compartir el aula (Friend y Cook) ───────────────────────
// Celdas de 335 × 200 en 3 × 2 desde (10, 10), separadas 15. Alumnado: caritas
// de colores; docentes: caritas grandes A (cian, la docente) y B (lila, el PT).
type Punto = [number, number];
const CELDA = { w: 335, h: 200 };
const CARAS = [P.amarillo, P.rosa, P.verde, P.naranja, P.cielo, "#ffb3d9"];

function Carita({ x, y, r, c, letra }: { x: number; y: number; r: number; c: string; letra?: string }) {
  return (
    <g>
      <circle cx={x} cy={y + r * 0.2} r={r} fill={oscuro(c, 0.5)} />
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x - r * 0.33} cy={y - r * 0.12} r={r * 0.15} fill={P.tinta} />
      <circle cx={x + r * 0.33} cy={y - r * 0.12} r={r * 0.15} fill={P.tinta} />
      <path d={`M ${x - r * 0.3} ${y + r * 0.28} Q ${x} ${y + r * 0.52} ${x + r * 0.3} ${y + r * 0.28}`} stroke={P.tinta} strokeWidth={Math.max(1.6, r * 0.12)} fill="none" strokeLinecap="round" />
      {letra ? (
        <g>
          <circle cx={x + r * 0.85} cy={y - r * 0.85} r={11} fill={P.tinta} />
          <text x={x + r * 0.85} y={y - r * 0.85 + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={c} className="da-ft">
            {letra}
          </text>
        </g>
      ) : null}
    </g>
  );
}

function Modelo({
  i,
  titulo,
  linea: lin,
  a,
  b,
  alumnos,
  marcos = [],
  ruta,
}: {
  i: number;
  titulo: string;
  linea: string;
  a: Punto;
  b: Punto;
  alumnos: Punto[];
  marcos?: { x: number; y: number; w: number; h: number }[];
  ruta?: string;
}) {
  const ox = 10 + (i % 3) * (CELDA.w + 15);
  const oy = 10 + Math.floor(i / 3) * (CELDA.h + 15);
  const cuando = 0.2 + i * 0.5;
  return (
    <g>
      <g {...an("aparece", cuando - 0.1)}>
        <Losa x={ox} y={oy} w={CELDA.w} h={CELDA.h} c="#2b1470" canto={6} r={20} caja>
          <text x={ox + 16} y={oy + 30} fontSize={19} fontWeight={600} fill="#fff" className="da-ft">
            {titulo}
          </text>
          <text x={ox + 16} y={oy + 53} fontSize={16} fontWeight={700} fill={P.suave}>
            {lin}
          </text>
        </Losa>
      </g>
      <g {...an("surge", cuando + 0.15)}>
        <g transform={`translate(${ox} ${oy})`}>
          {marcos.map((m, k) => (
            <rect key={`m${k}`} x={m.x} y={m.y} width={m.w} height={m.h} rx={14} fill="#fff" fillOpacity={0.05} stroke={P.lila} strokeOpacity={0.6} strokeWidth={3} strokeDasharray="1 9" strokeLinecap="round" />
          ))}
          {ruta ? <Puntos d={ruta} c={P.lila} grosor={5} paso={11} /> : null}
          {alumnos.map(([x, y], k) => (
            <Carita key={`al${k}`} x={x} y={y} r={10} c={CARAS[(k * 7 + i) % CARAS.length]} />
          ))}
        </g>
        <Carita x={ox + a[0]} y={oy + a[1]} r={17} c={P.cian} letra="A" />
        <Carita x={ox + b[0]} y={oy + b[1]} r={17} c={P.lila} letra="B" />
      </g>
    </g>
  );
}

const rejilla = (x0: number, y0: number, cols: number, filas: number, dx = 34, dy = 28): Punto[] =>
  Array.from({ length: cols * filas }, (_, k) => [x0 + (k % cols) * dx, y0 + Math.floor(k / cols) * dy]);

export function FiguraDocenciaCompartida({ l }: { l: L }) {
  return (
    <Lamina
      ancho={1050}
      alto={432}
      semilla={`coens-${l}`}
      etiqueta={tr(l, "Seis maneras de compartir el aula entre la docente de la materia (A) y el PT (B): uno enseña y otro observa, uno enseña y otro apoya, estaciones, enseñanza paralela, enseñanza alternativa y enseñanza en equipo.", "Sis maneres de compartir l'aula entre la docent de la matèria (A) i el PT (B): un ensenya i l'altre observa, un ensenya i l'altre ajuda, estacions, ensenyament paral·lel, ensenyament alternatiu i ensenyament en equip.")}
    >
      <Modelo i={0} titulo={tr(l, "Uno enseña, otro observa", "Un ensenya, l'altre observa")} linea={tr(l, "B recoge datos para el PAP", "B arreplega dades per al PAP")} a={[160, 88]} b={[296, 150]} alumnos={rejilla(80, 124, 6, 3)} />
      <Modelo i={1} titulo={tr(l, "Uno enseña, otro apoya", "Un ensenya, l'altre ajuda")} linea={tr(l, "B pasa por las mesas", "B passa per les taules")} a={[170, 88]} b={[46, 150]} alumnos={rejilla(96, 124, 6, 3)} ruta="M 62 176 C 120 196, 260 196, 300 150" />
      <Modelo
        i={2}
        titulo={tr(l, "Estaciones", "Estacions")}
        linea={tr(l, "Rotan por tres rincones", "Roten per tres racons")}
        a={[78, 100]}
        b={[180, 100]}
        alumnos={[...rejilla(62, 140, 2, 2, 32, 26), ...rejilla(164, 140, 2, 2, 32, 26), ...rejilla(266, 140, 2, 2, 32, 26)]}
        marcos={[{ x: 40, y: 76, w: 90, h: 112 }, { x: 142, y: 76, w: 90, h: 112 }, { x: 244, y: 76, w: 80, h: 112 }]}
      />
      <Modelo
        i={3}
        titulo={tr(l, "Paralela", "Paral·lela")}
        linea={tr(l, "Medio grupo cada uno", "Mig grup cadascun")}
        a={[96, 90]}
        b={[252, 90]}
        alumnos={[...rejilla(46, 126, 4, 2), ...rejilla(202, 126, 4, 2)]}
        marcos={[{ x: 26, y: 68, w: 146, h: 122 }, { x: 182, y: 68, w: 146, h: 122 }]}
      />
      <Modelo
        i={4}
        titulo="Alternativa"
        linea={tr(l, "B, con un grupo pequeño", "B, amb un grup xicotet")}
        a={[116, 88]}
        b={[284, 100]}
        alumnos={[...rejilla(40, 128, 5, 3, 34, 26), [266, 146], [300, 146], [283, 174]]}
        marcos={[{ x: 244, y: 72, w: 82, h: 120 }]}
      />
      <Modelo i={5} titulo={tr(l, "En equipo", "En equip")} linea={tr(l, "Explican a dos voces", "Expliquen a dues veus")} a={[140, 88]} b={[196, 88]} alumnos={rejilla(84, 124, 6, 3)} />
    </Lamina>
  );
}

// ── El año del PAP ──────────────────────────────────────────────────────────
// Línea de puntos en y 56; hitos en x 140/393/646/899; placas debajo.
export function FiguraAnioPAP({ l }: { l: L }) {
  const hitos = [
    { t: tr(l, "Inicio de curso", "Inici de curs"), l: tr(l, ["Se redacta (o al", "llegar el informe)"], ["Es redacta (o en", "arribar l'informe)"]), c: P.lila },
    { t: tr(l, "1.ª evaluación", "1a avaluació"), l: tr(l, ["Se revisan medidas", "y apoyos"], ["Es revisen mesures", "i suports"]), c: P.amarillo },
    { t: tr(l, "2.ª evaluación", "2a avaluació"), l: tr(l, ["Se ajusta o se", "retira lo que sobra"], ["S'ajusta o es", "retira el que sobra"]), c: P.naranja },
    { t: tr(l, "Final de curso", "Final de curs"), l: tr(l, ["Continuidad y", "propuesta del curso"], ["Continuïtat i", "proposta del curs"]), c: P.verde },
  ];
  return (
    <Lamina
      ancho={1040}
      alto={300}
      semilla={`pap-${l}`}
      etiqueta={tr(l, "El PAP en un curso: se redacta al inicio, se revisa en la primera y segunda evaluación y en la final se decide su continuidad.", "El PAP en un curs: es redacta a l'inici, es revisa en la primera i la segona avaluació i en la final se'n decideix la continuïtat.")}
    >
      <Puntos d="M 140 56 L 899 56" c={P.amarillo} paso={16} an={an("funde", 0.1, 1.2)} />
      {hitos.map((h, i) => {
        const x = 140 + i * 253;
        return (
          <g key={h.t}>
            <g {...an("surge", 0.3 + i * 0.5)}>
              <Nodo cx={x} cy={56} r={22} c={h.c} n={i + 1} tam={20} />
            </g>
            <Placa x={x - 120} y={100} w={240} h={108} c={h.c} titulo={h.t} lineas={h.l} cuando={0.4 + i * 0.5} />
          </g>
        );
      })}
      <text x={520} y={276} textAnchor="middle" fontSize={17} fontWeight={800} fill={P.suave} {...an("funde", 2.6)}>
        {tr(l, "Las decisiones, colegiadas en la sesión de evaluación; la familia recibe copia de cada cambio.", "Les decisions, col·legiades en la sessió d'avaluació; la família rep còpia de cada canvi.")}
      </text>
    </Lamina>
  );
}

