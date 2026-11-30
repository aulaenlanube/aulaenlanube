import type { Metadata } from "next";
import Visor3D from "../../_3d/Visor3D";
import { Bloque, C, Checklist, Codigo, DosColumnas, Paso, Prompt, TONO, Tarjeta, cls } from "../../_video/piezas";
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
  title: "Sesión 7 · Juego completo: estados, interfaz, sonido y pruebas — Chispa, juego 3D multijugador",
  description:
    "Séptima sesión de Chispa: sonido generado con Web Audio, partículas, temblor de cámara, el escenario fundido de 117 mallas a 13, tres niveles de calidad, controles táctiles, ayuda, comprobaciones automáticas y playtest.",
};

// Página para vídeo (docs/paginas-para-video.md). Fuente de verdad:
// docs/chispa/sesiones/sesion-07.md, las decisiones 017 a 019 de
// docs/chispa/decisiones.md y docs/playtest.md del juego. Cada «Qué se ha
// hecho» es un <Paso>; los prompts de «Cómo se pidió» van en PromptBlock. Los
// visores son los del grupo «Rendimiento» del laboratorio.

const PASOS = [
  "Sonido sin ficheros",
  "Partículas",
  "Sensación de juego",
  "Rendimiento",
  "Ajustes",
  "Móvil y tableta",
  "Ayuda y pantalla de carga",
  "Comprobaciones automáticas",
  "Playtest",
];

const JUGO: [string, string][] = [
  ["Temblor de cámara", "al recibir un golpe"],
  ["El campo de visión se abre", "al embestir"],
  ["Haz de luz", "sobre quien lleva la chispa"],
  ["Flecha en el borde", "cuando la chispa no se ve"],
];

const CALIDAD: [string, string, string, "verde" | "ambar" | "gris"][] = [
  ["Calidad alta", "Unas 190 llamadas con 4 robots", "Con sombras, cada robot se dibuja dos veces.", "verde"],
  ["Calidad media", "Unas 110 llamadas con 4 robots", "Los robots llevan una sombra de disco.", "ambar"],
  ["Calidad baja", "Sin sombras y a resolución 1", "Los robots llevan también la sombra de disco.", "gris"],
];

const PLAYTEST: [string, string][] = [
  ["No se sabía dónde estaba la chispa", "Haz de luz sobre el portador y flecha en el borde."],
  ["La cámara rozaba las rampas", "Se levanta si tiene suelo justo debajo."],
  ["185 llamadas con un solo robot", "Escenario fundido por material: de 117 mallas a 13."],
  ["Con 8 robots, las sombras lo duplican", "En calidad media y baja, sombra de disco."],
  ["El menú no cabía en 720 px de alto", "Ajustes en un desplegable y márgenes menores."],
  ["Demasiados avisos de robos ajenos", "Como mucho, dos avisos a la vez."],
];

const PROMPT_SONIDO = `Añade sonido sin ficheros de audio: efectos con Web Audio para saltar, aterrizar, embestir, golpe,
coger, robar, turbo, cuenta atrás y final.
Y una música sencilla que se pueda apagar.`;

const PROMPT_FUNDIR = `Mira las llamadas de dibujo (F3).
Funde las mallas del escenario que comparten material y dime cuántas quedan.`;

const PROMPT_PARTICULAS = `Un sistema de partículas con una sola llamada de dibujo,
sin crear ni destruir nada durante la partida.`;

const PROMPT_TACTIL = `Controles táctiles que escriban en la misma entrada que el teclado.`;

const PROMPT_RAROS = `Juega una partida simulada y dime qué números te parecen raros.`;

const COMPROBAR = `npm run pruebas
npm run prueba:red`;

