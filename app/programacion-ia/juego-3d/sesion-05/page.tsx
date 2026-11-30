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
  title: "Sesión 5 · Multijugador I: verse en la misma sala — Chispa, juego 3D multijugador",
  description:
    "Quinta sesión de Chispa: salas con código de cuatro letras, presencia y mensajes con Supabase Realtime, la posición de un robot en seis números enviados 15 veces por segundo y una prueba con dos navegadores.",
};

// Página para vídeo (docs/paginas-para-video.md). Fuente de verdad:
// docs/chispa/sesiones/sesion-05.md y las decisiones 011 a 013 de
// docs/chispa/decisiones.md. Cada «Qué se ha hecho» es un <Paso>; los prompts
// de «Cómo se pidió» van en PromptBlock. Los visores son escenas del
// laboratorio (app/programacion-ia/_3d/pasos.ts). Privacidad: el servidor es
// «el servidor del centro»; ni direcciones ni claves.

const PASOS = ["La conexión", "La sala", "El protocolo", "Robots remotos", "El menú", "Secretos fuera del repo", "Dos navegadores"];

const GRUPO: [string, string, string][] = [
  ["La sala", "El grupo", "Un canal por código: quien tiene las cuatro letras, entra."],
  ["Presence", "El «en línea»", "Dice quién está en la sala en cada momento."],
  ["Broadcast", "Escribir en el grupo", "Reparte cada mensaje a todos los demás."],
];

const SEIS: [string, string][] = [
  ["x", "posición"],
  ["y", "posición"],
  ["z", "posición"],
  ["giro", "hacia dónde mira"],
  ["animación", "y si está en pie"],
  ["instante", "cuándo se envió"],
];

const PROMPT_CONEXION = `Añade supabase-js. El juego habla con /supabase en su mismo origen;
en desarrollo, que Vite lo reenvíe al servidor (variable SUPABASE_DESTINO en .env.local).
La clave publicable, en VITE_SUPABASE_CLAVE. Nada de eso en git.`;

const PROMPT_SALA = `Haz una clase Sala sobre un canal de Realtime:
Presence para saber quién está y Broadcast para los mensajes.
Sin tocar la base de datos.`;

const PROMPT_POSICION = `Cada jugador envía su posición 15 veces por segundo, en un mensaje lo más pequeño posible.
A los demás píntalos donde digan que están.`;

const PROMPT_PRUEBA = `Escríbeme una prueba que abra dos navegadores en la misma sala
y compruebe que cada uno ve al otro y lo ve moverse.`;

const COMPROBAR = `cp .env.example .env.local     # y rellenarlo
npm run dev
node herramientas/dos-jugadores.mjs`;

