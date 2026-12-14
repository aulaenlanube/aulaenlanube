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
import { MAX_POR_EQUIPO, PESO_CLASE, PESO_PROFE, PESO_RUBRICA, PUNTOS_POR_EQUIPO } from "@/lib/campus/coevaluacion";
import RubricaClase from "../../_campus/RubricaClase";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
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
  VARIANTES,
  varianteDe,
  type VarianteId,
} from "./_comuns";

const CAJA = "rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-slate-900";
const TENUE = "text-zinc-600 dark:text-zinc-400";
const BOTON =
  "rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-base font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-white/15 dark:bg-slate-900 dark:text-zinc-200 dark:hover:bg-white/5";

function RubricasDemoInner() {
  // Qué variante se muestra se guarda en el fragmento de la URL (`#web`,
  // `#juego`) y se elige con botones, no con enlaces: así el cambio es
  // instantáneo, el botón pulsado queda marcado, y el enlace sigue siendo
  // compartible (quien abre /rubricas/#juego ve la del juego sin tocar nada).
  // Se usa fragmento y no query porque con `output: export` el HTML estático no
  // conoce la query del visitante, y pintarle la general por defecto daría a
  // entender que «la buena» es esa.
  // `?v=` con useSearchParams, dentro de un <Suspense>: es lo que ya usan las
  // otras páginas del campus y lo que hace que la query se lea de verdad. El
  // prerender escribe el fallback (web) y el cliente corrige al hidratar; con el
  // Suspense, Next no se queja del CSR bailout.
  const sp = useSearchParams();
  const elegida = varianteDe(sp.get("v")) ?? VARIANTES.web;
  // El contenido se pinta al hidratar, así que el navegador no encuentra el ancla
  // (#clase, #minimos…) al cargar: se baja hasta ella aquí.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start" });
  }, []);
  const otra = elegida.id === "web" ? VARIANTES.juego : VARIANTES.web;
  const cambiar = (id: VarianteId) => {
    // Escribir la query sin recargar y sin llenar el historial de navegación.
    window.history.replaceState(null, "", `?v=${id}${window.location.hash}`);
    document.getElementById(`criterios-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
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
        Esa rúbrica vale el <b>{PESO_RUBRICA} %</b> de la nota del equipo. El resto es{" "}
        <a href="#clase" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">otra rúbrica, más corta</a>, que
        completan por separado la clase (<b>{PESO_CLASE} %</b>) y el profe (<b>{PESO_PROFE} %</b>).
      </p>

      {/* ─────────── CUÁL ES LA TUYA ─────────── */}
      <Bloque
        id="cuales"
        titulo="Cuál es la tuya"
        entradilla="Son la misma rúbrica: los mismos siete criterios, los mismos pesos, el mismo listón. Lo que cambia es cómo se comprueba cada cosa, porque un videojuego no se publica en una URL ni se siembra desde un script — y da igual que lo montéis en GameMaker, en Unity, en Godot o en vuestro propio motor."
      >
        <div
          role="tablist"
          aria-label="Qué rúbrica quieres ver"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {LISTA_VARIANTES.map((x) => {
            const activa = elegida.id === x.id;
            return (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={activa}
                onClick={() => cambiar(x.id)}
                className={`rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${
                  activa
                    ? "border-blue-400 bg-blue-50/70 ring-2 ring-blue-500 dark:border-blue-400/60 dark:bg-blue-500/10"
                    : CAJA
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold">{x.nombre}</h3>
                  {activa ? <Chip tono="azul">esto es lo que te toca</Chip> : <Chip tono="gris">verla</Chip>}
                </div>
                <p className={`mt-2 text-sm ${TENUE}`}>{x.para}</p>
                <p className={`mt-3 font-mono text-xs ${TENUE}`}>
                  {x.rúbricaId} · {x.r.criterios.length} criterios · pesos {x.r.criterios.map((c) => c.peso).join(" / ")}
                </p>
                {x.adaptados.length > 0 && (
                  <p className="mt-2 text-xs text-amber-800 dark:text-amber-300">
                    {x.adaptados.length} descriptores adaptados al juego.
                  </p>
                )}
              </button>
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
          {elegida.r.minimos.map((m) => (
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
          <table className="w-full min-w-[560px] border-collapse text-[15px]">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-xs uppercase tracking-wider text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                <th className="py-2 pr-3 font-bold">Criterio</th>
                <th className="py-2 pr-3 font-bold">Quién</th>
                <th className="py-2 pr-3 text-right font-bold">Peso</th>
                <th className="py-2 font-bold">Qué se comprueba · {elegida.nombre}</th>
              </tr>
            </thead>
            <tbody>
              {elegida.r.criterios.map((c) => (
                <tr key={c.id} className="border-b border-zinc-200 dark:border-white/10">
                  <td className="py-2.5 pr-3 font-semibold">{c.nombre}</td>
                  <td className="py-2.5 pr-3 text-sm">{c.id === "aportacion" ? "Individual" : "Equipo"}</td>
                  <td className="py-2.5 pr-3 text-right font-mono">{c.peso}</td>
                  <td className={`py-2.5 text-sm ${TENUE}`}>{c.qué}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`mt-3 text-sm ${TENUE}`}>
          Los pesos son idénticos en las dos variantes; cambia cómo se comprueba cada criterio. La otra rúbrica, la de{" "}
          <Link
            className="font-semibold text-blue-700 hover:underline dark:text-blue-300"
            href={`/programacion-ia/proyecto-final-grupo/rubricas/?v=${otra.id}`}
          >
            {otra.nombre}
          </Link>
          , está a un clic.
        </p>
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
        entradilla={
          <>
            Cuatro niveles por criterio: Insuficiente (0 %), En desarrollo (50 %), Competente (80 %) y Excelente (100 %). La
            nota del criterio es su peso por ese porcentaje. Estás viendo <b>{elegida.nombre.toLowerCase()}</b>
            {elegida.adaptados.length > 0 && <> — los {elegida.adaptados.length} marcados como «adaptado» es lo único que cambia respecto a la rúbrica general, que es igual de exigente</>}.
          </>
        }
      >
        <div className="space-y-8">
          {elegida.r.criterios.map((c) => {
            const nota = elegida.adaptados.includes(c.id) ? POR_QUE_ADAPTADO[c.id] : undefined;
            return (
              <div key={c.id}>
                {nota && (
                  <Aviso titulo="Adaptado" tono="gris">
                    {nota}
                  </Aviso>
                )}
                <div className={nota ? "mt-4" : ""}>
                  <CriterioRubrica nombre={c.nombre} peso={c.peso} que={c.qué} niveles={elegida.r.niveles} descriptores={c.niveles} />
                </div>
              </div>
            );
          })}
        </div>
        <p className={`mt-6 text-sm ${TENUE}`}>
          Enlace directo a esta rúbrica, para el equipo:{" "}
          <code>/programacion-ia/proyecto-final-grupo/rubricas/?v={elegida.id}</code>
        </p>
      </Bloque>

      {/* ─────────── LA VALORACIÓN DE LA CLASE ─────────── */}
      <Bloque
        id="clase"
        titulo={`El otro ${PESO_CLASE + PESO_PROFE} %: la clase y el profe`}
        entradilla="Cada persona valora, por su cuenta, a los demás equipos (nunca al suyo), y el profe os valora a todos con esta misma rúbrica. Nada técnico: cómo lo han contado, cómo lo han enseñado, la idea y si lo comprarías."
      >
        <RubricaClase />
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Tarjeta titulo="Una bolsa de puntos" antetitulo="No caben dieces para todos" tono="azul">
            Tienes {PUNTOS_POR_EQUIPO} puntos por cada equipo que valoras y hay que gastarlos todos, exactos. Con cuatro equipos,{" "}
            {PUNTOS_POR_EQUIPO * 4}. Cada equipo puede llevarse hasta {MAX_POR_EQUIPO}: para subir a uno, bajas a otro.
          </Tarjeta>
          <Tarjeta titulo="La nota del equipo" antetitulo={`${PESO_RUBRICA} % + ${PESO_CLASE} % + ${PESO_PROFE} %`} tono="verde">
            Los puntos que recibe el equipo, pasados a 10. Con un 8 en la rúbrica, un 7 de la clase (la media de todos) y un 9 del
            profe: 8 × 0,8 + 7 × 0,1 + 9 × 0,1 = 8.
          </Tarjeta>
          <Tarjeta titulo="El reparto" antetitulo="Lo decidís vosotros" tono="ambar">
            Esa nota, multiplicada por los que sois, es lo que os repartís como creáis más justo. Uno lo propone y vale cuando
            lo aceptáis todos; sin acuerdo, cada persona se queda con la nota del equipo.
          </Tarjeta>
        </div>
        <p className={`mt-4 text-[15px] ${TENUE}`}>
          Se hace en el campus, en la pestaña{" "}
          <Link href="/programacion-ia/aula/#/valorar" className="font-semibold text-blue-700 hover:underline dark:text-blue-300">Valorar equipos</Link>. A cada equipo le llegan
          los comentarios sin nombre; el profesor sí ve quién ha puesto qué.
        </p>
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
        entradilla="Una entrega por equipo en el campus, y la demo en clase."
      >
        <Checklist
          items={[
            { texto: "Entrega en el campus, una por equipo (Entrega 4): repo, URL y docs/demo.md al día. La fecha era el domingo 13 de diciembre; sigue abierta esta semana, mientras se corrige." },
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


// La variante se lee de la query y eso obliga a un límite de Suspense (CSR
// bailout): sin él, el build de `output: export` se niega a prerrenderar la ruta.
// El fallback es la propia página sin la franja de variantes (cabecera, índice y
// pie sí salen), así que no hay pantallazo en blanco: al hidratar, un latido
// después, aparece la rúbrica que pide cada URL.
function Cabecera() {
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
        Los cuatro mínimos y los siete criterios, con las dos variantes: producto web y proyecto de videojuego.
      </p>
      <p className={`mt-10 text-sm ${TENUE}`}>Cargando la rúbrica…</p>
    </div>
  );
}

export default function RubricasDemo() {
  return (
    <Suspense fallback={<Cabecera />}>
      <RubricasDemoInner />
    </Suspense>
  );
}
