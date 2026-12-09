// Informe de NOTAS de un curso (solo profesor): cada alumno con la nota de cada
// proyecto, el detalle por criterio (centro · Opus · media) y la media final.
//   node tools/campus/informe-notas.mjs [--curso semipresencial] [--subir] [--local]
//
// Reglas de la media (Edu, 09-12-2026):
//  - Se cuenta la NOTA NUMÉRICA de la rúbrica aunque la fila esté marcada NE
//    (los «no evaluable» por mínimos se descartan para la media).
//  - Proyecto sin entregar = 0. Media = media simple de las entregas del curso.
//  - Las notas en borrador (sin publicar) también cuentan, marcadas como tal.
// Escribe .campus-trabajo/informe-notas/notas-<curso>.html (datos del
// alumnado: gitignored). Con --subir la copia al servidor, a
// programacion-ia/plan/informes/ (la puerta plan.php exige sesión de profesor).

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { arg, conectar, RAIZ, TRABAJO } from "./_bd.mjs";

const emitir = process.emitWarning;
process.emitWarning = (w, ...r) => (String(w).includes("Module type of") ? undefined : emitir.call(process, w, ...r));
const { RUBRICAS } = await import("../../lib/campus/rubricas.ts");

const CURSO = arg("curso", "semipresencial");
const db = await conectar();
const [entregas] = await db.query(
  "SELECT id, titulo, rubrica, proyecto FROM app_campus_entregas WHERE curso = ? AND visible = 1 ORDER BY id",
  [CURSO],
);
const [alumnos] = await db.query(
  `SELECT u.id, u.usuario, u.nombre, u.apellidos FROM app_campus_usuarios u
     JOIN app_campus_grupos g ON g.id = u.grupo_id
    WHERE g.curso = ? AND g.archivado = 0 AND u.activo = 1 AND u.rol = 'alumno'
    ORDER BY u.apellidos, u.nombre`,
  [CURSO],
);
const ids = entregas.map((e) => e.id);
const [envios] = await db.query(
  `SELECT entrega_id, alumno_id, repo, web, updated_at, fuera_plazo FROM app_campus_envios WHERE entrega_id IN (?)`,
  [ids],
);
const [notas] = await db.query(`SELECT * FROM app_campus_notas WHERE entrega_id IN (?)`, [ids]);
await db.end();

const clave = (e, a) => `${e}:${a}`;
const envioDe = new Map(envios.map((x) => [clave(x.entrega_id, x.alumno_id), x]));
const notaDe = new Map(notas.map((x) => [clave(x.entrega_id, x.alumno_id), x]));
const J = (v) => (v == null ? null : typeof v === "string" ? JSON.parse(v) : v);
const fmt = (n) => (n == null ? "—" : Number(n).toFixed(2).replace(".", ","));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const filas = alumnos.map((a) => {
  const proyectos = entregas.map((e) => {
    const env = envioDe.get(clave(e.id, a.id));
    const n = notaDe.get(clave(e.id, a.id));
    const nota = n?.nota != null ? Number(n.nota) : null;
    let estado = "sin-entregar";
    if (env && nota == null) estado = "sin-corregir";
    if (nota != null) estado = n.publicada ? "publicada" : "borrador";
    return {
      e, env, n, nota, estado,
      cuenta: nota ?? 0, // NE descartado: cuenta la nota de la rúbrica; sin entregar = 0
      ne: !!n?.no_evaluable,
      reenviada: env && n && env.updated_at > n.updated_at,
      corr: J(n?.correcciones),
      minimos: J(n?.minimos),
    };
  });
  const media = proyectos.reduce((s, p) => s + p.cuenta, 0) / proyectos.length;
  return { a, proyectos, media };
});

