"use client";

// Pestaña «Valorar equipos» del aula (demo de la startup, 14-12-2026). Cada
// alumno valora a los otros equipos con una bolsa de puntos que tiene que gastar
// exacta y, cuando se publica la nota de su equipo, la ve aquí y la reparte con
// sus compañeros. Las reglas las valida la API (campus-api/lib/coevaluacion.php).

import { useState } from "react";
import { api, fechaCorta } from "@/lib/campus/cliente";
import { COMENTARIO_MIN, CRITERIOS_CLASE, MAX_POR_EQUIPO, PESO_CLASE, PUNTOS_MAX, PUNTOS_POR_EQUIPO, type EstadoClase, type PuntosClase, type ResultadoClase } from "@/lib/campus/coevaluacion";
import { formatoNota } from "@/lib/campus/rubricas";
import RubricaClase from "./RubricaClase";
import { Aviso, cls, mensajeError, Pildora } from "./ui";

type Props = { estado: EstadoClase; onEstado: (e: EstadoClase) => void; recargar: () => void };

export default function ClaseAlumno({ estado, onEstado, recargar }: Props) {
  if (!estado.mi_equipo) {
    return (
      <Aviso tono="ambar">
        Para valorar a los demás necesitas estar en un equipo. Entra en <a href="#/equipos" className="font-semibold underline">Mi equipo</a> o díselo al
        profesor.
      </Aviso>
    );
  }
  return (
    <div className="space-y-6">
      {estado.resultado && <Resultado key={`${estado.resultado.publicada_at}-${estado.resultado.reparto.version}`} r={estado.resultado} yoId={estado.yo_id} onEstado={onEstado} recargar={recargar} />}
      <Votacion estado={estado} onEstado={onEstado} />
      <details className={cls.tarjeta}>
        <summary className="cursor-pointer text-[15px] font-bold">La rúbrica completa: qué significa cada puntuación</summary>
        <div className="mt-4">
          <RubricaClase />
        </div>
      </details>
    </div>
  );
}

// ── Valorar ───────────────────────────────────────────────────────────────────

