import type { Metadata } from "next";
import Visor3D from "../../_3d/Visor3D";
import { Bloque, C, Checklist, Codigo, Paso, Prompt, TONO, Tarjeta, cls } from "../../_video/piezas";
import { CabeceraSesion, ConceptosLaboratorio, EnTuJuego, IndicePasos, PieSesiones, Tropiezos, SesionCerrada, sesionAbierta } from "../sesiones";

export const metadata: Metadata = {
  title: "Sesión 8 · Release y defensa — Chispa, juego 3D multijugador",
  description:
    "Octava sesión de Chispa: medir lo que pesa el juego antes de optimizar, librerías en ficheros aparte, README, créditos, licencia, postmortem, la rúbrica punto por punto, la versión 1.0.0 y la defensa en cinco minutos.",
};

// Página para vídeo (docs/paginas-para-video.md). Fuente de verdad:
// docs/chispa/sesiones/sesion-08.md, docs/chispa/postmortem.md,
// docs/chispa/diseno.md (filtro de alcance) y, del repo del juego en la
// etiqueta v1.0.0, README.md («Lo que pesa», «Límites conocidos») y
// docs/rubrica.md. Cada «Qué se ha hecho» es un <Paso>; los prompts de «Cómo se
// pidió» van en PromptBlock.

const PASOS = [
  "Medir antes de optimizar",
  "Librerías en ficheros aparte",
  "Un README que se sostiene solo",
  "Créditos, licencia y cambios",
  "Postmortem y rúbrica",
  "Versión 1.0.0",
];

const DESPEGUE: [string, string][] = [
  ["Pesa poco", "Se mide lo que se publica y se sabe qué es lo que más pesa."],
  ["Se entiende solo", "Un README para alguien que no sabe nada del proyecto."],
  ["Créditos y licencia", "De dónde sale cada cosa y con qué permiso."],
  ["Tiene versión", "Una etiqueta en git: 1.0.0."],
  ["Cumple la rúbrica", "Punto por punto, con la evidencia localizada."],
];

// README.md del juego en v1.0.0, «Lo que pesa»: kB con gzip. El ancho de cada
// barra es su parte de la mayor (1 604 kB), con un mínimo para que se vea.
const PESO: [string, string, string][] = [
  ["Físicas (Rapier)", "1 604", "w-full"],
  ["Three.js", "157", "w-[9.8%]"],
  ["El modelo del robot", "132", "w-[8.2%]"],
  ["Red (supabase-js)", "54", "w-[3.4%]"],
  ["El modelo del escenario", "45", "w-[2.8%]"],
  ["El código del juego", "24", "w-[1.5%]"],
];

const README = ["qué es", "cómo se juega", "cómo se arranca", "cómo está hecho", "lo que pesa", "lo que no hace"];

const LIMITES: [string, string][] = [
  [
    "El arbitraje no es a prueba de trampas",
    "Las reglas las ejecuta el navegador del anfitrión, y cada jugador informa de su posición y de su resultado.",
  ],
  ["Depende de la conexión del anfitrión", "Si la tiene mala, la partida va mal para todos."],
  ["Las físicas pesan 1,6 MB comprimidas", "Van con el WebAssembly incrustado."],
  ["Un solo escenario", "Sin chat ni espectadores."],
];

const POSTMORTEM: { titulo: string; tono: "verde" | "ambar" | "gris"; puntos: string[] }[] = [
  {
    titulo: "Lo que funcionó",
    tono: "verde",
    puntos: ["Diseño en una página, con filtro de alcance.", "Las reglas, como lógica pura.", "La prueba de dos navegadores."],
  },
  {
    titulo: "Lo que costó",
    tono: "ambar",
    puntos: ["El controlador de personaje de Rapier.", "Pasar de «paseo» a «partida» en red.", "Las llamadas de dibujo."],
  },
  {
    titulo: "Lo que queda",
    tono: "gris",
    puntos: ["Un servidor que arbitre de verdad.", "El playtest en clase, con personas.", "Rivales que usen el ascensor y los turbos."],
  },
];

