import type { Metadata } from "next";
import Visor3D from "../../_3d/Visor3D";
import { Bloque, C, Checklist, Codigo, Paso, Prompt, TONO, Tarjeta, cls } from "../../_video/piezas";
import {
  CabeceraSesion,
  ConceptosLaboratorio,
  DecisionDestacada,
  Decisiones,
  EnTuJuego,
  IndicePasos,
  PieSesiones,
  Tropiezos,
  SesionCerrada,
  sesionAbierta,
} from "../sesiones";

export const metadata: Metadata = {
  title: "Sesión 6 · Multijugador II: fluido, justo y persistente — Chispa, juego 3D multijugador",
  description:
    "Sexta sesión de Chispa: interpolación con 100 ms de retraso, un anfitrión que arbitra y su relevo, vestíbulo, ranking en la base de datos con permisos por fila y una partida entera probada con dos navegadores.",
};

// Página para vídeo (docs/paginas-para-video.md). Fuente de verdad:
// docs/chispa/sesiones/sesion-06.md y las decisiones 014 a 016 de
// docs/chispa/decisiones.md. Cada «Qué se ha hecho» es un <Paso>; los prompts
// de «Cómo se pidió» van en PromptBlock. El visor es la escena «red» del
// laboratorio (app/programacion-ia/_3d/pasos.ts).

const PASOS = [
  "Interpolación",
  "Un anfitrión que arbitra",
  "Embestidas en red",
  "Relevo de anfitrión",
  "El vestíbulo",
  "La base de datos",
  "Guardado y ranking",
  "Una partida entera de prueba",
];

const PROBLEMAS: [string, string, string, "azul" | "morado" | "verde"][] = [
  ["Fluido", "Los demás robots van a saltos", "Interpolar: pintarlos una décima de segundo en el pasado.", "azul"],
  ["Justo", "Dos creen haber cogido la chispa", "Un anfitrión que arbitra. Y si se va, otro hereda.", "morado"],
  ["Persistente", "Al cerrar la ventana se pierde todo", "Una base de datos y un ranking.", "verde"],
];

const PROMPT_INTERPOLAR = `Los otros robots van a saltos. Quiero interpolación:
píntalos 100 ms en el pasado entre las dos posiciones que rodean ese instante.
Como lógica pura, con pruebas. Ten en cuenta que los relojes de dos equipos no coinciden.`;

const PROMPT_ANFITRION = `Las reglas solo las ejecuta el anfitrión: el más antiguo de la sala según Presence.
Envía el estado 5 veces por segundo y las jugadas cuando ocurren.
Los demás no deciden nada.`;

const PROMPT_RELEVO = `Si el anfitrión se va, que herede el siguiente sin que la partida se pare.`;

const PROMPT_RANKING = `Tablas para el ranking con RLS: cualquiera con sesión lee; cada uno escribe solo lo suyo.
Dime qué podría falsear un jugador y cómo lo limitamos.`;

const COMPROBAR = `npm run pruebas                       # 33 pruebas (reglas, interpolación, protocolo)
bash herramientas/migrar.sh           # crea las tablas (se puede repetir)
node herramientas/dos-jugadores.mjs   # una partida entera con dos navegadores`;

const flecha = (
  <span aria-hidden className="text-center text-4xl font-extrabold text-zinc-500 dark:text-zinc-400">
    →
  </span>
);

