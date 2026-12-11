"use client";

import { useEffect, useState } from "react";
import { HISTORIAL_0_3, TIPOS, type PromptHistorial, type TipoPrompt } from "./historial";

/**
 * El historial de prompts de la app hecha en directo: una caja grande que,
 * cerrada, enseña el recorrido en una tira de 9 paradas y, abierta, cada
 * prompt como un mensaje del chat con su botón de copiar.
 */

const COLOR: Record<TipoPrompt, { disco: string; chip: string; burbuja: string }> = {
  inicio: {
    disco: "bg-violet-600 text-white dark:bg-violet-400 dark:text-slate-950",
    chip: "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-400/30 dark:bg-violet-400/15 dark:text-violet-200",
    burbuja: "border-violet-200 dark:border-violet-400/30",
  },
  respuesta: {
    disco: "bg-blue-600 text-white dark:bg-blue-400 dark:text-slate-950",
    chip: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-400/30 dark:bg-blue-400/15 dark:text-blue-200",
    burbuja: "border-blue-200 dark:border-blue-400/30",
  },
  idioma: {
    disco: "bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950",
    chip: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-200",
    burbuja: "border-emerald-200 dark:border-emerald-400/30",
  },
  seccion: {
    disco: "bg-amber-500 text-zinc-950 dark:bg-amber-400 dark:text-slate-950",
    chip: "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200",
    burbuja: "border-amber-200 dark:border-amber-400/30",
  },
  aspecto: {
    disco: "bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950",
    chip: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-200",
    burbuja: "border-sky-200 dark:border-sky-400/30",
  },
  correccion: {
    disco: "bg-rose-600 text-white dark:bg-rose-400 dark:text-slate-950",
    chip: "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/30 dark:bg-rose-400/15 dark:text-rose-200",
    burbuja: "border-rose-200 dark:border-rose-400/30",
  },
};

function useCopiar() {
  const [copiado, setCopiado] = useState<string | null>(null);
  const copiar = (clave: string, texto: string) =>
    navigator.clipboard.writeText(texto).then(() => {
      setCopiado(clave);
      setTimeout(() => setCopiado((c) => (c === clave ? null : c)), 1600);
    });
  return { copiado, copiar };
}

function Mensaje({
  p,
  n,
  abierto,
  copiado,
  onCopiar,
}: {
  p: PromptHistorial;
  n: number;
  abierto: boolean;
  copiado: boolean;
  onCopiar: () => void;
}) {
  const c = COLOR[p.tipo];
  const ultimo = n === HISTORIAL_0_3.length;
  return (
    <li
      id={`historial-${n}`}
      className={`relative grid scroll-mt-28 grid-cols-[2.25rem_1fr] gap-3 sm:gap-4 transition-all duration-500 motion-reduce:transition-none sm:grid-cols-[3.25rem_1fr] ${
        abierto ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      style={{ transitionDelay: abierto ? `${Math.min(n, 9) * 60}ms` : "0ms" }}
    >
      {/* Raíl: el número y la línea hasta el siguiente */}
      <div className="relative flex justify-center">
        {!ultimo && (
          <span aria-hidden className="absolute top-10 bottom-[-1.5rem] sm:top-12 w-0.5 bg-gradient-to-b from-zinc-300 to-zinc-200 dark:from-white/20 dark:to-white/5" />
        )}
        <span className={`relative z-10 grid h-9 w-9 place-items-center rounded-full text-base sm:text-lg font-extrabold shadow-sm ring-4 ring-white sm:h-12 sm:w-12 dark:ring-slate-950 ${c.disco}`}>
          {n}
        </span>
      </div>

      <div className="min-w-0 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2.5 py-0.5 text-sm font-semibold ${c.chip}`}>{TIPOS[p.tipo]}</span>
          <h4 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{p.titulo}</h4>
        </div>

        {/* La burbuja del mensaje, como en el chat */}
        <figure className={`mt-3 rounded-2xl rounded-tl-md border-2 bg-white shadow-sm dark:bg-slate-900 ${c.burbuja}`}>
          <div className="flex items-center justify-between gap-3 border-b border-zinc-100 px-3 py-2 sm:px-4 dark:border-white/10">
            <span className="flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
              <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-zinc-900 text-xs font-bold text-white dark:bg-zinc-100 dark:text-slate-950">
                Tú
              </span>
              Mensaje {n} de {HISTORIAL_0_3.length}
            </span>
            <button
              type="button"
              onClick={onCopiar}
              aria-label={`Copiar el prompt ${n}`}
              className={`shrink-0 rounded-lg px-3 py-1 text-sm font-semibold ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                copiado
                  ? "bg-emerald-600 text-white ring-emerald-600 dark:bg-emerald-400 dark:text-slate-950 dark:ring-emerald-400"
                  : "text-zinc-700 ring-zinc-300 hover:bg-zinc-100 dark:text-zinc-200 dark:ring-white/20 dark:hover:bg-white/10"
              }`}
            >
              {copiado ? "copiado ✓" : "copiar"}
            </button>
          </div>
          <blockquote className="whitespace-pre-wrap px-3 py-3 text-lg sm:px-4 sm:py-4 leading-relaxed text-zinc-800 [overflow-wrap:anywhere] dark:text-zinc-100">
            {p.texto}
          </blockquote>
        </figure>

        {p.nota && (
          <p className="mt-2 flex gap-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            <span aria-hidden className="text-zinc-400 dark:text-zinc-500">↳</span>
            <em>{p.nota}</em>
          </p>
        )}
      </div>
    </li>
  );
}

