"use client";

// Las rúbricas de la demo, a la vista: página propia, enlazada desde la portada
// del proyecto en grupo, sin tener que entrar en la ficha de una sesión (Edu,
// 30-11-2026). Quien entra ve primero qué variante le toca, luego los mínimos que
// deciden el NE, la tabla de pesos y, abajo, los siete criterios nivel por nivel.
//
// La variante se elige con el fragmento de la URL (`#web` / `#juego`), leída en
// cliente. Se usa fragmento y no query a propósito: con `output: export` el HTML
// estático no puede saber qué variante va a pedir cada visitante, y escribir en
// el prerrender la general daría a entender que «la buena» es esa. Con fragmento
// el HTML sale sin variante elegida — la cabecera y el índice sí, que son
// idénticos para todos — y el contenido se pinta al hidratar.
//
// Las rúbricas no se copian aquí: vienen de lib/campus/rubricas.ts, la fuente de
// verdad (la misma con la que el campus corrige la entrega).

import Link from "@/components/Link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { useEffect, useState } from "react";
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
import { RUBRICA_STARTUP_DEMO, RUBRICA_STARTUP_DEMO_JUEGO } from "@/lib/campus/rubricas";

const CAJA = "rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-slate-900";
const TENUE = "text-zinc-600 dark:text-zinc-400";
const BOTON =
  "rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-white/15 dark:bg-slate-900 dark:text-zinc-200 dark:hover:bg-white/5";

export default function RubricasDemo() {
  // `?v=` leída del location en vez de useSearchParams: el hook necesita un
  // límite de Suspense, y con él la página se exportaría como un esqueleto
  // vacío — que es justo lo contrario de «que se vea sin entrar en una sesión».
  // El fragmento (`#juego`) no cambia lo que hay en la página —las dos variantes
  // se ven siempre—: marca cuál es la tuya y te lleva a sus criterios. Se usa
  // fragmento porque con `output: export` la query del visitante no existe en el
  // HTML estático y pintar aquí la general daría a entender que es «la buena».
  const [frag, setFrag] = useState("");
  useEffect(() => {
    const leer = () => setFrag(window.location.hash.replace(/^#/, ""));
    leer();
    window.addEventListener("hashchange", leer);
    return () => window.removeEventListener("hashchange", leer);
  }, []);
  const elegida = varianteDe(frag);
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
            const activa = elegida?.id === x.id;
            return (
              <Link
                key={x.id}
                href={`/programacion-ia/proyecto-final-grupo/rubricas/${x.id === "web" ? "#criterios-web" : "#criterios-juego"}`}

                className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${
                  activa
                    ? "border-blue-400 bg-blue-50/70 ring-2 ring-blue-500 dark:border-blue-400/60 dark:bg-blue-500/10"
                    : CAJA
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold">{x.nombre}</h3>
                  {activa && <Chip tono="azul">esta es la tuya</Chip>}
                  {!activa && <Chip tono="gris">verla</Chip>}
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
        titulo="Los cuatro mínimos"
        entradilla="Sin ellos la entrega queda sin evaluar (NE), aunque se calcule cuánto sacaríais al arreglarlos. Son los mismos para todos los equipos; la línea de abajo dice qué significa cada uno cuando el producto es un juego."
      >
        <ul className="space-y-3">
          {RUBRICA_STARTUP_DEMO.minimos.map((m) => (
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
        entradilla="Suma 100, y los pesos son idénticos en las dos variantes: cambia solo cómo se comprueba cada criterio. La demo es un cuarto de la nota y tu parte individual, un quinto."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-[15px]">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-xs uppercase tracking-wider text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                <th className="py-2 pr-3 font-bold">Criterio</th>
                <th className="py-2 pr-3 font-bold">Quién</th>
                <th className="py-2 pr-3 text-right font-bold">Peso</th>
                <th className="py-2 pr-3 font-bold">Producto web</th>
                <th className="py-2 font-bold">Videojuego (GameMaker)</th>
              </tr>
            </thead>
            <tbody>
              {RUBRICA_STARTUP_DEMO.criterios.map((c, n) => {
                const cj = RUBRICA_STARTUP_DEMO_JUEGO.criterios[n];
                return (
                  <tr key={c.id} className="border-b border-zinc-200 dark:border-white/10">
                    <td className="py-2.5 pr-3 font-semibold">{c.nombre}</td>
                    <td className="py-2.5 pr-3 text-sm">{c.id === "aportacion" ? "Individual" : "Equipo"}</td>
                    <td className="py-2.5 pr-3 text-right font-mono">{c.peso}</td>
                    <td className={`py-2.5 pr-3 text-sm ${TENUE} ${elegida?.id === "web" ? "bg-blue-50/60 font-medium dark:bg-blue-500/5" : ""}`}>
                      {c.qué}
                    </td>
                    <td className={`py-2.5 text-sm ${TENUE} ${elegida?.id === "juego" ? "bg-blue-50/60 font-medium dark:bg-blue-500/5" : ""}`}>
                      {cj.qué === c.qué ? "Como la general." : cj.qué}
                    </td>
                  </tr>
                );
              })}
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
        titulo="Los siete criterios, nivel por nivel"
        entradilla="Cuatro niveles por criterio: Insuficiente (0 %), En desarrollo (50 %), Competente (80 %) y Excelente (100 %). La nota del criterio es su peso por ese porcentaje. Están aquí las dos versiones seguidas, para compararlas sin saltar de página."
      >
        {LISTA_VARIANTES.map((x) => (
          <Bloque
            key={x.id}
            id={`criterios-${x.id}`}
            titulo={x.id === "juego" ? "Variante · videojuego en GameMaker" : "Rúbrica general · producto web"}
            nivel={3}
            entradilla={x.para}
          >
            <div className="space-y-8">
              {x.r.criterios.map((c) => {
                const nota = x.adaptados.includes(c.id) ? POR_QUE_ADAPTADO[c.id] : undefined;
                return (
                  <div key={c.id}>
                    {nota && (
                      <Aviso titulo="Adaptado" tono="gris">
                        {nota}
                      </Aviso>
                    )}
                    <div className={nota ? "mt-4" : ""}>
                      <CriterioRubrica nombre={c.nombre} peso={c.peso} que={c.qué} niveles={x.r.niveles} descriptores={c.niveles} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Bloque>
        ))}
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