function Votacion({ estado, onEstado }: { estado: EstadoClase; onEstado: (e: EstadoClase) => void }) {
  const { equipos, bolsa, abierta, mi_voto } = estado;
  const [puntos, setPuntos] = useState<PuntosClase>(mi_voto?.puntos ?? {});
  const [coms, setComs] = useState<Record<string, string>>(mi_voto?.comentarios ?? {});
  const [sucio, setSucio] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);

  const de = (id: number) => Object.values(puntos[id] ?? {}).reduce((s, n) => s + n, 0);
  const total = equipos.reduce((s, e) => s + de(e.id), 0);
  const resto = bolsa - total;
  const faltan = equipos.reduce((s, e) => s + CRITERIOS_CLASE.filter((c) => !puntos[e.id]?.[c.id]).length, 0);
  const sinComentario = equipos.filter((e) => (coms[e.id] ?? "").trim().length < COMENTARIO_MIN);
  const listo = !faltan && resto === 0 && !sinComentario.length;
  const enviada = !!mi_voto?.enviada;

  const tocar = () => {
    setSucio(true);
    setMsg(null);
  };

  async function guardar(enviar: boolean) {
    setOcupado(true);
    setMsg(null);
    try {
      // Solo los equipos que me tocan ahora (puede haber cambiado quién presenta).
      const p: PuntosClase = {};
      const k: Record<string, string> = {};
      for (const e of equipos) {
        if (puntos[e.id]) p[e.id] = puntos[e.id];
        if (coms[e.id]?.trim()) k[e.id] = coms[e.id];
      }
      onEstado(await api<EstadoClase>("coeval.votar", { puntos: p, comentarios: k, enviar }));
      setSucio(false);
      setMsg({ ok: true, t: enviar ? "Valoración enviada. Puedes cambiarla mientras siga abierta." : "Borrador guardado. Todavía no cuenta: acuérdate de enviarla." });
    } catch (e) {
      setMsg({ ok: false, t: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  if (!equipos.length) return <Aviso tono="gris">Todavía no hay otros equipos que valorar.</Aviso>;

  return (
    <section className="space-y-4">
      <div className={cls.tarjeta}>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className={`${cls.h2} mr-2`}>Valora a los demás equipos</h2>
          <Pildora tono={abierta ? "verde" : "gris"}>{abierta ? "Abierta" : "Cerrada"}</Pildora>
          {mi_voto && <Pildora tono={enviada && mi_voto.al_dia ? "azul" : "ambar"}>{!enviada ? "Borrador sin enviar" : mi_voto.al_dia ? "Enviada" : "Hay que rehacerla"}</Pildora>}
        </div>
        <ul className={`mt-3 list-disc space-y-1.5 pl-5 text-[15px] ${cls.suave}`}>
          <li>
            Es <b>individual</b>. Tienes <b>{bolsa} puntos</b> para {equipos.length} {equipos.length === 1 ? "equipo" : "equipos"} y hay que gastarlos <b>todos</b>: ni uno más, ni uno menos.
          </li>
          <li>
            Cada equipo puede llevarse como mucho {MAX_POR_EQUIPO}. Si los repartes a partes iguales salen {PUNTOS_POR_EQUIPO} por equipo: para subir a uno tienes que
            bajar a otro.
          </li>
          <li>Valora lo que has visto hoy, no si sois amigos. Nada técnico: de eso se encarga la otra rúbrica.</li>
          <li>
            Pesa un <b>{PESO_CLASE} %</b> de la nota de cada equipo. Los comentarios les llegan <b>sin tu nombre</b>; el profesor sí ve quién ha puesto qué.
          </li>
        </ul>
      </div>

      {enviada && !mi_voto!.al_dia && (
        <Aviso tono="ambar">
          <b>Tu valoración ya no cuenta como está:</b> han cambiado los equipos que te toca valorar. {abierta ? "Revisa el reparto y vuelve a enviarla." : "Díselo al profesor."}
        </Aviso>
      )}
      {!abierta && (
        <Aviso tono="gris">
          {enviada ? "La valoración está cerrada: la tuya queda guardada y ya no se puede cambiar." : "La valoración está cerrada. Cuando el profesor la abra, podrás repartir tus puntos aquí."}
        </Aviso>
      )}

      {(abierta || mi_voto) &&
        equipos.map((e) => (
          <article key={e.id} className={cls.tarjeta}>
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold">{e.nombre}</h3>
                {e.descripcion && <p className={`text-sm ${cls.tenue}`}>{e.descripcion}</p>}
              </div>
              <span className="whitespace-nowrap font-mono text-lg font-bold">
                {de(e.id)}
                <span className={`text-sm font-normal ${cls.tenue}`}>/{MAX_POR_EQUIPO}</span>
              </span>
            </div>
            <div className="mt-3 divide-y divide-zinc-100 dark:divide-white/5">
              {CRITERIOS_CLASE.map((c) => {
                const n = puntos[e.id]?.[c.id];
                return (
                  <fieldset key={c.id} className="py-3" disabled={!abierta || ocupado}>
                    <legend className="mb-1.5 text-[15px] font-bold sm:float-left sm:mb-0">{c.nombre}</legend>
                    <div className="flex gap-1.5 sm:justify-end">
                      {Array.from({ length: PUNTOS_MAX }, (_, i) => i + 1).map((v) => (
                        <label key={v} title={c.niveles[v - 1]} className="relative">
                          <input
                            type="radio"
                            name={`${e.id}-${c.id}`}
                            value={v}
                            checked={n === v}
                            aria-label={`${v}: ${c.niveles[v - 1]}`}
                            onChange={() => {
                              setPuntos((p) => ({ ...p, [e.id]: { ...p[e.id], [c.id]: v } }));
                              tocar();
                            }}
                            className="peer absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
                          />
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 text-sm font-bold text-zinc-700 peer-checked:border-blue-700 peer-checked:bg-blue-700 peer-checked:text-white peer-hover:border-blue-500 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-disabled:opacity-60 dark:border-white/20 dark:text-zinc-200 dark:peer-checked:border-blue-500 dark:peer-checked:bg-blue-600">
                            {v}
                          </span>
                        </label>
                      ))}
                    </div>
                    <p className={`clear-both mt-1.5 text-sm ${n ? "text-zinc-700 dark:text-zinc-300" : cls.tenue}`}>{n ? c.niveles[n - 1] : c.que}</p>
                  </fieldset>
                );
              })}
            </div>
            <label className={cls.label} htmlFor={`com-${e.id}`}>
              Lo mejor y lo que mejorarías <span className="font-normal text-zinc-500 dark:text-zinc-400">· una frase, mínimo {COMENTARIO_MIN} letras</span>
            </label>
            <textarea
              id={`com-${e.id}`}
              rows={2}
              maxLength={600}
              disabled={!abierta || ocupado}
              value={coms[e.id] ?? ""}
              onChange={(x) => {
                setComs((k) => ({ ...k, [e.id]: x.target.value }));
                tocar();
              }}
              className={cls.input}
              placeholder="Lo mejor ha sido… Yo mejoraría…"
            />
          </article>
        ))}

      {abierta && (
        <div className="sticky bottom-3 z-10 rounded-2xl border border-zinc-300 bg-white p-4 shadow-xl dark:border-white/15 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div aria-live="polite">
              <p className={`text-lg font-extrabold ${resto < 0 ? "text-red-700 dark:text-red-300" : resto === 0 ? "text-emerald-700 dark:text-emerald-300" : ""}`}>
                {resto > 0 ? `Te quedan ${resto} de ${bolsa} puntos` : resto === 0 ? `Los ${bolsa} puntos, repartidos` : `Te pasas de ${-resto} ${resto === -1 ? "punto" : "puntos"}: baja a alguien`}
              </p>
              <p className={`text-sm ${cls.tenue}`}>
                {faltan > 0
                  ? `Faltan ${faltan} ${faltan === 1 ? "criterio" : "criterios"} por puntuar`
                  : resto > 0
                    ? "Sube a quien creas que lo merece"
                    : sinComentario.length
                      ? `Falta el comentario de ${sinComentario.map((e) => e.nombre).join(", ")}`
                      : sucio
                        ? "Cambios sin guardar"
                        : enviada
                          ? "Enviada"
                          : "Lista para enviar"}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {!enviada && (
                <button type="button" className={cls.btn2} disabled={ocupado || !sucio} onClick={() => guardar(false)}>Guardar borrador</button>
              )}
              <button type="button" className={cls.btnAzul} disabled={ocupado || !listo || (enviada && !sucio && mi_voto!.al_dia)} onClick={() => guardar(true)}>
                {ocupado ? "Guardando…" : enviada ? "Enviar cambios" : "Enviar valoración"}
              </button>
            </div>
          </div>
          {msg && (
            <p role={msg.ok ? "status" : "alert"} className={`mt-2 text-sm font-semibold ${msg.ok ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}`}>{msg.t}</p>
          )}
        </div>
      )}
    </section>
  );
}

// ── Nota del equipo y reparto ─────────────────────────────────────────────────

const aNumero = (s: string) => (/^\d{1,2}([.,]\d{1,2})?$/.test(s.trim()) ? Number(s.trim().replace(",", ".")) : NaN);

function Resultado({ r, yoId, onEstado, recargar }: { r: ResultadoClase; yoId: number; onEstado: (e: EstadoClase) => void; recargar: () => void }) {
  const { reparto, miembros } = r;
  const [notas, setNotas] = useState<Record<number, string>>(() =>
    Object.fromEntries(miembros.map((m) => [m.id, formatoNota(reparto.notas?.[m.id] ?? r.nota_final)])),
  );
  const [editando, setEditando] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");
  const nombre = (id: number | null) => miembros.find((m) => m.id === id)?.nombre ?? "Alguien";

  const nums = miembros.map((m) => aNumero(notas[m.id] ?? ""));
  const validas = nums.every((n) => n >= 0 && n <= 10);
  const resto = Math.round(r.bote * 100) - nums.reduce((s, n) => s + Math.round((n || 0) * 100), 0);

  async function enviar(accion: string, datos: Record<string, unknown>) {
    setOcupado(true);
    setError("");
    try {
      onEstado(await api<EstadoClase>(accion, datos));
      setEditando(false);
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setOcupado(false);
    }
  }

  return (
    <section className={`${cls.tarjeta} space-y-5`}>
      <div>
        <h2 className={cls.h2}>La nota de vuestro equipo</h2>
        <p className="mt-2 text-4xl font-extrabold">{formatoNota(r.nota_final)}</p>
        <p className={`mt-1 text-sm ${cls.suave}`}>
          {100 - PESO_CLASE} % rúbrica de la demo (<b>{formatoNota(r.nota_rubrica)}</b>) + {PESO_CLASE} % valoración de la clase (<b>{formatoNota(r.nota_clase)}</b>, con {r.votos}{" "}
          {r.votos === 1 ? "valoración" : "valoraciones"}) · publicada el {fechaCorta(r.publicada_at, false)}
        </p>
      </div>

      <div>
        <h3 className="text-[15px] font-bold">Lo que ha valorado la clase</h3>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {CRITERIOS_CLASE.map((c) => (
            <li key={c.id} className="rounded-xl border border-zinc-200 px-3 py-2 text-sm dark:border-white/10">
              {c.nombre}
              <b className="block text-lg">{formatoNota(r.medias[c.id])} <span className={`text-sm font-normal ${cls.tenue}`}>de {PUNTOS_MAX}</span></b>
            </li>
          ))}
        </ul>
        {r.comentarios.length > 0 && (
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer font-semibold">Qué os dicen ({r.comentarios.length} comentarios)</summary>
            <ul className="mt-2 space-y-1.5">
              {r.comentarios.map((c, i) => <li key={i} className="rounded-lg bg-zinc-50 px-3 py-2 dark:bg-white/5">{c}</li>)}
            </ul>
          </details>
        )}
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[15px] font-bold">El reparto entre vosotros</h3>
          <Pildora tono={reparto.acordado ? "verde" : "ambar"}>{reparto.acordado ? "Acordado" : reparto.notas ? "Propuesta por aceptar" : "Sin repartir"}</Pildora>
        </div>
        <p className={`mt-1 text-sm ${cls.suave}`}>
          Tenéis <b>{formatoNota(r.bote)} puntos</b> ({formatoNota(r.nota_final)} × {miembros.length}). Repartidlos como creáis más justo según lo que ha aportado cada persona: de 0
          a 10 cada una y sumando justo ese total. Uno propone y el reparto vale cuando <b>lo aceptáis todos</b>. Mientras no haya acuerdo, cada persona tiene la nota del equipo.
        </p>
        <ul className="mt-3 space-y-2">
          {miembros.map((m) => (
            <li key={m.id} className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 px-3 py-2 dark:border-white/10">
              <label htmlFor={`rep-${m.id}`} className="text-[15px] font-semibold">
                {m.nombre} {m.apellidos}{m.id === yoId ? " (tú)" : ""}
                {reparto.notas && !editando && (
                  <span className={`block text-xs font-normal ${reparto.aceptan.includes(m.id) ? "text-emerald-700 dark:text-emerald-300" : cls.tenue}`}>
                    {reparto.aceptan.includes(m.id) ? "✓ de acuerdo" : "pendiente de aceptar"}
                  </span>
                )}
              </label>
              {editando ? (
                <input
                  id={`rep-${m.id}`}
                  inputMode="decimal"
                  value={notas[m.id] ?? ""}
                  onChange={(e) => setNotas((n) => ({ ...n, [m.id]: e.target.value }))}
                  className={`${cls.input} !w-24 text-right font-mono`}
                />
              ) : (
                <b className="font-mono text-lg">{formatoNota(reparto.notas?.[m.id] ?? r.nota_final)}</b>
              )}
            </li>
          ))}
        </ul>
        {editando && (
          <p aria-live="polite" className={`mt-2 text-sm font-semibold ${validas && resto === 0 ? "text-emerald-700 dark:text-emerald-300" : "text-amber-800 dark:text-amber-300"}`}>
            {!validas ? "Cada nota tiene que estar entre 0 y 10, con dos decimales como mucho." : resto === 0 ? "Cuadra." : resto > 0 ? `Quedan ${formatoNota(resto / 100)} por repartir.` : `Sobran ${formatoNota(-resto / 100)}.`}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-2 text-sm font-semibold text-red-700 dark:text-red-300">
            {error} <button type="button" onClick={recargar} className="underline">Recargar</button>
          </p>
        )}
        {!reparto.acordado && (
          <div className="mt-3 flex flex-wrap gap-2">
            {editando ? (
              <>
                <button
                  type="button"
                  className={cls.btnAzul}
                  disabled={ocupado || !validas || resto !== 0}
                  onClick={() => enviar("coeval.proponer", { notas: Object.fromEntries(miembros.map((m, i) => [m.id, nums[i]])) })}
                >
                  Proponer este reparto
                </button>
                <button type="button" className={cls.btn2} disabled={ocupado} onClick={() => setEditando(false)}>Cancelar</button>
              </>
            ) : (
              <>
                {reparto.notas && !reparto.aceptan.includes(yoId) && (
                  <button type="button" className={cls.btnAzul} disabled={ocupado} onClick={() => enviar("coeval.aceptar", { version: reparto.version })}>
                    Acepto el reparto de {nombre(reparto.propuesto_por)}
                  </button>
                )}
                <button type="button" className={cls.btn2} disabled={ocupado} onClick={() => setEditando(true)}>
                  {reparto.notas ? "Proponer otro reparto" : "Proponer un reparto"}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
