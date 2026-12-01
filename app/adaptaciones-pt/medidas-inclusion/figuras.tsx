import { Caja, Disco, Figura, Flecha, Halo, T, Zona, Barra, fuerte, linea, suave, SUAVE, type TonoSvg } from "@/app/programacion-ia/_video/svg";
import type { L } from "./escenas";

const tr = <T,>(l: L, es: T, ca: T): T => (l === "es" ? es : ca);

// ════════════════════════════════════════════════════════════════════════════
// Figuras de la guía de medidas de nivel III y IV. Primitivas de
// app/programacion-ia/_video/svg.tsx: 1:1, texto ≥ 16, tokens --dg-*, y cada
// pieza entra cuando la nombra la voz (an = segundos desde que se ve). El estado
// final es el dibujo completo. Tono fijo en toda la página: nivel III = ámbar,
// nivel IV = morado.
// ════════════════════════════════════════════════════════════════════════════

// ── Los cuatro niveles: escalera ────────────────────────────────────────────
// Peldaños de 245 de ancho, separados 10, que suben 80 cada uno.
// I: y 330-440 · II: 250-440 · III: 170-440 · IV: 90-440. Pie a 470.
export function FiguraNiveles({ l }: { l: L }) {
  const p: { t: string; l: [string, string]; tono: TonoSvg }[] = [
    { t: tr(l, "I · Centro", "I · Centre"), l: tr<[string, string]>(l, ["Todo el centro", "y la comunidad"], ["Tot el centre", "i la comunitat"]), tono: "gris" },
    { t: tr(l, "II · Grupo-clase", "II · Grup-classe"), l: tr<[string, string]>(l, ["Todo el grupo", "(DUA, cooperativo)"], ["Tot el grup", "(DUA, cooperatiu)"]), tono: "azul" },
    { t: tr(l, "III · Diferenciada", "III · Diferenciada"), l: tr<[string, string]>(l, ["Alumno o grupo que", "necesita algo más"], ["Alumne o grup que", "en necessita més"]), tono: "ambar" },
    { t: tr(l, "IV · Extraordinaria", "IV · Extraordinària"), l: tr<[string, string]>(l, ["Apoyos y medios", "especializados"], ["Suports i mitjans", "especialitzats"]), tono: "morado" },
  ];
  return (
    <Figura
      uid={`niveles-${l}`}
      ancho={1040}
      alto={415}
      animada
      etiqueta={tr(l, "Escalera de los cuatro niveles de respuesta: I centro, II grupo-clase, III respuesta diferenciada y IV extraordinaria con apoyos especializados.", "Escala dels quatre nivells de resposta: I centre, II grup-classe, III resposta diferenciada i IV extraordinària amb suports especialitzats.")}
    >
      {p.map((x, i) => {
        const y = 270 - i * 65;
        return <Caja key={x.t} x={20 + i * 255} y={y} w={245} h={370 - y} tono={x.tono} titulo={x.t} lineas={x.l} an={0.2 + i * 0.6} />;
      })}
      <Halo x={530} y={140} w={245} h={230} tono="ambar" an={3} />
      <Halo x={785} y={75} w={245} h={295} tono="morado" an={3.4} />
      <T x={520} y={404} ancla="middle" peso={700} tam={18} color={SUAVE} an={3.8}>
        {tr(l, "Se suman: quien recibe nivel IV sigue recibiendo los niveles I, II y III.", "Se sumen: qui rep nivell IV continua rebent els nivells I, II i III.")}
      </T>
    </Figura>
  );
}

