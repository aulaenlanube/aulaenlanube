<?php
// Campus · valoración entre equipos de la startup (creado 14-12-2026, demo 0.1).
// Cada alumno, a título INDIVIDUAL, valora a los OTROS equipos con una rúbrica no
// técnica (lib/campus/coevaluacion.ts). Reglas duras, validadas aquí:
//   · Nadie valora a su equipo, y hay que valorar a todos los demás que presentan.
//   · De 1 a 5 puntos por criterio, y la bolsa (14 × equipos) se gasta EXACTA.
//   · Solo con la ronda abierta; hasta enviar se puede guardar como borrador.
// Nota del equipo = 80 % rúbrica de la demo + 10 % valoración de la clase + 10 %
// valoración del profesor (misma rúbrica que la clase, sin bolsa de puntos). Al
// publicarla se congela, y el equipo se reparte el bote (nota × miembros): uno
// propone y los demás aceptan. Sin acuerdo, todos tienen la nota del equipo.
declare(strict_types=1);
if (!defined('CAMPUS_API')) { http_response_code(404); exit; }

const COEVAL_RONDA = 'demo-01'; // otra demo = otra ronda (no hay que borrar nada)
const COEVAL_CRITERIOS = ['presentacion', 'medios', 'idea', 'compra'];
const COEVAL_MIN = 1;
const COEVAL_MAX = 5;
const COEVAL_POR_EQUIPO = 14;
const COEVAL_COMENTARIO_MIN = 20;
const COEVAL_PESO_CLASE = 10; // % de la valoración de la clase en la nota del equipo
const COEVAL_PESO_PROFE = 10; // % de la valoración del profesor; el resto, la rúbrica de la demo

// ── Lectura y cálculo ─────────────────────────────────────────────────────────

function coeval_abierta(int $grupo_id): bool
{
  $c = fila('SELECT abierta FROM app_campus_coeval_config WHERE ronda = ? AND grupo_id = ?', [COEVAL_RONDA, $grupo_id]);
  return $c ? (bool)$c['abierta'] : false;
}

/** Fila de resultados de cada equipo del grupo, por id (solo los que la tienen). */
function coeval_filas_equipo(int $grupo_id): array
{
  $r = [];
  foreach (filas(
    'SELECT c.* FROM app_campus_coeval_equipos c JOIN app_campus_equipos e ON e.id = c.equipo_id
      WHERE c.ronda = ? AND e.grupo_id = ?',
    [COEVAL_RONDA, $grupo_id]
  ) as $f) $r[(int)$f['equipo_id']] = $f;
  return $r;
}

function coeval_hay_publicadas(int $grupo_id): bool
{
  foreach (coeval_filas_equipo($grupo_id) as $f) if ((int)$f['publicada']) return true;
  return false;
}

/** Ids de los equipos que presentan (los que se valoran). */
function coeval_presentan(array $equipos, array $filas_eq): array
{
  $ids = [];
  foreach ($equipos as $e) {
    if (!$e['miembros']) continue;
    if (isset($filas_eq[$e['id']]) && !(int)$filas_eq[$e['id']]['presenta']) continue;
    $ids[] = $e['id'];
  }
  return $ids;
}

/** ¿Los puntos valoran exactamente a esos equipos, con todos los criterios y la bolsa justa? */
function coeval_completo(array $puntos, array $destinos): bool
{
  if (!$destinos || count($puntos) !== count($destinos)) return false;
  $total = 0;
  foreach ($destinos as $id) {
    foreach (COEVAL_CRITERIOS as $c) {
      $n = $puntos[$id][$c] ?? null;
      if (!is_int($n)) return false;
      $total += $n;
    }
  }
  return $total === COEVAL_POR_EQUIPO * count($destinos);
}

