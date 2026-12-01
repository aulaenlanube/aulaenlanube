import type { ReactNode } from "react";

// Piezas propias de la guía de medidas de nivel III y IV. Siguen las reglas de
// docs/paginas-para-video.md: nada por debajo de 16 px, cada fila con su propio
// texto, todo escrito a la vista. Nivel III = ámbar, nivel IV = morado.

export type Nivel = "III" | "IV";

const NIVEL = {
  III: {
    chip: "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200",
    borde: "border-amber-300 dark:border-amber-500/40",
    disco: "bg-amber-500 text-zinc-950 dark:bg-amber-400 dark:text-slate-950",
    dt: "text-amber-800 dark:text-amber-300",
  },
  IV: {
    chip: "border-violet-300 bg-violet-50 text-violet-900 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200",
    borde: "border-violet-300 dark:border-violet-500/40",
    disco: "bg-violet-600 text-white dark:bg-violet-400 dark:text-slate-950",
    dt: "text-violet-800 dark:text-violet-300",
  },
} as const;

/** Píldora «Nivel III» / «Nivel IV» con el artículo de la Orden 20/2019. */
export function SelloNivel({ nivel, art, lang = "es" }: { nivel: Nivel; art?: string; lang?: "es" | "ca" }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-0.5 text-base font-bold ${NIVEL[nivel].chip}`}>
      {lang === "ca" ? "Nivell" : "Nivel"} {nivel}
      {art ? <span className="font-semibold opacity-80">· {art}</span> : null}
    </span>
  );
}

/**
 * La ficha de una medida: qué es, para quién, quién decide y qué papeles pide.
 * Cada fila es un <dt> corto (se repite en todas las fichas) y un <dd> con su
 * texto propio, que es lo que enfoca la cámara.
 */
export function Ficha({ nivel, filas }: { nivel: Nivel; filas: { t: string; d: ReactNode }[] }) {
  return (
    <dl className={`divide-y rounded-2xl border-2 bg-white dark:bg-slate-900 ${NIVEL[nivel].borde} divide-zinc-200 dark:divide-white/10`}>
      {filas.map((f) => (
        <div key={f.t} className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-4">
          <dt className={`text-base font-extrabold uppercase tracking-wide ${NIVEL[nivel].dt}`}>{f.t}</dt>
          <dd className="text-base leading-relaxed text-zinc-800 dark:text-zinc-200">{f.d}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Pasos para llevar la medida al aula: lista numerada, en dos columnas si son muchos. */
export function Pasos({ nivel, pasos, columnas = 2 }: { nivel: Nivel; pasos: { t: string; d: ReactNode }[]; columnas?: 1 | 2 }) {
  return (
    <ol className={`grid grid-cols-1 gap-x-8 gap-y-4 ${columnas === 2 ? "lg:grid-cols-2" : ""}`}>
      {pasos.map((p, i) => (
        <li key={p.t} className="flex gap-3">
          <span aria-hidden className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base font-extrabold ${NIVEL[nivel].disco}`}>
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className="text-lg font-bold leading-snug text-zinc-900 dark:text-zinc-50">{p.t}</p>
            <p className="mt-0.5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">{p.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Caja «En el aula de 3.º B…»: el ejemplo concreto con los personajes. */
export function Ejemplo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
      <p className="text-base font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">{titulo}</p>
      <div className="mt-1 text-base leading-relaxed text-emerald-950 dark:text-emerald-100">{children}</div>
    </div>
  );
}

/** Tabla resumen: una fila por medida. */
export function TablaResumen({ filas, cab }: { cab: [string, string, string, string, string]; filas: { medida: string; nivel: Nivel; informe: string; pap: string; decide: string }[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
      <table className="w-full min-w-[900px] border-collapse text-left text-base">
        <thead className="bg-zinc-100 text-zinc-900 dark:bg-white/10 dark:text-zinc-100">
          <tr>
            <th className="px-4 py-2 font-extrabold">{cab[0]}</th>
            <th className="px-4 py-2 font-extrabold">{cab[1]}</th>
            <th className="px-4 py-2 font-extrabold">{cab[2]}</th>
            <th className="px-4 py-2 font-extrabold">{cab[3]}</th>
            <th className="px-4 py-2 font-extrabold">{cab[4]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 bg-white text-zinc-800 dark:divide-white/10 dark:bg-slate-900 dark:text-zinc-200">
          {filas.map((f) => (
            <tr key={f.medida}>
              <td className="px-4 py-2 font-semibold">{f.medida}</td>
              <td className="px-4 py-2">
                <span className={`rounded-full border px-2 py-0.5 font-bold ${NIVEL[f.nivel].chip}`}>{f.nivel}</span>
              </td>
              <td className="px-4 py-2">{f.informe}</td>
              <td className="px-4 py-2">{f.pap}</td>
              <td className="px-4 py-2">{f.decide}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
