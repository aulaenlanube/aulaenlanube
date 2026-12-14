import type { Metadata } from "next";
import Link from "@/components/Link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { RUBRICA_STARTUP_DEMO } from "@/lib/campus/rubricas";
import {
  Aviso,
  Bloque,
  C,
  Checklist,
  Chip,
  Codigo,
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
  title: "Startup · Sesión 5 · Ensayo general de la demo — Curso de Programación con IA",
  description:
    "Quinta sesión del proyecto en grupo (1º DAM presencial, jueves 3 de diciembre de 2026): se congela el alcance de la versión 0.1, datos de demo con un script, arranque desde cero, la 0.1 publicada, prueba de pasillo con otro equipo, ensayo cronometrado de 5 minutos y cómo se entrega y se defiende el 14 de diciembre.",
};

// Página para vídeo (docs/paginas-para-video.md). Sesión de ensayo: después de
// hoy solo se arregla y se pule; la entrega es el domingo 13 a las 23:59 y la
// demo, el lunes 14. La rúbrica es la misma de la sesión 4 (startup-demo).

/* ───────────── plantillas ───────────── */

const SEED_TXT = `Datos de demo — lo que tiene que haber en la base de datos
antes de empezar la demo (y nada más):

- 1 cuenta de cliente: demo@[startup].test / contraseña en .env
- [3 pistas, con horarios de 9:00 a 21:00]
- [2 reservas ya hechas, para que la lista no salga vacía]
- Nada con datos personales reales: nombres y correos inventados.

Se cargan con una orden: [npm run seed | python -m app.seed]
y se pueden borrar y volver a cargar las veces que haga falta.`;

const PROMPT_SEED = `Lee docs/demo.md y el esquema de la base de datos. Escribe un script de datos de demo que:
1. Borre solo los datos de demo y vuelva a crearlos (se puede ejecutar las veces que haga falta sin duplicar nada).
2. Cree exactamente lo que dice «Datos de demo» y nada más.
3. Use nombres y correos inventados (dominio .test), nunca reales.
4. Lea las contraseñas del .env, no las escriba en el código.
Añade la orden al README, en «Cómo arrancarlo». Enséñame el plan antes de escribir y trabaja en la rama datos-demo.`;

const README_ARRANQUE = `## Cómo arrancarlo (desde cero)
1. git clone [url] && cd [carpeta]
2. cp .env.example .env   # y rellenad los valores
3. [instalar dependencias]
4. [crear la base de datos]
5. [cargar los datos de demo]
6. [arrancar] → abre http://localhost:[puerto]

## Dónde está publicado
[https://…] · se actualiza [a mano con …  |  solo, al fusionar en main]`;

const PRUEBA_PASILLO = `Prueba de pasillo · [startup que prueba] → [startup probada]
Fecha: 03/12/2026 · Probó: [nombre] · Miraba: [nombre]

Tarea que le dimos: «[lo que viene a hacer el cliente]»
Sin pistas: quien mira solo apunta, no ayuda.

- ¿Lo consiguió? sí / con ayuda / no
- Dónde dudó o se atascó: …
- Qué buscó y no encontró: …
- Qué se rompió (mensaje de error, pantalla en blanco): …

Cada problema → una issue con la etiqueta «pasillo».`;

const GUION_5MIN = `0:00  El problema: [persona] pierde [qué] cuando [situación].
0:40  La solución, en una frase. Quién paga y cuánto.
1:00  DEMO EN VIVO: el recorrido, paso a paso (habla quien lo hizo).
3:30  Qué es real, qué es simulado y qué falta (la tabla).
4:15  Los números: coste al mes y clientes necesarios.
4:40  Lo siguiente: el primer paso del próximo sprint.
5:00  Fin. Preguntas.`;

const PROMPT_DEFENSA = `Soy de un equipo de 1º DAM y el lunes defiendo mi parte del proyecto. Mi parte es el PR que te pego abajo. Hazme 6 preguntas como las haría un profesor en una defensa: 2 de «qué hace esto», 2 de «qué pasa si…» (un caso que falla) y 2 de «por qué así y no de otra forma». No me des las respuestas: espera a que conteste cada una y dime qué me faltó.

[pega aquí el diff de tu PR: gh pr diff NÚMERO]`;

