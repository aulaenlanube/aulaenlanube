"use client";

// ════════════════════════════════════════════════════════════════════════════
// Escena con personajes del estudio de shorts, viva en la web.
//
//  · Los personajes son los mismos componentes de los shorts (copiados en
//    ./lista, con el puente ./remotion.ts): respiran, parpadean, hablan y hacen
//    sus gestos con las mismas claves que en un vídeo (t en fotogramas, 30/s).
//  · El reloj sale de la marca de requestAnimationFrame (nada de Date.now), así
//    que el reloj virtual de una toma grabada manda. Solo corre mientras la
//    escena se ve; fuera de pantalla no se pinta.
//  · Con «reducir movimiento», sin JavaScript o en la captura quieta del motor
//    (duraciones a 0), la escena se queda en el fotograma `quieto`: un dibujo
//    completo, nunca a medias.
//  · Cada personaje se carga aparte (import dinámico): pesan ~130 kB cada uno.
// ════════════════════════════════════════════════════════════════════════════

import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore, type ComponentType, type ReactNode } from "react";
import { Fotograma } from "./remotion";
import type { ClaveP, PoseP, PropsPersonaje } from "./nucleo";

type Mod = { Personaje: ComponentType<PropsPersonaje> };
const cargar = (f: () => Promise<Mod>) => lazy(() => f().then((m) => ({ default: m.Personaje })));

const REPARTO = {
  otto: cargar(() => import("./lista/otto")),
  nico: cargar(() => import("./lista/nico")),
  irene: cargar(() => import("./lista/irene")),
  dani: cargar(() => import("./lista/dani")),
  yago: cargar(() => import("./lista/yago")),
  mateo: cargar(() => import("./lista/mateo")),
  lucia: cargar(() => import("./lista/lucia")),
  alba: cargar(() => import("./lista/alba")),
} as const;

export type IdPersonaje = keyof typeof REPARTO;

/** Quién sale y cómo: pose de partida y claves (t en fotogramas, 30 por segundo). */
export type Actor = {
  id: IdPersonaje;
  /** Pies del personaje en las coordenadas de la escena. */
  x: number;
  y: number;
  s?: number;
  base?: Partial<PoseP>;
  claves?: ClaveP[];
};

function animaElNavegador(): boolean {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const sonda = document.createElement("div");
  sonda.className = "an-sonda";
  sonda.style.cssText = "position:absolute;width:1px;height:1px;opacity:0;pointer-events:none";
  document.body.appendChild(sonda);
  const dur = parseFloat(getComputedStyle(sonda).animationDuration) || 0;
  sonda.remove();
  return dur >= 0.05;
}

const FPS = 30;
const sinCambios = () => () => {};

export default function Escena({
  ancho,
  alto,
  duracion,
  quieto,
  actores,
  fondo,
  frente,
  etiqueta,
  maxAncho,
  sufijo = "",
}: {
  /** viewBox de la escena (unidades de los personajes: un chaval mide ~700). */
  ancho: number;
  alto: number;
  /** Fotogramas del bucle. */
  duracion: number;
  /** Fotograma que se enseña sin movimiento. */
  quieto: number;
  actores: Actor[];
  /** SVG detrás de los personajes (pizarra, mesas…), en las mismas coordenadas. Recibe el fotograma. */
  fondo?: (f: number) => ReactNode;
  /** SVG delante (bocadillos, rótulos). Recibe el fotograma. */
  frente?: (f: number) => ReactNode;
  etiqueta: string;
  /** Ancho máximo en píxeles en la página. */
  maxAncho?: number;
  /** Distingue los ids de los degradados cuando la misma escena se pinta dos veces (una por idioma). */
  sufijo?: string;
}) {
  const [f, setF] = useState(quieto);
  // La escena (personajes, fondo y frente) se pinta solo en el navegador: sus cuentas
  // trigonométricas difieren en el último decimal entre Node y Chrome y romperían la hidratación.
  const montado = useSyncExternalStore(sinCambios, () => true, () => false);
  const caja = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el || !animaElNavegador()) return;
    let visible = false;
    let raf = 0;
    let t0: number | null = null;
    const paso = (t: number) => {
      if (t0 === null) t0 = t;
      setF(Math.floor(((t - t0) / 1000) * FPS) % duracion);
      raf = requestAnimationFrame(paso);
    };
    const vigia = new IntersectionObserver(
      ([e]) => {
        const ahora = e.isIntersecting;
        if (ahora && !visible) {
          t0 = null; // al entrar, la escena empieza desde el principio
          raf = requestAnimationFrame(paso);
        } else if (!ahora && visible) {
          cancelAnimationFrame(raf);
        }
        visible = ahora;
      },
      { threshold: 0.35 },
    );
    vigia.observe(el);
    return () => {
      vigia.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [duracion]);

  return (
    <svg
      ref={caja}
      viewBox={`0 0 ${ancho} ${alto}`}
      role="img"
      aria-label={etiqueta}
      data-escena=""
      className="mx-auto block h-auto w-full"
      style={maxAncho ? { maxWidth: maxAncho } : undefined}
    >
      <Fotograma.Provider value={f}>
        {montado ? fondo?.(f) : null}
        <Suspense fallback={null}>
          {montado && actores.map((a, i) => {
            const P = REPARTO[a.id];
            return (
              <P
                key={`${a.id}-${i}`}
                semilla={`${a.id}-${i}${sufijo}`}
                base={{ x: a.x, y: a.y, s: a.s ?? 1, ...a.base }}
                claves={a.claves}
              />
            );
          })}
        </Suspense>
        {montado ? frente?.(f) : null}
      </Fotograma.Provider>
    </svg>
  );
}