// ── El circuito, de la detección a la revisión ──────────────────────────────
// Serpiente de 8 cajas de 220 × 100: fila 1 (y 40) de izquierda a derecha en
// x 20/300/580/860; fila 2 (y 250) de derecha a izquierda. Flechas a 6 del borde.
export function FiguraCircuito({ l }: { l: L }) {
  const cajas: { t: string; l: [string, string]; tono: TonoSvg }[] = [
    { t: "Detectar", l: tr<[string, string]>(l, ["Barreras en el aula", "Equipo docente"], ["Barreres a l'aula", "Equip docent"]), tono: "gris" },
    { t: tr(l, "Niveles I y II", "Nivells I i II"), l: tr<[string, string]>(l, ["Aplicar y anotar", "qué se ha probado"], ["Aplicar i anotar", "què s'ha provat"]), tono: "azul" },
    { t: tr(l, "Solicitar", "Sol·licitar"), l: tr<[string, string]>(l, ["La tutora o el tutor", "pide la evaluación"], ["La tutora o el tutor", "demana l'avaluació"]), tono: "azul" },
    { t: tr(l, "Evaluar", "Avaluar"), l: tr<[string, string]>(l, ["Orientación: informe", "sociopsicopedagógico"], ["Orientació: informe", "sociopsicopedagògic"]), tono: "verde" },
    { t: tr(l, "Autorizar", "Autoritzar"), l: tr<[string, string]>(l, ["La dirección", "(o la territorial)"], ["La direcció", "(o la territorial)"]), tono: "verde" },
    { t: tr(l, "Plan (PAP)", "Pla (PAP)"), l: tr<[string, string]>(l, ["Equipo docente,", "PT, AL y familia"], ["Equip docent,", "PT, AL i família"]), tono: "morado" },
    { t: "Aplicar", l: tr<[string, string]>(l, ["En el aula, con", "los apoyos del PAP"], ["A l'aula, amb", "els suports del PAP"]), tono: "ambar" },
    { t: "Revisar", l: tr<[string, string]>(l, ["Cada trimestre,", "en la evaluación"], ["Cada trimestre,", "en l'avaluació"]), tono: "rosa" },
  ];
  const pos = (i: number) => (i < 4 ? { x: 10 + i * 270, y: 40 } : { x: 820 - (i - 4) * 270, y: 250 });
  return (
    <Figura
      uid={`circuito-${l}`}
      ancho={1050}
      alto={400}
      animada
      etiqueta={tr(l, "Circuito de una medida de nivel III extraordinaria o de nivel IV: detectar, niveles I y II, solicitar, evaluar, autorizar, PAP, aplicar y revisar cada trimestre.", "Circuit d'una mesura de nivell III extraordinària o de nivell IV: detectar, nivells I i II, sol·licitar, avaluar, autoritzar, PAP, aplicar i revisar cada trimestre.")}
    >
      {cajas.map((c, i) => {
        const { x, y } = pos(i);
        return <Caja key={c.t} x={x} y={y} w={220} h={100} tono={c.tono} titulo={c.t} lineas={c.l} an={0.2 + i * 0.45} />;
      })}
      {cajas.map((c, i) => {
        const { x, y } = pos(i);
        return <Disco key={`d${c.t}`} cx={x + 14} cy={y + 2} n={i + 1} tono={c.tono} an={0.25 + i * 0.45} r={14} />;
      })}
      {[0, 1, 2].map((i) => (
        <Flecha key={`a${i}`} uid={`circuito-${l}`} d={`M ${230 + i * 270 + 6} 90 L ${280 + i * 270 - 6} 90`} an={0.4 + i * 0.45} dur={0.3} />
      ))}
      <Flecha uid={`circuito-${l}`} d="M 930 146 L 930 244" an={1.95} dur={0.3} />
      {[0, 1, 2].map((i) => (
        <Flecha key={`b${i}`} uid={`circuito-${l}`} d={`M ${820 - i * 270 - 6} 300 L ${770 - i * 270 + 6} 300`} an={2.3 + i * 0.45} dur={0.3} />
      ))}
      <Flecha uid={`circuito-${l}`} d="M 120 244 C 120 200, 120 190, 120 146" tono="rosa" discontinua an={3.8} />
      <T x={140} y={200} peso={700} color={fuerte("rosa")} an={3.9}>
        {tr(l, "¿No basta? Se vuelve a mirar", "No és prou? Es torna a mirar")}
      </T>
      <T x={525} y={388} ancla="middle" peso={600} color={SUAVE} an={4.1}>
        {tr(l, "Las medidas ordinarias (III) las decide el equipo docente; aquí van las que piden informe.", "Les mesures ordinàries (III) les decideix l'equip docent; ací van les que demanen informe.")}
      </T>
    </Figura>
  );
}

