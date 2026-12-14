"use client";

// Panel del profesor · pestaña «Valoración» (creado 14-12-2026): abrir y cerrar la
// ronda, ver quién ha valorado, poner la nota de la rúbrica de cada equipo,
// valorar tú a cada equipo con la rúbrica de la clase,
// publicar la nota del equipo (80 % rúbrica + 10 % clase + 10 % profesor) y seguir el reparto.

import { useCallback, useEffect, useState } from "react";
import { api, fechaCorta } from "@/lib/campus/cliente";
import { CRITERIOS_CLASE, MAX_POR_EQUIPO, PESO_CLASE, PESO_PROFE, PESO_RUBRICA, type EstadoVoto, type ProfClase } from "@/lib/campus/coevaluacion";
import { formatoNota } from "@/lib/campus/rubricas";
import { descargarCsv } from "./exportar";
import Puntuar from "./Puntuar";
import { Aviso, CajaError, Cargando, cls, mensajeError, Pildora } from "./ui";

const VOTO: Record<EstadoVoto, { t: string; tono: "verde" | "ambar" | "gris" | "rojo" }> = {
  enviada: { t: "Enviada", tono: "verde" },
  borrador: { t: "Borrador", tono: "ambar" },
  desactualizada: { t: "Por rehacer", tono: "rojo" },
  sin: { t: "Sin empezar", tono: "gris" },
};

