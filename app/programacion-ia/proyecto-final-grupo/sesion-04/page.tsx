import type { Metadata } from "next";
import Link from "@/components/Link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { RUBRICA_STARTUP_DEMO, RUBRICA_STARTUP_DEMO_JUEGO } from "@/lib/campus/rubricas";
import {
  Aviso,
  Bloque,
  C,
  Checklist,
  Chip,
  Codigo,
  CriterioRubrica,
  DosColumnas,
  LineaTiempo,
  Paso,
  Prompt,
  TONO,
  Tarjeta,
  Terminal,
  cls,
  type Hito,
} from "../../_video/piezas";

export const metadata: Metadata = {
  title: "Startup · Sesión 4 · Rumbo a la demo: la versión 0.1 — Curso de Programación con IA",
  description:
    "Cuarta sesión del proyecto en grupo (1º DAM presencial, 30 de noviembre de 2026): arranca la versión 0.1, la primera que se puede enseñar. El recorrido de la demo, qué se recorta, el tablero de dos semanas, un esqueleto que anda de punta a punta y la rúbrica con la que se evalúa la demo del 14 de diciembre.",
};

// Página para vídeo (docs/paginas-para-video.md): cada <Bloque>/<Paso> es una
// pantalla de 1100×620 como mucho. Hoy se ARRANCA la versión 0.1: no se entrega
// nada en el campus; la entrega es el 13 dic y la demo, el 14 dic (sesión 5 en
// medio). La rúbrica vive en lib/campus/rubricas.ts (startup-demo).

/* ───────────── plantillas ───────────── */

const DEMO_MD = `# Demo de la versión 0.1 — [nombre de la startup]
14/12/2026 · 5 minutos · Presentan: [Nombre] y [Nombre]

## La persona de la demo
[Nombre inventado], [a qué se dedica]. Hoy [el problema, en una frase].

## El recorrido (lo que se verá en vivo)
1. Entra en [URL o pantalla] y [primer paso].
2. [Hace X] → ve [Y].
3. [Hace Z] → consigue [lo que venía a buscar].
4. Recargamos la página: [lo que creó] sigue ahí.

## Qué es real y qué no
| Función del MVP | Estado | Cómo |
|---|---|---|
| 1. [función] | ✅ hecho | [qué guarda, dónde] |
| 2. [función] | 🟡 simulado | [qué se finge y por qué] |
| 3. [función] | ⏳ pendiente | [para el sprint siguiente] |

## Plan B
Si falla [la red / el servidor]: [qué hacemos].

## Lo siguiente
Primer paso del próximo sprint: [qué y por qué].`;

const DECISION_RECORTE = `## 003 · Lo que entra en la 0.1 (30/11/2026)
- Entra: [el recorrido de la demo, pasos 1-4].
- Se simula: [pago con Stripe → botón que lleva a «gracias»],
  porque [aún no hay cuenta de Stripe / no es lo que se valida ahora].
- Se queda fuera: [notificaciones, panel de administración],
  porque [ningún paso del recorrido lo necesita].
- Lo revisamos el jueves 3 de diciembre: lo que no esté en marcha, se recorta.`;

const ISSUE_DEMO = `Título: Paso 2 del recorrido · Reservar una pista
Milestone: v0.1 · demo 14 dic
Responsable: @[quien la hace] · Revisa: @[otra persona]

Como [jugador], quiero [elegir una hora libre y reservarla]
para [no tener que llamar al club].

Hecho cuando:
- [ ] Desde la lista de pistas, elijo una hora libre y confirmo.
- [ ] La reserva se guarda en la base de datos (recargo y sigue).
- [ ] Una hora ya reservada no se puede volver a reservar.
- [ ] Entra por un PR que ha revisado la otra persona.`;

const PROMPT_RECORRIDO = `Lee README.md, docs/recorrido.md y docs/arquitectura.md. Vamos a preparar una demo en vivo de 5 minutos para el 14 de diciembre.
1. Propón el recorrido MÁS CORTO que demuestre que el producto resuelve el problema del README: de 3 a 5 pasos, desde que el cliente entra hasta que consigue lo que viene a buscar.
2. Para cada paso, di qué pantalla, qué ruta del servidor y qué tabla de la base de datos hacen falta.
3. Marca lo que ya existe en el código y lo que falta.
No escribas código todavía: solo la lista, para que la revisemos.`;

