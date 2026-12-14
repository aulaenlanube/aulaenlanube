// La rúbrica con la que el alumnado valora a los otros equipos (solo lectura).
// La usan el aula (pestaña «Valorar equipos») y la página pública de rúbricas.

import { CRITERIOS_CLASE } from "@/lib/campus/coevaluacion";

const TONO = [
  "border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-red-500/10",
  "border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10",
  "border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/5",
  "border-blue-200 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-500/10",
  "border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/10",
];

export default function RubricaClase() {
  return (
    <div className="space-y-6">
      {CRITERIOS_CLASE.map((c) => (
        <section key={c.id}>
          <h3 className="text-lg font-bold">{c.nombre}</h3>
          <p className="text-[15px] text-zinc-600 dark:text-zinc-400">{c.que}</p>
          <ol className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {c.niveles.map((d, i) => (
              <li key={i} className={`rounded-xl border p-3 text-sm leading-snug text-zinc-800 dark:text-zinc-200 ${TONO[i]}`}>
                <b className="mb-1 block text-base">{i + 1} {i === 0 ? "punto" : "puntos"}</b>
                {d}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