export default function ClaseProf({ grupoId }: { grupoId: number }) {
  const [datos, setDatos] = useState<ProfClase | null>(null);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState<{ ok: boolean; t: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [vuelta, setVuelta] = useState(0);
  const recargar = useCallback(() => {
    setError("");
    setVuelta((v) => v + 1);
  }, []);

  useEffect(() => {
    let vivo = true;
    api<ProfClase>("prof.coeval", { grupo_id: grupoId })
      .then((d) => vivo && setDatos(d))
      .catch((e) => vivo && setError(mensajeError(e)));
    return () => {
      vivo = false;
    };
  }, [grupoId, vuelta]);

  if (error) return <CajaError error={error} reintentar={recargar} />;
  if (!datos) return <Cargando />;

  async function hacer(accion: string, extra: Record<string, unknown>, ok: string) {
    setOcupado(true);
    setAviso(null);
    try {
      setDatos(await api<ProfClase>(accion, { grupo_id: grupoId, ...extra }));
      setAviso({ ok: true, t: ok });
    } catch (e) {
      setAviso({ ok: false, t: mensajeError(e) });
    } finally {
      setOcupado(false);
    }
  }

  const { equipos, votantes, abierta } = datos;
  const enviadas = votantes.filter((v) => v.estado === "enviada").length;
  const hayPublicadas = equipos.some((e) => e.publicada);
  const equipo = (id: number) => equipos.find((e) => e.id === id)?.nombre ?? "?";
  const suma = (p: Record<string, number> | undefined) => (p ? Object.values(p).reduce((s, n) => s + n, 0) : null);

  const exportar = () =>
    descargarCsv("startup-demo-notas.csv", [
      ["Equipo", "Apellidos", "Nombre", "Rúbrica", "Clase", "Profesor", "Nota del equipo", "Nota individual", "Reparto"],
      ...equipos.flatMap((e) =>
        e.miembros.map((m) => [
          e.nombre, m.apellidos, m.nombre, e.nota_rubrica, e.nota_clase, e.nota_profe, e.nota_final,
          e.reparto.acordado ? (e.reparto.notas?.[m.id] ?? null) : e.nota_final,
          !e.publicada ? "sin publicar" : e.reparto.acordado ? "acordado" : "sin acuerdo",
        ]),
      ),
    ]);

  return (
    <div className="space-y-6">
      <div className={cls.tarjeta}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Pildora tono={abierta ? "verde" : "gris"}>{abierta ? "Valoración abierta" : "Valoración cerrada"}</Pildora>
            <Pildora>{enviadas}/{votantes.length} enviadas</Pildora>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={cls.btn2} disabled={ocupado} onClick={recargar}>Actualizar</button>
            <button type="button" className={cls.btn2} onClick={exportar}>Exportar CSV</button>
            <button
              type="button"
              className={abierta ? cls.btn : cls.btnAzul}
              disabled={ocupado || (!abierta && hayPublicadas)}
              title={!abierta && hayPublicadas ? "Retira antes las notas publicadas" : undefined}
              onClick={() => hacer("prof.coeval.abrir", { abierta: !abierta }, abierta ? "Cerrada: ya se pueden publicar las notas." : "Abierta: el alumnado ya puede valorar.")}
            >
              {abierta ? "Cerrar valoración" : "Abrir valoración"}
            </button>
          </div>
        </div>
        <p className={`mt-3 text-sm ${cls.suave}`}>
          1. Con la valoración abierta, cada equipo presenta y tú lo puntúas en «Tu valoración». 2. Cuando hayan enviado todos, ciérrala. 3. Pon la nota de la rúbrica de cada equipo. 4. Publica: el equipo ve su nota (
          {PESO_RUBRICA} % rúbrica + {PESO_CLASE} % clase + {PESO_PROFE} % tu valoración) y se la reparte. Si un equipo no presenta, desmárcalo: la bolsa de puntos se recalcula sola.
        </p>
        {aviso && <Aviso tono={aviso.ok ? "verde" : "rojo"} className="mt-3 !p-3">{aviso.t}</Aviso>}
      </div>

      <div className="space-y-3">
        <h3 className={cls.h2}>Equipos</h3>
        {equipos.map((e) => (
          <FilaEquipo key={e.id} e={e} ocupado={ocupado} abierta={abierta} bloquearPresenta={hayPublicadas} hacer={hacer} />
        ))}
        {!equipos.length && <Aviso tono="gris">Todavía no hay equipos en este grupo.</Aviso>}
      </div>

      <div>
        <h3 className={cls.h2}>Quién ha valorado</h3>
        <p className={`mt-1 text-sm ${cls.tenue}`}>Solo cuentan las enviadas. Despliega a alguien para ver qué ha puesto; al equipo los comentarios le llegan sin nombre.</p>
        <div className="mt-3 space-y-1.5">
          {votantes.map((v) => (
            <details key={v.id} className="rounded-xl border border-zinc-200 px-4 py-2 dark:border-white/10">
              <summary className="cursor-pointer text-sm">
                <b>{v.nombre} {v.apellidos}</b> <span className={cls.tenue}>· {equipo(v.equipo_id)}{v.updated_at && ` · ${fechaCorta(v.updated_at)}`}</span>{" "}
                <Pildora tono={VOTO[v.estado].tono}>{VOTO[v.estado].t}</Pildora>
              </summary>
              <ul className="mt-2 space-y-2 text-sm">
                {equipos.filter((e) => e.id !== v.equipo_id && (v.puntos[e.id] || v.comentarios[e.id])).map((e) => (
                  <li key={e.id}>
                    <b>{e.nombre}: {suma(v.puntos[e.id]) ?? "—"}</b>{" "}
                    <span className={cls.tenue}>({CRITERIOS_CLASE.map((c) => `${c.nombre} ${v.puntos[e.id]?.[c.id] ?? "—"}`).join(" · ")})</span>
                    {v.comentarios[e.id] && (
                      <span className="mt-0.5 block">
                        «{v.comentarios[e.id]}»{" "}
                        {!e.publicada && (
                          <button
                            type="button"
                            className={cls.btnMini}
                            disabled={ocupado}
                            onClick={() => hacer("prof.coeval.quitar_comentario", { alumno_id: v.id, equipo_id: e.id }, "Comentario quitado; los puntos se mantienen.")}
                          >
                            Quitar comentario
                          </button>
                        )}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilaEquipo({
  e,
  ocupado,
  abierta,
  bloquearPresenta,
  hacer,
}: {
  e: ProfClase["equipos"][number];
  ocupado: boolean;
  abierta: boolean;
  bloquearPresenta: boolean;
  hacer: (accion: string, extra: Record<string, unknown>, ok: string) => void;
}) {
  const [rub, setRub] = useState(e.nota_rubrica === null ? "" : formatoNota(e.nota_rubrica));
  const num = rub.trim() === "" ? null : Number(rub.trim().replace(",", "."));
  const valida = num === null || (num >= 0 && num <= 10);
  const cambiada = num !== e.nota_rubrica;
  // Tu valoración: la misma rúbrica que la clase, sin bolsa de puntos.
  const [mia, setMia] = useState<Record<string, number>>(e.profe ?? {});
  const [com, setCom] = useState(e.profe_comentario);
  const completa = CRITERIOS_CLASE.every((c) => mia[c.id]);
  const miaCambiada = com !== e.profe_comentario || CRITERIOS_CLASE.some((c) => mia[c.id] !== e.profe?.[c.id]);

  return (
    <article className={cls.tarjeta}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h4 className="text-lg font-extrabold">{e.nombre}</h4>
          <label className="mt-1 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={e.presenta}
              disabled={ocupado || bloquearPresenta}
              onChange={(x) => hacer("prof.coeval.equipo", { equipo_id: e.id, presenta: x.target.checked }, `${e.nombre}: ${x.target.checked ? "presenta" : "no presenta"}. Quien ya había enviado tiene que rehacer su valoración.`)}
            />
            Presenta la demo
          </label>
        </div>
        <div className="flex flex-wrap items-end gap-4 text-sm">
          <div>
            <span className={cls.tenue}>Clase · {e.votos} {e.votos === 1 ? "voto" : "votos"}</span>
            <b className="block text-xl">{formatoNota(e.nota_clase)}</b>
          </div>
          <div>
            <span className={cls.tenue}>Profesor</span>
            <b className="block text-xl">{formatoNota(e.nota_profe)}</b>
          </div>
          <form
            onSubmit={(x) => {
              x.preventDefault();
              if (valida && cambiada) hacer("prof.coeval.equipo", { equipo_id: e.id, nota_rubrica: num }, `Nota de la rúbrica de ${e.nombre} guardada.`);
            }}
          >
            <label htmlFor={`rub-${e.id}`} className={`block ${cls.tenue}`}>Rúbrica (0-10)</label>
            <span className="flex gap-1.5">
              <input id={`rub-${e.id}`} inputMode="decimal" value={rub} disabled={e.publicada || ocupado} onChange={(x) => setRub(x.target.value)} className={`${cls.input} !w-20 !py-1.5`} aria-invalid={!valida} />
              {!e.publicada && <button type="submit" className={cls.btnMini} disabled={ocupado || !valida || !cambiada}>Guardar</button>}
            </span>
          </form>
          <div>
            <span className={cls.tenue}>Nota del equipo</span>
            <b className="block text-xl">{formatoNota(e.nota_final)}</b>
          </div>
          {e.publicada ? (
            <button type="button" className={cls.btnPeligro} disabled={ocupado} onClick={() => hacer("prof.coeval.publicar", { equipo_id: e.id, publicar: false }, `Nota de ${e.nombre} retirada: el equipo ya no la ve.`)}>
              Retirar
            </button>
          ) : (
            <button
              type="button"
              className={cls.btnAzul}
              disabled={ocupado || abierta || e.nota_final === null || cambiada || miaCambiada}
              title={abierta ? "Cierra antes la valoración" : e.nota_final === null ? "Falta la rúbrica, tu valoración o los votos de la clase" : undefined}
              onClick={() => hacer("prof.coeval.publicar", { equipo_id: e.id }, `Nota de ${e.nombre} publicada.`)}
            >
              Publicar
            </button>
          )}
        </div>
      </div>
      {!e.publicada && e.rubrica_sugerida !== null && num !== e.rubrica_sugerida && (
        <p className="mt-2 text-sm">
          Media de las correcciones de la demo en el campus: <b>{formatoNota(e.rubrica_sugerida)}</b>{" "}
          <button type="button" className={cls.btnMini} onClick={() => setRub(formatoNota(e.rubrica_sugerida))}>Usarla</button>
        </p>
      )}
      {e.presenta && (
        <details className="mt-3 rounded-xl border border-zinc-200 px-4 py-2 dark:border-white/10">
          <summary className="cursor-pointer text-sm font-bold">
            Tu valoración{" "}
            <Pildora tono={miaCambiada ? "ambar" : e.profe ? "verde" : "gris"}>
              {miaCambiada ? "Sin guardar" : e.profe ? `${Object.values(e.profe).reduce((s, n) => s + n, 0)}/${MAX_POR_EQUIPO}` : "Pendiente"}
            </Pildora>
          </summary>
          <div className="divide-y divide-zinc-100 dark:divide-white/5">
            {CRITERIOS_CLASE.map((c) => (
              <Puntuar key={c.id} c={c} nombre={`profe-${e.id}-${c.id}`} valor={mia[c.id]} disabled={e.publicada || ocupado} onElegir={(v) => setMia((m) => ({ ...m, [c.id]: v }))} />
            ))}
          </div>
          <label htmlFor={`profe-com-${e.id}`} className={cls.label}>Comentario para el equipo <span className={`font-normal ${cls.tenue}`}>· opcional, lo leen al publicar</span></label>
          <textarea id={`profe-com-${e.id}`} rows={2} maxLength={1000} disabled={e.publicada || ocupado} value={com} onChange={(x) => setCom(x.target.value)} className={cls.input} />
          {!e.publicada && (
            <button
              type="button"
              className={`${cls.btnAzul} my-2`}
              disabled={ocupado || !completa || !miaCambiada}
              onClick={() => {
                const limpio = com.trim();
                setCom(limpio);
                hacer("prof.coeval.equipo", { equipo_id: e.id, profe: mia, profe_comentario: limpio }, `Tu valoración de ${e.nombre}, guardada.`);
              }}
            >
              Guardar mi valoración
            </button>
          )}
        </details>
      )}
      {e.votos > 0 && <p className={`mt-3 text-sm ${cls.suave}`}>La clase: {CRITERIOS_CLASE.map((c) => `${c.nombre} ${formatoNota(e.medias[c.id])}`).join(" · ")} <span className={cls.tenue}>(sobre 5)</span></p>}
      {e.publicada && (
        <div className="mt-3 border-t border-zinc-100 pt-3 text-sm dark:border-white/5">
          <Pildora tono={e.reparto.acordado ? "verde" : "ambar"}>{e.reparto.acordado ? "Reparto acordado" : e.reparto.notas ? `Propuesta · aceptan ${e.reparto.aceptan.length}/${e.miembros.length}` : "Sin repartir"}</Pildora>{" "}
          {e.miembros.map((m) => `${m.nombre} ${m.apellidos} ${formatoNota(e.reparto.notas?.[m.id] ?? e.nota_final)}`).join(" · ")}{" "}
          {e.reparto.notas && (
            <button type="button" className={cls.btnMini} disabled={ocupado} onClick={() => hacer("prof.coeval.reabrir_reparto", { equipo_id: e.id }, `Reparto de ${e.nombre} reabierto.`)}>
              Reabrir reparto
            </button>
          )}
        </div>
      )}
    </article>
  );
}