/** Alumnado con equipo y su voto, con el estado de cada uno. */
function coeval_votantes(int $grupo_id, array $presentan): array
{
  $salida = [];
  foreach (filas(
    'SELECT u.id, u.nombre, u.apellidos, m.equipo_id, v.puntos, v.comentarios, v.enviada, v.updated_at
       FROM app_campus_usuarios u
       JOIN app_campus_equipo_miembros m ON m.alumno_id = u.id
       JOIN app_campus_equipos e ON e.id = m.equipo_id
       LEFT JOIN app_campus_coeval_votos v ON v.alumno_id = u.id AND v.ronda = ?
      WHERE e.grupo_id = ? AND u.grupo_id = e.grupo_id AND u.activo = 1 ORDER BY e.nombre, u.nombre, u.apellidos',
    [COEVAL_RONDA, $grupo_id]
  ) as $v) {
    $puntos = json_o_nulo($v['puntos']) ?: [];
    $destinos = array_values(array_diff($presentan, [(int)$v['equipo_id']]));
    // Un voto enviado deja de contar si cambian los equipos que le tocan (alguien
    // no presenta, cambia de equipo…): se queda «desactualizado» hasta que lo rehaga.
    $estado = $v['enviada'] === null ? 'sin'
      : (!(int)$v['enviada'] ? 'borrador' : (coeval_completo($puntos, $destinos) ? 'enviada' : 'desactualizada'));
    $salida[] = [
      'id' => (int)$v['id'], 'nombre' => $v['nombre'], 'apellidos' => $v['apellidos'], 'equipo_id' => (int)$v['equipo_id'],
      'estado' => $estado, 'puntos' => $puntos, 'comentarios' => json_o_nulo($v['comentarios']) ?: [], 'updated_at' => $v['updated_at'],
    ];
  }
  return $salida;
}

/** Por equipo: votos, media de cada criterio (1-5), nota de la clase (sobre 10) y comentarios. */
function coeval_calculo(array $presentan, array $votantes): array
{
  $r = [];
  foreach ($presentan as $id) {
    $votos = 0; $sumas = array_fill_keys(COEVAL_CRITERIOS, 0); $coms = [];
    foreach ($votantes as $v) {
      if ($v['estado'] !== 'enviada' || $v['equipo_id'] === $id) continue;
      $votos++;
      foreach (COEVAL_CRITERIOS as $c) $sumas[$c] += $v['puntos'][$id][$c];
      if (($v['comentarios'][$id] ?? '') !== '') $coms[] = $v['comentarios'][$id];
    }
    sort($coms); // orden alfabético: no delata quién escribió qué
    $r[$id] = [
      'votos' => $votos,
      'medias' => $votos ? array_map(fn($s) => round($s / $votos, 2), $sumas) : [],
      'nota' => $votos ? round(array_sum($sumas) / $votos / (count(COEVAL_CRITERIOS) * COEVAL_MAX) * 10, 2) : null,
      'comentarios' => $coms,
    ];
  }
  return $r;
}

function coeval_nota_final(?float $rubrica, ?float $clase, ?float $profe): ?float
{
  if ($rubrica === null || $clase === null || $profe === null) return null;
  return round(((100 - COEVAL_PESO_CLASE - COEVAL_PESO_PROFE) * $rubrica + COEVAL_PESO_CLASE * $clase + COEVAL_PESO_PROFE * $profe) / 100, 2);
}

/** Valoración del profesor a un equipo: [puntos por criterio, nota sobre 10] (null si no la ha hecho). */
function coeval_profe(?array $f): array
{
  $p = $f ? json_o_nulo($f['profe_puntos'] ?? null) : null;
  if (!$p) return [null, null];
  return [$p, round(array_sum($p) / (count(COEVAL_CRITERIOS) * COEVAL_MAX) * 10, 2)];
}

