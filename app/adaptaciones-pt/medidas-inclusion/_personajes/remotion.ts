"use client";

// ════════════════════════════════════════════════════════════════════════════
// Lo poco de Remotion que usan los personajes del estudio de shorts
// (~/edutorregrosa/estudio/shorts/personajes/<id>/Personaje.tsx), para que se
// muevan en la web igual que en los vídeos: el fotograma (30 por segundo) lo
// da el reloj de la escena (Escena.tsx), random es determinista por semilla y
// Easing trae las curvas que usan el núcleo y los personajes.
// ════════════════════════════════════════════════════════════════════════════

import { createContext, useContext } from "react";

export const Fotograma = createContext(0);

export const useCurrentFrame = () => useContext(Fotograma);

/** Número entre 0 y 1, siempre el mismo para la misma semilla. */
export function random(semilla: string | number | null): number {
  const s = String(semilla ?? "nulo");
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  // mulberry32 sobre el hash
  let t = (h += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

type Curva = (t: number) => number;

export const Easing = {
  linear: ((t) => t) as Curva,
  quad: ((t) => t * t) as Curva,
  cubic: ((t) => t * t * t) as Curva,
  sin: ((t) => 1 - Math.cos((t * Math.PI) / 2)) as Curva,
  back:
    (s = 1.70158): Curva =>
    (t) =>
      t * t * ((s + 1) * t - s),
  in: (f: Curva): Curva => f,
  out:
    (f: Curva): Curva =>
    (t) =>
      1 - f(1 - t),
  inOut:
    (f: Curva): Curva =>
    (t) =>
      t < 0.5 ? f(t * 2) / 2 : 1 - f((1 - t) * 2) / 2,
};