// ── ACIS: el desfase de dos cursos ──────────────────────────────────────────
// Filas de 56 desde y 70; rótulos a la izquierda (x 20) y barras desde x 250.
export function FiguraDesfase({ l }: { l: L }) {
  const filas = [
    { t: tr(l, "3.º ESO (su curso)", "3r ESO (el seu curs)"), w: 620, tono: "azul" as TonoSvg },
    { t: tr(l, "2.º ESO", "2n ESO"), w: 520, tono: "gris" as TonoSvg },
    { t: tr(l, "1.º ESO", "1r ESO"), w: 420, tono: "gris" as TonoSvg },
    { t: tr(l, "6.º Primaria", "6é Primària"), w: 320, tono: "gris" as TonoSvg },
    { t: tr(l, "5.º Primaria", "5é Primària"), w: 220, tono: "ambar" as TonoSvg },
  ];
  return (
    <Figura
      uid={`desfase-${l}`}
      ancho={1000}
      alto={380}
      animada
      etiqueta={tr(l, "El desarrollo competencial de Nico está en 5.º de Primaria y su curso es 3.º de ESO: un desfase de dos o más cursos, condición de la ACIS.", "El desenvolupament competencial de Nico està en 5é de Primària i el seu curs és 3r d'ESO: un desfasament de dos o més cursos, condició de l'ACIS.")}
    >
      <T x={20} y={36} peso={800} tam={18} color={fuerte("gris")}>
        {tr(l, "Nivel de competencia en Matemáticas", "Nivell de competència en Matemàtiques")}
      </T>
      {filas.map((f, i) => (
        <g key={f.t}>
          <T x={20} y={84 + i * 56} peso={700} color={f.tono === "gris" ? SUAVE : fuerte(f.tono)} an={0.2 + i * 0.25}>
            {f.t}
          </T>
          <Barra x={250} y={66 + i * 56} w={f.w} h={26} tono={f.tono} hueca={f.tono === "gris"} an={0.25 + i * 0.25} />
        </g>
      ))}
      <Halo x={250} y={290} w={220} h={26} tono="ambar" an={1.8} rx={10} />
      <T x={490} y={310} peso={800} color={fuerte("ambar")} an={1.9}>
        {tr(l, "← Nico, hoy", "← Nico, hui")}
      </T>
      <path d="M 890 80 L 910 80 L 910 302 L 890 302" fill="none" stroke={linea("rosa")} strokeWidth={3} />
      <T x={925} y={186} peso={800} tam={18} color={fuerte("rosa")} an={2.4}>
        ≥ 2
      </T>
      <T x={925} y={208} peso={700} color={fuerte("rosa")} an={2.4}>
        {tr(l, "cursos", "cursos")}
      </T>
      <T x={500} y={366} ancla="middle" peso={600} color={SUAVE} an={2.8}>
        {tr(l, "NEE + desfase de dos o más cursos + informe → la dirección puede autorizar la ACIS.", "NEE + desfasament de dos o més cursos + informe → la direcció pot autoritzar l'ACIS.")}
      </T>
    </Figura>
  );
}

// ── Programas grupales: dónde está el alumnado del PDC ──────────────────────
export function FiguraPDC({ l }: { l: L }) {
  // Dos zonas apiladas (cabe en media columna): 500 × 420.
  return (
    <Figura
      uid={`pdc-${l}`}
      ancho={500}
      alto={420}
      animada
      etiqueta={tr(l, "El alumnado del Programa de Diversificación Curricular cursa los ámbitos en un grupo reducido y el resto de materias con su grupo de referencia.", "L'alumnat del Programa de Diversificació Curricular cursa els àmbits en un grup reduït i la resta de matèries amb el seu grup de referència.")}
    >
      <Zona x={10} y={10} w={480} h={200} tono="azul" rotulo={tr(l, "Con su grupo de referencia", "Amb el seu grup de referència")} an={0.2} />
      <Caja x={30} y={44} w={440} h={76} tono="azul" titulo={tr(l, "Resto de materias", "Resta de matèries")} lineas={tr(l, ["Educación Física, optativas…"], ["Educació Física, optatives…"])} an={0.5} />
      <Caja x={30} y={128} w={440} h={76} tono="azul" titulo={tr(l, "Tutoría", "Tutoria")} lineas={tr(l, ["Su tutor o tutora de siempre"], ["El seu tutor o tutora de sempre"])} an={0.8} />
      <Zona x={10} y={215} w={480} h={200} tono="ambar" rotulo={tr(l, "En grupo reducido (PDC)", "En grup reduït (PDC)")} an={1.2} />
      <Caja x={30} y={249} w={440} h={76} tono="ambar" titulo={tr(l, "Ámbito lingüístico y social", "Àmbit lingüístic i social")} lineas={tr(l, ["Lengua, Geografía e Historia…"], ["Llengua, Geografia i Història…"])} an={1.5} />
      <Caja x={30} y={333} w={440} h={76} tono="ambar" titulo={tr(l, "Ámbito científico-tecnológico", "Àmbit cientificotecnològic")} lineas={tr(l, ["Matemáticas, Ciencias…"], ["Matemàtiques, Ciències…"])} an={1.8} />
    </Figura>
  );
}