/** Reparto vigente del equipo. Si ha cambiado la gente del equipo, ya no vale y se empieza de nuevo. */
function coeval_reparto(?array $f, array $miembros): array
{
  $ids = array_map(fn($m) => $m['id'], $miembros);
  $notas = $f ? json_o_nulo($f['reparto']) : null;
  if (is_array($notas) && (array_diff($ids, array_keys($notas)) || array_diff(array_keys($notas), $ids))) $notas = null;
  $aceptan = $notas ? array_values(array_intersect(json_o_nulo($f['aceptan']) ?: [], $ids)) : [];
  return [
    'notas' => $notas ? (object)$notas : null,
    'version' => $f ? (int)$f['reparto_v'] : 0,
    'propuesto_por' => $notas ? (int)$f['propuesto_por'] : null,
    'aceptan' => $aceptan,
    'acordado' => $notas && count($aceptan) === count($ids),
  ];
}

function coeval_gente(array $miembros): array
{
  return array_map(fn($m) => ['id' => $m['id'], 'nombre' => $m['nombre'], 'apellidos' => $m['apellidos']], $miembros);
}

/** {id: …} con claves numéricas: siempre objeto en JSON, también vacío. */
function coeval_mapa(array $m): object
{
  return (object)array_map(fn($v) => is_array($v) ? (object)$v : $v, $m);
}

/** El alumnado no puede deshacer equipos a mitad de la valoración ni con la nota publicada. */
function coeval_proteger_equipos(int $grupo_id): void
{
  if (coeval_abierta($grupo_id) || coeval_hay_publicadas($grupo_id)) {
    fallo(409, 'Ahora mismo no se pueden cambiar los equipos: está en marcha la valoración de la demo. Si hay un error, díselo al profesor.');
  }
}

// ── Alumnado ──────────────────────────────────────────────────────────────────

/** Contexto del alumno: [usuario, grupo, mi equipo o null, filas de equipo, equipos que valora]. */
function coeval_contexto(): array
{
  $u = exigir('alumno');
  $grupo = grupo_de($u);
  if (!$grupo) fallo(409, 'Todavía no estás en ningún grupo del curso. Díselo al profesor.');
  $mi = equipo_de_alumno((int)$u['id']);
  $equipos = equipos_lista($grupo['id']);
  $filas_eq = coeval_filas_equipo($grupo['id']);
  $presentan = coeval_presentan($equipos, $filas_eq);
  $destinos = $mi ? array_values(array_filter($equipos, fn($e) => $e['id'] !== $mi['id'] && in_array($e['id'], $presentan, true))) : [];
  return [$u, $grupo, $mi, $filas_eq, $destinos];
}

function accion_coeval_estado(): never
{
  [$u, $grupo, $mi, $filas_eq, $destinos] = coeval_contexto();
  $v = fila('SELECT * FROM app_campus_coeval_votos WHERE ronda = ? AND alumno_id = ?', [COEVAL_RONDA, (int)$u['id']]);
  $puntos = $v ? (json_o_nulo($v['puntos']) ?: []) : [];

  $resultado = null;
  $f = $mi ? ($filas_eq[$mi['id']] ?? null) : null;
  if ($f && (int)$f['publicada']) {
    $d = json_o_nulo($f['detalle']) ?: [];
    [$profe, $nota_profe] = coeval_profe($f);
    $resultado = [
      'nota_rubrica' => (float)$f['nota_rubrica'],
      'nota_clase' => (float)$f['nota_clase'],
      'nota_profe' => $nota_profe,
      'profe' => $profe,
      'profe_comentario' => (string)$f['profe_comentario'],
      'nota_final' => (float)$f['nota_final'],
      'votos' => (int)($d['votos'] ?? 0),
      'medias' => (object)($d['medias'] ?? []),
      'comentarios' => $d['comentarios'] ?? [],
      'publicada_at' => $f['publicada_at'],
      'miembros' => coeval_gente($mi['miembros']),
      'bote' => round((float)$f['nota_final'] * count($mi['miembros']), 2),
      'reparto' => coeval_reparto($f, $mi['miembros']),
    ];
  }
  responder([
    'abierta' => coeval_abierta($grupo['id']),
    'yo_id' => (int)$u['id'],
    'mi_equipo' => $mi ? ['id' => $mi['id'], 'nombre' => $mi['nombre']] : null,
    'equipos' => array_map(fn($e) => ['id' => $e['id'], 'nombre' => $e['nombre'], 'descripcion' => $e['descripcion']], $destinos),
    'bolsa' => COEVAL_POR_EQUIPO * count($destinos),
    'mi_voto' => $v ? [
      'puntos' => coeval_mapa($puntos),
      'comentarios' => coeval_mapa(json_o_nulo($v['comentarios']) ?: []),
      'enviada' => (bool)$v['enviada'],
      'al_dia' => coeval_completo($puntos, array_map(fn($e) => $e['id'], $destinos)),
      'updated_at' => $v['updated_at'],
    ] : null,
    'resultado' => $resultado,
  ]);
}