const PROMPT_ESQUELETO = `Vamos a construir un ESQUELETO que ande: el recorrido de docs/demo.md entero, de punta a punta, aunque sea feo.
- Una pantalla por paso, sin estilos: un formulario y un botón valen.
- Cada paso guarda de verdad en la base de datos y el siguiente lo lee.
- Nada de funciones extra ni de pulir: eso viene después.
Antes de tocar nada, enséñame el plan (ficheros y rutas) y espera mi visto bueno. Trabaja en la rama esqueleto y no toques main.`;

const PROMPT_ISSUES = `Lee docs/demo.md. Para cada paso del recorrido, escribe una issue con este formato: título «Paso N del recorrido · …», historia de usuario («Como…, quiero…, para…») y 3 o 4 casillas «Hecho cuando» que se puedan comprobar desde fuera (qué se ve, qué se guarda, qué pasa si el usuario se equivoca). No inventes funciones que no estén en el recorrido. Dámelas en Markdown para revisarlas.`;

/* ───────────── datos de la página ───────────── */

const INDICE: [string, string][] = [
  ["hoy", "La versión 0.1"],
  ["sesion", "Cómo va la sesión"],
  ["paso-1", "Paso 1 · El recorrido"],
  ["paso-2", "Paso 2 · Qué entra"],
  ["paso-3", "Paso 3 · El tablero"],
  ["paso-4", "Paso 4 · El esqueleto"],
  ["paso-5", "Paso 5 · Cada uno, su pieza"],
  ["semana", "Hasta el jueves 3"],
  ["rubrica", "La rúbrica de la demo"],
  ["calendario", "Las dos semanas"],
];

const SESION: [string, string, string][] = [
  ["0:00", "La versión 0.1", "Qué es «enseñable», cómo será el 14 y la rúbrica"],
  ["0:20", "Pasos 1-2", "El recorrido de la demo y qué se recorta"],
  ["0:50", "Paso 3", "El tablero de dos semanas: una issue por paso"],
  ["1:10", "Paso 4", "El esqueleto que anda, de punta a punta"],
  ["2:45", "Paso 5", "Cada persona sale con su issue y su rama"],
];

const HITOS: Hito[] = [
  {
    titulo: "Sesión 4",
    fecha: "Hoy · lunes 30 nov",
    puntos: ["El recorrido de la demo", "Qué entra en la 0.1", "Tablero de dos semanas", "El esqueleto que anda"],
  },
  {
    titulo: "Sesión 5",
    fecha: "Jueves 3 dic",
    futuro: true,
    enlace: { texto: "Ensayo general", href: "/programacion-ia/proyecto-final-grupo/sesion-05/" },
    puntos: ["Se congela el alcance", "La 0.1 publicada", "Prueba de pasillo", "Ensayo cronometrado"],
  },
  {
    titulo: "Semana del puente",
    fecha: "7 – 11 dic · una sola clase",
    futuro: true,
    puntos: ["Cerrar las issues del milestone", "Arreglar lo de la prueba de pasillo", "Un cliente de verdad prueba la 0.1", "Mucho trabajo fuera de clase"],
  },
  {
    titulo: "Entrega",
    fecha: "Domingo 13 dic · 23:59",
    futuro: true,
    puntos: ["Repo del equipo y URL en el campus", "docs/demo.md al día"],
  },
  {
    titulo: "Revisión fase 1",
    fecha: "Lunes 14 dic",
    futuro: true,
    puntos: ["Demo de 5 minutos por equipo", "Defensa individual de tu parte"],
  },
];