const MINIMOS: { texto: string; detalle: string }[] = [
  { texto: "Entorno 3D real", detalle: "Cámara en perspectiva, luces, sombras y modelos." },
  { texto: "Dos jugadores comparten la partida", detalle: "La prueba de dos navegadores: 20 comprobaciones." },
  { texto: "Carga en producción sin errores", detalle: "Publicado; la prueba falla si hay un error de consola." },
  { texto: "Ninguna clave privada en el repositorio", detalle: "Solo el fichero de ejemplo; la del juego es la publicable." },
  { texto: "Créditos y licencias", detalle: "En CREDITOS.md." },
  { texto: "Historial de git real", detalle: "Una etiqueta por sesión y commits que cuentan el proceso." },
];

const CRITERIOS: [string, number, string][] = [
  ["Multijugador en tiempo real", 20, "Salas, anfitrión, interpolación y relevo."],
  ["Diseño de juego y jugabilidad", 15, "El diseño en una página, la ayuda y el playtest."],
  ["Mundo 3D", 15, "La azotea por guion, con cielo, niebla y sombras."],
  ["Control, cámara y animación", 10, "Teclado, ratón, mando y táctil; tercera persona."],
  ["Físicas e interacción", 10, "Cápsula, rampas, escalones, ascensor y muelles."],
  ["Persistencia y seguridad", 10, "Ranking con permisos por fila y cuenta anónima."],
  ["Rendimiento y calidad técnica", 10, "Escenario fundido, 3 niveles de calidad y 33 pruebas."],
  ["Proceso, documentación y defensa", 10, "19 decisiones, un cuaderno por sesión y postmortem."],
];

const DEFENSA: [string, string][] = [
  ["Jugar", "Una partida corta en red, con dos equipos."],
  ["El diseño", "El diseño en una página, y qué se dejó fuera."],
  ["Una decisión", "La 014: un anfitrión arbitra. Y su precio."],
  ["Un tropiezo", "El ascensor que hundía al robot, o los escalones."],
  ["La rúbrica", "Punto por punto, con su evidencia."],
];

const PREGUNTAS = [
  "¿Qué viaja por la red y cada cuánto?",
  "¿Quién decide quién lleva la chispa?",
  "¿Qué pasa si el anfitrión se va?",
  "¿Por qué los otros robots no van a saltos?",
  "¿Qué impide que alguien se apunte una victoria falsa, y qué no lo impide?",
];

const PROMPT_PESO = `Dime cuánto pesa cada fichero de lo que se publica, en bruto y con gzip, y qué es lo que más pesa.`;

const PROMPT_LIBRERIAS = `Separa las librerías del código del juego para que el navegador las guarde.`;

const PROMPT_README = `Escribe el README para alguien que no sabe nada del proyecto.
Incluye los límites conocidos: lo que no hace y por qué.`;

const PROMPT_CREDITOS = `Repasa CREDITOS.md: ¿falta algo que hayamos usado?`;

const PROMPT_RUBRICA = `Recorre la rúbrica y dime, punto por punto, dónde está la evidencia.`;

const COMPROBAR = `npm run build && node herramientas/tamano.mjs
git tag                  # sesion-01 … sesion-08, v1.0.0
git checkout sesion-03   # el juego como estaba en cualquier sesión`;