/** Guardar la valoración: borrador (a medias, lo que haya) o enviada (completa y con la bolsa justa). */
function accion_coeval_votar(array $in): never
{
  [$u, $grupo, $mi, , $destinos] = coeval_contexto();
  if (!$mi) fallo(409, 'Necesitas un equipo para valorar a los demás. Díselo al profesor.');
  if (!coeval_abierta($grupo['id'])) fallo(403, 'La valoración está cerrada: ya no se puede cambiar.');
  if (!$destinos) fallo(409, 'No hay otros equipos que valorar.');
  $enviar = bool_de($in, 'enviar');
  $p = $in['puntos'] ?? null;
  $k = $in['comentarios'] ?? [];
  if (!is_array($p) || !is_array($k)) fallo(422, 'Valoración no válida.');

  $nombres = array_column($destinos, 'nombre', 'id');
  foreach (array_keys($p + $k) as $id) {
    if (!isset($nombres[$id])) fallo(422, 'Solo puedes valorar a los otros equipos que presentan. Recarga la página.');
  }
  $puntos = []; $coms = []; $total = 0;
  foreach ($nombres as $id => $nombre) {
    foreach (COEVAL_CRITERIOS as $c) {
      $n = is_array($p[$id] ?? null) ? ($p[$id][$c] ?? null) : null;
      if ($n === null) {
        if ($enviar) fallo(422, "Te falta puntuar algún criterio de «{$nombre}».");
        continue;
      }
      if (!is_int($n) || $n < COEVAL_MIN || $n > COEVAL_MAX) fallo(422, 'Cada criterio se puntúa de ' . COEVAL_MIN . ' a ' . COEVAL_MAX . '.');
      $puntos[$id][$c] = $n;
      $total += $n;
    }
    $t = txt($k, (string)$id, 600, false, "comentario de «{$nombre}»");
    if ($enviar && mb_strlen($t) < COEVAL_COMENTARIO_MIN) fallo(422, "Explica en una frase tu valoración de «{$nombre}» (mínimo " . COEVAL_COMENTARIO_MIN . ' letras).');
    if ($t !== '') $coms[$id] = $t;
  }
  $bolsa = COEVAL_POR_EQUIPO * count($destinos);
  if ($enviar && $total !== $bolsa) {
    fallo(422, $total < $bolsa ? "Te quedan " . ($bolsa - $total) . " puntos por repartir: hay que gastar los $bolsa." : "Te pasas de " . ($total - $bolsa) . " puntos: tienes $bolsa.");
  }

  $t = ahora();
  // Un borrador nunca pisa una valoración ya enviada (p. ej. desde otra pestaña).
  if (!$enviar && fila('SELECT 1 x FROM app_campus_coeval_votos WHERE ronda = ? AND alumno_id = ? AND enviada = 1', [COEVAL_RONDA, (int)$u['id']])) {
    fallo(409, 'Ya habías enviado tu valoración: para cambiarla, complétala y vuelve a enviarla.');
  }
  q(
    'INSERT INTO app_campus_coeval_votos (ronda, alumno_id, puntos, comentarios, enviada, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE puntos = VALUES(puntos), comentarios = VALUES(comentarios), enviada = VALUES(enviada), updated_at = VALUES(updated_at)',
    [COEVAL_RONDA, (int)$u['id'], json_encode((object)$puntos), json_encode((object)$coms, JSON_UNESCAPED_UNICODE), $enviar ? 1 : 0, $t, $t]
  );
  accion_coeval_estado();
}