// ── HTML ─────────────────────────────────────────────────────────────────────
const NIV = ["Insuficiente", "En desarrollo", "Competente", "Excelente"];
const chipNota = (n) => (n == null ? `<span class="nota nd">—</span>` : `<span class="nota ${n >= 5 ? "ap" : "su"}">${fmt(n)}</span>`);
function celdaProyecto(p) {
  if (p.estado === "sin-entregar") return `<td class="c"><span class="mut">sin entregar</span><br>${chipNota(0)}</td>`;
  if (p.estado === "sin-corregir") return `<td class="c"><span class="warn">sin corregir</span></td>`;
  const marcas = [
    p.ne ? `<span class="tag ne" title="Marcada NE por mínimos: se descarta y cuenta la nota">NE→cuenta</span>` : "",
    p.estado === "borrador" ? `<span class="tag bo" title="Corregida, aún sin publicar">borrador</span>` : "",
    p.reenviada ? `<span class="tag re" title="Reenviada después de la corrección (no se ha vuelto a corregir)">reenvío</span>` : "",
  ].join("");
  return `<td class="c">${chipNota(p.nota)}${marcas ? `<div>${marcas}</div>` : ""}</td>`;
}
function detalleProyecto(p) {
  const r = RUBRICAS[p.e.rubrica];
  const cab = `<h4>${esc(p.e.titulo)}</h4>`;
  if (p.estado === "sin-entregar") return `${cab}<p class="mut">No entregado: cuenta 0 en la media.</p>`;
  if (p.estado === "sin-corregir") return `${cab}<p class="warn">Entregado y sin corregir.</p>`;
  const c = p.corr ?? {};
  const v = (lado, id) => c[lado]?.valoraciones?.[id];
  const filasCrit = (r?.criterios ?? []).map((k) => {
    const ce = v("centro", k.id), op = v("opus", k.id);
    const nv = (x) => (x ? `<span class="lv l${x.n}" title="${NIV[x.n]}">${x.n}</span>` : "—");
    return `<tr><td><b>${esc(k.nombre)}</b> <span class="mut">(${k.peso}%)</span></td><td class="c">${nv(ce)}</td><td class="c">${nv(op)}</td>
      <td class="txt"><div><span class="who">Centro</span> ${esc(ce?.c)}</div><div><span class="who">Opus</span> ${esc(op?.c)}</div></td></tr>`;
  }).join("");
  const mins = (r?.minimos ?? []).map((m) => {
    const ok = p.minimos?.[m.id];
    return `<li class="${ok ? "ok" : "ko"}">${ok ? "✓" : "✗"} ${esc(m.texto)}</li>`;
  }).join("");
  const info = c.informe;
  return `${cab}
  <p>Nota: ${chipNota(p.nota)} · centro <b>${fmt(c.centro?.nota)}</b> · Opus <b>${fmt(c.opus?.nota)}</b>
   ${p.ne ? ` · <span class="tag ne">marcada NE por mínimos (descartado: cuenta ${fmt(p.nota)})</span>` : ""}
   ${p.estado === "borrador" ? ` · <span class="tag bo">borrador sin publicar</span>` : ""}
   ${p.reenviada ? ` · <span class="tag re">reenviada el ${esc(p.env.updated_at.slice(0, 10))}, después de corregir (no recorregida)</span>` : ""}
   <span class="mut"> · corregida ${esc(c.fecha ?? p.n.updated_at?.slice(0, 10))}</span></p>
  ${p.env?.repo ? `<p class="mut small">Repo: <a href="${esc(p.env.repo)}">${esc(p.env.repo)}</a>${p.env.web ? ` · Web: <a href="${esc(p.env.web)}">${esc(p.env.web)}</a>` : ""}</p>` : ""}
  <ul class="mins">${mins}</ul>
  <div class="tw"><table class="crit"><thead><tr><th>Criterio</th><th>Centro</th><th>Opus</th><th>Justificación</th></tr></thead><tbody>${filasCrit}</tbody></table></div>
  ${info?.resumen ? `<p class="small"><b>Informe:</b> ${esc(info.resumen)}</p>` : ""}
  ${p.n.comentario && p.n.comentario !== info?.resumen ? `<p class="small"><b>Comentario al alumno:</b> ${esc(p.n.comentario)}</p>` : ""}
  ${p.n.nota_privada ? `<p class="small mut"><b>Nota privada:</b> ${esc(p.n.nota_privada)}</p>` : ""}`;
}

const conAlgo = filas.filter((f) => f.proyectos.some((p) => p.estado !== "sin-entregar"));
const aprob = conAlgo.filter((f) => f.media >= 5).length;
const pendientes = filas.flatMap((f) => f.proyectos.filter((p) => p.estado === "sin-corregir").map((p) => `${f.a.nombre} ${f.a.apellidos} (${p.e.titulo})`));
const borradores = filas.flatMap((f) => f.proyectos.filter((p) => p.estado === "borrador").map((p) => `${f.a.nombre} ${f.a.apellidos} · ${p.e.titulo}`));
const hoy = new Date().toLocaleString("es-ES", { timeZone: "Europe/Madrid", dateStyle: "long", timeStyle: "short" });

