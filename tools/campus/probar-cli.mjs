// Paso 2b (proyecto CLI «tareas con IA», rúbrica cli-tareas): PRUEBA de verdad
// cada CLI entregada y añade la clave `cli` a evidencias/<usuario>.json:
//   - instalación con uv (uv sync en una copia aislada; sin claves de IA en el entorno)
//   - `<orden> --help` y `--help` de cada subcomando
//   - pytest (con el pytest del proyecto o uno efímero)
//   - acciones.json (dónde, si es JSON válido, cuántas acciones)
//   - secretos en el árbol y en TODO el historial (patrones de claves, .env subido)
//   - etiquetas/releases, CHANGELOG, workflows de GitHub Actions y su último estado
//   - commits posteriores a la fecha límite (si la entrega la tiene)
// Se ejecuta código del alumnado: copia en el scratchpad, entorno sin claves, timeouts.
//   node tools/campus/probar-cli.mjs --entrega 4 [usuario...] [--sandbox <dir>]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { arg, TRABAJO } from "./_bd.mjs";

const ENTREGA = Number(arg("entrega"));
if (!ENTREGA) { console.error("uso: node tools/campus/probar-cli.mjs --entrega <id> [usuario...]"); process.exit(1); }
const DIR = path.join(TRABAJO, `entrega-${ENTREGA}`);
const SANDBOX = arg("sandbox") ?? path.join(os.tmpdir(), `campus-cli-${ENTREGA}`);
const datos = JSON.parse(fs.readFileSync(path.join(DIR, "entregas.json"), "utf8"));
const LIMITE = datos.entrega?.fecha_limite ? new Date(datos.entrega.fecha_limite.replace(" ", "T") + "+01:00") : null;
const SIN_EJECUTAR = process.argv.includes("--sin-ejecutar");
const filtro = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && all[i - 1] !== "--entrega" && all[i - 1] !== "--sandbox");