// ── Seis maneras de compartir el aula (Friend y Cook) ───────────────────────
// Celdas de 340 × 230 en 3 × 2 desde (20, 20), separadas 20. En cada celda: dos
// docentes (círculos grandes: A azul, B morado) y el alumnado (puntos).
type Punto = [number, number];
const CELDA = { w: 335, h: 200 };
function Modelo({
  i,
  titulo,
  linea: l,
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
  const an1 = { "data-a": "aparece", style: { ["--an-d" as string]: `${cuando}s` } };
  return (
    <g>
      <g data-caja="">
        <rect x={ox} y={oy} width={CELDA.w} height={CELDA.h} rx={14} fill="var(--dg-papel)" stroke={linea("gris")} strokeWidth={2} />
        <text x={ox + 16} y={oy + 30} fontSize={18} fontWeight={800} fill={fuerte("gris")}>
          {titulo}
        </text>
        <text x={ox + 16} y={oy + 54} fontSize={16} fontWeight={500} fill={SUAVE}>
          {l}
        </text>
      </g>
      <g {...an1}>
        <g transform={`translate(${ox} ${oy})`}>
          {marcos.map((m, k) => (
            <rect key={k} x={m.x} y={m.y} width={m.w} height={m.h} rx={12} fill="none" stroke={linea("gris")} strokeWidth={2} strokeDasharray="6 5" />
          ))}
          {ruta ? <path d={ruta} fill="none" stroke={linea("morado")} strokeWidth={2.5} strokeDasharray="6 6" /> : null}
          {alumnos.map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={9} fill={suave("gris")} stroke={linea("gris")} strokeWidth={2} />
          ))}
          <circle cx={a[0]} cy={a[1]} r={17} fill={linea("azul")} />
          <circle cx={b[0]} cy={b[1]} r={17} fill={linea("morado")} />
        </g>
        <text x={ox + a[0]} y={oy + a[1] + 6} textAnchor="middle" fontSize={16} fontWeight={800} fill="var(--dg-sobre-tono)">
          A
        </text>
        <text x={ox + b[0]} y={oy + b[1] + 6} textAnchor="middle" fontSize={16} fontWeight={800} fill="var(--dg-sobre-tono)">
          B
        </text>
      </g>
    </g>
  );
}

const rejilla = (x0: number, y0: number, cols: number, filas: number, dx = 34, dy = 26): Punto[] =>
  Array.from({ length: cols * filas }, (_, k) => [x0 + (k % cols) * dx, y0 + Math.floor(k / cols) * dy]);

