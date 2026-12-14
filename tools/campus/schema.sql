-- Campus del Curso de Programación con IA: grupos, alumnado, entregas y notas.
-- Tablas nuevas con prefijo app_campus_ en la misma MySQL del sitio. Idempotente
-- (CREATE TABLE IF NOT EXISTS): se puede volver a aplicar sin perder datos.
-- Aplicar en producción: node tools/campus/migrar.mjs
--
-- Las fechas se guardan en hora local de Madrid y las escribe siempre PHP
-- (nunca NOW() de MySQL), para no depender de la zona horaria del servidor.

CREATE TABLE IF NOT EXISTS app_campus_grupos (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre     VARCHAR(120) NOT NULL,
  curso      VARCHAR(20)  NOT NULL,              -- 'presencial' | 'semipresencial'
  anyo       VARCHAR(9)   NOT NULL DEFAULT '2026-27',
  archivado  TINYINT(1)   NOT NULL DEFAULT 0,
  created_at DATETIME     NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS app_campus_usuarios (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  rol           VARCHAR(10)  NOT NULL,           -- 'profesor' | 'alumno'
  usuario       VARCHAR(60)  NOT NULL,
  nombre        VARCHAR(80)  NOT NULL,
  apellidos     VARCHAR(120) NOT NULL DEFAULT '',
  email         VARCHAR(190) NULL,
  grupo_id      INT UNSIGNED NULL,
  pass_hash     VARCHAR(255) NOT NULL,
  activo        TINYINT(1)   NOT NULL DEFAULT 1,
  ultimo_acceso DATETIME     NULL,
  created_at    DATETIME     NOT NULL,
  UNIQUE KEY uq_usuario (usuario),
  KEY k_grupo (grupo_id),
  CONSTRAINT fk_campus_usuario_grupo FOREIGN KEY (grupo_id)
    REFERENCES app_campus_grupos (id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sesiones de login: la cookie lleva un token aleatorio; aquí solo su SHA-256.
CREATE TABLE IF NOT EXISTS app_campus_sesiones (
  token_hash CHAR(64)     NOT NULL PRIMARY KEY,
  usuario_id INT UNSIGNED NOT NULL,
  expira     DATETIME     NOT NULL,
  creada     DATETIME     NOT NULL,
  ip         VARCHAR(45)  NULL,
  ua         VARCHAR(255) NULL,
  KEY k_usuario (usuario_id),
  KEY k_expira (expira),
  CONSTRAINT fk_campus_sesion_usuario FOREIGN KEY (usuario_id)
    REFERENCES app_campus_usuarios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Intentos de login fallidos (límite de fuerza bruta por usuario y por IP).
CREATE TABLE IF NOT EXISTS app_campus_intentos (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ip         VARCHAR(45)  NOT NULL,
  usuario    VARCHAR(60)  NOT NULL,
  created_at DATETIME     NOT NULL,
  KEY k_ip (ip, created_at),
  KEY k_usuario (usuario, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Entregas (tareas) de cada curso. proyecto/sesion = ids de lib/campus/catalogo.ts;
-- rubrica = id de lib/campus/rubricas.ts (NULL = nota numérica directa).
CREATE TABLE IF NOT EXISTS app_campus_entregas (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  curso         VARCHAR(20)  NOT NULL,
  proyecto      VARCHAR(40)  NOT NULL,
  sesion        VARCHAR(40)  NULL,
  titulo        VARCHAR(160) NOT NULL,
  instrucciones TEXT         NOT NULL,
  tipo          VARCHAR(20)  NOT NULL DEFAULT 'github',  -- 'github' | 'url' | 'texto'
  rubrica       VARCHAR(40)  NULL,
  fecha_limite  DATETIME     NULL,
  abierta       TINYINT(1)   NOT NULL DEFAULT 1,
  visible       TINYINT(1)   NOT NULL DEFAULT 1,
  en_equipo     TINYINT(1)   NOT NULL DEFAULT 0,   -- 1 = la entrega de un miembro vale para todo su equipo
  orden         INT          NOT NULL DEFAULT 0,
  created_at    DATETIME     NOT NULL,
  KEY k_curso (curso, orden)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Lo que entrega cada alumno (una fila viva por alumno y entrega; version cuenta los reenvíos).
-- En las entregas por equipos, repo/web/texto se copian a la fila de cada miembro
-- (entregado_por = quién lo subió) y el comentario es siempre el de cada persona.
CREATE TABLE IF NOT EXISTS app_campus_envios (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  entrega_id  INT UNSIGNED NOT NULL,
  alumno_id   INT UNSIGNED NOT NULL,
  repo        VARCHAR(200) NULL,
  web         VARCHAR(300) NULL,
  texto       TEXT         NULL,
  comentario  TEXT         NULL,
  version     INT          NOT NULL DEFAULT 1,
  fuera_plazo TINYINT(1)   NOT NULL DEFAULT 0,
  entregado_por INT UNSIGNED NULL,                -- en entregas por equipos: quién subió repo/web
  created_at  DATETIME     NOT NULL,
  updated_at  DATETIME     NOT NULL,
  UNIQUE KEY uq_envio (entrega_id, alumno_id),
  KEY k_alumno (alumno_id),
  CONSTRAINT fk_campus_envio_entrega FOREIGN KEY (entrega_id)
    REFERENCES app_campus_entregas (id) ON DELETE CASCADE,
  CONSTRAINT fk_campus_envio_alumno FOREIGN KEY (alumno_id)
    REFERENCES app_campus_usuarios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Equipos del proyecto en grupo (creado 15-10-2026): 4-5 personas por equipo,
-- un alumno = un equipo (PK en alumno_id). El curso que lo use decide mostrar la
-- herramienta; el reparto aleatorio lo lanza el profesorado.
CREATE TABLE IF NOT EXISTS app_campus_equipos (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  grupo_id   INT UNSIGNED NOT NULL,                -- grupo-clase (app_campus_grupos)
  nombre     VARCHAR(40)  NOT NULL,
  descripcion VARCHAR(200) NOT NULL DEFAULT '',     -- qué proyecto van a hacer (visible en la inversión)
  creado_por INT UNSIGNED NOT NULL,
  created_at DATETIME     NOT NULL,
  UNIQUE KEY uq_equipo (grupo_id, nombre),
  CONSTRAINT fk_equipo_grupo FOREIGN KEY (grupo_id)
    REFERENCES app_campus_grupos (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS app_campus_equipo_miembros (
  alumno_id  INT UNSIGNED NOT NULL PRIMARY KEY,    -- un alumno, un equipo
  equipo_id  INT UNSIGNED NOT NULL,
  es_lider   TINYINT(1)   NOT NULL DEFAULT 0,
  created_at DATETIME     NOT NULL,
  KEY k_equipo (equipo_id),
  CONSTRAINT fk_eqm_equipo FOREIGN KEY (equipo_id)
    REFERENCES app_campus_equipos (id) ON DELETE CASCADE,
  CONSTRAINT fk_eqm_alumno FOREIGN KEY (alumno_id)
    REFERENCES app_campus_usuarios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ronda de inversión (creado 20-10-2026): tras los pitches, cada equipo reparte
-- dinero ficticio entre los OTROS equipos. Un voto por equipo (el registro lo
-- hace una persona del equipo pero es único por equipo), nunca al equipo propio,
-- en múltiplos de 10 hasta el cupo por persona × miembros. El profesor abre y
-- cierra la ronda desde su panel.
CREATE TABLE IF NOT EXISTS app_campus_inversion (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  grupo_id   INT UNSIGNED NOT NULL,
  equipo_id  INT UNSIGNED NOT NULL,                -- quién invierte (un equipo, un voto)
  invertidor_usuario_id INT UNSIGNED NOT NULL,     -- quién registró el voto
  repartido  TEXT         NOT NULL,                -- JSON {equipo_objetivo_id: importe}
  importe_total INT      NOT NULL,
  created_at DATETIME    NOT NULL,
  UNIQUE KEY uq_voto_equipo (equipo_id),
  KEY k_grupo (grupo_id),
  CONSTRAINT fk_inv_grupo FOREIGN KEY (grupo_id)
    REFERENCES app_campus_grupos (id) ON DELETE CASCADE,
  CONSTRAINT fk_inv_equipo FOREIGN KEY (equipo_id)
    REFERENCES app_campus_equipos (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Una fila por grupo con el estado de la ronda (abierta/cerrada, cupo, tope).
CREATE TABLE IF NOT EXISTS app_campus_inversion_config (
  grupo_id    INT UNSIGNED NOT NULL PRIMARY KEY,
  abierta     TINYINT(1)   NOT NULL DEFAULT 0,
  cupo        INT          NOT NULL DEFAULT 100,   -- € ficticios por persona
  created_at  DATETIME     NOT NULL,
  updated_at  DATETIME     NOT NULL,
  CONSTRAINT fk_invcfg_grupo FOREIGN KEY (grupo_id)
    REFERENCES app_campus_grupos (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Calificación de cada entrega. valoraciones = JSON {criterio: {n: nivel, c: comentario}};
-- minimos = JSON {requisito: bool}. origen 'ia' = propuesta de la corrección
-- asistida pendiente de revisar; 'doble' = doble corrección (modelo del centro +
-- Opus anonimizado, nota = media) lista para publicar, con todo el detalle en
-- correcciones (JSON). El alumno solo ve las filas con publicada = 1.
CREATE TABLE IF NOT EXISTS app_campus_notas (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  entrega_id    INT UNSIGNED NOT NULL,
  alumno_id     INT UNSIGNED NOT NULL,
  valoraciones  TEXT         NULL,
  minimos       TEXT         NULL,
  nota          DECIMAL(4,2) NULL,
  no_evaluable  TINYINT(1)   NOT NULL DEFAULT 0,
  comentario    TEXT         NULL,
  nota_privada  TEXT         NULL,
  correcciones  MEDIUMTEXT   NULL,                          -- doble corrección: {centro, opus, informe}
  origen        VARCHAR(10)  NOT NULL DEFAULT 'profesor',  -- 'profesor' | 'ia' | 'doble'
  publicada     TINYINT(1)   NOT NULL DEFAULT 0,
  publicada_at  DATETIME     NULL,
  updated_at    DATETIME     NOT NULL,
  UNIQUE KEY uq_nota (entrega_id, alumno_id),
  KEY k_alumno (alumno_id),
  CONSTRAINT fk_campus_nota_entrega FOREIGN KEY (entrega_id)
    REFERENCES app_campus_entregas (id) ON DELETE CASCADE,
  CONSTRAINT fk_campus_nota_alumno FOREIGN KEY (alumno_id)
    REFERENCES app_campus_usuarios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Permisos para vídeos (creado 09-11-2026): antes de publicar en YouTube (canal
-- Aula en la Nube) un vídeo con webs del alumnado, el profesor pide permiso a
-- cada alumno elegido; el alumno contesta en su aula y puede cambiarlo después.
-- Una fila por vídeo y alumno (titulo/descripcion se repiten en cada fila del
-- mismo vídeo). acepta NULL = pendiente, 1 = sí, 0 = no. Con sí, lo que puede
-- salir: su nombre (como él diga), su repositorio (nombre, enlace e historial),
-- lo que su web cuenta de él, o solo la web (excluye lo demás). La nota nunca.
CREATE TABLE IF NOT EXISTS app_campus_permisos_video (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  clave_video    VARCHAR(60)  NOT NULL,              -- identificador corto del vídeo: a-z, 0-9 y guiones
  titulo         VARCHAR(200) NOT NULL,
  descripcion    TEXT         NOT NULL,
  alumno_id      INT UNSIGNED NOT NULL,
  acepta         TINYINT(1)   NULL,                  -- NULL = pendiente · 1 = sí · 0 = no
  mostrar_nombre TINYINT(1)   NOT NULL DEFAULT 0,
  nombre_mostrar VARCHAR(120) NULL,                  -- cómo quiere que salga su nombre
  mostrar_repo   TINYINT(1)   NOT NULL DEFAULT 0,    -- nombre y enlace del repo (y su historial)
  mostrar_info   TINYINT(1)   NOT NULL DEFAULT 0,    -- lo que cuenta su web sobre él/ella
  solo_web       TINYINT(1)   NOT NULL DEFAULT 0,    -- solo la web, sin nombre, repo ni datos suyos
  observaciones  TEXT         NULL,                  -- lo que prefiere que no salga
  respondido_at  DATETIME     NULL,
  created_at     DATETIME     NOT NULL,
  updated_at     DATETIME     NOT NULL,
  UNIQUE KEY uq_permiso_video (clave_video, alumno_id),
  KEY k_alumno (alumno_id),
  CONSTRAINT fk_permiso_video_alumno FOREIGN KEY (alumno_id)
    REFERENCES app_campus_usuarios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Valoración entre equipos (creado 14-12-2026, demo de la startup): cada alumno
-- valora a los OTROS equipos con una rúbrica no técnica y una bolsa de puntos que
-- tiene que gastar exacta. Pesa un 10 % en la nota del equipo (80 % la rúbrica de
-- la demo y 10 % la valoración del profesor, profe_puntos). ronda = qué demo es (COEVAL_RONDA en campus-api/lib/coevaluacion.php).
CREATE TABLE IF NOT EXISTS app_campus_coeval_config (
  ronda      VARCHAR(20)  NOT NULL,
  grupo_id   INT UNSIGNED NOT NULL,
  abierta    TINYINT(1)   NOT NULL DEFAULT 0,
  created_at DATETIME     NOT NULL,
  updated_at DATETIME     NOT NULL,
  PRIMARY KEY (ronda, grupo_id),
  CONSTRAINT fk_coevcfg_grupo FOREIGN KEY (grupo_id)
    REFERENCES app_campus_grupos (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS app_campus_coeval_votos (
  ronda       VARCHAR(20)  NOT NULL,
  alumno_id   INT UNSIGNED NOT NULL,
  puntos      TEXT         NOT NULL,               -- JSON {equipo: {criterio: 1-5}}
  comentarios TEXT         NOT NULL,               -- JSON {equipo: texto}; al equipo le llegan sin nombre
  enviada     TINYINT(1)   NOT NULL DEFAULT 0,     -- 0 = borrador: no cuenta
  created_at  DATETIME     NOT NULL,
  updated_at  DATETIME     NOT NULL,
  PRIMARY KEY (ronda, alumno_id),
  CONSTRAINT fk_coevvoto_alumno FOREIGN KEY (alumno_id)
    REFERENCES app_campus_usuarios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Resultado por equipo. nota_clase, nota_final y detalle se congelan al publicar.
-- reparto = JSON {alumno: nota} propuesto (suma = nota_final × miembros);
-- aceptan = JSON [alumno]; está acordado cuando aceptan todos.
CREATE TABLE IF NOT EXISTS app_campus_coeval_equipos (
  ronda         VARCHAR(20)  NOT NULL,
  equipo_id     INT UNSIGNED NOT NULL,
  presenta      TINYINT(1)   NOT NULL DEFAULT 1,
  nota_rubrica  DECIMAL(4,2) NULL,
  profe_puntos  TEXT         NULL,                 -- JSON {criterio: 1-5}: valoración del profesor
  profe_comentario TEXT      NULL,                 -- lo lee el equipo al publicar
  nota_clase    DECIMAL(4,2) NULL,
  nota_final    DECIMAL(4,2) NULL,
  detalle       MEDIUMTEXT   NULL,                 -- JSON {votos, medias, comentarios}
  publicada     TINYINT(1)   NOT NULL DEFAULT 0,
  publicada_at  DATETIME     NULL,
  reparto       TEXT         NULL,
  reparto_v     INT          NOT NULL DEFAULT 0,
  propuesto_por INT UNSIGNED NULL,
  aceptan       TEXT         NULL,
  updated_at    DATETIME     NOT NULL,
  PRIMARY KEY (ronda, equipo_id),
  CONSTRAINT fk_coeveq_equipo FOREIGN KEY (equipo_id)
    REFERENCES app_campus_equipos (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
