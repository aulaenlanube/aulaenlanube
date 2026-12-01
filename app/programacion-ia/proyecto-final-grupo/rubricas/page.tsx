"use client";

// Las rúbricas de la demo, a la vista: página propia, enlazada desde la portada
// del proyecto en grupo, sin tener que entrar en la ficha de una sesión (Edu,
// 30-11-2026). Quien entra ve primero qué variante le toca, luego los mínimos que
// deciden el NE, la tabla de pesos y, abajo, los siete criterios nivel por nivel.
//
// La variante se elige con `?v=`, leída en cliente: con `output: export` del
// sitio, tocar `searchParams` en el servidor obligaría a marcar la ruta dinámica
// y el build no generaría el HTML estático. Así la página se exporta entera y lo
// único que cambia con la query es qué tarjeta aparece como «elegida».
//
// Las rúbricas no se copian aquí: vienen de lib/campus/rubricas.ts, la fuente de
// verdad (la misma con la que el campus corrige la entrega).

import Link from "@/components/Link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useState } from "react";
import {
  Aviso,
  Bloque,
  Chip,
  Checklist,
  CriterioRubrica,
  Tarjeta,
} from "../../_video/piezas";
import {
  LISTA_VARIANTES,
  MINIMOS_COMMENTS,
  POR_QUE_ADAPTADO,
  varianteDe,
} from "./_comuns";

const CAJA = "rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-slate-900";
const TENUE = "text-zinc-600 dark:text-zinc-400";
const BOTON =
  "rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-white/15 dark:bg-slate-900 dark:text-zinc-200 dark:hover:bg-white/5";