export default function ChispaSesion5() {
  if (!sesionAbierta(5)) return <SesionCerrada n={5} />;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <CabeceraSesion n={5} chips={["👥 Salas con código", "📡 Supabase Realtime", "🔢 Seis números, 15 veces por segundo", "🧪 Prueba con dos navegadores"]} />

      <IndicePasos pasos={PASOS} />

      {/* ───────────── QUÉ SE HA HECHO ───────────── */}
      <Paso
        id="paso-1"
        n={1}
        titulo="La conexión"
        entradilla={
          <>
            <C>src/red/cliente.ts</C>: un cliente de <b>Supabase</b>, el servicio que reparte los mensajes. En clase está
            instalado en el servidor del centro.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="Mismo origen" nivel={3} tono="azul" antetitulo="Dónde está">
            El juego habla con <C>/supabase</C> de su propio servidor. En desarrollo, Vite lo reenvía.
          </Tarjeta>
          <Tarjeta titulo="Clave publicable" nivel={3} tono="ambar" antetitulo="Con qué llave">
            Va dentro del juego y cualquiera la ve en el navegador.
          </Tarjeta>
          <Tarjeta titulo="Cuenta anónima" nivel={3} tono="verde" antetitulo="Quién eres">
            Cada jugador entra con un identificador estable, sin registro.
          </Tarjeta>
        </div>
      </Paso>

      <Paso
        id="paso-2"
        n={2}
        titulo="La sala"
        entradilla={
          <>
            <C>src/red/sala.ts</C>: un canal de Realtime por código. Funciona como <b>un grupo de mensajería</b> con muchísima
            prisa.
          </>
        }
      >
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {GRUPO.map(([nombre, analogia, d]) => (
            <li key={nombre} className={`min-w-0 rounded-2xl border p-5 ${TONO.morado.caja}`}>
              <span className={`block font-mono text-xl font-extrabold ${TONO.morado.texto}`}>{nombre}</span>
              <span className={`mt-1 block text-xl font-bold ${TONO.morado.tinta}`}>{analogia}</span>
              <span className={`mt-2 block text-base leading-relaxed ${TONO.morado.tinta}`}>{d}</span>
            </li>
          ))}
        </ul>
      </Paso>

      <Paso
        id="paso-3"
        n={3}
        titulo="El protocolo"
        entradilla={
          <>
            <C>src/red/protocolo.ts</C>: la posición de un robot son <b>seis números enteros</b>, enviados <b>15 veces por
            segundo</b>. Un mensaje pequeño a propósito.
          </>
        }
      >
        <ol className="grid grid-cols-2 gap-3 md:grid-cols-6">
          {SEIS.map(([t, d], i) => (
            <li key={t} className={`${cls.tarjeta} min-w-0 !p-4 text-center`}>
              <span aria-hidden className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-base font-extrabold ${TONO.azul.disco}`}>
                {i + 1}
              </span>
              <span className="mt-2 block text-xl font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
              <span className={`block ${cls.tenue}`}>{d}</span>
            </li>
          ))}
        </ol>
      </Paso>

      <Bloque
        titulo="Tres de los seis números, en vivo"
        nivel={3}
        entradilla="Los tres primeros son la posición: uno por cada eje del espacio."
      >
        <Visor3D escena="ejes" />
      </Bloque>

      <Paso
        id="paso-4"
        n={4}
        titulo="La partida admite robots remotos"
        entradilla={
          <>
            En <C>src/partida.ts</C> conviven dos clases de robot.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Tarjeta titulo="Tu robot" nivel={3} tono="azul" antetitulo="Se simula aquí">
            Tu navegador lo mueve con sus físicas y envía dónde está.
          </Tarjeta>
          <Tarjeta titulo="Los robots de los demás" nivel={3} tono="morado" antetitulo="No se simulan aquí">
            Se pintan donde la red dice que están.
          </Tarjeta>
        </div>
      </Paso>

      <Bloque
        titulo="El robot del otro, a saltos"
        nivel={3}
        entradilla="La escena del laboratorio envía 10 posiciones por segundo; Chispa, 15. El tercer paso es lo que se ve al acabar esta sesión."
      >
        <Visor3D escena="red" />
      </Bloque>

      <Paso
        id="paso-5"
        n={5}
        titulo="El menú"
        entradilla={
          <>
            <C>src/ui/menu.ts</C>. Un enlace acabado en <C>?sala=ABCD</C> entra directo en la sala.
          </>
        }
      >
        <ul className="flex flex-wrap gap-2">
          {["nombre y color (se recuerdan)", "jugar contra el ordenador", "crear una sala", "unirse con un código"].map((t) => (
            <li key={t} className={`rounded-full border px-3 py-1 text-lg font-semibold ${TONO.azul.chip}`}>
              {t}
            </li>
          ))}
        </ul>
      </Paso>

      <Paso
        id="paso-6"
        n={6}
        titulo="Secretos fuera del repo"
        entradilla="La clave y la dirección del servidor no se suben a git."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Tarjeta titulo=".env.local" nivel={3} mono tono="rosa" antetitulo="Ignorado por git">
            Lleva la clave y la dirección del servidor. Se queda en tu equipo.
          </Tarjeta>
          <Tarjeta titulo=".env.example" nivel={3} mono tono="verde" antetitulo="Sí se sube">
            Explica qué va en cada sitio, sin ningún valor real.
          </Tarjeta>
        </div>
      </Paso>

      <Bloque titulo="Dos claves, dos destinos" nivel={3} entradilla="Supabase da dos claves. Confundirlas es el error que no se puede cometer.">
        <DosColumnas
          nivel={4}
          a={{
            titulo: "Publicable",
            antetitulo: "Se puede publicar",
            tono: "verde",
            puntos: ["Va dentro del juego.", "Cualquiera puede verla en el navegador."],
          }}
          b={{
            titulo: "Secreta",
            antetitulo: "Jamás",
            tono: "rosa",
            puntos: ["No se publica nunca.", "No va dentro del juego."],
          }}
        />
        <p className={`mt-4 max-w-4xl text-lg ${cls.texto}`}>
          Lo que protege los datos no es esconder la clave publicable: son las políticas de la base de datos, que llegan en
          la sesión 6.
        </p>
      </Bloque>

      <Paso
        id="paso-7"
        n={7}
        titulo="La prueba con dos navegadores"
        entradilla={
          <>
            <C>herramientas/dos-jugadores.mjs</C> hace lo que harías a mano con dos ventanas.
          </>
        }
      >
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {["Abre dos jugadores", "Los mete en una sala", "Comprueba que se ven moverse"].map((t, i) => (
            <li key={t} className={`${cls.tarjeta} flex min-w-0 items-center gap-3 !p-4`}>
              <span aria-hidden className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-extrabold ${TONO.verde.disco}`}>
                {i + 1}
              </span>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{t}</span>
            </li>
          ))}
        </ol>
      </Paso>

      {/* ───────────── CÓMO SE PIDIÓ ───────────── */}
      <Bloque id="prompts" titulo="Cómo se pidió: conexión y sala" entradilla="Resumen de los prompts de la sesión.">
        <div className="space-y-4">
          <Prompt text={PROMPT_CONEXION} etiqueta="Prompt · la conexión" />
          <Prompt text={PROMPT_SALA} etiqueta="Prompt · la sala" />
        </div>
      </Bloque>

      <Bloque titulo="Cómo se pidió: posiciones y prueba" nivel={3}>
        <div className="space-y-4">
          <Prompt text={PROMPT_POSICION} etiqueta="Prompt · las posiciones" />
          <Prompt text={PROMPT_PRUEBA} etiqueta="Prompt · la prueba de dos navegadores" />
        </div>
      </Bloque>

      <DecisionDestacada
        num="011"
        titulo="Cada jugador manda en su propio robot"
        elegido="Cada navegador simula su robot con sus físicas y envía dónde está. Los demás lo pintan."
        descartado="Un servidor que reciba las teclas y simule a todos, que es lo que hacen los juegos comerciales."
        precio="No hay un servidor de juego, solo un repartidor de mensajes; así el control propio responde al instante. El precio: un jugador podría mentir sobre su posición. Se acepta y queda escrito."
      />

      <Decisiones
        items={[
          ["011", "Cada cliente manda en su robot", "El control propio responde al instante. A cambio, hay que fiarse de la posición que dice cada uno."],
          [
            "012",
            "El juego y Supabase, en el mismo origen",
            "La dirección del servidor del centro no se publica, y no hay problemas de CORS, de contenido mixto ni de certificados.",
          ],
          [
            "013",
            "Cuentas anónimas",
            "Hace falta un identificador que la base de datos pueda comprobar. Uno inventado se falsifica; una cuenta con correo es demasiado para un juego.",
          ],
        ]}
      />

      <Bloque id="laboratorio" titulo="Conceptos del laboratorio" entradilla="Los que toca esta sesión. Cada uno lleva a su escena del Laboratorio 3D.">
        <ConceptosLaboratorio
          items={[
            ["Lo que viaja por la red", "red"],
            ["Un mundo con tres ejes", "espacio"],
          ]}
        />
      </Bloque>

      <Bloque id="comprobar" titulo="Para comprobarlo" anchoJunto={600} junto={<Codigo code={COMPROBAR} etiqueta="Terminal · en la carpeta del juego" />}>
        <Checklist
          items={[
            { texto: "Abre el juego en dos ventanas, crea una sala en una y únete en la otra." },
            {
              texto: "Fíjate en cómo se mueve el otro: a saltos.",
              detalle: "Llegan 15 posiciones por segundo y la pantalla pinta 60. Lo resuelve la sesión 6.",
            },
            { texto: "Cierra una ventana: en la otra, el robot desaparece a los pocos segundos." },
          ]}
        />
      </Bloque>

      <Tropiezos
        items={[
          [
            "El servidor tenía un tope de mensajes",
            "Supabase trae un límite de 100 mensajes por segundo para toda la instancia: con una clase entera no llega. En el servidor del centro se subió a 20 000 al instalarlo.",
          ],
          [
            "La clave publicable y la secreta",
            "La publicable se puede publicar; la secreta, jamás. La publicable va dentro del juego y cualquiera la ve: lo que protege los datos son las políticas de la base de datos.",
          ],
          [
            "Dos pestañas eran el mismo jugador",
            "Comparten la sesión anónima. Para probar con dos jugadores hacen falta dos navegadores o una ventana privada; la herramienta de prueba usa dos contextos separados.",
          ],
          [
            "Todos aparecían en el mismo punto",
            "Cada cliente se ponía a sí mismo el primero de la lista. El orden ahora es el de entrada en la sala, igual para todos.",
          ],
        ]}
      />

      <EnTuJuego
        idea="La pregunta es la misma en todos: ¿qué necesita saber la otra pantalla, y cada cuánto?"
        coches="Dónde está cada coche y hacia dónde mira. Los demás lo pintan ahí."
        aventura="Dónde está cada personaje y qué animación lleva en ese momento."
        plataformas="La posición de cada jugador, varias veces por segundo, en un mensaje pequeño."
      />

      <PieSesiones actual={5} />
    </div>
  );
}