/** Mi equipo con su fila publicada y bloqueada (dentro de una transacción). */
function coeval_mi_fila(): array
{
  $u = exigir('alumno');
  $mi = equipo_de_alumno((int)$u['id']);
  if (!$mi) fallo(409, 'No tienes equipo.');
  $f = fila('SELECT * FROM app_campus_coeval_equipos WHERE ronda = ? AND equipo_id = ? FOR UPDATE', [COEVAL_RONDA, $mi['id']]);
  if (!$f || !(int)$f['publicada']) fallo(409, 'La nota de tu equipo todavía no está publicada.');
  return [$u, $mi, $f, coeval_reparto($f, $mi['miembros'])];
}

/** Proponer cómo se reparte el bote. Quien propone ya acepta; los demás tienen que aceptar esta versión. */
function accion_coeval_proponer(array $in): never
{
  transaccion(function () use ($in) {
    [$u, $mi, $f, $r] = coeval_mi_fila();
    if ($r['acordado']) fallo(409, 'El reparto ya está acordado por todo el equipo. Si hay que cambiarlo, díselo al profesor.');
    $notas = $in['notas'] ?? null;
    if (!is_array($notas) || count($notas) !== count($mi['miembros'])) fallo(422, 'El reparto tiene que incluir a todo el equipo.');
    $limpio = []; $cent = 0;
    foreach ($mi['miembros'] as $m) {
      $n = $notas[$m['id']] ?? null;
      if (!is_int($n) && !is_float($n)) fallo(422, 'Falta la nota de ' . $m['nombre'] . '.');
      $c = (int)round($n * 100);
      if ($c < 0 || $c > 1000) fallo(422, 'Cada nota tiene que estar entre 0 y 10.');
      $limpio[$m['id']] = $c / 100;
      $cent += $c;
    }
    $bote = (int)round((float)$f['nota_final'] * 100) * count($mi['miembros']);
    if ($cent !== $bote) fallo(422, 'Las notas tienen que sumar ' . number_format($bote / 100, 2, ',', '') . ' y suman ' . number_format($cent / 100, 2, ',', '') . '.');
    q(
      'UPDATE app_campus_coeval_equipos SET reparto = ?, reparto_v = reparto_v + 1, propuesto_por = ?, aceptan = ?, updated_at = ? WHERE ronda = ? AND equipo_id = ?',
      [json_encode((object)$limpio), (int)$u['id'], json_encode([(int)$u['id']]), ahora(), COEVAL_RONDA, $mi['id']]
    );
  });
  accion_coeval_estado();
}

function accion_coeval_aceptar(array $in): never
{
  $version = ent($in, 'version');
  transaccion(function () use ($version) {
    [$u, $mi, , $r] = coeval_mi_fila();
    if (!$r['notas']) fallo(409, 'Todavía no hay ninguna propuesta de reparto.');
    if ($r['version'] !== $version) fallo(409, 'La propuesta ha cambiado mientras la mirabas. Recarga y revísala antes de aceptar.');
    $aceptan = array_values(array_unique([...$r['aceptan'], (int)$u['id']]));
    q('UPDATE app_campus_coeval_equipos SET aceptan = ?, updated_at = ? WHERE ronda = ? AND equipo_id = ?', [json_encode($aceptan), ahora(), COEVAL_RONDA, $mi['id']]);
  });
  accion_coeval_estado();
}

// ── Profesorado ───────────────────────────────────────────────────────────────