export default function RubricasDemo() {
  // `?v=` leída del location en vez de useSearchParams: el hook necesita un
  // límite de Suspense, y con él la página se exportaría como un esqueleto
  // vacío — que es justo lo contrario de «que se vea sin entrar en una sesión».
  const [q] = useState(() => (typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("v")));
  const v = varianteDe(q);
  const juego = v.id === "juego";
  const r = v.r;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <Breadcrumbs
        grande
        items={[
          { title: "Curso de Programación con IA", path: "/programacion-ia/" },
          { title: "Proyecto final en grupo", path: "/programacion-ia/proyecto-final-grupo/" },
          { title: "Rúbricas", path: "/programacion-ia/proyecto-final-grupo/rubricas/" },
        ]}
      />
      <Chip>Startup en grupo · Revisión de la fase 1 · Lunes 14 dic 2026</Chip>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Las rúbricas de la demo</h1>
      <p className="mt-4 max-w-4xl text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
        Con esto se corrige la revisión del <b>14 de diciembre</b>: la demo de 5 minutos por equipo y la defensa
        individual. Los <b>cuatro requisitos mínimos</b> deciden si la entrega se evalúa o no (NE); los <b>siete
        criterios</b> deciden cuánto. Seis son del equipo y el último, <i>Tu parte y tu defensa</i>, es solo tuyo.
      </p>

      {/* ─────────── CUÁL ES LA TUYA ─────────── */}
      <Bloque
        id="cuales"
        titulo="Cuál es la tuya"
        entradilla="Son la misma rúbrica: los mismos siete criterios, los mismos pesos, el mismo listón. Lo que cambia es cómo se comprueba cada cosa, porque un juego de GameMaker no se publica en una URL ni se siembra desde un script."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {LISTA_VARIANTES.map((x) => {
            const activa = x.id === v.id;
            return (
              <Link
                key={x.id}
                href={`/programacion-ia/proyecto-final-grupo/rubricas/?v=${x.id}`}
                className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${
                  activa
                    ? "border-blue-400 bg-blue-50/70 ring-2 ring-blue-500 dark:border-blue-400/60 dark:bg-blue-500/10"
                    : CAJA
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold">{x.nombre}</h3>
                  {activa && <Chip tono="azul">elegida</Chip>}
                </div>
                <p className={`mt-2 text-sm ${TENUE}`}>{x.para}</p>
                <p className={`mt-3 font-mono text-xs ${TENUE}`}>
                  {x.rúbricaId} · {x.r.criterios.length} criterios · pesos {x.r.criterios.map((c) => c.peso).join(" / ")}
                </p>
                {x.adaptados.length > 0 && (
                  <p className="mt-2 text-xs text-amber-800 dark:text-amber-300">
                    Cuatro descriptores adaptados: {x.adaptados.join(", ")}.
                  </p>
                )}
              </Link>
            );
          })}
        </div>
        <Aviso tono="ambar" titulo="¿Ni web ni juego?">
          Decidlo antes del viernes 5. Se os valorará con la general y el profe escribirá, antes del 13, la traducción de
          cada descriptor a vuestro stack. Nadie se juega la nota en algo que su herramienta no puede hacer.
        </Aviso>
      </Bloque>

      {/* ─────────── MINIMOS ─────────── */}
      <Bloque
        id="minimos"
        titulo={juego ? "Los mínimos · variante videojuego" : "Los mínimos"}
        entradilla="Sin ellos la entrega queda sin evaluar (NE), aunque se calcule cuánto sacaríais al arreglarlos. Son cuatro, y son los mismos para todos los equipos: lo que cambia es lo que hay que enseñar."
      >
        <ul className="space-y-3">
          {r.minimos.map((m) => (
            <li key={m.id} className={`${CAJA} p-4`}>
              <p className="text-[15px] font-semibold">
                <span className={`mr-2 font-mono text-xs uppercase ${TENUE}`}>{m.id}</span>
                {m.texto}
              </p>
              {MINIMOS_COMMENTS[m.id] && <p className={`mt-1 text-sm ${TENUE}`}>{MINIMOS_COMMENTS[m.id]}</p>}
            </li>
          ))}
        </ul>
      </Bloque>

      {/* ─────────── TABLA DE PESOS ─────────── */}
      <Bloque
        id="pesos"
        titulo="Cuánto pesa cada cosa"
        entradilla="Suma 100. La demo es un cuarto de la nota y tu parte individual, un quinto. En la variante de juego, la última columna dice en qué consiste el cambio."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-[15px]">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-xs uppercase tracking-wider text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                <th className="py-2 pr-3 font-bold">Criterio</th>
                <th className="py-2 pr-3 font-bold">Quién</th>
                <th className="py-2 pr-3 text-right font-bold">Peso</th>
                <th className="py-2 font-bold">{juego ? "Qué cambia respecto a la general" : "Qué se comprueba"}</th>
              </tr>
            </thead>
            <tbody>
              {r.criterios.map((c) => (
                <tr key={c.id} className="border-b border-zinc-200 dark:border-white/10">
                  <td className="py-2.5 pr-3 font-semibold">{c.nombre}</td>
                  <td className="py-2.5 pr-3 text-sm">{c.id === "aportacion" ? "Individual" : "Equipo"}</td>
                  <td className="py-2.5 pr-3 text-right font-mono">{c.peso}</td>
                  <td className={`py-2.5 text-sm ${TENUE}`}>{(juego && POR_QUE_ADAPTADO[c.id]) || c.qué}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="25 · la demo" antetitulo="Lo que manda" tono="azul">
            El recorrido principal funcionando en vivo, con lo que se crea y se guarda. Capturas, vídeos y diseños no
            cuentan.
          </Tarjeta>
          <Tarjeta titulo="15 · la técnica" antetitulo="Que no viva en un portátil" tono="verde">
            Levantable en otra máquina, con migraciones y datos de demo, y el código que pasa de un portátil a otro sin
            romperse.
          </Tarjeta>
          <Tarjeta titulo="10 + 10 + 10 + 20" antetitulo="Prometido, calidad, clientes, tu parte" tono="ambar">
            Decir qué es real y qué falta, que nada roto llegue a main, que alguien de fuera lo use, y saber defender lo
            tuyo línea a línea.
          </Tarjeta>
        </div>
      </Bloque>

      {/* ─────────── LOS SIETE CRITERIOS ─────────── */}
      <Bloque
        id="criterios"
        titulo={juego ? "Los siete criterios, nivel por nivel · variante videojuego" : "Los siete criterios, nivel por nivel"}
        entradilla="Cada criterio tiene cuatro niveles: Insuficiente (0 %), En desarrollo (50 %), Competente (80 %) y Excelente (100 %). La nota del criterio es su peso por ese porcentaje."
      >
        <div className="space-y-9">
          {r.criterios.map((c) => (
            <div key={c.id}>
              {juego && POR_QUE_ADAPTADO[c.id] && (
                <Aviso tono="gris" titulo="Adaptado">
                  {POR_QUE_ADAPTADO[c.id]}
                </Aviso>
              )}
              <div className={juego && POR_QUE_ADAPTADO[c.id] ? "mt-4" : ""}>
                <CriterioRubrica nombre={c.nombre} peso={c.peso} que={c.qué} niveles={r.niveles} descriptores={c.niveles} />
              </div>
            </div>
          ))}
        </div>
      </Bloque>

      {/* ─────────── EL RESTO DE FASES ─────────── */}
      <Bloque
        id="otras"
        titulo="Las otras rúbricas del proyecto en grupo"
        entradilla="La demo del 14 es la segunda de las tres entregas del proyecto en grupo. Las demás viven en su sesión."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="Punto de seguimiento 1" antetitulo="startup-arranque · sesión 3" tono="gris">
            Ficha v1 con números, entrevistas, stack, organización y tu aportación de aquel día. Ya corregida.
          </Tarjeta>
          <Tarjeta titulo="Demo de la versión 0.1" antetitulo="startup-demo · la que estás viendo" tono="azul">
            Los siete criterios de arriba, con la variante de videojuego si os toca. Se corrige el 14 de diciembre.
          </Tarjeta>
          <Tarjeta titulo="Fase 2 · versión 1.0" antetitulo="pendiente de publicar" tono="gris">
            Se anunciará con el plan del siguiente sprint: producto en producción, usuarios y cobros montados.
          </Tarjeta>
        </div>
      </Bloque>

      {/* ─────────── FECHAS ─────────── */}
      <Bloque
        id="fechas"
        titulo="Qué se entrega y cuándo"
        entradilla="Una entrega por equipo en el campus; el lunes se presenta. Las fechas no se mueven: lo que entra en la 0.1, sí."
      >
        <Checklist
          items={[
            { texto: "Domingo 13 de diciembre, 23:59 — entrega en el campus: repo del equipo, URL y docs/demo.md al día." },
            {
              texto:
                "Lunes 14 de diciembre — revisión de la fase 1: 5 minutos de demo por equipo y defensa individual, con esta rúbrica.",
            },
          ]}
        />
      </Bloque>

      <div className="mt-16 flex max-w-[1100px] flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 dark:border-white/10">
        <Link href="/programacion-ia/proyecto-final-grupo/" className={BOTON}>
          ← El proyecto en grupo
        </Link>
        <Link href="/programacion-ia/proyecto-final-grupo/sesion-04/#rubrica" className={BOTON}>
          La rúbrica, en la sesión 4 →
        </Link>
        <Link
          href="/programacion-ia/proyecto-final-grupo/sesion-05/"
          className="rounded-xl bg-blue-700 px-5 py-2.5 text-base font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Sesión 5 · Ensayo general →
        </Link>
      </div>
    </div>
  );
}