// Entorno limpio: sin claves de IA ni del centro, HOME y caché propios.
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/KEY|TOKEN|SECRET|PASSWORD|CENTRO_IA|ANTHROPIC|OPENAI|GEMINI|GROQ/i.test(k)));
const corto = (s, n = 2500) => { s = String(s ?? "").replace(/\x1b\[[0-9;?]*[A-Za-z]/g, "").replace(/\r/g, ""); return s.length > n ? s.slice(0, n) + "\n…[cortado]" : s; };
function run(cmd, args, cwd, timeout = 120000, extraEnv = {}) {
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", timeout, maxBuffer: 16e6, env: { ...ENV, ...extraEnv }, input: "" });
  return { code: r.status ?? (r.error?.code === "ETIMEDOUT" ? "timeout" : String(r.error?.code ?? "?")), out: corto((r.stdout ?? "") + (r.stderr ? "\n[stderr]\n" + r.stderr : "")) };
}
const tomlScripts = (txt) => {
  const m = txt.match(/\[project\.scripts\]([\s\S]*?)(\n\[|$)/);
  return m ? [...m[1].matchAll(/^\s*["']?([\w.-]+)["']?\s*=\s*["']([^"']+)["']/gm)].map((x) => ({ orden: x[1], destino: x[2] })) : [];
};
function buscar(dir, pred, max = 50, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (out.length >= max || [".git", ".venv", "node_modules", "__pycache__"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) buscar(p, pred, max, out); else if (pred(p, e.name)) out.push(p);
  }
  return out;
}
const SECRETO = /(sk-ant-[A-Za-z0-9_-]{20,}|sk-(proj-)?[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{30,}|gsk_[A-Za-z0-9]{20,}|hf_[A-Za-z0-9]{25,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|xox[bp]-[A-Za-z0-9-]{20,}|(api[_-]?key|secret|token)\s*[:=]\s*["'][A-Za-z0-9_\-]{16,}["'])/gi;

fs.mkdirSync(SANDBOX, { recursive: true });
const UV_CACHE = path.join(SANDBOX, ".uv-cache");
let usuarios = datos.envios.map((e) => e.usuario).filter((u) => !filtro.length || filtro.includes(u));

for (const u of usuarios) {
  const evFile = path.join(DIR, "evidencias", u + ".json");
  if (!fs.existsSync(evFile)) { console.log(`  · ${u}: sin evidencias`); continue; }
  const ev = JSON.parse(fs.readFileSync(evFile, "utf8"));
  const clon = path.join(DIR, "repos", u);
  const cli = { probado: new Date().toISOString() };
  if (!fs.existsSync(clon)) { cli.error = "repo no clonado"; ev.cli = cli; fs.writeFileSync(evFile, JSON.stringify(ev, null, 1)); continue; }

  // ── Git: secretos en historial, .env subido, etiquetas, commits tras la fecha límite
  const hist = run("git", ["log", "--all", "-p", "--no-color", "--no-ext-diff"], clon, 120000).out.length; // fuerza lectura
  const logp = spawnSync("git", ["log", "--all", "-p", "--no-color"], { cwd: clon, encoding: "utf8", maxBuffer: 256e6 }).stdout ?? "";
  const hallazgos = new Set();
  for (const m of logp.matchAll(SECRETO)) {
    const s = m[0];
    if (/x{6,}|tu[_-]?clave|clave[_-]|your|example|ejemplo|placeholder|aqui|aquí|test|mock|fake|fals|dummy|prueba|<|\.\.\./i.test(s)) continue;
    hallazgos.add(s.slice(0, 14) + "…(" + s.length + " car.)");
  }
  const nombres = (spawnSync("git", ["log", "--all", "--name-only", "--pretty=format:"], { cwd: clon, encoding: "utf8", maxBuffer: 64e6 }).stdout ?? "").split("\n").filter(Boolean);
  const envSubidos = [...new Set(nombres.filter((f) => /(^|\/)\.env(\.[\w-]+)?$/.test(f) && !/example|sample|plantilla|template/i.test(f)))];
  const gitignore = fs.existsSync(path.join(clon, ".gitignore")) ? fs.readFileSync(path.join(clon, ".gitignore"), "utf8") : "";
  cli.secretos = {
    patrones_en_historial: [...hallazgos].slice(0, 10),
    env_subido_alguna_vez: envSubidos,
    gitignore_ignora_env: /^\s*\/?\.env\b/m.test(gitignore),
    env_example: fs.existsSync(path.join(clon, ".env.example")),
  };
  void hist;
  const tags = run("git", ["tag", "-l", "--format=%(refname:short) %(creatordate:iso-strict)"], clon).out.trim().split("\n").filter(Boolean);
  cli.etiquetas = tags;
  if (ev.repo) {
    const m = ev.repo.match(/github\.com\/([^/]+\/[^/#?]+)/);
    if (m) {
      const slug = m[1].replace(/\.git$/, "");
      const rel = spawnSync("gh", ["release", "list", "-R", slug, "--limit", "10"], { encoding: "utf8", timeout: 30000 });
      cli.releases = corto(rel.stdout, 800).trim().split("\n").filter(Boolean);
      const runs = spawnSync("gh", ["run", "list", "-R", slug, "--limit", "5", "--json", "name,conclusion,status,createdAt,headBranch"], { encoding: "utf8", timeout: 30000 });
      try { cli.actions_ultimas = JSON.parse(runs.stdout || "[]"); } catch { cli.actions_ultimas = null; }
    }
  }
  if (LIMITE) {
    const fechas = (ev.git?.commits ?? []).map((c) => new Date(c.fecha));
    cli.fecha_limite = datos.entrega.fecha_limite;
    cli.commits_tras_limite = fechas.filter((f) => f > LIMITE).length;
  }
  cli.workflows = fs.existsSync(path.join(clon, ".github/workflows")) ? fs.readdirSync(path.join(clon, ".github/workflows")) : [];
  cli.changelog = ["CHANGELOG.md", "CHANGELOG", "changelog.md"].some((f) => fs.existsSync(path.join(clon, f)));

  // ── acciones.json
  const acc = buscar(clon, (p, n) => /^acciones.*\.json$/i.test(n), 10);
  cli.acciones_json = acc.map((f) => {
    const rel = path.relative(clon, f);
    try {
      const j = JSON.parse(fs.readFileSync(f, "utf8"));
      const lista = Array.isArray(j) ? j : Array.isArray(j.acciones) ? j.acciones : typeof j.acciones === "object" ? Object.entries(j.acciones).map(([k, v]) => ({ nombre: k, ...v })) : typeof j === "object" ? Object.entries(j).map(([k, v]) => ({ nombre: k, ...(typeof v === "object" ? v : {}) })) : [];
      return { fichero: rel, valido: true, n: lista.length, nombres: lista.map((a) => a?.nombre ?? a?.name ?? a?.id ?? "?").slice(0, 20), tipos: [...new Set(lista.map((a) => a?.tipo ?? a?.type).filter(Boolean))] };
    } catch (e) { return { fichero: rel, valido: false, error: String(e.message).slice(0, 120) }; }
  });

  // ── Instalación y ejecución en copia aislada
  const pyproject = buscar(clon, (p, n) => n === "pyproject.toml", 5).sort((a, b) => a.length - b.length)[0];
  if (SIN_EJECUTAR) { cli.instalacion = { ok: null, motivo: "no ejecutado (solo análisis estático)" }; cli.ordenes = pyproject ? tomlScripts(fs.readFileSync(pyproject, "utf8")) : []; cli.carpeta_proyecto = pyproject ? path.relative(clon, path.dirname(pyproject)) || "." : null; cli.tests_ficheros = buscar(clon, (p, n) => /^test_.*\.py$|_test\.py$/.test(n), 100).map((f) => path.relative(clon, f)); }
  else if (!pyproject) { cli.instalacion = { ok: false, motivo: "sin pyproject.toml" }; }
  else {
    const raizRel = path.relative(clon, path.dirname(pyproject));
    const caja = path.join(SANDBOX, String(ev.alumno_id));
    fs.rmSync(caja, { recursive: true, force: true });
    fs.cpSync(clon, caja, { recursive: true, filter: (s) => !/[\\/](\.git|\.venv|node_modules)([\\/]|$)/.test(s) });
    const cwd = path.join(caja, raizRel);
    const home = path.join(caja, ".home"); fs.mkdirSync(home, { recursive: true });
    const envx = { HOME: home, UV_CACHE_DIR: UV_CACHE, XDG_CONFIG_HOME: path.join(home, ".config"), PYTHONDONTWRITEBYTECODE: "1", NO_COLOR: "1", TERM: "dumb", COLUMNS: "120" };
    const scripts = tomlScripts(fs.readFileSync(pyproject, "utf8"));
    cli.carpeta_proyecto = raizRel || ".";
    cli.ordenes = scripts;
    const sync = run("uv", ["sync", "--all-extras"], cwd, 300000, envx);
    cli.instalacion = { ok: sync.code === 0, code: sync.code, salida: corto(sync.out, 1200) };
    if (sync.code === 0 && scripts.length) {
      const orden = scripts[0].orden;
      const ayuda = run("uv", ["run", "--no-sync", orden, "--help"], cwd, 60000, envx);
      cli.help = { orden, code: ayuda.code, salida: corto(ayuda.out, 3000) };
      // subcomandos de Typer/Click/argparse: líneas del bloque Commands
      const subs = [...new Set([...ayuda.out.matchAll(/^[│|]?\s{1,4}([a-z][\w-]{1,30})\s{2,}\S/gm)].map((m) => m[1]).filter((s) => !["Usage", "Options", "Commands", "help", "version"].includes(s)))].slice(0, 12);
      cli.subcomandos = subs.map((s) => { const r = run("uv", ["run", "--no-sync", orden, s, "--help"], cwd, 45000, envx); return { sub: s, code: r.code, salida: corto(r.out, 700) }; });
      // Robustez básica: subcomando inexistente (¿traceback?)
      const feo = run("uv", ["run", "--no-sync", orden, "orden-que-no-existe"], cwd, 30000, envx);
      cli.orden_inexistente = { code: feo.code, traceback: /Traceback \(most recent call last\)/.test(feo.out), salida: corto(feo.out, 500) };
    } else if (sync.code === 0) cli.help = { code: "sin [project.scripts]", salida: "" };
    // pytest
    const hayTests = buscar(path.join(caja, raizRel), (p, n) => /^test_.*\.py$|_test\.py$/.test(n), 100);
    cli.tests_ficheros = hayTests.map((f) => path.relative(caja, f));
    if (sync.code === 0 && hayTests.length) {
      let t = run("uv", ["run", "--no-sync", "python", "-m", "pytest", "-q", "-p", "no:cacheprovider", "--tb=line"], cwd, 300000, envx);
      if (/No module named pytest/.test(t.out)) t = run("uv", ["run", "--with", "pytest", "python", "-m", "pytest", "-q", "-p", "no:cacheprovider", "--tb=line"], cwd, 300000, envx);
      const resumen = (t.out.match(/^=*\s*(\d+ (passed|failed|error)[^\n]*)$/m) ?? t.out.match(/(\d+ passed[^\n]*|\d+ failed[^\n]*|no tests ran[^\n]*)/))?.[1] ?? null;
      cli.pytest = { code: t.code, resumen, salida: corto(t.out.split("\n").slice(-25).join("\n"), 1800) };
    }
    fs.rmSync(path.join(caja, ".home"), { recursive: true, force: true });
  }

  ev.cli = cli;
  fs.writeFileSync(evFile, JSON.stringify(ev, null, 1));
  const si = (b) => (b ? "✓" : "✗");
  console.log(`  ${u.padEnd(30)} inst${si(cli.instalacion?.ok)} help${si(cli.help?.code === 0)} acc=${cli.acciones_json.map((a) => (a.valido ? a.n : "✗")).join("/") || "—"} pytest=${cli.pytest?.resumen ?? (cli.tests_ficheros?.length ? "fallo" : "—")} secretos=${cli.secretos.patrones_en_historial.length + cli.secretos.env_subido_alguna_vez.length} tags=${cli.etiquetas.length}${LIMITE ? ` tras_limite=${cli.commits_tras_limite}` : ""}`);
}