/** Media por equipo de las notas de la demo ya puestas en el campus (entregas con rúbrica startup-demo*). */
function coeval_rubrica_sugerida(int $grupo_id): array
{
  $r = [];
  foreach (filas(
    "SELECT m.equipo_id, AVG(n.nota) media, COUNT(n.nota) n, (SELECT COUNT(*) FROM app_campus_equipo_miembros x WHERE x.equipo_id = m.equipo_id) total
       FROM app_campus_notas n
       JOIN app_campus_entregas t ON t.id = n.entrega_id AND t.rubrica LIKE 'startup-demo%'
       JOIN app_campus_equipo_miembros m ON m.alumno_id = n.alumno_id
       JOIN app_campus_equipos e ON e.id = m.equipo_id
      WHERE e.grupo_id = ? GROUP BY m.equipo_id",
    [$grupo_id]
  ) as $f) if ((int)$f['n'] === (int)$f['total']) $r[(int)$f['equipo_id']] = round((float)$f['media'], 2);
  return $r;
}

function accion_prof_coeval(array $in): never
{
  $gid = (int)grupo_del_profe(ent($in, 'grupo_id'))['id'];
  $equipos = equipos_lista($gid);
  $filas_eq = coeval_filas_equipo($gid);
  $presentan = coeval_presentan($equipos, $filas_eq);
  $votantes = coeval_votantes($gid, $presentan);
  $calc = coeval_calculo($presentan, $votantes);
  $sug = coeval_rubrica_sugerida($gid);
  $salida = [];
  foreach ($equipos as $e) {
    $f = $filas_eq[$e['id']] ?? null;
    $pub = $f && (int)$f['publicada'];
    $d = $pub ? (json_o_nulo($f['detalle']) ?: []) : ($calc[$e['id']] ?? []);
    $rub = $f && $f['nota_rubrica'] !== null ? (float)$f['nota_rubrica'] : null;
    $clase = $pub ? (float)$f['nota_clase'] : ($d['nota'] ?? null);
    [$profe, $nota_profe] = coeval_profe($f);
    $final = $pub ? (float)$f['nota_final'] : coeval_nota_final($rub, $clase, $nota_profe);
    $salida[] = [
      'id' => $e['id'], 'nombre' => $e['nombre'], 'miembros' => coeval_gente($e['miembros']),
      'presenta' => in_array($e['id'], $presentan, true),
      'votos' => (int)($d['votos'] ?? 0), 'medias' => (object)($d['medias'] ?? []), 'nota_clase' => $clase,
      'profe' => $profe, 'profe_comentario' => (string)($f['profe_comentario'] ?? ''), 'nota_profe' => $nota_profe,
      'nota_rubrica' => $rub, 'rubrica_sugerida' => $sug[$e['id']] ?? null, 'nota_final' => $final,
      'publicada' => (bool)$pub, 'bote' => $final === null ? null : round($final * count($e['miembros']), 2),
      'reparto' => coeval_reparto($f, $e['miembros']),
    ];
  }
  responder([
    'abierta' => coeval_abierta($gid),
    'equipos' => $salida,
    'votantes' => array_map(fn($v) => ['puntos' => coeval_mapa($v['puntos']), 'comentarios' => coeval_mapa($v['comentarios'])] + $v, $votantes),
  ]);
}

function accion_prof_coeval_abrir(array $in): never
{
  $gid = (int)grupo_del_profe(ent($in, 'grupo_id'))['id'];
  $abierta = bool_de($in, 'abierta');
  if ($abierta && coeval_hay_publicadas($gid)) fallo(409, 'Hay notas publicadas: retíralas antes de volver a abrir la valoración.');
  $t = ahora();
  q('INSERT INTO app_campus_coeval_config (ronda, grupo_id, abierta, created_at, updated_at) VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE abierta = VALUES(abierta), updated_at = VALUES(updated_at)', [COEVAL_RONDA, $gid, $abierta ? 1 : 0, $t, $t]);
  accion_prof_coeval(['grupo_id' => $gid]);
}