const filaHtml = (f, i) => `<tr class="${f.proyectos.every((p) => p.estado === "sin-entregar") ? "nada" : ""}">
  <td class="mut">${i + 1}</td><td><a href="#a${f.a.id}">${esc(f.a.apellidos)}, ${esc(f.a.nombre)}</a></td>
  ${f.proyectos.map(celdaProyecto).join("")}<td class="c med">${chipNota(f.media)}</td></tr>`;

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Notas · ${esc(CURSO)}</title><style>
:root{--bg:#fafaf7;--fg:#1d1d1b;--mut:#6b6b66;--card:#fff;--line:#e4e2dc;--ok:#1f7a4d;--ko:#b3261e;--warn:#9a6700;--acc:#2f5fd0;--l0:#f3d4d1;--l1:#f6e3c4;--l2:#d6e6f7;--l3:#cdebd8}
@media (prefers-color-scheme:dark){:root{--bg:#151514;--fg:#ecebe6;--mut:#a3a29c;--card:#1e1e1c;--line:#34332f;--ok:#5cc28d;--ko:#f08a80;--warn:#e0b44c;--acc:#8fb0ff;--l0:#4a2522;--l1:#4a3a1e;--l2:#1f3550;--l3:#1d4430}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1150px;margin:0 auto;padding:24px 16px 64px}h1{font-size:1.7rem;margin:.2em 0}h2{margin-top:2em;border-bottom:2px solid var(--line);padding-bottom:.3em}
h3{margin:0}h4{margin:1.2em 0 .3em}a{color:var(--acc)}.mut{color:var(--mut)}.small{font-size:.9rem}.warn{color:var(--warn);font-weight:600}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:14px 0}.kpi{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 14px}.kpi b{display:block;font-size:1.5rem}
.reglas{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--acc);border-radius:8px;padding:10px 16px}
.tw{overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--card)}table{border-collapse:collapse;width:100%;font-size:.9rem}
th,td{padding:6px 9px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--bg);position:sticky;top:0}
td.c,th.c{text-align:center}tr.nada td{opacity:.55}.med{background:color-mix(in srgb,var(--acc) 7%,transparent)}
.nota{display:inline-block;min-width:3.4em;padding:1px 8px;border-radius:6px;font-weight:700;text-align:center}.nota.ap{background:var(--l3)}.nota.su{background:var(--l0)}.nota.nd{background:var(--line)}
.tag{display:inline-block;font-size:.72rem;padding:0 6px;border-radius:5px;margin:2px 2px 0 0;border:1px solid var(--line)}.tag.ne{background:var(--l1)}.tag.bo{background:var(--l2)}.tag.re{border-style:dashed}
.lv{display:inline-block;width:1.7em;border-radius:5px;font-weight:700;text-align:center}.l0{background:var(--l0)}.l1{background:var(--l1)}.l2{background:var(--l2)}.l3{background:var(--l3)}
.crit td.txt{font-size:.84rem;min-width:420px}.who{font-size:.7rem;text-transform:uppercase;letter-spacing:.04em;color:var(--mut);margin-right:4px}
.mins{list-style:none;padding:0;margin:.3em 0;font-size:.86rem}.mins .ok{color:var(--ok)}.mins .ko{color:var(--ko)}
details.al{background:var(--card);border:1px solid var(--line);border-radius:10px;margin:10px 0;padding:8px 14px}details.al summary{cursor:pointer;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
details.al summary h3{flex:1;font-size:1.05rem}#filtro{margin:8px 0}
@media print{details.al{break-inside:avoid}details.al[open] summary~*{display:block}}
</style></head><body><main>
<p class="mut">Curso de Programación con IA · grupo ${esc(CURSO)} · generado el ${esc(hoy)}</p>
<h1>Notas del grupo ${esc(CURSO)}</h1>
<div class="reglas small">
<b>Cómo se calcula la media.</b> Media simple de los ${entregas.length} proyectos (${entregas.map((e) => esc(e.titulo.replace(/\s*\(.*\)$/, ""))).join(" y ")}).
Cada nota es la de la doble corrección con la rúbrica (centro + Opus anonimizado).
Se <b>descarta el «no evaluable»</b>: si la fila está marcada NE por un mínimo, cuenta igual la nota de la rúbrica.
Un proyecto <b>sin entregar cuenta 0</b>. Las notas en <b>borrador</b> (corregidas y sin publicar) cuentan.
No se han vuelto a corregir los <b>reenvíos</b> posteriores a la corrección.
</div>
<div class="kpis">
<div class="kpi"><b>${alumnos.length}</b>alumnos en el grupo</div>
<div class="kpi"><b>${conAlgo.length}</b>con alguna entrega</div>
<div class="kpi"><b>${aprob}</b>aprueban la media (de ${conAlgo.length})</div>
<div class="kpi"><b>${pendientes.length}</b>entregas sin corregir</div>
</div>
${borradores.length ? `<p class="small"><span class="tag bo">borrador</span> Sin publicar todavía: ${borradores.map(esc).join("; ")}. Se publican desde el panel (Seguimiento → «Publicar N notas»).</p>` : ""}
${pendientes.length ? `<p class="warn small">Sin corregir: ${pendientes.map(esc).join("; ")}</p>` : ""}

<h2>Resumen</h2>
<label class="small"><input type="checkbox" id="filtro" checked> Ocultar alumnado sin ninguna entrega</label>
<div class="tw"><table id="resumen"><thead><tr><th>#</th><th>Alumno</th>${entregas.map((e) => `<th class="c">${esc(e.titulo.replace(/\s*\(.*\)$/, "").replace(/^Entrega \d+ · /, ""))}</th>`).join("")}<th class="c">Media</th></tr></thead>
<tbody>${filas.map(filaHtml).join("")}</tbody></table></div>

<h2>Detalle por alumno</h2>
<p class="small mut">Niveles: <span class="lv l0">0</span> Insuficiente · <span class="lv l1">1</span> En desarrollo · <span class="lv l2">2</span> Competente · <span class="lv l3">3</span> Excelente. Centro = modelo del instituto (titan); Opus = Claude Opus sobre la entrega anonimizada.</p>
${conAlgo.map((f) => `<details class="al" id="a${f.a.id}"><summary><h3>${esc(f.a.apellidos)}, ${esc(f.a.nombre)}</h3>
  ${f.proyectos.map((p) => `<span class="small mut">${esc(p.e.titulo.match(/Entrega \d+/)?.[0] ?? "")}</span> ${p.estado === "sin-entregar" ? chipNota(0) : chipNota(p.nota)}`).join(" ")}
  <span class="small"><b>Media</b></span> ${chipNota(f.media)}</summary>
  ${f.proyectos.map(detalleProyecto).join("")}</details>`).join("\n")}
</main>
<script>
const f=document.getElementById("filtro"),ap=()=>document.querySelectorAll("#resumen tr.nada").forEach(t=>t.hidden=f.checked);f.onchange=ap;ap();
document.querySelectorAll('#resumen a').forEach(a=>a.onclick=()=>{const d=document.querySelector(a.getAttribute('href'));if(d)d.open=true});
</script></body></html>`;

const dir = path.join(TRABAJO, "informe-notas");
fs.mkdirSync(dir, { recursive: true });
const salida = path.join(dir, `notas-${CURSO}.html`);
fs.writeFileSync(salida, html);
console.log(`✓ ${path.relative(RAIZ, salida)} · ${alumnos.length} alumnos, ${conAlgo.length} con entregas, ${aprob} aprueban la media`);
for (const f of conAlgo) console.log(`  ${(f.a.apellidos + ", " + f.a.nombre).padEnd(40)} ${f.proyectos.map((p) => (p.estado === "sin-entregar" ? "  0 (—)" : fmt(p.nota).padStart(5) + (p.ne ? "*" : " "))).join("  ")}  → ${fmt(f.media)}`);

if (process.argv.includes("--subir")) {
  const env = Object.fromEntries(fs.readFileSync(path.join(RAIZ, "tools/deploy.env"), "utf8").split("\n").map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^"|"$/g, "")]));
  const remoto = `domains/aulaenlanube.com/public_html/programacion-ia/plan/informes/notas-${CURSO}.html`;
  const r = spawnSync("scp", ["-q", "-P", env.SSH_PORT, salida, `${env.HOST}:${remoto}`], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("No se pudo subir el informe.");
  spawnSync("ssh", ["-p", env.SSH_PORT, env.HOST, `chmod 640 ${remoto}`], { stdio: "inherit" });
  console.log(`✓ Subido: https://aulaenlanube.com/programacion-ia/plan/informes/notas-${CURSO}.html (solo con sesión de profesor)`);
}
