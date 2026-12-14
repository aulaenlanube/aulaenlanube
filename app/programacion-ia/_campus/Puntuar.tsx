"use client";

// Un criterio de la rúbrica de la clase con sus botones del 1 al 5. Lo usan el
// alumnado (valorar a otros equipos) y el profesor (su propia valoración).

import { PUNTOS_MAX, type CriterioClase } from "@/lib/campus/coevaluacion";
import { cls } from "./ui";

export default function Puntuar({ c, nombre, valor, disabled, onElegir }: { c: CriterioClase; nombre: string; valor?: number; disabled: boolean; onElegir: (v: number) => void }) {
  return (
    <fieldset className="py-3" disabled={disabled}>
      <legend className="mb-1.5 text-[15px] font-bold sm:float-left sm:mb-0">{c.nombre}</legend>
      <div className="flex gap-1.5 sm:justify-end">
        {Array.from({ length: PUNTOS_MAX }, (_, i) => i + 1).map((v) => (
          <label key={v} title={c.niveles[v - 1]} className="relative">
            <input
              type="radio"
              name={nombre}
              value={v}
              checked={valor === v}
              aria-label={`${v}: ${c.niveles[v - 1]}`}
              onChange={() => onElegir(v)}
              className="peer absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
            />
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 text-sm font-bold text-zinc-700 peer-checked:border-blue-700 peer-checked:bg-blue-700 peer-checked:text-white peer-hover:border-blue-500 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-disabled:opacity-60 dark:border-white/20 dark:text-zinc-200 dark:peer-checked:border-blue-500 dark:peer-checked:bg-blue-600">
              {v}
            </span>
          </label>
        ))}
      </div>
      <p className={`clear-both mt-1.5 text-sm ${valor ? "text-zinc-700 dark:text-zinc-300" : cls.tenue}`}>{valor ? c.niveles[valor - 1] : c.que}</p>
    </fieldset>
  );
}