const COMENTARIO_ENTREGA = `Startup: [nombre]
URL de la demo: [https://… o «se enseña en el equipo de …»]
Recorrido: docs/demo.md
Mi parte: [tu issue y tu PR, con su número]
Lo que me falta por saber explicar: [si hay algo, dilo]`;

/* ───────────── datos de la página ───────────── */

const INDICE: [string, string][] = [
  ["hoy", "Hoy: el ensayo general"],
  ["sesion", "Cómo va la sesión"],
  ["paso-1", "Paso 1 · Congelar"],
  ["paso-2", "Paso 2 · Datos de demo"],
  ["paso-3", "Paso 3 · Desde cero"],
  ["paso-4", "Paso 4 · Publicar"],
  ["paso-5", "Paso 5 · Prueba de pasillo"],
  ["paso-6", "Paso 6 · El ensayo"],
  ["paso-7", "Paso 7 · Tu defensa"],
  ["entrega", "La entrega del 13"],
  ["dia-14", "El lunes 14"],
];

const SESION: [string, string, string][] = [
  ["0:00", "Paso 1 · Congelar", "El tablero: lo que no está en marcha, se recorta hoy"],
  ["0:20", "Pasos 2-4", "Datos de demo, arranque desde cero y la 0.1 publicada"],
  ["1:30", "Paso 5 · Pasillo", "Otro equipo usa vuestra demo sin ayuda; vosotros, la suya"],
  ["2:10", "Pasos 6-7", "Ensayo cronometrado y preparar la defensa"],
  ["2:45", "Cierre", "Lo que queda hasta el domingo, repartido"],
];

const HITOS: Hito[] = [
  {
    titulo: "Sesión 4",
    fecha: "Lunes 30 nov",
    enlace: { texto: "Rumbo a la demo", href: "/programacion-ia/proyecto-final-grupo/sesion-04/" },
    puntos: ["El recorrido y el recorte", "El tablero de dos semanas", "El esqueleto que anda"],
  },
  {
    titulo: "Sesión 5",
    fecha: "Hoy · jueves 3 dic",
    puntos: ["Alcance congelado", "La 0.1 publicada", "Prueba de pasillo", "Ensayo de 5 minutos"],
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
    puntos: ["Todo en main", "Entrega del equipo en el campus", "docs/demo.md al día"],
  },
  {
    titulo: "Revisión fase 1",
    fecha: "Lunes 14 dic",
    futuro: true,
    puntos: ["Demo de 5 minutos por equipo", "Lo prueba alguien de fuera", "Defensa individual"],
  },
];