export default function ChispaSesion7() {
  if (!sesionAbierta(7)) return <SesionCerrada n={7} />;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <CabeceraSesion n={7} chips={["🔊 15 efectos y música, sin ficheros", "✨ Partículas", "📉 De 117 mallas a 13", "📱 Móvil y tableta", "📝 Playtest"]} />

      <IndicePasos pasos={PASOS} />

      <Bloque
        id="jugo"
        titulo="El mismo golpe, con y sin"
        entradilla="Lo que separa una demo de un juego es la sensación de juego, el «jugo»: que lo que pasa se note."
      >
        <DosColumnas
          centro="→"
          a={{
            titulo: "Sin",
            antetitulo: "Sesión 6",
            tono: "gris",
            puntos: ["El golpe no suena.", "No salta nada.", "La cámara no se mueve.", "Si la chispa no se ve, no se sabe dónde está."],
          }}
          b={{
            titulo: "Con",
            antetitulo: "Sesión 7",
            tono: "verde",
            puntos: ["El golpe suena.", "Saltan chispas.", "La cámara tiembla.", "Una flecha señala la chispa."],
          }}
        />
        <p className={`mt-4 max-w-4xl text-lg ${cls.texto}`}>Las reglas son las mismas en las dos columnas.</p>
      </Bloque>

      {/* ───────────── QUÉ SE HA HECHO ───────────── */}
      <Paso
        id="paso-1"
        n={1}
        titulo="Sonido sin ficheros"
        entradilla={
          <>
            <C>src/audio/sonido.ts</C>: todo hecho con <b>Web Audio</b> (osciladores, ruido y envolventes). Ni un fichero de
            audio.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="15 efectos" nivel={3} tono="azul" antetitulo="Lo que pasa, suena">
            Saltar, aterrizar, embestir, el golpe, coger, robar, el turbo, la cuenta atrás, el final…
          </Tarjeta>
          <Tarjeta titulo="Una música de fondo" nivel={3} tono="morado" antetitulo="Sencilla">
            Se puede apagar.
          </Tarjeta>
          <Tarjeta titulo="Lejos suena más bajo" nivel={3} tono="verde" antetitulo="Con distancia">
            Lo que pasa lejos de ti se oye menos.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-2"
        n={2}
        titulo="Partículas"
        entradilla={
          <>
            <C>src/mundo/particulas.ts</C>: <b>900 huecos que se reutilizan</b>, dibujados de una sola vez. Nada se crea ni se
            destruye durante la partida.
          </>
        }
      >
        <ul className="flex flex-wrap gap-2">
          {["estela de la embestida", "polvo al aterrizar", "destellos al coger", "destellos al robar", "destellos al recibir un golpe"].map((t) => (
            <li key={t} className={`rounded-full border px-3 py-1 text-lg font-semibold ${TONO.ambar.chip}`}>
              {t}
            </li>
          ))}
        </ul>
      </Paso>

      <Paso id="paso-3" n={3} titulo="Sensación de juego" entradilla="Cuatro detalles que no cambian las reglas y lo cambian todo.">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JUGO.map(([t, d]) => (
            <li key={t} className={`${cls.tarjeta} min-w-0`}>
              <span className="block text-xl font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
              <span className={`mt-1 block ${cls.texto}`}>{d}</span>
            </li>
          ))}
        </ul>
      </Paso>

      <Paso
        id="paso-4"
        n={4}
        titulo="Rendimiento"
        entradilla={
          <>
            En <C>src/mundo/azotea.ts</C>, las mallas del escenario se funden: una por material. Cada malla es una{" "}
            <b>llamada de dibujo</b>.
          </>
        }
      >
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className={`${cls.suave} min-w-0 text-center`}>
            <p className="text-5xl font-extrabold text-zinc-900 dark:text-zinc-100">117</p>
            <p className={`mt-1 text-lg ${cls.texto}`}>mallas en el escenario</p>
          </div>
          <span aria-hidden className="text-center text-4xl font-extrabold text-zinc-500 dark:text-zinc-400">
            →
          </span>
          <div className={`rounded-2xl border p-5 text-center ${TONO.verde.caja}`}>
            <p className={`text-5xl font-extrabold ${TONO.verde.texto}`}>13</p>
            <p className={`mt-1 text-lg ${TONO.verde.tinta}`}>una por material</p>
          </div>
        </div>
      </Paso>

      <Bloque
        titulo="Tres niveles de calidad"
        nivel={3}
        entradilla="Los elige el jugador en el menú. Cambian lo que más cuesta: la resolución y las sombras."
      >
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CALIDAD.map(([t, cifra, d, tono]) => (
            <li key={t} className={`min-w-0 rounded-2xl border p-5 ${TONO[tono].caja}`}>
              <span className={`block text-xl font-bold ${TONO[tono].tinta}`}>{t}</span>
              <span className={`mt-1 block text-lg font-semibold ${TONO[tono].texto}`}>{cifra}</span>
              <span className={`mt-2 block text-base leading-relaxed ${TONO[tono].tinta}`}>{d}</span>
            </li>
          ))}
        </ul>
      </Bloque>

      <Bloque
        titulo="Menos llamadas, en el laboratorio"
        nivel={3}
        entradilla="La idea de fondo es la misma: mandar muchas cosas de una vez. Chispa funde el escenario en vez de instanciarlo, porque casi nada es una copia idéntica."
      >
        <Visor3D escena="instancias" />
      </Bloque>

      <Bloque
        titulo="Cerca y lejos, en el laboratorio"
        nivel={3}
        entradilla="El otro recurso para ahorrar: el detalle solo se paga donde se aprecia."
      >
        <Visor3D escena="lod" />
      </Bloque>

      <Paso
        id="paso-5"
        n={5}
        titulo="Ajustes"
        entradilla={
          <>
            <C>src/ajustes.ts</C>: tres ajustes que se guardan de una vez para otra.
          </>
        }
      >
        <ul className="grid grid-cols-3 gap-3">
          {["volumen", "música", "calidad"].map((t) => (
            <li key={t} className={`${cls.tarjeta} !p-4 text-center text-xl font-bold text-zinc-900 dark:text-zinc-100`}>
              {t}
            </li>
          ))}
        </ul>
      </Paso>

      <Paso
        id="paso-6"
        n={6}
        titulo="Móvil y tableta"
        entradilla={
          <>
            <C>src/ui/tactil.ts</C>: los controles táctiles escriben en la misma entrada que el teclado. El resto del juego no
            se entera.
          </>
        }
      >
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {["🕹 joystick para moverse", "👆 zona para mirar", "🔘 botones para saltar y embestir"].map((t) => (
            <li key={t} className={`${cls.suave} !p-4 text-lg font-bold text-zinc-900 dark:text-zinc-100`}>
              {t}
            </li>
          ))}
        </ul>
      </Paso>

      <Paso id="paso-7" n={7} titulo="Ayuda y pantalla de carga" entradilla="Lo que necesita quien abre el juego por primera vez.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Tarjeta titulo="La ayuda" nivel={3} tono="azul" antetitulo="Cómo se juega">
            Se abre con la tecla H o con el botón «?».
          </Tarjeta>
          <Tarjeta titulo="La pantalla de carga" nivel={3} tono="ambar" antetitulo="Con aviso">
            Si el juego no puede arrancar, lo dice.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-8"
        n={8}
        titulo="Comprobaciones automáticas"
        entradilla={
          <>
            <C>.github/workflows/ci.yml</C>: en cada subida, GitHub repite tres comprobaciones.
          </>
        }
      >
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {["tipos", "pruebas", "compilación"].map((t, i) => (
            <li key={t} className={`${cls.tarjeta} flex items-center justify-center gap-3 !p-4`}>
              <span aria-hidden className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base font-extrabold ${TONO.verde.disco}`}>
                {i + 1}
              </span>
              <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
            </li>
          ))}
        </ol>
      </Paso>

      <Paso
        id="paso-9"
        n={9}
        titulo="Playtest"
        entradilla={
          <>
            <C>docs/playtest.md</C>: <b>doce problemas</b> vistos jugando y qué se hizo con cada uno. Seis de ellos:
          </>
        }
      >
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {PLAYTEST.map(([visto, hecho]) => (
            <li key={visto} className={`${cls.tarjeta} min-w-0 !p-4`}>
              <span className="block text-lg font-bold text-zinc-900 dark:text-zinc-100">{visto}</span>
              <span className={`mt-1 block ${cls.texto}`}>{hecho}</span>
            </li>
          ))}
        </ul>
      </Paso>

      {/* ───────────── CÓMO SE PIDIÓ ───────────── */}
      <Bloque id="prompts" titulo="Cómo se pidió: sonido y dibujo" entradilla="Resumen de los prompts de la sesión.">
        <div className="space-y-4">
          <Prompt text={PROMPT_SONIDO} etiqueta="Prompt · el sonido" />
          <Prompt text={PROMPT_FUNDIR} etiqueta="Prompt · las llamadas de dibujo" />
          <Prompt text={PROMPT_PARTICULAS} etiqueta="Prompt · las partículas" />
        </div>
      </Bloque>

      <Bloque titulo="Cómo se pidió: táctil y números raros" nivel={3}>
        <div className="space-y-4">
          <Prompt text={PROMPT_TACTIL} etiqueta="Prompt · los controles táctiles" />
          <Prompt text={PROMPT_RAROS} etiqueta="Prompt · una partida simulada" />
        </div>
      </Bloque>

      <DecisionDestacada
        num="017"
        titulo="El sonido se genera, no se descarga"
        elegido="Efectos y música hechos con código: Web Audio, con osciladores y ruido."
        descartado="Descargar los efectos de una biblioteca libre."
        precio="Cero megas, cero licencias que apuntar y cada sonido se afina cambiando un número. Para un juego de robots, el sonido sintético encaja."
      />

      <Decisiones
        items={[
          ["017", "Sonido generado", "Sin peso y sin licencias. Cada sonido se afina cambiando un número."],
          [
            "018",
            "Fundir el escenario al cargar",
            "117 llamadas de dibujo pasan a 13 sin tocar el modelo. Fundirlo en Blender perdería las propiedades de cada objeto.",
          ],
          [
            "019",
            "Calidad por niveles, a mano",
            "El jugador sabe qué equipo tiene. Ajustarla sola puede bajarla por un tirón pasajero y no volver a subirla.",
          ],
        ]}
      />

      <Bloque id="laboratorio" titulo="Conceptos del laboratorio" entradilla="Los que toca esta sesión. Cada uno lleva a su escena del Laboratorio 3D.">
        <ConceptosLaboratorio
          items={[
            ["Muchos objetos, una sola llamada", "rendimiento"],
            ["El presupuesto de un juego web", "rendimiento"],
            ["Cerca y lejos: niveles de detalle", "rendimiento"],
          ]}
        />
      </Bloque>

      <Bloque id="comprobar" titulo="Para comprobarlo" anchoJunto={600} junto={<Codigo code={COMPROBAR} etiqueta="Terminal · en la carpeta del juego" />}>
        <Checklist
          items={[
            {
              texto: "F3 enseña las llamadas de dibujo.",
              detalle: "Con 4 robots, unas 190 en calidad alta y unas 110 en media.",
            },
            { texto: "Menú → Ajustes → Calidad baja: sin sombras y a resolución 1." },
            {
              texto: "En un móvil aparece el joystick.",
              detalle: "También con las herramientas del navegador en modo táctil.",
            },
          ]}
        />
      </Bloque>

      <Tropiezos
        items={[
          [
            "Fundir el escenario no bajó el total",
            "Bajaron las llamadas del escenario, de 117 a 13, pero lo que pesaba eran los robots: cada uno son 21 piezas y, con sombras, se dibujan dos veces. De ahí la sombra de disco. Medir antes de creer.",
          ],
          [
            "Al fundir, las físicas se quedaban sin suelo",
            "Las mallas originales salen de la escena, y de ellas se sacaba el collider. Ahora se conservan para las físicas.",
          ],
          [
            "El audio no suena hasta que tocas algo",
            "Es una norma de los navegadores. El contexto de audio se crea con el primer clic o la primera tecla.",
          ],
          [
            "La música se descuadraba",
            <>
              Cada nota se programaba con <C>setInterval</C>, que no es exacto. Ahora solo se dejan programadas las notas del
              próximo cuarto de segundo en el reloj del audio, que sí lo es.
            </>,
          ],
        ]}
      />

      <EnTuJuego
        idea="La pregunta es la misma en todos: cuando pasa algo importante, ¿se nota?"
        coches="Que el derrape suene y levante polvo, y que el campo de visión se abra al acelerar."
        aventura="Que abrir un cofre suene y suelte destellos, y que una flecha señale el objetivo si no se ve."
        plataformas="Polvo al aterrizar, un sonido para cada salto y un temblor al recibir un golpe."
      />

      <PieSesiones actual={7} />
    </div>
  );
}
