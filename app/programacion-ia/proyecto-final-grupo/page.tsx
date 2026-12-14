import type { Metadata } from "next";
import Link from "@/components/Link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Proyecto final en grupo · Startup — Curso de Programación con IA",
  description:
    "El proyecto final en grupo de 1º DAM como una startup real: producto vendible, grupos compactos, publicación en un VPS, Stripe y un proyecto que no muere con el curso.",
};

const chip =
  "inline-block rounded-full border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300";

export default function CursoIAFinalGrupo() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6">
      <Breadcrumbs
        items={[
          { title: "Curso de Programación con IA", path: "/programacion-ia/" },
          { title: "Proyecto final en grupo", path: "/programacion-ia/proyecto-final-grupo/" },
        ]}
      />
      <span className={chip}>1º DAM/DAW · Proyecto final · En grupo (4-5)</span>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Proyecto final en grupo: vuestra <em className="not-italic text-blue-700 dark:text-blue-300">startup</em>
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-zinc-600 dark:text-zinc-400">
        El proyecto más serio del curso: un producto real construido en un equipo compacto, con la
        ambición de <b>sobrevivir al curso</b>. Si el individual es tu portafolio, este es vuestra
        empresa en miniatura: con producto, usuarios, despliegue e incluso cobros.
      </p>

      <div className="my-5 rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-5 text-[15px] text-emerald-900 dark:text-emerald-200">
        <b>El objetivo declarado:</b> terminar el curso con un producto <b>publicado en Internet</b>{" "}
        (VPS propio, dominio), con usuarios reales aunque sean 10, y con la infraestructura de pago
        montada (Stripe) aunque el primer mes no facture. Un proyecto que, si queréis, el septiembre que
        viene sigue vivo — y puede llegar a dar dinero de verdad. Mucha gente con millones lo empezó
        exactamente así, con menos medios que vosotros.
      </div>

      <h2 className="mt-8 text-xl font-extrabold tracking-tight">Primero los grupos: compactos o no hay startup</h2>
      <p className="mt-1 text-[15px] text-zinc-700 dark:text-zinc-300">
        Una startup es un equipo pequeño aguantando decisiones difíciles durante meses. Por eso los
        grupos se forman con criterio, no por simpatía de pasillo:
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-[15px] font-bold">🧠 Perfiles distintos</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Quien diseña, quien organiza, quien prueba todo, quien habla con usuarios, quien no para de proponer. 4-5 cabezas <b>distintas</b> valen el doble que 5 iguales.</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-[15px] font-bold">🔥 Misma ambición</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Que haya hambre de producto vendible en todos. Mezclar ambiciosos con «solo quiero aprobar» rompe al equipo a la tercera semana. Los que queréis algo grande, os juntáis entre vosotros.</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-[15px] font-bold">🤝 Confianza</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Nos conoceremos antes de decidir: dinámicas en clase, proyectos pequeños previos. Elegid a quien cumple, no solo a quien cae bien — aunque la mejor combinación es quien cae bien Y cumple.</p>
        </div>
      </div>
      <p className="mt-3 text-[15px] text-zinc-600 dark:text-zinc-400">
        Y honestidad: <b>no todo el mundo tiene que querer lo mismo</b>. Quien busque aprobar con un
        producto correcto y acotado, lo hará con un proyecto a su medida y se le evaluará igual de justo.
        Los que quieran la luna, iréis más lejos. Los dos caben en el curso.
      </p>

      <h2 className="mt-8 text-xl font-extrabold tracking-tight">Qué producto: ideas con potencial real</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="bg-zinc-100 dark:bg-white/10 text-left">
              <th className="px-3.5 py-2.5 font-bold">Candidato</th>
              <th className="px-3.5 py-2.5 font-bold">Por qué puede funcionar</th>
              <th className="px-3.5 py-2.5 font-bold">El pago (Stripe) encaja porque…</th>
            </tr>
          </thead>
          <tbody className="[&_tr]:border-t [&_tr]:border-zinc-200 [&_td]:px-3.5 [&_td]:py-2.5 [&_td]:align-top [&_td]:text-zinc-600">
            <tr>
              <td className="font-bold text-zinc-800 dark:text-zinc-200">Reservas locales (pádel, aula de estudio, peluquería del pueblo)</td>
              <td>Negocios reales de tu entorno que hoy se gestionan por WhatsApp. Un calendario + recordatorios ya es una revolución para ellos.</td>
              <td>Se cobra por reserva o suscripción mensual: cobro recurrente natural.</td>
            </tr>
            <tr>
              <td className="font-bold text-zinc-800 dark:text-zinc-200">Marketplace de segunda mano hiperlocal (material escolar, componentes)</td>
              <td>Wallapop es generalista; un sitio de confianza de tu comarca tiene sentido. Comunidad pequeña = coste de adquisición cero.</td>
              <td>Destacados de pago, comisión por transacción.</td>
            </tr>
            <tr>
              <td className="font-bold text-zinc-800 dark:text-zinc-200">SaaS para profes (pase de lista, generador de exámenes, control de proyectos)</td>
              <td>Lo necesitáis vosotros: conocéis al usuario desde dentro. Los primeros 10 usuarios del instituto están asegurados.</td>
              <td>Suscripción por docente/centro: el modelo SaaS de toda la vida.</td>
            </tr>
            <tr>
              <td className="font-bold text-zinc-800 dark:text-zinc-200">Comunidad deportiva (rutas, récords, quedadas — tipo Strava local)</td>
              <td>Vuestro instituto ya tiene gente subiendo a La Creueta a diario: hay cultura y hay dato.</td>
              <td>Plan premium con estadísticas y clubs.</td>
            </tr>
            <tr>
              <td className="font-bold text-zinc-800 dark:text-zinc-200">Micro-SaaS con IA (generador de algo útil para un nicho concreto)</td>
              <td>Casos reales: PhotAI, Jenni AI empezaron de una necesidad muy concreta. El nicho pequeño mal servido es el hueco del estudiante.</td>
              <td>Créditos de pago por generación: alineado con el coste real.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-xl font-extrabold tracking-tight">El plan de empresa en clase (así se trabaja, no «haced un proyecto»)</h2>
      <div className="mt-4 space-y-3">
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-[15px] font-bold">1 · Roles (como en una startup, no como en un trabajo de clase)</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            <b>Lead técnico</b> (arquitectura y fusiones), <b>producto</b> (decide qué se hace y en qué orden, habla con usuarios),
            <b>calidad</b> (pruebas, que nada se publique roto), <b>datos/IA</b> (prompts, APIs, integración), y quien quiera,{" "}
            <b>diseño/contenido</b> (que se vea profesional). Todos codeáis; los roles deciden quién tira de qué.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-[15px] font-bold">2 · Sprints de una o dos semanas</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Cada sprint acaba con algo funcionando y demostrado. Git con PRs obligatorias: nada entra a{" "}
            <code>main</code> sin que otro compañero lo revise. Así trabaja cualquier equipo del mundo; vosotros lo
            haréis de verdad, no de simulacro.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <h3 className="text-[15px] font-bold">3 · Publicar de verdad (VPS + Stripe)</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            El producto final vive en un <b>servidor propio</b> con su base de datos y su HTTPS, no en un localhost
            de examen. Y el botón de pago de <b>Stripe</b> (modo test primero) estará montado y funcionando: cobrar
            en modo test es gratis, sencillo y te enseña más del mundo real que mil diapositivas.
          </p>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-extrabold tracking-tight">Regla obligatoria: todo producto tiene modelo de ingresos</h2>
      <p className="mt-1 text-[15px] text-zinc-700 dark:text-zinc-300">
        Desde el primer día, y <b>aunque vuestra idea sea altruista</b>, tenéis que saber cómo podría ganar dinero.
        Podéis no saber todavía cuánto, pero sí <b>cómo</b>. Un producto en Internet cuesta dinero cada mes
        (servidor, dominio, IA, correo, mantenimiento) aunque nadie lo use; si nadie paga esas facturas, las
        pagáis vosotros, y el producto muere el día que os canséis. Y cerrar algo que la gente usaba no es
        altruismo: es dejarla tirada.
      </p>
      <div className="my-5 rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-5 text-[15px] text-amber-900 dark:text-amber-200">
        <b>El mínimo exigido:</b> un modelo de ingresos analizado con números (qué cuesta mantenerlo al mes,
        quién paga, cuánto y cuántos clientes hacen falta para cubrirlo) que permita mantener el producto
        durante años <b>sin que os cueste dinero</b>. Suscripción, freemium, créditos, comisión, que pague el
        negocio y no el usuario, patrocinio… El modelo se elige; tenerlo no es opcional. Sin él, el proyecto
        no se da por terminado.
      </div>

      <h2 className="mt-8 text-xl font-extrabold tracking-tight">La regla que lo cambia todo: que sobreviva al curso</h2>
      <p className="mt-1 text-[15px] text-zinc-700 dark:text-zinc-300">
        Este proyecto os va a consumir muchas horas. O se convierte en algo que os importa, o será trabajo
        esclavo. Por eso el criterio de éxito no es solo la nota: es poder decir en junio <i>«esto existe,
        hay gente que lo usa, y en septiembre seguimos»</i>. Si además empieza a entrar dinero —aunque sean
        20 euros—, habréis hecho algo que el 99% de la gente de vuestra edad no ha hecho nunca: lanzar un
        producto. Y tendréis algo que ningún CV puede fingir.
      </p>

      <div className="my-5 rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 p-5 text-[15px] text-blue-900 dark:text-blue-200">
        <b>Criterio de evaluación (resumen):</b> producto publicado y usable + modelo de ingresos que cubre, como mínimo, su mantenimiento + proceso (sprints, PRs,
        commits con historia) + defensa del equipo (cada uno explica su parte y las decisiones comunes) +
        honestidad sobre lo que hizo la IA y lo que decidisteis vosotros. La nota es individual dentro del
        grupo: los equipos se valoran, las personas se evalúan.
      </div>

      <p className="text-[15px] text-zinc-600 dark:text-zinc-400">
        No hace falta que decidáis la idea hoy. Sí hace falta que empecéis a observar: ¿qué trámite os
        hartáis de hacer a mano? ¿de qué se queja el pequeño negocio de vuestra calle? ¿qué usaríais
        vosotros mismos cada semana? Ahí fuera hay un producto con vuestro nombre: la semana que viene
        aprendemos a buscarlo.
      </p>

      <Link
        href="/programacion-ia/proyecto-final-grupo/sesion-01/"
        className="mt-5 block rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">Sesión 1 · lunes 19 oct 2026</span>
        <h3 className="mt-1 text-lg font-bold">Día 0: del problema a la primera ficha →</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Taller por equipos para encontrar el problema por el que alguien pagaría, la regla del modelo de
          ingresos, la IA del centro de abogado del diablo y ronda de pitch con inversores.
        </p>
      </Link>

      <Link
        href="/programacion-ia/proyecto-final-grupo/sesion-02/"
        className="mt-3 block rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">Sesión 2 · martes 20 oct 2026</span>
        <h3 className="mt-1 text-lg font-bold">La caja, la arquitectura y el sprint 1 →</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Tres horas: repartir el dinero de ayer con consecuencias, decidir arquitectura según el tipo de
          producto (juego, SaaS de servicio, control por voz) y arrancar el sprint 1 con commits de verdad.
        </p>
      </Link>

      <Link
        href="/programacion-ia/proyecto-final-grupo/sesion-03/"
        className="mt-3 block rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">Sesión 3 · martes 3 nov 2026</span>
        <h3 className="mt-1 text-lg font-bold">Punto de seguimiento: las bases de vuestra startup →</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Una entrega corta para organizaros (ficha v1 con números, roles y reglas, idea y stack, entrevistas y las
          3 primeras issues del sprint 1) y el resto de la sesión para avanzar. Más lo que se desarrolla a partir de
          ahora: recorrido, arquitectura, AGENTS.md y todo por PR.
        </p>
      </Link>

      <Link
        href="/programacion-ia/proyecto-final-grupo/sesion-04/"
        className="mt-3 block rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Sesión 4 · lunes 30 nov 2026 · arranca la versión 0.1</span>
        <h3 className="mt-1 text-lg font-bold">Rumbo a la demo: qué enseñaréis el 14 de diciembre →</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          La primera versión que se puede enseñar: el recorrido de la demo, qué se recorta, el tablero de dos semanas, un
          esqueleto que anda de punta a punta y la rúbrica con la que se evalúa la demo.
        </p>
      </Link>

      <Link
        href="/programacion-ia/proyecto-final-grupo/rubricas/"
        className="mt-3 block rounded-2xl border-2 border-amber-400 bg-amber-50 dark:border-amber-400/60 dark:bg-amber-500/10 p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">Aquí se corrige tu nota · demo del lunes 14 dic</span>
        <h3 className="mt-1 text-lg font-bold">Las rúbricas de la demo →</h3>
        <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
          Los cuatro mínimos y los siete criterios, nivel por nivel, sin tener que entrar en ninguna sesión. Con las dos
          variantes publicadas: <b>producto web</b> (la general) y <b>proyecto de videojuego</b>, sea cual sea el motor
          pesos y el mismo listón, traducidos a lo que cada stack sí puede hacer. Y la rúbrica con la que cada persona valora a
          los demás equipos: la nota es un 80 % la rúbrica, un 10 % la clase y un 10 % el profesor.
        </p>
        <p className="mt-2 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-zinc-300 bg-white px-2.5 py-0.5 font-mono dark:border-white/20 dark:bg-white/10">startup-demo · web</span>
          <span className="rounded-full border border-zinc-300 bg-white px-2.5 py-0.5 font-mono dark:border-white/20 dark:bg-white/10">startup-demo-juego · videojuego</span>
        </p>
      </Link>

      <Link
        href="/programacion-ia/proyecto-final-grupo/sesion-05/"
        className="mt-3 block rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">Sesión 5 · jueves 3 dic 2026</span>
        <h3 className="mt-1 text-lg font-bold">Ensayo general: publicar, probar y ensayar →</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Se congela el alcance, datos de demo, la 0.1 publicada, prueba de pasillo con otro equipo y ensayo cronometrado.
          Entrega el domingo 13 y demo el lunes 14 de diciembre.
        </p>
      </Link>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-white/10 pt-5">
        <Link href="/programacion-ia/proyecto-final-individual/" className="rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-zinc-200 transition hover:bg-zinc-50 dark:hover:bg-white/5">
          ← Proyecto individual
        </Link>
        <Link href="/programacion-ia/aula/#/equipos" className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500">
          🧩 Formar mi equipo →
        </Link>
        <Link href="/programacion-ia/" className="rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-zinc-200 transition hover:bg-zinc-50 dark:hover:bg-white/5">
          Volver al curso
        </Link>
      </div>
    </div>
  );
}
