import type { Metadata } from "next";
import Link from "@/components/Link";
import Breadcrumbs from "@/components/Breadcrumbs";
import BotonProgramacion from "../_programacion-didactica/BotonProgramacion";
import { SESIONES, hrefSesion } from "../juego-3d/sesiones";

export const metadata: Metadata = {
  title: "Curso de Programación con IA · Semipresencial (1º DAM) – Aula en la nube",
  description:
    "Grupo semipresencial (1CFSDS) del Curso de Programación con IA del IES Simarro: trabajo por quincenas y proyectos individuales. Ahora: el videojuego 3D multijugador.",
};

const chip =
  "inline-block rounded-full border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300";

const RUTA = "/programacion-ia/tutoriales/";
const TUTORIALES = [
  [`${RUTA}github-pages/`, "TUTORIAL 1", "Publica tu web y domina GitHub", "GitHub Pages paso a paso y el flujo óptimo: commits que cuentan, issues, PRs y qué no se sube nunca."],
  [`${RUTA}api-externa/`, "TUTORIAL 2", "Datos vivos de una API externa", "Un widget con datos reales (tiempo, GitHub, música) que la IA escribe por ti y tú sabes explicar."],
  [`${RUTA}chatbot/`, "TUTORIAL 3", "Un chatbot que responde por ti", "Burbuja de chat en tu web con tu personalidad, sin filtrar tus datos y sin exponer claves."],
  [`${RUTA}medios/`, "TUTORIAL 4", "Medios que cuentan tu historia", "SVG propios, vídeo por código y animaciones con intención: la riqueza de medios que puntúa."],
] as const;

// Las quincenas del proyecto 3 que ya tienen fecha. Cada una abre dos sesiones
// (una por semana). Al abrir más sesiones (JUEGO_3D_ABIERTAS, en
// lib/campus/catalogo.ts) se añade aquí su quincena; las sesiones que no están en
// ninguna salen debajo, en «Las siguientes quincenas», sin fecha.
const QUINCENAS_JUEGO = [
  {
    n: 5,
    estado: "EN CURSO",
    fechas: "23 nov → 4 dic",
    titulo: "Tu juego en una página y tu mundo en 3D",
    objetivo:
      "la idea de tu juego escrita en una página (qué se hace, cómo se gana y qué NO va a tener), el proyecto montado con tu agente y tu primer mundo en 3D: un escenario con sus materiales, su luz y una cámara, con commits desde el primer día.",
    sesiones: [1, 2],
  },
  {
    n: 6,
    estado: "Próxima",
    fechas: "7 dic → 18 dic",
    titulo: "Tu protagonista, las físicas y las reglas",
    objetivo:
      "un personaje que se mueve con su cámara y sus animaciones y, con colisiones y reglas, una partida completa de principio a fin contra el ordenador. Es el hito 1: ya es un juego.",
    sesiones: [3, 4],
  },
] as const;

const CON_FECHA: number[] = QUINCENAS_JUEGO.flatMap((q) => [...q.sesiones]);
const SIN_FECHA = SESIONES.filter((x) => !CON_FECHA.includes(x.n));