export default function StartupSesion5() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      {/* Portada */}
      <section data-bloque className="max-w-[1100px]">
        <Breadcrumbs
          grande
          items={[
            { title: "Curso de Programación con IA", path: "/programacion-ia/" },
            { title: "Proyecto final en grupo", path: "/programacion-ia/proyecto-final-grupo/" },
            { title: "Sesión 5", path: "/programacion-ia/proyecto-final-grupo/sesion-05/" },
          ]}
        />
        <Chip>Startup en grupo · Sesión 5 · Jueves 3 dic 2026</Chip>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Ensayo general: publicar, probar y ensayar</h1>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
          Quedan once días para la demo, y la semana que viene, por el puente, solo hay una clase. Hoy no se empieza nada nuevo: se <b>congela</b> lo que entra en la 0.1, se deja
          lista para que cualquiera la arranque, se <b>publica</b>, la usa <b>otro equipo sin ayuda</b> y se ensaya con
          cronómetro. Lo que se rompa hoy es un regalo: el lunes 14 ya no se puede arreglar.
        </p>
        <div className={`mt-5 rounded-2xl border p-5 ${TONO.verde.caja}`}>
          <p className={`text-base font-bold uppercase tracking-wider ${TONO.verde.texto}`}>El hilo del proyecto en grupo</p>
          <p className="mt-1 text-xl font-bold text-emerald-950 dark:text-emerald-50">
            En junio, alguien de fuera usa vuestro producto y lo paga.
          </p>
          <p className="mt-2 text-lg text-emerald-950 dark:text-emerald-100">
            Hoy alguien de fuera del equipo lo usa por primera vez. Lo que le cueste hoy es lo que os costaría un cliente.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Chip tono="gris">👥 Por equipos</Chip>
          <Chip tono="gris">🧊 Alcance congelado</Chip>
          <Chip tono="rosa">📤 Entrega: domingo 13 dic, 23:59</Chip>
          <Chip tono="rosa">🎤 Demo: lunes 14 dic</Chip>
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

      <Bloque
        id="hoy"
        titulo="Hoy: el ensayo general"
        entradilla="Lo que hace cualquier equipo antes de enseñar un producto: comprobar que funciona fuera de su ordenador y con gente que no lo conoce."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="Que arranque" antetitulo="Pasos 1-3" tono="azul">
            Alcance cerrado, datos de demo con un script y el producto arrancado desde cero por quien no lo programó.
          </Tarjeta>
          <Tarjeta titulo="Que se pueda usar" antetitulo="Pasos 4-5" tono="verde">
            La 0.1 en una URL y otro equipo haciendo vuestro recorrido sin que nadie le ayude.
          </Tarjeta>
          <Tarjeta titulo="Que se sepa contar" antetitulo="Pasos 6-7" tono="ambar">
            Cinco minutos cronometrados y cada persona preparada para defender su parte.
          </Tarjeta>
        </div>
      </Bloque>

      <Aviso titulo="Once días y una sola clase más" tono="rosa">
        <p>
          La semana que viene hay puente (el 7 y el 8 son festivos) y solo una clase. Lo que hoy quede apuntado en el
          tablero se cierra esa semana, en clase y fuera de ella: el domingo 13 a las 23:59, todo en main.
        </p>
      </Aviso>

      <Bloque id="sesion" titulo="Cómo va la sesión" entradilla="Las horas son orientativas; la prueba de pasillo se hace a la vez en toda la clase.">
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
        titulo="Congelar el alcance"
        entradilla={
          <>
            20 minutos delante del tablero. Cada issue del milestone «v0.1 · demo 14 dic» pasa por una de estas tres
            preguntas. Lo que se recorta va a <C>docs/decisiones.md</C> y la tabla de <C>docs/demo.md</C> se pone al día.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="¿Está hecha?" antetitulo="Hecho" tono="verde">
            Se comprueba en el recorrido, desde main. Si funciona, a «Hecho».
          </Tarjeta>
          <Tarjeta titulo="¿Llega al domingo?" antetitulo="Sigue" tono="azul">
            Solo si ya está en marcha y su responsable dice qué le falta, en una frase.
          </Tarjeta>
          <Tarjeta titulo="¿No ha empezado?" antetitulo="Se recorta hoy" tono="rosa">
            Se simula o se queda fuera, con su decisión escrita. Sin dramas.
          </Tarjeta>
        </div>
      </Paso>

      <Aviso titulo="Desde hoy, nada nuevo" tono="ambar">
        <p>
          Hasta el domingo solo entran PR que arreglan o mejoran el recorrido de la demo. Una función nueva a tres días de
          enseñar algo es la forma más rápida de llegar con la demo rota.
        </p>
      </Aviso>

      <Paso
        id="paso-2"
        n={2}
        titulo="Datos de demo, con un script"
        entradilla={
          <>
            Datos/IA, 20 minutos. Una demo con la lista vacía no enseña nada, y una demo con datos metidos a mano el domingo
            no se puede repetir. Lo que tiene que haber se escribe y se carga con <b>una orden</b>, todas las veces que
            haga falta.
          </>
        }
        junto={<Codigo code={SEED_TXT} kind="txt" etiqueta="docs/demo.md · Datos de demo" />}
      />

      <Bloque
        titulo="El script, con el agente"
        nivel={3}
        entradilla="Que se pueda ejecutar diez veces seguidas sin duplicar nada: así el lunes 14 empezáis la demo con los datos limpios."
      >
        <Prompt text={PROMPT_SEED} etiqueta="Prompt · en OpenCode" />
      </Bloque>

      <Paso
        id="paso-3"
        n={3}
        titulo="Arrancarlo desde cero"
        entradilla={
          <>
            Calidad, 20 minutos. Quien <b>menos</b> ha tocado el código clona el repo en una carpeta nueva y sigue el README al
            pie de la letra, sin preguntar. Cada vez que se atasca, se arregla el README, no se le explica.
          </>
        }
        junto={<Codigo code={README_ARRANQUE} kind="md" etiqueta="README.md" />}
      >
        <Terminal
          titulo="La prueba: carpeta nueva, cero ayuda"
          lineas={[
            { o: "git clone https://github.com/[organización]/[repo].git prueba-desde-cero" },
            { o: "cd prueba-desde-cero" },
            { o: "cp .env.example .env", c: "# y desde aquí, solo lo que dice el README" },
          ]}
        />
      </Paso>

      <Paso
        id="paso-4"
        n={4}
        titulo="La 0.1, publicada"
        entradilla={
          <>
            Lead técnico, el resto de la primera hora. Una URL con HTTPS que funcione desde el móvil de cualquiera. El
            destino lo decidisteis en <C>docs/decisiones.md</C>: si es una decisión nueva, se escribe allí con su motivo.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="Vuestro servidor" antetitulo="Lo que pide junio" tono="verde">
            Si ya tenéis el VPS con su dominio, la 0.1 va allí. Es el destino final del proyecto.
          </Tarjeta>
          <Tarjeta titulo="Un plan gratuito" antetitulo="Para la 0.1 vale" tono="azul">
            Un servicio con plan gratuito que sirva vuestro stack, o GitHub Pages si la 0.1 es solo interfaz. Se migra después.
          </Tarjeta>
          <Tarjeta titulo="Sin publicar" antetitulo="El último recurso" tono="ambar">
            La demo, en el portátil del equipo. Cumple el mínimo, pero no llega al nivel más alto del criterio de la demo.
          </Tarjeta>
        </div>
      </Paso>

      <Aviso titulo="Lo que nunca va al servidor ni al repo" tono="rosa">
        <p>
          Las claves (base de datos, Stripe, modelos del centro) van en las variables de entorno del servidor, nunca en el
          código. Stripe, siempre en <b>modo test</b>. Y en la base de datos publicada, ni un dato personal real: solo los de
          demo.
        </p>
      </Aviso>

      <Paso
        id="paso-5"
        n={5}
        titulo="Prueba de pasillo"
        entradilla={
          <>
            40 minutos, toda la clase a la vez. Cada equipo se empareja con otro. Uno de ellos hace vuestro recorrido{" "}
            <b>solo</b>, con la tarea en una frase; uno de vosotros mira y apunta, <b>sin ayudar</b>. Después, al revés.
          </>
        }
      >
        <DosColumnas
          centro="mientras"
          a={{
            titulo: "Quien prueba",
            antetitulo: "Del otro equipo",
            tono: "azul",
            puntos: ["Hace la tarea como si fuera el cliente.", "Piensa en voz alta: «busco…», «no sé si…».", "No pregunta: si se atasca, lo dice."],
          }}
          b={{
            titulo: "Quien mira",
            antetitulo: "De vuestro equipo",
            tono: "ambar",
            puntos: ["Apunta dónde duda y qué se rompe.", "No señala, no explica, no se defiende.", "Al acabar: una issue por problema."],
          }}
        />
      </Paso>

      <Bloque
        titulo="La hoja de la prueba"
        nivel={3}
        entradilla="Una por prueba, en el repo. Cada problema que aparezca se convierte en una issue con la etiqueta «pasillo»."
        junto={<Codigo code={PRUEBA_PASILLO} kind="md" etiqueta="docs/entrevistas/pasillo-03-12.md" />}
        anchoJunto={700}
      />

      <Aviso titulo="Y un cliente de verdad, antes del 13" tono="azul">
        <p>
          La prueba de pasillo no sustituye al cliente: es un compañero de clase. Antes del domingo 13, la persona de
          vuestras entrevistas usa la 0.1 y lo apuntáis igual. Es lo que mira el criterio de validación de la rúbrica.
        </p>
      </Aviso>

      <Paso
        id="paso-6"
        n={6}
        titulo="El ensayo, con cronómetro"
        entradilla={
          <>
            20 minutos. El guion de la demo cabe en una pantalla y cada línea tiene quien la dice. Se ensaya entero, en voz
            alta y con el cronómetro de un compañero. Si pasa de 5 minutos, se recorta texto, no demo.
          </>
        }
        junto={<Codigo code={GUION_5MIN} kind="txt" etiqueta="docs/demo.md · Guion de 5 minutos" />}
      >
        <Checklist
          items={[
            { texto: "Habla más de una persona", detalle: "Cada paso del recorrido lo enseña quien lo hizo." },
            { texto: "La demo empieza ya abierta", detalle: "Pestaña cargada, sesión iniciada si hace falta, zoom al 125 %." },
            { texto: "Plan B probado", detalle: "Si cae la red: la 0.1 en local, en otro portátil, con los datos de demo." },
            { texto: "Lo simulado se dice", detalle: "«Este pago aún es de mentira»: mejor decirlo que esperar la pregunta." },
          ]}
        />
      </Paso>

      <Paso
        id="paso-7"
        n={7}
        titulo="Prepara tu defensa"
        entradilla={
          <>
            Los últimos minutos, cada uno lo suyo. En la defensa enseñas <b>tu PR</b> y respondes a preguntas sobre tu
            código. Ensáyalo con el agente: que te pregunte él, no que te dé las respuestas.
          </>
        }
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Prompt text={PROMPT_DEFENSA} etiqueta="Prompt · simulacro de defensa" />
          <div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Lo que te van a preguntar</h3>
            <Checklist
              items={[
                { texto: "¿Qué hace tu parte?", detalle: "En dos frases, sin leer el código." },
                { texto: "¿Qué pasa si…?", detalle: "Un dato vacío, repetido, o el servidor caído." },
                { texto: "¿Por qué así?", detalle: "Y qué otra forma había." },
                { texto: "¿Qué hizo la IA y qué tú?", detalle: "Qué le pediste, qué cambiaste y qué descartaste." },
              ]}
            />
          </div>
        </div>
      </Paso>

      {/* ───────────── ENTREGA Y DÍA 14 ───────────── */}
      <Bloque
        id="entrega"
        titulo="La entrega: domingo 13, a las 23:59"
        entradilla={
          <>
            Una por equipo, en el campus: basta con que entregue una persona y queda para todos. Cada uno puede añadir su
            comentario. Lo que no esté en main a esa hora, no sale en la demo.
          </>
        }
      >
        <Checklist items={RUBRICA_STARTUP_DEMO.minimos.map((m) => ({ texto: m.texto }))} />
      </Bloque>

      <Bloque
        titulo="Tu comentario en la entrega"
        nivel={3}
        entradilla="Opcional, pero ayuda: dice cuál es tu parte antes de la defensa. Lo ve tu equipo."
        junto={<Codigo code={COMENTARIO_ENTREGA} kind="txt" etiqueta="Comentario de la entrega" />}
        anchoJunto={700}
      />

      <Bloque
        id="dia-14"
        titulo="El lunes 14: la revisión de la fase 1"
        entradilla={
          <>
            Por turnos, en el orden que salga al empezar. Se corrige con la rúbrica de la{" "}
            <Link href="/programacion-ia/proyecto-final-grupo/sesion-04/#rubrica" className={cls.enlace}>
              sesión 4
            </Link>
            , que vale el 80 %. Otro 10 % lo pone la clase, porque cada persona valora a los demás equipos en el campus, y el 10 % que queda, el profe. Los dos, con{" "}
            <Link href="/programacion-ia/proyecto-final-grupo/rubricas/#clase" className={cls.enlace}>
              la misma rúbrica
            </Link>
            .
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Tarjeta titulo="Demo" antetitulo="5 min · equipo" tono="azul">
            El guion, con la demo en vivo.
          </Tarjeta>
          <Tarjeta titulo="Lo usa alguien de fuera" antetitulo="3 min" tono="verde">
            El profe hace el recorrido desde vuestra URL.
          </Tarjeta>
          <Tarjeta titulo="Preguntas al equipo" antetitulo="2 min" tono="morado">
            Números, recortes y siguiente sprint.
          </Tarjeta>
          <Tarjeta titulo="Defensas" antetitulo="Cada persona" tono="ambar">
            Tu PR y tus respuestas.
          </Tarjeta>
        </div>
      </Bloque>

      <Bloque titulo="De aquí al 14" entradilla="La fecha de la entrega y la de la demo no se mueven.">
        <LineaTiempo hitos={HITOS} />
      </Bloque>

      <div className="mt-16 flex max-w-[1100px] flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 dark:border-white/10">
        <Link
          href="/programacion-ia/proyecto-final-grupo/sesion-04/"
          className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-white/15 dark:bg-slate-900 dark:text-zinc-200 dark:hover:bg-white/5"
        >
          ← Sesión 4 · Rumbo a la demo
        </Link>
        <Link
          href="/programacion-ia/aula/"
          className="rounded-xl bg-blue-700 px-5 py-2.5 text-base font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          📤 Entregar en el campus →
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