/** [grupo, equipo, fila] del equipo pedido, creando su fila si no la tiene. */
function coeval_fila_prof(array $in): array
{
  $gid = (int)grupo_del_profe(ent($in, 'grupo_id'))['id'];
  $eq = equipo_del_grupo($gid, ent($in, 'equipo_id'));
  q('INSERT IGNORE INTO app_campus_coeval_equipos (ronda, equipo_id, updated_at) VALUES (?, ?, ?)', [COEVAL_RONDA, (int)$eq['id'], ahora()]);
  return [$gid, $eq, fila('SELECT * FROM app_campus_coeval_equipos WHERE ronda = ? AND equipo_id = ?', [COEVAL_RONDA, (int)$eq['id']])];
}

/** Cambiar si el equipo presenta, la nota de su rúbrica (null la borra) y/o la valoración del profesor. */
function accion_prof_coeval_equipo(array $in): never
{
  [$gid, $eq, $f] = coeval_fila_prof($in);
  if ((int)$f['publicada']) fallo(409, 'La nota de ' . $eq['nombre'] . ' está publicada: retírala antes de cambiar nada.');
  if (array_key_exists('presenta', $in)) {
    if (coeval_hay_publicadas($gid)) fallo(409, 'Hay notas publicadas: retíralas antes de cambiar qué equipos presentan.');
    q('UPDATE app_campus_coeval_equipos SET presenta = ?, updated_at = ? WHERE ronda = ? AND equipo_id = ?', [bool_de($in, 'presenta') ? 1 : 0, ahora(), COEVAL_RONDA, (int)$eq['id']]);
  }
  if (array_key_exists('nota_rubrica', $in)) {
    $n = $in['nota_rubrica'];
    if ($n !== null && ((!is_int($n) && !is_float($n)) || $n < 0 || $n > 10)) fallo(422, 'La nota de la rúbrica tiene que estar entre 0 y 10.');
    q('UPDATE app_campus_coeval_equipos SET nota_rubrica = ?, updated_at = ? WHERE ronda = ? AND equipo_id = ?', [$n === null ? null : round($n, 2), ahora(), COEVAL_RONDA, (int)$eq['id']]);
  }
  if (array_key_exists('profe', $in)) {
    $limpio = [];
    foreach (COEVAL_CRITERIOS as $c) {
      $n = is_array($in['profe']) ? ($in['profe'][$c] ?? null) : null;
      if (!is_int($n) || $n < COEVAL_MIN || $n > COEVAL_MAX) fallo(422, 'Puntúa los ' . count(COEVAL_CRITERIOS) . ' criterios de ' . COEVAL_MIN . ' a ' . COEVAL_MAX . '.');
      $limpio[$c] = $n;
    }
    $com = txt($in, 'profe_comentario', 1000, false, 'comentario');
    q('UPDATE app_campus_coeval_equipos SET profe_puntos = ?, profe_comentario = ?, updated_at = ? WHERE ronda = ? AND equipo_id = ?', [json_encode($limpio), $com, ahora(), COEVAL_RONDA, (int)$eq['id']]);
  }
  accion_prof_coeval(['grupo_id' => $gid]);
}

