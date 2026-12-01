import type { Metadata } from "next";
import Link from "@/components/Link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Adaptaciones PT — Aula en la Nube",
  description:
    "Adaptaciones de ejercicios para niveles de ESO con dificultades, alineadas con la normativa de la Comunitat Valenciana (LOMLOE). Segundo de ESO: matemáticas, lengua castellana y valencià. Alumnado TEA: historias sociales con pictogramas.",
};

const chip =
  "inline-block rounded-full border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300";

const NIVELES = [
  { n: "1º", t: "1.º de ESO", href: "", pronto: false, d: "Adaptaciones de 1.º de ESO. En preparación." },
  { n: "2º", t: "2.º de ESO", href: "/adaptaciones-pt/2eso/", pronto: true, d: "Matemáticas, castellano y valencià — el mismo ejercicio en varios niveles descendentes desde 2.º de ESO: hasta 5.º de primaria en matemáticas y hasta 4.º de primaria en castellano." },
  { n: "3º", t: "3.º de ESO", href: "", pronto: false, d: "Adaptaciones de 3.º de ESO. En preparación." },
  { n: "4º", t: "4.º de ESO", href: "", pronto: false, d: "Adaptaciones de 4.º de ESO. En preparación." },
];

export default function AdaptacionesPte() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6">
      <Breadcrumbs
        items={[
          { title: "Programación e IA", path: "/zona-programacion/" },
          { title: "Adaptaciones PT", path: "/adaptaciones-pt/" },
        ]}
      />
      <span className={chip}>Atención a la diversidad · Comunitat Valenciana</span>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Adaptaciones PT
      </h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
        Banco de <b>adaptaciones de ejercicios para alumnado de ESO con dificultades</b>. Cada
        ejercicio se presenta en <b>varios niveles</b>: el del curso y una serie de adaptaciones
        descendentes (hasta 4.º de primaria) para que el mismo contenido sea accesible, con los
        mismos contextos y la misma dinámica de aula.
      </p>

      <div className="mt-6 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/10 p-5 text-sm text-zinc-700 dark:text-zinc-300">
        <b>Marco normativo (Comunitat Valenciana):</b> Decreto 107/2022, de 5 de agosto, del
        Consell (ordenación y currículo de la ESO, modificado por el Decreto 66/2024) · Real
        Decreto 217/2022 (enseñanzas mínimas) · Decreto 106/2022, de 5 de agosto (currículo de
        Educación Primaria) · Decreto 104/2018, de 27 de julio (principios de equidad e inclusión
        del sistema educativo valenciano) y Orden 20/2019 (respuesta educativa para la inclusión).
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {NIVELES.map((x) =>
          x.pronto ? (
            <Link key={x.n} href={x.href} className="group rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:border-blue-300 dark:hover:border-blue-500/40 hover:bg-blue-50/40 dark:hover:bg-blue-500/10">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-blue-700 dark:text-blue-300">{x.n}</span>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-800">{x.t}</h2>
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{x.d}</p>
              <div className="mt-2 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Disponible →</div>
            </Link>
          ) : (
            <div key={x.n} className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 opacity-60">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-zinc-400 dark:text-zinc-400">{x.n}</span>
                <h2 className="text-lg font-bold text-zinc-500 dark:text-zinc-400">{x.t}</h2>
              </div>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{x.d}</p>
              <div className="mt-2 text-xs font-bold uppercase tracking-wide text-zinc-400 dark:text-zinc-400">En preparación</div>
            </div>
          )
        )}
      </div>

      <Link
        href="/adaptaciones-pt/medidas-inclusion/"
        className="group mt-6 block rounded-2xl border border-violet-200 bg-violet-50 p-5 transition hover:border-violet-400 dark:border-violet-500/30 dark:bg-violet-500/10 dark:hover:border-violet-400/60"
      >
        <div className="text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">Para el equipo docente · Valencià / Castellano</div>
        <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">Medidas de inclusión de nivel III y IV</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Qué prevé la Orden 20/2019, quién decide cada medida y cómo se lleva al aula, paso a paso, con ejemplos animados.
        </p>
        <div className="mt-2 text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">Ver la guía →</div>
      </Link>

      <div className="mt-8 rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/10 p-5 text-[15px] text-blue-900 dark:text-blue-200">
        <b>Cómo está pensado cada ejercicio:</b> una situación real y cercana (temperaturas,
        cuenta del banco, un mensaje de móvil, un cartel del mercado…) y, sobre ella, cuatro
        versiones escalonadas. En <b>matemáticas</b>: 2.º ESO (base) → 1.º ESO → 6.º →
        5.º de primaria. En <b>castellano</b>, un peldaño más: 2.º ESO (base) → 1.º ESO →
        6.º → 5.º → 4.º de primaria. Cada adaptación indica qué se adapta (extensión del texto,
        apoyo visual, opción cerrada, respuesta oral) y lleva su solución, para que la
        adaptación sea de acceso al mismo objetivo de aprendizaje, no otro ejercicio distinto.
      </div>
      <h2 className="mt-10 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
        Necesidades específicas
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4">
        <Link href="/adaptaciones-pt/tea/" className="group flex gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:border-blue-300 dark:hover:border-blue-500/40 hover:bg-blue-50/40 dark:hover:bg-blue-500/10">
          <div className="w-10 flex-none text-3xl" aria-hidden>♾️</div>
          <div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-800">Alumnado TEA</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Apoyos visuales para alumnado con trastorno del espectro autista. Primera zona:
              historias sociales con pictogramas ARASAAC, en versión chico y chica, para leer en
              pantalla o descargar en PDF con tarjetas recortables.
            </p>
            <div className="mt-2 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Disponible →</div>
          </div>
        </Link>
      </div>
    </div>
  );
}