export default function ChispaSesion6() {
  if (!sesionAbierta(6)) return <SesionCerrada n={6} />;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <CabeceraSesion n={6} chips={["🎞 Interpolación · 100 ms", "⚖️ Un anfitrión que arbitra", "🗄 Ranking con permisos", "🧪 33 pruebas y 20 comprobaciones en red"]} />

      <IndicePasos pasos={PASOS} />

      <Bloque
        id="problemas"
        titulo="Tres problemas, tres soluciones"
        entradilla="La sesión 5 acabó con dos robots en la misma azotea. Faltaba que fuera fluido, justo y persistente."
      >
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROBLEMAS.map(([palabra, problema, solucion, tono]) => (
            <li key={palabra} className={`min-w-0 rounded-2xl border p-5 ${TONO[tono].caja}`}>
              <span className={`block text-base font-bold uppercase tracking-wider ${TONO[tono].texto}`}>{palabra}</span>
              <span className={`mt-1 block text-xl font-bold ${TONO[tono].tinta}`}>{problema}</span>
              <span className={`mt-2 block text-lg ${TONO[tono].tinta}`}>{solucion}</span>
            </li>
          ))}
        </ol>
      </Bloque>

      {/* ───────────── QUÉ SE HA HECHO ───────────── */}
      <Paso
        id="paso-1"
        n={1}
        titulo="Interpolación"
        entradilla={
          <>
            <C>src/red/interpolacion.ts</C>, lógica pura con pruebas. Es como ver un partido <b>con una décima de retraso</b>{" "}
            para verlo sin cortes.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="100 ms en el pasado" nivel={3} tono="azul" antetitulo="La regla">
            Cada robot remoto se pinta entre dos posiciones recibidas.
          </Tarjeta>
          <Tarjeta titulo="Si faltan mensajes" nivel={3} tono="ambar" antetitulo="La red falla">
            Un instante de inercia y luego se queda quieto.
          </Tarjeta>
          <Tarjeta titulo="Las reapariciones" nivel={3} tono="gris" antetitulo="La excepción">
            No se interpolan.
          </Tarjeta>
        </div>
      </Paso>

      <Bloque
        titulo="De ir a saltos a ir fluido"
        nivel={3}
        entradilla="Los cuatro pasos de la escena del laboratorio: tu pantalla, lo que viaja, sin interpolar e interpolando."
      >
        <Visor3D escena="red" />
      </Bloque>

      <Paso
        id="paso-2"
        n={2}
        titulo="Un anfitrión que arbitra"
        entradilla={
          <>
            En <C>src/partida.ts</C>: quien lleva más tiempo en la sala hace de <b>árbitro</b>. Los demás copian lo que él
            decide.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="Ejecuta las reglas" nivel={3} tono="morado" antetitulo="Solo él">
            Y mueve a los rivales del ordenador.
          </Tarjeta>
          <Tarjeta titulo="Envía el estado" nivel={3} tono="morado" antetitulo="5 veces por segundo">
            Quién lleva la chispa, las baterías y el reloj.
          </Tarjeta>
          <Tarjeta titulo="Envía las jugadas" nivel={3} tono="morado" antetitulo="Al momento">
            Cada cosa que pasa, en cuanto pasa.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-3"
        n={3}
        titulo="Embestidas en red"
        entradilla="Como en un partido: tú dices «la he tocado» y el árbitro decide."
      >
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className={`${cls.suave} min-w-0`}>
            <p className={`text-base font-bold uppercase tracking-wider ${TONO.gris.texto}`}>Quien embiste</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">se lo dice al anfitrión: «he embestido a X»</p>
          </div>
          {flecha}
          <div className={`rounded-2xl border p-5 ${TONO.morado.caja}`}>
            <p className={`text-base font-bold uppercase tracking-wider ${TONO.morado.texto}`}>El anfitrión</p>
            <p className={`mt-1 text-lg ${TONO.morado.tinta}`}>lo comprueba con sus posiciones, con un margen por el retraso</p>
          </div>
          {flecha}
          <div className={`${cls.suave} min-w-0`}>
            <p className={`text-base font-bold uppercase tracking-wider ${TONO.gris.texto}`}>Todos</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">reciben la jugada: «la chispa cambia de manos»</p>
          </div>
        </div>
      </Paso>

      <Paso
        id="paso-4"
        n={4}
        titulo="Relevo de anfitrión"
        entradilla="Si el anfitrión se va, la partida no se para."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Tarjeta titulo="Hereda el siguiente" nivel={3} tono="verde" antetitulo="Quién">
            El siguiente más antiguo de la sala se queda con la partida, rivales del ordenador incluidos.
          </Tarjeta>
          <Tarjeta titulo="Una copia del estado" nivel={3} tono="azul" antetitulo="Por qué puede">
            Todos la tenían: la recibían 5 veces por segundo.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-5"
        n={5}
        titulo="El vestíbulo"
        entradilla={
          <>
            En <C>src/ui/hud.ts</C>. Mientras llega la gente, se pasea por la azotea.
          </>
        }
      >
        <ul className="flex flex-wrap gap-2">
          {["el código de la sala", "la lista de jugadores", "añadir o quitar rivales del ordenador", "botón de empezar", "copiar el enlace"].map((t) => (
            <li key={t} className={`rounded-full border px-3 py-1 text-lg font-semibold ${TONO.azul.chip}`}>
              {t}
            </li>
          ))}
        </ul>
        <p className={`mt-4 max-w-4xl text-lg ${cls.texto}`}>Los rivales y el botón de empezar son cosa del anfitrión.</p>
      </Paso>

      <Paso
        id="paso-6"
        n={6}
        titulo="La base de datos"
        entradilla={
          <>
            <C>supabase/migraciones/001_ranking.sql</C>: jugadores, resultados y una vista con el ranking. Con permisos por
            fila (<b>RLS</b>).
          </>
        }
      >
        <div className={`rounded-2xl border p-5 ${TONO.verde.caja}`}>
          <p className={`text-base font-bold uppercase tracking-wider ${TONO.verde.texto}`}>Como la ficha del gimnasio</p>
          <p className={`mt-1 text-xl font-bold ${TONO.verde.tinta}`}>
            La ve todo el mundo en el tablón, pero solo tú escribes en la tuya.
          </p>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="Leer" nivel={3} tono="azul" antetitulo="Cualquiera con sesión">
            Cada uno lee todo.
          </Tarjeta>
          <Tarjeta titulo="Escribir" nivel={3} tono="verde" antetitulo="Solo lo tuyo">
            Tu ficha y tu resultado. Nada de otro.
          </Tarjeta>
          <Tarjeta titulo="Sin sesión" nivel={3} tono="rosa" antetitulo="Nada">
            La API del ranking responde 401.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-7"
        n={7}
        titulo="Guardado y ranking"
        entradilla={
          <>
            <C>src/datos/ranking.ts</C>: al acabar una partida entre personas, cada jugador apunta su fila. El menú enseña los
            cinco primeros.
          </>
        }
      />

      <Paso
        id="paso-8"
        n={8}
        titulo="Una partida entera de prueba"
        entradilla="La prueba de dos navegadores juega ahora de principio a fin: 20 comprobaciones."
      >
        <ol className="flex flex-wrap gap-2">
          {["sala", "rival", "empezar", "coger", "robar", "final", "ranking", "relevo de anfitrión"].map((t, i) => (
            <li key={t} className={`rounded-full border px-3 py-1 text-lg font-semibold ${TONO.verde.chip}`}>
              <span aria-hidden>{i + 1} · </span>
              {t}
            </li>
          ))}
        </ol>
      </Paso>

      {/* ───────────── CÓMO SE PIDIÓ ───────────── */}
      <Bloque id="prompts" titulo="Cómo se pidió: fluido y justo" entradilla="Resumen de los prompts de la sesión.">
        <div className="space-y-4">
          <Prompt text={PROMPT_INTERPOLAR} etiqueta="Prompt · la interpolación" />
          <Prompt text={PROMPT_ANFITRION} etiqueta="Prompt · el anfitrión" />
        </div>
      </Bloque>

      <Bloque titulo="Cómo se pidió: relevo y ranking" nivel={3}>
        <div className="space-y-4">
          <Prompt text={PROMPT_RELEVO} etiqueta="Prompt · el relevo" />
          <Prompt text={PROMPT_RANKING} etiqueta="Prompt · el ranking" />
        </div>
      </Bloque>

      <DecisionDestacada
        num="014"
        titulo="Un jugador hace de anfitrión y arbitra"
        elegido="Las reglas las ejecuta un solo navegador: el del jugador más antiguo de la sala. Si se va, hereda el siguiente."
        descartado="Que cada navegador ejecute las reglas por su cuenta: acaban discrepando y dos jugadores «tienen» la chispa a la vez. Y un servidor propio que arbitre: no lo hay."
        precio="Con un solo árbitro no hay discusiones. El precio es fiarse de él: no es a prueba de tramposos y, si su conexión va mal, la partida va mal para todos."
      />

      <Decisiones
        items={[
          ["014", "Anfitrión con autoridad", "Un solo árbitro: nadie discute quién lleva la chispa. A cambio, hay que fiarse de él."],
          [
            "015",
            "Interpolar con 100 ms",
            "Se ve fluido con muy poco código y nunca enseña algo que no ha pasado. Predecir se equivoca en cada giro.",
          ],
          [
            "016",
            "Cada jugador apunta su resultado",
            "«Esta fila es mía» sí lo puede comprobar la base de datos. Que el anfitrión diga la verdad sobre los demás, no.",
          ],
        ]}
      />

      <Bloque id="laboratorio" titulo="Conceptos del laboratorio" entradilla="El que toca esta sesión, con sus cuatro pasos. Lleva a su escena del Laboratorio 3D.">
        <ConceptosLaboratorio items={[["Lo que viaja por la red", "red"]]} />
      </Bloque>

      <Bloque id="comprobar" titulo="Para comprobarlo" anchoJunto={700} junto={<Codigo code={COMPROBAR} etiqueta="Terminal · en la carpeta del juego" />}>
        <Checklist
          items={[
            { texto: "Con dos ventanas: el otro robot ya no va a saltos." },
            { texto: "Cierra la ventana del anfitrión en mitad de una partida: la otra sigue." },
            { texto: "En el servidor, sin sesión, la API del ranking responde 401." },
          ]}
        />
      </Bloque>

      <Tropiezos
        titulo="Tropiezos: los permisos"
        entradilla="El que más enseña de la sesión: qué protege de verdad los datos, y qué no."
        items={[
          [
            "«Publicable» no es «sin protección»",
            <>
              Con la clave publicable y sin sesión, las tablas no devuelven nada: cada tabla tiene sus políticas. Sin políticas
              de <C>update</C> ni <C>delete</C> en los resultados, lo apuntado no se toca.
            </>,
          ],
          [
            "Lo que un tramposo sí podría hacer",
            "Apuntarse un 100 % en una partida que no ha ganado. Se recorta con límites en la tabla, una sola fila por jugador y partida, y un solo ganador por partida. No es infalible: haría falta un servidor que arbitre. Queda escrito.",
          ],
        ]}
      />

      <Tropiezos
        id="tropiezos-red"
        titulo="Tropiezos: relojes y esperas"
        items={[
          [
            "Dos relojes que no coinciden",
            "Las posiciones llevan la hora de quien las envía. Quien las recibe calcula el desfase con el mensaje que menos ha tardado.",
          ],
          [
            "El ascensor, a saltos para los invitados",
            "Recibían el reloj 5 veces por segundo. Ahora cada uno lo adelanta por su cuenta entre un estado y el siguiente.",
          ],
          [
            "La prueba esperaba un tiempo fijo",
            "Sin tarjeta gráfica el juego va a cámara lenta y la prueba fallaba. Las pruebas esperan a que pase algo, no a que pase el tiempo.",
          ],
        ]}
      />

      <EnTuJuego
        idea="La pregunta es la misma en todos: cuando dos pantallas no están de acuerdo, ¿quién decide?"
        coches="Quién cruza antes la meta lo decide uno solo, no cada pantalla por su cuenta."
        aventura="Quién ha cogido el objeto lo decide el anfitrión. Los demás copian."
        plataformas="La mejor marca de cada uno va en su ficha: la ven todos, la escribe solo él."
      />

      <PieSesiones actual={6} />
    </div>
  );
}