/** Publicar (congela nota, medias y comentarios) o retirar la nota de un equipo. */
function accion_prof_coeval_publicar(array $in): never
{
  [$gid, $eq, $f] = coeval_fila_prof($in);
  $id = (int)$eq['id'];
  if (!bool_de($in, 'publicar', true)) {
    q('UPDATE app_campus_coeval_equipos SET publicada = 0, publicada_at = NULL, updated_at = ? WHERE ronda = ? AND equipo_id = ?', [ahora(), COEVAL_RONDA, $id]);
    accion_prof_coeval(['grupo_id' => $gid]);
  }
  if ((int)$f['publicada']) fallo(409, 'La nota de ' . $eq['nombre'] . ' ya está publicada.');
  if (coeval_abierta($gid)) fallo(409, 'Cierra la valoración antes de publicar.');
  if ($f['nota_rubrica'] === null) fallo(422, 'Falta la nota de la rúbrica de ' . $eq['nombre'] . '.');
  [, $nota_profe] = coeval_profe($f);
  if ($nota_profe === null) fallo(422, 'Falta tu valoración de ' . $eq['nombre'] . '.');
  $presentan = coeval_presentan(equipos_lista($gid), coeval_filas_equipo($gid));
  $c = coeval_calculo($presentan, coeval_votantes($gid, $presentan))[$id] ?? null;
  if (!$c || !$c['votos']) fallo(409, $eq['nombre'] . ' no tiene ninguna valoración de la clase.');
  $final = coeval_nota_final((float)$f['nota_rubrica'], $c['nota'], $nota_profe);
  // Si la nota cambia respecto a la publicada antes, el reparto que hubiera ya no cuadra.
  $mismo = $f['nota_final'] !== null && abs((float)$f['nota_final'] - $final) < 0.001;
  $t = ahora();
  q(
    'UPDATE app_campus_coeval_equipos SET nota_clase = ?, nota_final = ?, detalle = ?, publicada = 1, publicada_at = ?, updated_at = ?'
      . ($mismo ? '' : ', reparto = NULL, aceptan = NULL, propuesto_por = NULL') . ' WHERE ronda = ? AND equipo_id = ?',
    [$c['nota'], $final, json_encode(['votos' => $c['votos'], 'medias' => $c['medias'], 'comentarios' => $c['comentarios']], JSON_UNESCAPED_UNICODE), $t, $t, COEVAL_RONDA, $id]
  );
  accion_prof_coeval(['grupo_id' => $gid]);
}

/** Desbloquear un reparto acordado (o descartar una propuesta). */
function accion_prof_coeval_reabrir_reparto(array $in): never
{
  [$gid, $eq] = coeval_fila_prof($in);
  q('UPDATE app_campus_coeval_equipos SET reparto = NULL, aceptan = NULL, propuesto_por = NULL, reparto_v = reparto_v + 1, updated_at = ? WHERE ronda = ? AND equipo_id = ?',
    [ahora(), COEVAL_RONDA, (int)$eq['id']]);
  accion_prof_coeval(['grupo_id' => $gid]);
}

/** Quitar un comentario fuera de lugar (los puntos se quedan). Antes de publicar. */
function accion_prof_coeval_quitar_comentario(array $in): never
{
  $gid = (int)grupo_del_profe(ent($in, 'grupo_id'))['id'];
  $eq = equipo_del_grupo($gid, ent($in, 'equipo_id'));
  $f = coeval_filas_equipo($gid)[(int)$eq['id']] ?? null;
  if ($f && (int)$f['publicada']) fallo(409, 'La nota de ' . $eq['nombre'] . ' está publicada: retírala antes de quitar comentarios.');
  $v = fila('SELECT v.alumno_id, v.comentarios FROM app_campus_coeval_votos v JOIN app_campus_usuarios u ON u.id = v.alumno_id
              WHERE v.ronda = ? AND v.alumno_id = ? AND u.grupo_id = ?', [COEVAL_RONDA, ent($in, 'alumno_id'), $gid]);
  if (!$v) fallo(404, 'No encuentro esa valoración.');
  $coms = json_o_nulo($v['comentarios']) ?: [];
  unset($coms[(int)$eq['id']]);
  q('UPDATE app_campus_coeval_votos SET comentarios = ? WHERE ronda = ? AND alumno_id = ?', [json_encode((object)$coms, JSON_UNESCAPED_UNICODE), COEVAL_RONDA, (int)$v['alumno_id']]);
  accion_prof_coeval(['grupo_id' => $gid]);
}