export default function StartupSesion4() {
  const rubrica = (id: string) => {
    const c = RUBRICA_STARTUP_DEMO.criterios.find((x) => x.id === id)!;
    return <CriterioRubrica nombre={c.nombre} peso={c.peso} que={c.qué} niveles={RUBRICA_STARTUP_DEMO.niveles} descriptores={c.niveles} />;
  };
  const rubricaJuego = (id: string) => {
    const c = RUBRICA_STARTUP_DEMO_JUEGO.criterios.find((x) => x.id === id)!;
    return <CriterioRubrica nombre={c.nombre} peso={c.peso} que={c.qué} niveles={RUBRICA_STARTUP_DEMO_JUEGO.niveles} descriptores={c.niveles} />;
  };
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      {/* Portada */}
      <section data-bloque className="max-w-[1100px]">
        <Breadcrumbs
          grande
          items={[
            { title: "Curso de Programación con IA", path: "/programacion-ia/" },
            { title: "Proyecto final en grupo", path: "/programacion-ia/proyecto-final-grupo/" },
            { title: "Sesión 4", path: "/programacion-ia/proyecto-final-grupo/sesion-04/" },
          ]}
        />
        <Chip>Startup en grupo · Sesión 4 · Lunes 30 nov 2026</Chip>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Rumbo a la demo: qué enseñaréis el 14 de diciembre</h1>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
          Hoy arranca la <b>versión 0.1</b>: la primera que se puede <b>enseñar</b>. Dentro de dos semanas, el lunes 14,
          cada equipo tiene 5 minutos para demostrar en vivo que su producto ya resuelve un trozo del problema. No con
          diapositivas ni con capturas: <b>funcionando</b>, delante de todos.
        </p>
        <div className={`mt-5 rounded-2xl border p-5 ${TONO.verde.caja}`}>
          <p className={`text-base font-bold uppercase tracking-wider ${TONO.verde.texto}`}>El hilo del proyecto en grupo</p>
          <p className="mt-1 text-xl font-bold text-emerald-950 dark:text-emerald-50">
            En junio, alguien de fuera usa vuestro producto y lo paga.
          </p>
          <p className="mt-2 text-lg text-emerald-950 dark:text-emerald-100">
            El 14 de diciembre, alguien de fuera del equipo lo usa por primera vez. Es el primer paso de verdad hacia junio.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Chip tono="gris">👥 Por equipos</Chip>
          <Chip tono="gris">🎯 Objetivo: una demo en vivo</Chip>
          <Chip tono="gris">📤 Hoy no se entrega nada</Chip>
          <Chip tono="rosa">🗓 Demo: lunes 14 dic</Chip>
        </div>
      </section>

      <Bloque titulo="En esta página">
        <nav aria-label="En esta página">
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INDICE.map(([id, t], i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex h-full items-center gap-3 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-base font-semibold text-zinc-800 transition hover:border-blue-300 dark:border-white/10 dark:bg-slate-900 dark:text-zinc-200 dark:hover:border-blue-500/50"
                >
                  <span aria-hidden className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base font-extrabold ${TONO.azul.disco}`}>
                    {i + 1}
                  </span>
                  {t}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Bloque>

      {/* ───────────── LA VERSIÓN 0.1 ───────────── */}
      <Bloque
        id="hoy"
        titulo="Qué es una versión enseñable"
        entradilla="Una sola cosa, de verdad y de punta a punta. Mejor un recorrido corto que funciona que diez pantallas que no se hablan."
      >
        <DosColumnas
          centro="frente a"
          a={{
            titulo: "Lo que NO es la 0.1",
            antetitulo: "No cuenta el 14",
            tono: "rosa",
            puntos: [
              "Capturas, un Figma o un vídeo grabado.",
              "Diez pantallas bonitas que no guardan nada.",
              "Datos escritos a mano en el código para que «parezca» que va.",
              "Algo que solo arranca en el portátil de una persona.",
            ],
          }}
          b={{
            titulo: "Lo que SÍ es la 0.1",
            antetitulo: "Lo que se enseña",
            tono: "verde",
            puntos: [
              "El recorrido principal: de entrar a conseguir lo que el cliente busca.",
              "Lo que se crea se guarda: se recarga la página y sigue ahí.",
              "Lo que aún es de mentira, se dice en voz alta.",
              "Alguien de fuera del equipo lo puede usar.",
            ],
          }}
        />
      </Bloque>

      <Bloque
        titulo="Así será el lunes 14"
        nivel={3}
        entradilla="Cada equipo, por turnos. Las sesiones de hoy y del jueves 3 existen para que estos minutos salgan bien."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="La demo" antetitulo="5 minutos · el equipo" tono="azul">
            El problema y el cliente, el recorrido en vivo, qué es real y qué falta, y el siguiente paso.
          </Tarjeta>
          <Tarjeta titulo="Lo prueba alguien de fuera" antetitulo="3 minutos" tono="verde">
            El profe u otro equipo hace el recorrido solo, desde vuestra URL, sin que nadie le diga dónde pulsar.
          </Tarjeta>
          <Tarjeta titulo="Tu defensa" antetitulo="Unos minutos · cada persona" tono="ambar">
            Enseñas tu PR y explicas tu parte: qué hace, por qué así y qué hizo la IA.
          </Tarjeta>
        </div>
      </Bloque>

      <Aviso titulo="Lo que se entrega, y cuándo" tono="ambar">
        <p>
          Hoy <b>no</b> se entrega nada: hoy se planifica y se arranca. La entrega en el campus es el{" "}
          <b>domingo 13 de diciembre a las 23:59</b> (una por equipo: el repo y la URL, si la hay), y la demo, el{" "}
          <b>lunes 14</b>. Lo que no esté en main el domingo por la noche, no sale en la demo.
        </p>
      </Aviso>

      <Aviso titulo="Dos semanas, pero tres clases" tono="rosa">
        <p>
          Esta semana hay dos sesiones: hoy y el <b>jueves 3</b>, el ensayo general. La semana que viene hay puente (el 7 y el 8
          son festivos) y <b>solo una clase</b>. Las clases dan para organizarse y ensayar, pero no para construirlo todo: la
          0.1 sale del trabajo de estas dos semanas, también fuera de clase.
        </p>
      </Aviso>

      <Bloque id="sesion" titulo="Cómo va la sesión" entradilla="Una hora para planificar y el resto para construir. Las horas son orientativas.">
        <ol className="space-y-1.5">
          {SESION.map(([h, t, d]) => (
            <li
              key={h}
              className={`grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-x-4 !py-2 md:grid-cols-[3.5rem_14rem_minmax(0,1fr)] ${cls.tarjeta}`}
            >
              <span className="font-mono text-lg font-bold text-blue-700 dark:text-blue-300">{h}</span>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
              <span className={`col-start-2 md:col-start-auto ${cls.texto}`}>{d}</span>
            </li>
          ))}
        </ol>
      </Bloque>

      {/* ───────────── PASOS ───────────── */}
      <Paso
        id="paso-1"
        n={1}
        titulo="El recorrido de la demo"
        entradilla={
          <>
            Todo el equipo, 20 minutos. Partid de <C>docs/recorrido.md</C>: elegid <b>una persona</b> y el camino más corto
            que demuestra que el producto le resuelve el problema. Entre 3 y 5 pasos. Ese recorrido es la demo, y es
            también la lista de lo que hay que construir.
          </>
        }
        junto={<Codigo code={DEMO_MD} kind="md" etiqueta="docs/demo.md" rango={[1, 11]} />}
      />

      <Bloque
        titulo="El agente propone, vosotros decidís"
        nivel={3}
        entradilla="Si no os ponéis de acuerdo, pedidle al agente un borrador a partir de lo que ya está escrito en el repo, y discutid sobre él."
      >
        <Prompt text={PROMPT_RECORRIDO} etiqueta="Prompt · en OpenCode" />
      </Bloque>

      <Bloque
        titulo="Un buen recorrido de demo"
        nivel={3}
        entradilla="Antes de seguir, comprobad el vuestro con esta lista. Si falla una casilla, se cambia ahora, que es gratis."
      >
        <Checklist
          items={[
            { texto: "Empieza donde empieza el cliente", detalle: "En la portada o el registro, no a mitad de una pantalla." },
            { texto: "Acaba con lo que el cliente viene a buscar", detalle: "La reserva hecha, el examen generado, el pedido enviado." },
            { texto: "Cabe en 3 o 5 pasos", detalle: "Si necesita 9, es que hay dos recorridos: quedaos uno." },
            { texto: "Cada paso guarda algo de verdad", detalle: "Y el siguiente paso lo lee de la base de datos." },
            { texto: "Una persona concreta lo hace", detalle: "Con nombre y oficio: la de vuestras entrevistas." },
            { texto: "Se puede probar desde fuera", detalle: "Alguien que no es del equipo sabe si ha funcionado." },
          ]}
        />
      </Bloque>

      <Paso
        id="paso-2"
        n={2}
        titulo="Qué entra en la 0.1 y qué no"
        entradilla={
          <>
            Producto manda, 10 minutos. Las 3 funciones del MVP, cada una en una de tres casillas:{" "}
            <b>hecho</b>, <b>simulado</b> (se finge y se dice) o <b>pendiente</b>. Lo que ningún paso del recorrido necesita,
            se queda fuera, aunque mole.
          </>
        }
        junto={<Codigo code={DEMO_MD} kind="md" etiqueta="docs/demo.md" rango={[13, 24]} />}
      >
        <div className="grid grid-cols-1 gap-3">
          <Tarjeta titulo="✅ Hecho" tono="verde" suave>
            Funciona y guarda los datos.
          </Tarjeta>
          <Tarjeta titulo="🟡 Simulado" tono="ambar" suave>
            Se finge para que el recorrido siga, y se dice.
          </Tarjeta>
          <Tarjeta titulo="⏳ Pendiente" tono="gris" suave>
            No sale: queda para el sprint siguiente.
          </Tarjeta>
        </div>
      </Paso>

      <Bloque
        titulo="El recorte, por escrito"
        nivel={3}
        entradilla={
          <>
            Recortar no es fracasar: es lo que hace cualquier startup a dos semanas de enseñar algo. Pero se decide una vez,
            con motivo, en <C>docs/decisiones.md</C>, y no se discute cada día.
          </>
        }
        junto={<Codigo code={DECISION_RECORTE} kind="md" etiqueta="docs/decisiones.md" />}
      >
        <Aviso titulo="Stripe y la IA, ¿entran?" tono="azul">
          <p>
            Solo si un paso del recorrido los necesita. Un pago con Stripe en modo test o una llamada a los modelos del centro
            son buenos pasos de demo, pero si todavía no los tenéis, simulad el paso y decidlo: el día 14 se valora que lo
            que se ve funcione, no que haya muchas cosas.
          </p>
        </Aviso>
      </Bloque>

      <Paso
        id="paso-3"
        n={3}
        titulo="El tablero de dos semanas"
        entradilla={
          <>
            20 minutos. En GitHub, <b>Issues → Milestones → New milestone</b>: «v0.1 · demo 14 dic», con fecha del 13 de
            diciembre. Una issue por paso del recorrido, más las de la sesión 5 (datos de demo, publicar). Cada una con
            responsable, revisor y casillas que se pueden comprobar.
          </>
        }
        junto={<Codigo code={ISSUE_DEMO} kind="md" etiqueta="Issue · v0.1" />}
      />

      <Bloque
        titulo="Las issues, con ayuda del agente"
        nivel={3}
        entradilla="El agente escribe el borrador; vosotros lo leéis, quitáis lo que sobra y lo subís a GitHub con un responsable y un revisor."
      >
        <Prompt text={PROMPT_ISSUES} etiqueta="Prompt · borrador de las issues" />
      </Bloque>

      <Bloque
        titulo="El tablero, de un vistazo"
        nivel={3}
        entradilla="En GitHub, Projects → New project → Board, y le añadís las issues del milestone. Lo miráis al empezar cada clase."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Tarjeta titulo="Por hacer" antetitulo="Columna 1" tono="gris">
            Todas las issues del milestone, con responsable.
          </Tarjeta>
          <Tarjeta titulo="En marcha" antetitulo="Columna 2" tono="azul">
            Como mucho una por persona: lo que tienes en tu rama.
          </Tarjeta>
          <Tarjeta titulo="En revisión" antetitulo="Columna 3" tono="ambar">
            PR abierto, esperando a su revisor.
          </Tarjeta>
          <Tarjeta titulo="Hecho" antetitulo="Columna 4" tono="verde">
            Fusionado en main y comprobado en el recorrido.
          </Tarjeta>
        </div>
      </Bloque>

      <Paso
        id="paso-4"
        n={4}
        titulo="El esqueleto que anda"
        entradilla={
          <>
            El resto de la sesión. Lead técnico y quien quiera construyen el recorrido <b>entero y feo</b>: una pantalla por
            paso, sin estilos, pero guardando de verdad. En cuanto el esqueleto anda, cada issue lo mejora por su lado sin
            romper el camino.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Prompt text={PROMPT_ESQUELETO} etiqueta="Prompt · en OpenCode" />
          <Terminal
            titulo="El esqueleto, por PR"
            lineas={[
              { o: "git switch -c esqueleto" },
              { s: "Switched to a new branch 'esqueleto'" },
              { o: "git add ." },
              { o: 'git commit -m "Esqueleto: el recorrido de la demo, de punta a punta"' },
              { o: "git push -u origin esqueleto" },
              { o: 'gh pr create --fill --milestone "v0.1 · demo 14 dic"', c: "# lo revisa otra persona" },
            ]}
          />
        </div>
      </Paso>

      <Bloque
        titulo="Por qué primero el esqueleto"
        nivel={3}
        entradilla="Los equipos que llegan a la demo con algo que funciona lo hacen así, no al revés."
      >
        <DosColumnas
          centro="o bien"
          a={{
            titulo: "Pieza a pieza, y al final se junta",
            antetitulo: "Lo que sale solo",
            tono: "rosa",
            puntos: [
              "Cada uno pule su pantalla por su lado.",
              "El sábado 12 se intenta juntar todo y no encaja.",
              "La demo es «esto iría aquí, si funcionara».",
            ],
          }}
          b={{
            titulo: "Primero el camino entero, luego mejorarlo",
            antetitulo: "Lo que funciona",
            tono: "verde",
            puntos: [
              "Desde hoy existe una demo, fea pero entera.",
              "Cada PR la mejora sin romperla: se nota al momento.",
              "Si el día 13 algo no llega, hay demo igualmente.",
            ],
          }}
        />
      </Bloque>

      <Paso
        id="paso-5"
        n={5}
        titulo="Cada uno sale con su pieza"
        entradilla="Los últimos 15 minutos, todo el equipo de pie delante del tablero. Nadie se va sin estas tres cosas."
      >
        <Checklist
          items={[
            { texto: "Una issue del milestone con tu nombre", detalle: "Y la persona que te la revisa." },
            { texto: "Tu rama creada y subida a GitHub", detalle: "Aunque solo tenga el primer commit." },
            { texto: "Sabes qué harás antes del jueves", detalle: "Dicho en voz alta delante del equipo." },
            { texto: "El esqueleto en un PR", detalle: "O, si no ha dado tiempo, sabéis qué paso falta." },
          ]}
        />
      </Paso>

      {/* ───────────── HASTA EL 7 ───────────── */}
      <Bloque
        id="semana"
        titulo="Hasta el jueves 3"
        entradilla="Solo hay tres días hasta la sesión 5: lo justo para que el esqueleto ande. Ese día se recorta lo que no esté en marcha."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="El esqueleto, en main" antetitulo="Lead técnico" tono="azul">
            El recorrido entero funciona en main, aunque sea feo, y cualquiera del equipo lo arranca siguiendo el README.
          </Tarjeta>
          <Tarjeta titulo="Una issue en marcha por persona" antetitulo="Todo el equipo" tono="verde">
            Cada persona, con su issue en marcha en su rama. Su PR fusionado, antes del 13: es un mínimo de la rúbrica.
          </Tarjeta>
          <Tarjeta titulo="Un cliente a la vista" antetitulo="Producto" tono="ambar">
            Alguien de fuera del curso con fecha para probar la 0.1 la semana del 7, antes del domingo 13.
          </Tarjeta>
        </div>
      </Bloque>

      {/* ───────────── RÚBRICA ───────────── */}
      <Bloque
        id="rubrica"
        titulo="La rúbrica de la demo: los mínimos"
        entradilla={
          <>
            Con ella se corrige la revisión de la fase 1. Si falla un mínimo, la entrega queda sin evaluar (NE). Los criterios
            dicen cuánto: seis son del equipo y uno, el último, es solo tuyo. Son <b>los mismos mínimos y los mismos siete
            criterios para todo el mundo</b>; lo que cambia es cómo se comprueba cada uno, porque un videojuego no se publica
            en una URL ni se siembra desde un script — lo mismo si lo montáis en GameMaker, en Unity o en Godot.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Tarjeta titulo="Producto web" antetitulo="Rúbrica general · startup-demo" tono="azul">
            Vale tal cual para quien monta una web con servidor y base de datos: es la que se escribió pensando en este proyecto.
          </Tarjeta>
          <Tarjeta titulo="Videojuego" antetitulo="Variante de los equipos de juego · startup-demo-juego" tono="verde">
            La misma rúbrica traducida: mismos pesos y mismo listón, otros descriptores donde la general pide algo que la
            licencia del centro no permite hacer.
          </Tarjeta>
        </div>
        <Aviso titulo="¿Ni web ni juego?" tono="ambar">
          Decidlo antes del viernes 5: se os valorará con la general y el profe escribirá la traducción de cada descriptor a
          vuestro stack. Nadie se juega la nota en algo que su herramienta no puede hacer.
        </Aviso>
        <div className="mt-4">
          <Checklist items={RUBRICA_STARTUP_DEMO.minimos.map((m) => ({ texto: m.texto }))} />
        </div>
        <Link
          href="/programacion-ia/proyecto-final-grupo/rubricas/"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-base font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Ver la rúbrica entera, criterio por criterio, y la variante de videojuego →
        </Link>
      </Bloque>

      <Bloque titulo="La rúbrica: la demo y el alcance" nivel={3}>
        <div className="space-y-8">
          {rubrica("demo")}
          {rubrica("alcance")}
        </div>
      </Bloque>

      <Bloque titulo="La rúbrica: la base técnica" nivel={3}>
        {rubrica("tecnica")}
      </Bloque>

      <Bloque titulo="La rúbrica: la calidad" nivel={3}>
        {rubrica("calidad")}
      </Bloque>

      <Bloque titulo="La rúbrica: clientes y presentación" nivel={3}>
        <div className="space-y-8">
          {rubrica("clientes")}
          {rubrica("presentacion")}
        </div>
      </Bloque>

      <Bloque titulo="La rúbrica: tu parte y tu defensa" nivel={3} entradilla="Los seis criterios de arriba son del equipo; este es solo tuyo.">
        {rubrica("aportacion")}
      </Bloque>

      {/* ───────── RÚBRICA · VARIANTE PARA VIDEOJUEGO ───────── */}
      <Bloque
        titulo="Y la misma rúbrica, en versión videojuego"
        nivel={3}
        entradilla={
          <>
            Para los equipos cuyo producto es un videojuego, lo monten en GameMaker, en Unity, en Godot o en su propio motor. Son los mismos siete criterios, los mismos pesos y el
            mismo listón: solo cambia cómo se comprueba cada cosa donde el producto no es una web. Lo que aquí se pide es{" "}
            <b>más difícil de fingir</b>, no más fácil: otro jugador que no sabe dónde pulsar, un ejecutable que se pueda
            repartir y una partida reproducida por quien no escribió ese código.
          </>
        }
      >
        <div className="space-y-8">
          {rubricaJuego("demo")}
          {rubricaJuego("alcance")}
          {rubricaJuego("tecnica")}
          {rubricaJuego("calidad")}
          {rubricaJuego("clientes")}
          {rubricaJuego("presentacion")}
          {rubricaJuego("aportacion")}
        </div>
      </Bloque>

      <Aviso titulo="Las rúbricas completas, en su página" tono="azul">
        Los siete criterios nivel por nivel, la tabla de pesos y las <b>dos variantes</b> —producto web y videojuego en
        cualquier motor de juego— están también en una página propia, a la que se llega desde la portada del proyecto sin entrar en ninguna
        sesión: <Link href="/programacion-ia/proyecto-final-grupo/rubricas/">/programacion-ia/proyecto-final-grupo/rubricas/</Link>.
      </Aviso>

      <Bloque id="calendario" titulo="Las dos semanas, de un vistazo" entradilla="Las fechas de la entrega y de la demo no se mueven; lo que entra en la 0.1, sí.">
        <LineaTiempo hitos={HITOS} />
      </Bloque>

      <div className="mt-16 flex max-w-[1100px] flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 dark:border-white/10">
        <Link
          href="/programacion-ia/proyecto-final-grupo/sesion-03/"
          className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-white/15 dark:bg-slate-900 dark:text-zinc-200 dark:hover:bg-white/5"
        >
          ← Sesión 3 · Seguimiento
        </Link>
        <Link
          href="/programacion-ia/proyecto-final-grupo/sesion-05/"
          className="rounded-xl bg-blue-700 px-5 py-2.5 text-base font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Sesión 5 · Ensayo general →
        </Link>
        <Link
          href="/programacion-ia/proyecto-final-grupo/"
          className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-white/15 dark:bg-slate-900 dark:text-zinc-200 dark:hover:bg-white/5"
        >
          El proyecto en grupo →
        </Link>
      </div>
    </div>
  );
}