export function HistorialPrompts() {
  const [abierto, setAbierto] = useState(false);
  const [destino, setDestino] = useState<number | null>(null);
  const { copiado, copiar } = useCopiar();
  const total = HISTORIAL_0_3.length;

  // Al pulsar una parada de la tira: se abre y se baja hasta ese prompt.
  useEffect(() => {
    if (!abierto || destino === null) return;
    const t = setTimeout(() => {
      document.getElementById(`historial-${destino}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setDestino(null);
    }, 120);
    return () => clearTimeout(t);
  }, [abierto, destino]);

  const todos = HISTORIAL_0_3.map((p, i) => `${i + 1}. ${p.texto}`).join("\n\n");

  return (
    <section
      id="historial"
      aria-labelledby="historial-titulo"
      className="relative mt-10 scroll-mt-28 overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50 via-white to-amber-50 shadow-sm dark:border-white/10 dark:from-violet-500/10 dark:via-slate-950 dark:to-amber-500/10"
    >
      {/* Burbujas de fondo, solo decoración */}
      <div aria-hidden className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-violet-200/50 blur-3xl dark:bg-violet-500/15" />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-amber-200/50 blur-3xl dark:bg-amber-500/10" />

      <div className="relative p-4 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1 text-sm font-semibold text-violet-800 dark:border-violet-400/30 dark:bg-white/5 dark:text-violet-200">
              <span aria-hidden>💬</span> Historial de prompts
            </span>
            <h3 id="historial-titulo" className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
              De la idea a la app en {total} mensajes
            </h3>
            <p className="mt-2 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
              Todo lo que se le escribió a Claude para llegar al resultado final, en orden y tal como se escribió, erratas
              incluidas. Ni una línea de código: solo frases normales.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white/80 px-5 py-3 text-center dark:border-white/10 dark:bg-white/5">
            <span className="block text-4xl font-black text-violet-700 dark:text-violet-300">{total}</span>
            <span className="block text-sm font-medium text-zinc-600 dark:text-zinc-400">prompts</span>
          </div>
        </div>

        {/* La tira del recorrido: cada parada abre su prompt */}
        <ol className="relative mt-7 flex gap-1 overflow-x-auto pb-2 sm:grid sm:grid-cols-9 sm:overflow-visible">
          <span aria-hidden className="absolute top-5 right-[5.5%] left-[5.5%] hidden h-0.5 bg-gradient-to-r from-violet-300 via-amber-300 to-amber-300 sm:block dark:from-violet-400/40 dark:via-amber-400/40 dark:to-amber-400/40" />
          {HISTORIAL_0_3.map((p, i) => (
            <li key={i} className="relative min-w-[5.5rem] sm:min-w-0">
              <button
                type="button"
                onClick={() => {
                  setAbierto(true);
                  setDestino(i + 1);
                }}
                className="group flex w-full flex-col items-center gap-2 rounded-xl px-1 py-1 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                aria-label={`Ver el prompt ${i + 1}: ${p.titulo}`}
              >
                <span
                  className={`grid h-10 w-10 place-items-center rounded-full font-extrabold ring-4 ring-white transition-transform group-hover:scale-110 motion-reduce:transition-none dark:ring-slate-950 ${COLOR[p.tipo].disco}`}
                >
                  {i + 1}
                </span>
                <span className="text-sm font-medium leading-tight text-zinc-700 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white">
                  {p.corto}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setAbierto((a) => !a)}
            aria-expanded={abierto}
            aria-controls="historial-lista"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-lg font-bold text-white shadow-sm transition hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:bg-violet-400 dark:text-slate-950 dark:hover:bg-violet-300 dark:focus-visible:ring-offset-slate-950"
          >
            {abierto ? "Cerrar el historial" : `Ver los ${total} prompts`}
            <span aria-hidden className={`transition-transform duration-300 motion-reduce:transition-none ${abierto ? "rotate-180" : ""}`}>
              ↓
            </span>
          </button>
          <button
            type="button"
            onClick={() => copiar("todos", todos)}
            className="rounded-xl border border-zinc-300 bg-white/80 px-5 py-3 text-lg font-bold text-zinc-800 transition hover:border-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100"
          >
            {copiado === "todos" ? "Copiados ✓" : "Copiarlos todos"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copiado === "todos" ? "Todos los prompts copiados" : copiado ? `Prompt ${copiado} copiado` : ""}
          </span>
        </div>

        {/* El historial completo, que se despliega */}
        <div
          id="historial-lista"
          className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden" inert={!abierto}>
            <ol className="mt-8 space-y-6 border-t border-zinc-200/80 pt-8 dark:border-white/10">
              {HISTORIAL_0_3.map((p, i) => (
                <Mensaje
                  key={i}
                  p={p}
                  n={i + 1}
                  abierto={abierto}
                  copiado={copiado === String(i + 1)}
                  onCopiar={() => copiar(String(i + 1), p.texto)}
                />
              ))}
            </ol>
            <p className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-5 py-4 text-lg leading-relaxed text-zinc-700 dark:border-white/15 dark:bg-white/5 dark:text-zinc-300">
              <b className="text-zinc-900 dark:text-zinc-50">Fíjate en el patrón:</b> un primer mensaje largo con el
              contexto y el encargo, y después frases cortas que añaden una cosa cada vez o corrigen lo que no está bien.
              Es el mismo bucle de todo el seminario: pedir, probar y ajustar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