export default function ChispaSesion8() {
  if (!sesionAbierta(8)) return <SesionCerrada n={8} />;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <CabeceraSesion n={8} chips={["🏷 git tag v1.0.0", "⚖️ 2 MB comprimidos", "📄 README, créditos y licencia MIT", "🎓 Rúbrica y defensa"]} />

      <IndicePasos pasos={PASOS} />

      <Bloque
        id="despegue"
        titulo="La lista de despegue"
        entradilla="El juego ya estaba completo en la sesión 7. Falta que alguien que no eres tú pueda abrirlo, jugarlo y entenderlo."
      >
        <ul className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
          {DESPEGUE.map(([t, d]) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden className="mt-1 h-6 w-6 shrink-0 rounded-md border-2 border-zinc-400 dark:border-zinc-500" />
              <span>
                <span className="block text-xl font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
                <span className={`block ${cls.texto}`}>{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </Bloque>

      {/* ───────────── QUÉ SE HA HECHO ───────────── */}
      <Paso
        id="paso-1"
        n={1}
        titulo="Medir antes de optimizar"
        entradilla={
          <>
            <C>herramientas/tamano.mjs</C> mide cada fichero de lo que se publica, en bruto y con gzip, que es como lo envía el
            servidor.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={`${cls.suave} min-w-0 text-center`}>
            <p className="text-5xl font-extrabold text-zinc-900 dark:text-zinc-100">2 MB</p>
            <p className={`mt-1 text-lg ${cls.texto}`}>pesa el juego entero, comprimido</p>
          </div>
          <div className={`rounded-2xl border p-5 text-center ${TONO.rosa.caja}`}>
            <p className={`text-5xl font-extrabold ${TONO.rosa.texto}`}>1,6 MB</p>
            <p className={`mt-1 text-lg ${TONO.rosa.tinta}`}>son el motor de físicas</p>
          </div>
        </div>
      </Paso>

      <Bloque
        titulo="Lo que pesa la versión 1.0"
        nivel={3}
        entradilla="En kB, con gzip. La primera idea era comprimir los modelos: entre los dos pesan 177 kB."
      >
        <ul className="space-y-2">
          {PESO.map(([t, kb, ancho]) => (
            <li key={t} className="grid grid-cols-1 items-center gap-x-3 gap-y-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
              <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{t}</span>
              <span className="flex items-center gap-3">
                <span className="min-w-0 flex-1">
                  <span aria-hidden className={`block h-6 min-w-[6px] rounded ${ancho} ${ancho === "w-full" ? "bg-rose-500 dark:bg-rose-400" : "bg-blue-600 dark:bg-blue-400"}`} />
                </span>
                <span className="w-24 shrink-0 text-right font-mono text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {kb} kB
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Bloque>

      <Bloque
        titulo="Lo que pesa un modelo: triángulos"
        nivel={3}
        entradilla="Los modelos pesan por sus triángulos. Aquí no eran el problema, y solo se supo al medir."
      >
        <Visor3D escena="detalle" />
      </Bloque>

      <Paso
        id="paso-2"
        n={2}
        titulo="Librerías en ficheros aparte"
        entradilla={
          <>
            En <C>vite.config.ts</C>: Rapier, Three.js y supabase-js salen cada una en su fichero, con un código en el nombre que
            cambia si cambia el contenido.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Tarjeta titulo="Las librerías" nivel={3} tono="azul" antetitulo="Se guardan un año">
            El navegador las guarda en su caché: no vuelven a bajar.
          </Tarjeta>
          <Tarjeta titulo="El juego" nivel={3} tono="verde" antetitulo="24 kB">
            Publicar una versión nueva solo hace bajar esto otra vez.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-3"
        n={3}
        titulo="Un README que se sostiene solo"
        entradilla="Escrito para alguien que no sabe nada del proyecto. Seis apartados:"
      >
        <ol className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {README.map((t, i) => (
            <li key={t} className={`${cls.tarjeta} flex min-w-0 items-center gap-3 !p-4`}>
              <span aria-hidden className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base font-extrabold ${TONO.azul.disco}`}>
                {i + 1}
              </span>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
            </li>
          ))}
        </ol>
      </Paso>

      <Bloque titulo="Los límites, escritos en el README" nivel={3} entradilla="Lo que el juego no hace, y por qué. Decirlo también es documentar.">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {LIMITES.map(([t, d]) => (
            <li key={t} className={`${cls.tarjeta} min-w-0 !p-4`}>
              <span className="block text-lg font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
              <span className={`mt-1 block ${cls.texto}`}>{d}</span>
            </li>
          ))}
        </ul>
      </Bloque>

      <Paso id="paso-4" n={4} titulo="Créditos, licencia y cambios" entradilla="Tres ficheros en la raíz del repositorio.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="CREDITOS.md" nivel={3} mono tono="morado" antetitulo="Créditos completos">
            Los modelos y las herramientas que se han usado, con sus licencias.
          </Tarjeta>
          <Tarjeta titulo="LICENSE" nivel={3} mono tono="verde" antetitulo="Licencia MIT">
            Lo que otros pueden hacer con el código del juego.
          </Tarjeta>
          <Tarjeta titulo="CHANGELOG.md" nivel={3} mono tono="azul" antetitulo="Registro de cambios">
            Qué cambia en cada versión.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-5"
        n={5}
        titulo="Postmortem y rúbrica"
        entradilla={
          <>
            <C>docs/postmortem.md</C>: qué salió bien, qué salió mal y qué queda. Y <C>docs/rubrica.md</C>: dónde está lo que pide
            cada punto.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {POSTMORTEM.map((p) => (
            <div key={p.titulo} className={`min-w-0 rounded-2xl border p-5 ${TONO[p.tono].caja}`}>
              <h3 className={`text-xl font-bold ${TONO[p.tono].tinta}`}>{p.titulo}</h3>
              <ul className={`mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed ${TONO[p.tono].tinta}`}>
                {p.puntos.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Paso>

      <Bloque titulo="La rúbrica: los seis mínimos" nivel={3} entradilla="Cada uno, con el sitio donde se comprueba.">
        <Checklist items={MINIMOS} />
      </Bloque>

      <Bloque titulo="La rúbrica: los ocho criterios" nivel={3} entradilla="Con su peso sobre 100 y la evidencia que hay en el repositorio.">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {CRITERIOS.map(([t, peso, d]) => (
            <li key={t} className={`${cls.tarjeta} flex min-w-0 items-start gap-3 !p-3`}>
              <span aria-hidden className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-extrabold ${TONO.azul.disco}`}>
                {peso}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-bold leading-tight text-zinc-900 dark:text-zinc-100">{t}</span>
                <span className={`block ${cls.texto}`}>{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </Bloque>

      <Paso id="paso-6" n={6} titulo="Versión 1.0.0" entradilla="Una etiqueta en git y la publicación en el servidor del centro.">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-zinc-900 px-3 py-1 font-mono text-xl text-emerald-300">sesion-08</span>
          <span className="rounded-md bg-zinc-900 px-3 py-1 font-mono text-xl text-emerald-300">v1.0.0</span>
          <span className={`text-lg ${cls.texto}`}>Las dos etiquetas apuntan al mismo sitio: lo mismo que en la sesión 7, publicado.</span>
        </div>
      </Paso>

      {/* ───────────── LA DEFENSA ───────────── */}
      <Bloque id="defensa" titulo="Para la defensa: cinco minutos" entradilla="En este orden.">
        <ol className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {DEFENSA.map(([t, d], i) => (
            <li key={t} className={`${cls.tarjeta} min-w-0 !p-4`}>
              <span aria-hidden className={`flex h-9 w-9 items-center justify-center rounded-full text-lg font-extrabold ${TONO.azul.disco}`}>
                {i + 1}
              </span>
              <span className="mt-2 block text-xl font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
              <span className={`mt-1 block ${cls.texto}`}>{d}</span>
            </li>
          ))}
        </ol>
      </Bloque>

      <Bloque titulo="Preguntas que hay que saber contestar" nivel={3}>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {PREGUNTAS.map((t) => (
            <li key={t} className={`min-w-0 rounded-2xl border p-4 text-lg font-semibold ${TONO.ambar.caja} ${TONO.ambar.tinta}`}>
              {t}
            </li>
          ))}
        </ul>
      </Bloque>

      {/* ───────────── CÓMO SE PIDIÓ ───────────── */}
      <Bloque id="prompts" titulo="Cómo se pidió: peso y README" entradilla="Resumen de los prompts de la sesión.">
        <div className="space-y-4">
          <Prompt text={PROMPT_PESO} etiqueta="Prompt · medir" />
          <Prompt text={PROMPT_LIBRERIAS} etiqueta="Prompt · las librerías" />
          <Prompt text={PROMPT_README} etiqueta="Prompt · el README" />
        </div>
      </Bloque>

      <Bloque titulo="Cómo se pidió: créditos y rúbrica" nivel={3}>
        <div className="space-y-4">
          <Prompt text={PROMPT_CREDITOS} etiqueta="Prompt · los créditos" />
          <Prompt text={PROMPT_RUBRICA} etiqueta="Prompt · la rúbrica" />
        </div>
      </Bloque>

      <Bloque
        id="decision"
        titulo="Lo que queda fuera de la 1.0"
        etiqueta="La decisión es tuya · El filtro de alcance"
        entradilla="Se decidió el primer día, en el diseño de una página. Todo lo que estaba en «fuera» siguió fuera."
      >
        <ul className="flex flex-wrap gap-2">
          {["varios escenarios", "chat", "personalizar el robot más allá del color", "partidas con espectadores", "un servidor propio que arbitre"].map((t) => (
            <li key={t} className={`rounded-full border px-3 py-1 text-lg font-semibold ${TONO.rosa.chip}`}>
              {t}
            </li>
          ))}
        </ul>
        <div className={`mt-4 rounded-2xl border p-5 ${TONO.verde.caja}`}>
          <p className={`text-xl font-bold ${TONO.verde.tinta}`}>El juego se acabó porque era pequeño.</p>
        </div>
      </Bloque>

      <Bloque id="laboratorio" titulo="Conceptos del laboratorio" entradilla="Los que repasa esta sesión. Cada uno lleva a su escena del Laboratorio 3D.">
        <ConceptosLaboratorio
          items={[
            ["Una malla son triángulos", "objetos"],
            ["Más triángulos, más coste", "objetos"],
            ["El presupuesto de un juego web", "rendimiento"],
          ]}
        />
      </Bloque>

      <Bloque id="comprobar" titulo="Para comprobarlo" anchoJunto={600} junto={<Codigo code={COMPROBAR} etiqueta="Terminal · en la carpeta del juego" />}>
        <Checklist
          items={[
            { texto: "La tabla de pesos: cada fichero, en bruto y con gzip." },
            { texto: "Las etiquetas: una por sesión y la de la versión." },
            { texto: "Cualquier sesión se puede volver a ver tal como estaba." },
          ]}
        />
      </Bloque>

      <Tropiezos
        items={[
          [
            "Optimizar a ciegas",
            "La primera idea era comprimir los modelos. Midiendo, entre los dos pesan 177 kB y las físicas, 1 604. El orden importa.",
          ],
          [
            "Volver a una sesión anterior",
            <>
              Tras <C>git checkout sesion-0N</C> hay que repetir <C>npm install</C>: las dependencias cambian de una sesión a
              otra.
            </>,
          ],
        ]}
      />

      <EnTuJuego
        idea="La lista de despegue es la misma en todos."
        coches="Mide lo que pesa antes de tocar los modelos de los coches: puede que el peso esté en otro sitio."
        aventura="Apunta de dónde sale cada modelo, cada textura y cada sonido, y con qué licencia."
        plataformas="Un README que diga también lo que el juego no hace, y una etiqueta con la versión."
      />

      <PieSesiones actual={8} />
    </div>
  );
}