export default function CursoIASemipresencial() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <Breadcrumbs
        items={[
          { title: "Curso de Programación con IA", path: "/programacion-ia/" },
          { title: "Semipresencial", path: "/programacion-ia/semipresencial/" },
        ]}
      />
      <span className={chip}>Grupo semipresencial · 1CFSDS · IES Simarro</span>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Curso de Programación con IA · <span className="text-amber-600 dark:text-amber-400">Semipresencial</span>
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-zinc-600 dark:text-zinc-400">
        Estás viendo la zona del <b>grupo semipresencial</b>. Mismo método que el presencial —programar
        <b> con</b> IA, no gracias a la IA—, pero con dos diferencias de peso: <b>trabajamos por
        quincenas</b> y <b>todo el curso es proyecto individual</b>: no hay proyecto en grupo. Tu
        evaluación son tus proyectos, publicados y
        presentados.
      </p>

      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-zinc-700 dark:text-zinc-300">
          <b>Alumnado del grupo:</b> accede a tu aula para ver tus entregas abiertas y tu nota.
        </p>
        <Link
          href="/programacion-ia/acceso/"
          className="inline-flex flex-none items-center justify-center rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400"
        >
          Acceso al aula →
        </Link>
      </div>

      {/* ============ QUINCENAS ============ */}
      <h2 className="mt-10 text-2xl font-extrabold tracking-tight">El ritmo: quincenas</h2>
      <p className="mt-1 max-w-3xl text-[15px] text-zinc-600 dark:text-zinc-400">
        En semipresencial no hay «la clase del miércoles»: cada <b>quincena</b> tiene un objetivo, sus
        recursos y una fecha. Avanzas tú, con tu agente (OpenCode) y las páginas de cada sesión; el
        profesor revisa al final de cada quincena. Ahora toca el <b>proyecto 3: un videojuego 3D
        multijugador</b>, de género libre. Sus sesiones se abren quincena a quincena:
      </p>

      <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-[15px] text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
        <b>Quincenas 1 y 2 · Web personal de marca — terminadas y corregidas.</b> Tu nota ya está publicada en
        el aula, con la rúbrica detallada, las dos correcciones y tu informe final con las áreas de mejora.{" "}
        <Link href="/programacion-ia/acceso/" className="font-semibold underline">Ir al aula →</Link>
      </div>
      <div className="mt-3 rounded-2xl border border-zinc-200 bg-zinc-100 p-4 text-[15px] text-zinc-800 dark:border-white/10 dark:bg-white/10 dark:text-zinc-200">
        <b>Quincenas 3 y 4 · CLI «tareas con IA» — cerradas.</b> La entrega se cerró el 20 de noviembre. Sus cuatro
        sesiones siguen en la{" "}
        <Link href="/programacion-ia/cli/" className="font-semibold underline">portada del proyecto 2</Link>.
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {QUINCENAS_JUEGO.map((q) => {
          const enCurso = q.estado === "EN CURSO";
          return (
            <section
              key={q.n}
              className={`rounded-2xl border-2 bg-white p-6 shadow-sm dark:bg-slate-900 ${
                enCurso ? "border-amber-300 dark:border-amber-500/50" : "border-zinc-300 dark:border-white/15"
              }`}
            >
              {q.n === 5 ? <SvgMundo /> : <SvgPartida />}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white ${
                    enCurso ? "bg-amber-600" : "bg-zinc-700 dark:bg-zinc-600"
                  }`}
                >
                  Quincena {q.n} · {q.estado}
                </span>
                <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400">{q.fechas}</span>
              </div>
              <h3 className="mt-3 text-xl font-extrabold">{q.titulo}</h3>
              <p className="mt-1 text-[15px] text-zinc-600 dark:text-zinc-400">
                <b>Objetivo de la quincena:</b> {q.objetivo}
              </p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] text-zinc-800 dark:text-zinc-200">
                {q.n === 5 && (
                  <li>
                    Antes de abrir el agente, lee el proyecto y repasa las palabras que vas a necesitar:{" "}
                    <Link href="/programacion-ia/juego-3d/" className="font-semibold text-amber-700 underline dark:text-amber-400">
                      Juego 3D multijugador →
                    </Link>{" "}
                    y el{" "}
                    <Link href="/programacion-ia/juego-3d/laboratorio/" className="font-semibold text-amber-700 underline dark:text-amber-400">
                      Laboratorio 3D →
                    </Link>
                  </li>
                )}
                {q.sesiones.map((n, i) => {
                  const x = SESIONES[n - 1];
                  return (
                    <li key={n}>
                      <b>Semana {i + 1}:</b>{" "}
                      {x.publicada ? (
                        <Link href={hrefSesion(n)} className="text-amber-700 underline dark:text-amber-400">
                          Sesión {n} — {x.titulo}
                        </Link>
                      ) : (
                        <span>Sesión {n} — {x.titulo} (se abre próximamente)</span>
                      )}
                      . Al acabar se ve: {x.seVe.charAt(0).toLowerCase() + x.seVe.slice(1)}
                    </li>
                  );
                })}
              </ol>
              {enCurso && (
                <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                  <b>Chispa es el juego de referencia, no el que tienes que hacer.</b> Las sesiones cuentan cómo se
                  construyó (qué se pidió al agente, qué falló y cómo se arregló); tú aplicas cada paso a <b>tu</b> juego,
                  del género que quieras. La entrega y sus fechas las verás en tu aula.{" "}
                  <Link href="/programacion-ia/acceso/" className="font-semibold underline">Ir al aula →</Link>
                </p>
              )}
            </section>
          );
        })}
      </div>

      {SIN_FECHA.length > 0 && (
        <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-slate-900">
          <h3 className="text-xl font-extrabold">Las siguientes quincenas</h3>
          <p className="mt-1 text-[15px] text-zinc-600 dark:text-zinc-400">
            El proyecto sigue con la red, el juego completo y la versión 1.0. Cada quincena se abrirá aquí con su fecha y
            sus dos sesiones:
          </p>
          <ol start={SIN_FECHA[0].n} className="mt-3 grid list-decimal grid-cols-1 gap-x-8 gap-y-1.5 pl-5 text-[15px] text-zinc-800 md:grid-cols-2 dark:text-zinc-200">
            {SIN_FECHA.map((x) => (
              <li key={x.n}>
                {x.publicada ? (
                  <Link href={hrefSesion(x.n)} className="text-amber-700 underline dark:text-amber-400">{x.titulo}</Link>
                ) : (
                  <>
                    {x.titulo} <span className="text-zinc-500 dark:text-zinc-400">· se abre próximamente</span>
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Herramientas desde casa */}
      <div className="mt-10 rounded-2xl border-2 border-violet-300 dark:border-violet-500/40 bg-white p-6 shadow-sm dark:bg-slate-900">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <SvgHerramientas />
          <div className="flex-1">
            <h2 className="text-xl font-extrabold tracking-tight">Desde la CLI trabajas con un agente: OpenCode</h2>
            <p className="mt-2 text-[15px] text-zinc-700 dark:text-zinc-300">
              En la web de marca trabajaste <b>solo con el chat de Copilot</b> y creando los ficheros a mano:
              ya sabes qué es cada fichero y cómo funciona GitHub. Desde el proyecto 2 das el salto a trabajar de
              forma <b>agéntica</b> con <b>OpenCode</b>, el agente de programación open source que el instituto
              conecta a sus <b>modelos de IA locales</b>: lee tu proyecto, propone un plan, edita los ficheros y
              ejecuta órdenes, siempre con tu permiso. Lo abres en una terminal (también en la de VS Code) y lo
              usarás todo el curso. El chat queda para consultas.
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-zinc-700 dark:text-zinc-300">
              <li><b>Guía completa:</b> <Link href="/programacion-ia/opencode/" className="font-semibold text-amber-700 underline dark:text-amber-400">OpenCode: tu agente de programación →</Link> (instalación, conexión, agentes, permisos, AGENTS.md, skills, MCP).</li>
              <li><b>Tú decides, el agente programa, tú auditas:</b> la spec y el <code className="rounded bg-zinc-100 px-1 font-mono text-[13px] dark:bg-white/10">acciones.json</code> son tuyos; cada cambio lo apruebas leyendo el diff y los commits los haces tú.</li>
              <li><b>Desde casa:</b> en la tutoría colectiva de arranque te explicamos cómo conectar OpenCode a los modelos del centro desde fuera del instituto.</li>
              <li><b>Windows, Linux o macOS:</b> cualquiera vale. Las sesiones traen las órdenes para bash y para PowerShell.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Cómo se trabaja */}
      <h2 className="mt-10 text-2xl font-extrabold tracking-tight">Cómo se trabaja en semipresencial</h2>
      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 text-[15px] text-zinc-800 dark:text-zinc-200">
          <h3 className="font-bold">Tu forma de trabajar (no negociable)</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li><b>Git es tu diario:</b> no hace falta trabajar a diario, pero cada sesión de trabajo real deja sus commits. Un único commit gigante el día de entrega no cuenta como proceso.</li>
            <li><b>Decide tú, escribe la IA:</b> pide, prueba, rompe, corrige. El proyecto se <b>presenta</b> (no hay defensa oral); si al corregir queda alguna duda, el profesor te pregunta sobre ese fichero concreto y lo aclaras. Variable según el caso.</li>
            <li><b>Nada de clave API expuesta:</b> ni en el repo ni en el chat público del centro. Lo que no sabes explicar, no lo entregas.</li>
            <li><b>Bloqueado &gt; 30 minutos:</b> pregunta (foro del aula o sesión presencial). Atascarse es trabajar; atascarse en silencio es perder la quincena.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 text-[15px] text-zinc-800 dark:text-zinc-200">
          <h3 className="font-bold">Qué NO tiene este grupo (y por qué)</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li><b>Sin proyecto en grupo:</b> el semipresencial se evalúa íntegramente con proyectos individuales. El «proyecto final en grupo · startup» es solo del grupo presencial.</li>
            <li><b>Sin notas por asistencia:</b> cuenta el trabajo visible en el repo al cierre de cada quincena.</li>
            <li><b>Sin entrega de la quincena 1:</b> solo comprobación de proceso; la nota del proyecto llega en la quincena 2.</li>
          </ul>
        </div>
      </div>

      {/* Misma información que el presencial */}
      <h2 className="mt-10 text-2xl font-extrabold tracking-tight">Proyectos y evaluación (igual que en presencial)</h2>
      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/programacion-ia/web-personal/" className="block rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
          <span className="mb-2 inline-block rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">Proyecto</span>
          <h3 className="text-lg font-bold">Web personal de marca</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Proyecto 1 (quincenas 1 y 2): qué es, anatomía de 6 secciones y todos los recursos.</p>
        </Link>
        <Link href="/programacion-ia/cli/" className="block rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
          <span className="mb-2 inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">Proyecto 2 · terminado</span>
          <h3 className="text-lg font-bold">CLI «tareas con IA»</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Quincenas 3 y 4: tu herramienta de terminal con acciones propias, IA y release v1.0. Incluye su rúbrica.</p>
        </Link>
        <Link href="/programacion-ia/juego-3d/" className="block rounded-2xl border-2 border-amber-300 dark:border-amber-500/50 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
          <span className="mb-2 inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">Proyecto 3 · ahora</span>
          <h3 className="text-lg font-bold">Videojuego 3D multijugador</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Desde la quincena 5: tu juego 3D en el navegador, de género libre, con su juego de referencia y el laboratorio 3D.</p>
        </Link>
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <span className="mb-2 inline-block rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">Tutoriales</span>
          <h3 className="text-lg font-bold">Los 4, encajados con la rúbrica</h3>
          <ul className="mt-2 space-y-1.5 text-sm">
            {TUTORIALES.map(([href, num, t]) => (
              <li key={href}><Link href={href} className="font-semibold text-amber-700 underline underline-offset-2 dark:text-amber-400">{num}: {t}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/10 p-5 text-[15px]">
        <b>Después:</b> tras el videojuego llega, en los trimestres siguientes, tu <b>proyecto final individual</b>{" "}
        <Link href="/programacion-ia/proyecto-final-individual/" className="font-semibold text-amber-700 underline dark:text-amber-400">(ver familias y plan para elegirlo bien →)</Link>{" "}
        — también por quincenas. La rúbrica de la web de marca sigue en la{" "}
        <Link href="/programacion-ia/sesion-03/" className="font-semibold text-amber-700 underline dark:text-amber-400">sesión 3</Link>.
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-amber-900 dark:text-amber-200">
          <b>Programación didáctica del módulo 0485 (curso 2026-27).</b> El documento oficial del grupo
          semipresencial: resultados de aprendizaje, las 5 unidades de trabajo (una por proyecto), quincenas,
          tutorías, evaluación y prueba final presencial.
        </p>
        <BotonProgramacion modalidad="semipresencial" />
      </div>
    </div>
  );
}

// ——— Il·lustracions de les quincenes (SVG inline, sense dependències) ———
function SvgMundo() {
  // Un cubo sobre una rejilla en perspectiva: la primera escena 3D.
  return (
    <svg viewBox="0 0 300 84" role="img" aria-label="Un cubo sobre una rejilla en perspectiva" preserveAspectRatio="xMinYMid meet" className="h-[72px] w-full">
      {[0, 1, 2, 3].map((i) => (
        <line key={`h${i}`} x1={20 + i * 14} y1={50 + i * 9} x2={196 + i * 14} y2={50 + i * 9} stroke="#94a3b8" strokeWidth="1.5" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`v${i}`} x1={20 + i * 44} y1="50" x2={62 + i * 44} y2="77" stroke="#94a3b8" strokeWidth="1.5" />
      ))}
      <path d="M96 30 l26 -12 l26 12 l-26 12 z" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M96 30 v26 l26 12 v-26 z" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M148 30 v26 l-26 12 v-26 z" fill="#f59e0b" stroke="#d97706" strokeWidth="2.5" strokeLinejoin="round" />
      <text x="218" y="34" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#d97706">x y z</text>
      <text x="218" y="52" fontSize="10" fontWeight="700" fill="#475569">tu mundo</text>
    </svg>
  );
}

function SvgPartida() {
  // Un personaje en su cápsula de colisión y la bandera del hito 1.
  return (
    <svg viewBox="0 0 300 84" role="img" aria-label="Un personaje dentro de su cápsula de colisión y la bandera del hito 1" preserveAspectRatio="xMinYMid meet" className="h-[72px] w-full">
      <line x1="12" y1="72" x2="200" y2="72" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <rect x="40" y="12" width="34" height="60" rx="17" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeDasharray="5 4" />
      <rect x="47" y="22" width="20" height="16" rx="4" fill="#475569" />
      <rect x="45" y="42" width="24" height="20" rx="4" fill="#64748b" />
      <circle cx="53" cy="30" r="2.2" fill="#fbbf24" /><circle cx="61" cy="30" r="2.2" fill="#fbbf24" />
      <rect x="112" y="48" width="40" height="24" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
      <line x1="180" y1="20" x2="180" y2="72" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <path d="M181 22 h34 l-8 10 l8 10 h-34 z" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" strokeLinejoin="round" />
      <text x="224" y="38" fontSize="12" fontWeight="800" fill="#92400e">hito 1</text>
      <text x="224" y="54" fontSize="10" fontWeight="700" fill="#475569">ya es un juego</text>
    </svg>
  );
}

function SvgHerramientas() {
  // Xat de Copilot: bombolles de conversa + espurnes + fitxer creat — sense logos registrats.
  return (
    <svg viewBox="0 0 120 96" role="img" aria-label="Xat d'intel·ligència artificial que genera fitxers" className="h-[96px] w-[120px] flex-none">
      <rect x="6" y="8" width="108" height="66" rx="8" fill="none" stroke="#475569" strokeWidth="2.5" />
      <line x1="6" y1="20" x2="114" y2="20" stroke="#475569" strokeWidth="2" />
      <circle cx="14" cy="14" r="2.2" fill="#f87171" /><circle cx="21" cy="14" r="2.2" fill="#fbbf24" /><circle cx="28" cy="14" r="2.2" fill="#34d399" />
      <rect x="14" y="27" width="52" height="11" rx="5.5" fill="#7c3aed" opacity="0.16" stroke="#7c3aed" strokeWidth="1.5" />
      <line x1="20" y1="32.5" x2="58" y2="32.5" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="52" y="43" width="54" height="11" rx="5.5" fill="#a78bfa" opacity="0.18" stroke="#7c3aed" strokeWidth="1.5" />
      <line x1="58" y1="48.5" x2="100" y2="48.5" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="14" y="59" width="44" height="10" rx="5" fill="none" stroke="#475569" strokeWidth="1.8" />
      <path d="M104 58 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#7c3aed" />
      <path d="M40 61 h14 v8 h-14 z" fill="none" stroke="#16a34a" strokeWidth="2" />
      <text x="18" y="67.5" fontSize="7" fontWeight="700" fill="#16a34a">index</text>
      <text x="6" y="90" fontSize="9" fontWeight="700" fill="#5b21b6">OpenCode · agente</text>
    </svg>
  );
}