export function FiguraDocenciaCompartida({ l }: { l: L }) {
  return (
    <Figura
      uid={`coensenanza-${l}`}
      ancho={1050}
      alto={425}
      animada
      etiqueta={tr(l, "Seis maneras de compartir el aula entre la docente de la materia (A) y el PT (B): uno enseña y otro observa, uno enseña y otro apoya, estaciones, enseñanza paralela, enseñanza alternativa y enseñanza en equipo.", "Sis maneres de compartir l'aula entre la docent de la matèria (A) i el PT (B): un ensenya i l'altre observa, un ensenya i l'altre dona suport, estacions, ensenyament paral·lel, ensenyament alternatiu i ensenyament en equip.")}
    >
      <Modelo i={0} titulo={tr(l, "Uno enseña, otro observa", "Un ensenya, l'altre observa")} linea={tr(l, "B recoge datos para el PAP", "B arreplega dades per al PAP")} a={[170, 86]} b={[300, 150]} alumnos={rejilla(90, 130, 6, 3)} />
      <Modelo i={1} titulo={tr(l, "Uno enseña, otro apoya", "Un ensenya, l'altre ajuda")} linea={tr(l, "B pasa por las mesas", "B passa per les taules")} a={[170, 86]} b={[60, 150]} alumnos={rejilla(100, 130, 6, 3)} ruta="M 60 172 C 120 196, 260 196, 300 150" />
      <Modelo
        i={2}
        titulo={tr(l, "Estaciones", "Estacions")}
        linea={tr(l, "Rotan por tres rincones", "Roten per tres racons")}
        a={[70, 110]}
        b={[175, 110]}
        alumnos={[...rejilla(50, 150, 2, 2), ...rejilla(155, 150, 2, 2), ...rejilla(260, 150, 2, 2)]}
        marcos={[{ x: 35, y: 90, w: 85, h: 105 }, { x: 140, y: 90, w: 85, h: 105 }, { x: 245, y: 90, w: 85, h: 105 }]}
      />
      <Modelo
        i={3}
        titulo={tr(l, "Paralela", "Paral·lela")}
        linea={tr(l, "Medio grupo cada uno", "Mig grup cadascun")}
        a={[95, 90]}
        b={[255, 90]}
        alumnos={[...rejilla(45, 130, 4, 3), ...rejilla(205, 130, 4, 3)]}
        marcos={[{ x: 25, y: 70, w: 145, h: 125 }, { x: 185, y: 70, w: 145, h: 125 }]}
      />
      <Modelo
        i={4}
        titulo="Alternativa"
        linea={tr(l, "B, con un grupo pequeño", "B, amb un grup xicotet")}
        a={[120, 86]}
        b={[290, 110]}
        alumnos={[...rejilla(40, 130, 5, 3), [270, 150], [300, 150], [285, 180]]}
        marcos={[{ x: 245, y: 85, w: 85, h: 110 }]}
      />
      <Modelo i={5} titulo={tr(l, "En equipo", "En equip")} linea={tr(l, "Explican a dos voces", "Expliquen a dues veus")} a={[140, 86]} b={[200, 86]} alumnos={rejilla(90, 130, 6, 3)} />
    </Figura>
  );
}

// ── El año del PAP ──────────────────────────────────────────────────────────
// Línea de tiempo en y 120, hitos en x 120/400/680/960.
export function FiguraAnioPAP({ l }: { l: L }) {
  const hitos = [
    { t: tr(l, "Inicio de curso", "Inici de curs"), l: tr(l, ["Se redacta (o al", "llegar el informe)"], ["Es redacta (o en", "arribar l'informe)"]), tono: "morado" as TonoSvg },
    { t: tr(l, "1.ª evaluación", "1a avaluació"), l: tr(l, ["Se revisan medidas", "y apoyos"], ["Es revisen mesures", "i suports"]), tono: "ambar" as TonoSvg },
    { t: tr(l, "2.ª evaluación", "2a avaluació"), l: tr(l, ["Se ajusta o se", "retira lo que sobra"], ["S'ajusta o es", "retira el que sobra"]), tono: "ambar" as TonoSvg },
    { t: tr(l, "Final de curso", "Final de curs"), l: tr(l, ["Continuidad y", "propuesta del curso"], ["Continuïtat i", "proposta del curs"]), tono: "verde" as TonoSvg },
  ];
  return (
    <Figura
      uid={`pap-${l}`}
      ancho={1040}
      alto={290}
      animada
      etiqueta={tr(l, "El PAP en un curso: se redacta al inicio, se revisa en la primera y segunda evaluación y en la final se decide su continuidad.", "El PAP en un curs: es redacta a l'inici, es revisa en la primera i la segona avaluació i en la final se'n decideix la continuïtat.")}
    >
      <Barra x={130} y={56} w={780} h={8} tono="gris" an={0.1} dur={1.4} />
      {hitos.map((h, i) => {
        const x = 140 + i * 253;
        return (
          <g key={h.t}>
            <Disco cx={x} cy={60} n={i + 1} tono={h.tono} an={0.3 + i * 0.5} r={18} />
            <Caja x={x - 120} y={100} w={240} h={104} tono={h.tono} titulo={h.t} lineas={h.l} an={0.4 + i * 0.5} />
          </g>
        );
      })}
      <T x={520} y={262} ancla="middle" peso={600} color={SUAVE} an={2.6}>
        {tr(l, "Las decisiones, colegiadas en la sesión de evaluación; la familia recibe copia de cada cambio.", "Les decisions, col·legiades en la sessió d'avaluació; la família rep còpia de cada canvi.")}
      </T>
    </Figura>
  );
}
