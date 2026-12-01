// Rúbricas del Curso de Programación con IA. Fuente única: la usan la página
// pública de la sesión 03, el panel del profesor (corrección) y las
// herramientas de tools/campus (corrección asistida por IA).
//
// OJO: este fichero lo importa Node directamente (tools/campus/*.mjs) con el
// borrado de tipos nativo, así que no puede llevar imports con alias (@/…),
// enums ni otra sintaxis de TypeScript que no sea borrable.

export type NivelRubrica = { nombre: string; pct: number };
export type CriterioRubrica = {
  id: string;
  nombre: string;
  peso: number;
  qué: string;
  /** Descriptor de cada nivel, en el mismo orden que Rubrica.niveles. */
  niveles: [string, string, string, string];
};
export type MinimoRubrica = { id: string; texto: string };
export type Rubrica = {
  id: string;
  titulo: string;
  niveles: NivelRubrica[];
  minimos: MinimoRubrica[];
  criterios: CriterioRubrica[];
};

const NIVELES: NivelRubrica[] = [
  { nombre: "Insuficiente", pct: 0 },
  { nombre: "En desarrollo", pct: 50 },
  { nombre: "Competente", pct: 80 },
  { nombre: "Excelente", pct: 100 },
];

export const RUBRICA_WEB_MARCA: Rubrica = {
  id: "web-marca",
  titulo: "Rúbrica · Web personal de marca",
  niveles: NIVELES,
  minimos: [
    { id: "produccion", texto: "La web carga en producción (GitHub Pages) sin errores en consola (F12 limpio)." },
    { id: "contacto", texto: "Un visitante puede ponerse en contacto y funciona de verdad (formulario que envía, chatbot o, al menos, mailto:/teléfono correctos)." },
    { id: "movil", texto: "Se ve bien en el móvil (probado con DevTools → modo dispositivo)." },
    { id: "git", texto: "Historial git real: mínimo 10 commits con mensajes que cuentan el proceso." },
  ],
  criterios: [
    {
      id: "contacto", nombre: "Contacto real y funcional", peso: 15,
      qué: "Que un desconocido pueda escribirte desde la web y te llegue.",
      niveles: [
        "Enlace roto, botón muerto o mail inventado.",
        "mailto: o teléfono visible y correcto, sin más.",
        "Formulario que envía de verdad (Formspree/Web3Forms/GitHub Issue) con validación y mensaje de éxito.",
        "Canal con respuesta automática: chatbot con la API del centro, auto-responder por correo, o formulario que abre un issue/PR etiquetado — y sabes explicar el recorrido del dato.",
      ],
    },
    {
      id: "contenido", nombre: "Contenido propio y densidad", peso: 15,
      qué: "Una web de marca se define por qué dice de TI, no por su plantilla.",
      niveles: [
        "Solo el texto genérico que soltó la IA en el primer prompt.",
        "1-2 secciones con algo tuyo (fotos, algún trabajo).",
        "4+ secciones coherentes: sobre mí, proyectos con contexto, servicios/habilidades, experiencia; textos revisados por ti, sin humo.",
        "Además: casos de proyecto reales con problema→solución→resultado, datos o métricas propias, y una voz reconocible (se nota quién eres sin leer el nombre).",
      ],
    },
    {
      id: "diseno", nombre: "Diseño y coherencia visual", peso: 15,
      qué: "Que parezca una marca, no una demo de plantilla.",
      niveles: [
        "Colores y tipografías aleatorias; roto en móvil.",
        "Plantilla correcta pero impersonal; responsive básico.",
        "Sistema coherente: paleta y tipografía deliberadas, espaciados regulares, responsive real en 3 anchos, modo oscuro que suma.",
        "Identidad propia defendible: logo/favicon hechos por ti, microinteracciones, consistencia en 4+ páginas, y sabes justificar cada decisión de diseño.",
      ],
    },
    {
      id: "medios", nombre: "Riqueza de medios", peso: 10,
      qué: "Imágenes, SVG, vídeo, animación: el contenido multimedia cuenta la historia.",
      niveles: [
        "Solo texto o una foto de stock.",
        "Imágenes variadas sin optimizar (peso, alt, lazy).",
        "Mezcla trabajada: fotos propias optimizadas, ≥2 SVG propios (iconos/illustraciones), vídeo embebido, animaciones CSS/JS que aportan.",
        "Todo lo anterior con criterio: SVG animados propios, vídeo propio o demo grabada, animaciones con intención (no decorativas), Lighthouse media sin avisos.",
      ],
    },
    {
      id: "interactividad", nombre: "Interactividad y funcionalidad extra", peso: 15,
      qué: "Lo que une el 'te hace una web' con el 'has construido una aplicación'.",
      niveles: [
        "Solo enlaces ancla y algún acordeón de serie.",
        "Alguna interacción cosmética (hover, carrusel).",
        "≥2 funciones reales: menú móvil propio, buscador/filtro de proyectos, formulario validado, calculadora, test, dark-mode con persistencia.",
        "Función con estado o datos: login demo con zona interna, consumo de una API externa real, chatbot operativo, o personalización según parámetros — con el código explicado en la defensa.",
      ],
    },
    {
      id: "arquitectura", nombre: "Arquitectura, calidad técnica y accesibilidad", peso: 15,
      qué: "Cómo está montado por dentro: semántica, estructura, rendimiento.",
      niveles: [
        "Un index.html gigante con estilos inline, sin carpetas.",
        "Estructura de ficheros razonable pero HTML no semántico.",
        "HTML semántico, CSS organizado (variables/tokens), JS modular, <title>/meta/OG por página, contraste y foco accesibles, alt en imágenes.",
        "Además: componentes reutilizables o templates, Lighthouse ≥90 en rendimiento/accesibilidad, y ADR o README técnico explicando 2 decisiones de arquitectura.",
      ],
    },
    {
      id: "proceso", nombre: "Proceso: git, iteración y evidencia de trabajo", peso: 15,
      qué: "El corazón del curso: el trabajo detrás, visible en el historial.",
      niveles: [
        "1-2 commits monolíticos.",
        "3-9 commits con mensajes flojos ('cambios', 'final').",
        "≥10 commits atómicos con mensajes que cuentan decisiones + ramas para las features grandes.",
        "Historial que se puede leer como un diario: issues/PR, iteraciones visibles, v1→v2 con mejoras rastreables, y las órdenes clave a la IA archivadas en el repo.",
      ],
    },
  ],
};

// Proyecto 2 (presencial y semipresencial). Criterios, pesos, mínimos y nivel
// «Excelente» tal como figuran en la programación didáctica (UT2).
export const RUBRICA_CLI: Rubrica = {
  id: "cli-tareas",
  titulo: "Rúbrica · CLI «tareas con IA»",
  niveles: NIVELES,
  minimos: [
    { id: "instalacion", texto: "Se instala siguiendo el README y la orden de ayuda (--help) funciona." },
    { id: "acciones", texto: "Al menos 3 acciones propias definidas en el fichero de configuración (acciones.json) funcionan." },
    { id: "secretos", texto: "Ninguna clave ni secreto en el repositorio ni en su historial." },
    { id: "git", texto: "Historial git real: mínimo 10 commits con mensajes que cuentan el proceso." },
  ],
  criterios: [
    {
      id: "acciones", nombre: "Acciones predefinidas funcionando", peso: 20,
      qué: "Lo que tu herramienta hace de verdad con tus ficheros.",
      niveles: [
        "Ninguna acción funciona de principio a fin, o solo el ejemplo de partida.",
        "1-2 acciones propias que funcionan en el caso fácil; salida confusa o efectos inesperados.",
        "3-4 acciones propias útiles, con salida clara (qué se ha hecho y sobre qué ficheros) y modo simulación.",
        "5 o más acciones propias útiles, combinables, con salida clara y sin efectos sorpresa (simulación previa o confirmación antes de borrar o sobrescribir).",
      ],
    },
    {
      id: "configuracion", nombre: "Configuración externa (acciones.json)", peso: 15,
      qué: "Las acciones viven en un fichero que escribes tú, no dentro del código.",
      niveles: [
        "Las acciones están escritas a mano dentro del código.",
        "Existe acciones.json pero el código lo lee sin comprobar nada: un error en el JSON rompe el programa.",
        "Esquema propio documentado en el README; el JSON se valida antes de ejecutar y los errores dicen qué campo falla.",
        "Además: añadir una acción no exige tocar el código y hay un ADR que justifica por qué configuración externa y no código.",
      ],
    },
    {
      id: "ia", nombre: "Capa IA, secretos y modo sin red", peso: 15,
      qué: "IA donde aporta, sin filtrar claves y sin depender de ella para todo.",
      niveles: [
        "Sin IA, o con la clave escrita en el código o subida al repositorio.",
        "Una acción con IA que funciona, pero si no hay red o falta la clave la CLI se rompe con un traceback.",
        "Al menos 2 acciones con IA útiles; clave en .env (ignorado por git desde el primer commit) y .env.example documentado.",
        "Al menos 2 acciones con IA útiles; ninguna clave en el historial; si no hay red, la CLI lo explica y sigue con las acciones sin IA.",
      ],
    },
    {
      id: "robustez", nombre: "Robustez: excepciones y entradas feas", peso: 15,
      qué: "Qué pasa cuando el usuario se equivoca o el disco no es como esperabas.",
      niveles: [
        "Cualquier error (ruta inexistente, JSON roto) termina en un traceback.",
        "Se capturan algunos errores, con mensajes genéricos («error»).",
        "Errores previsibles controlados con mensajes humanos y código de salida distinto de 0; nunca se pierde un fichero por un fallo a medias.",
        "Excepciones propias (ConfigError, AccionNoValida…) con mensajes humanos; ningún traceback ante errores previsibles; aserciones en desarrollo.",
      ],
    },
    {
      id: "diseno", nombre: "Diseño en clases y módulos", peso: 10,
      qué: "Cómo está organizado el código por dentro.",
      niveles: [
        "Todo en un único fichero sin funciones ni clases.",
        "Funciones separadas, pero interfaz, lógica y ficheros mezclados.",
        "Módulos separados (cli, motor, acciones, configuración) y clases con una responsabilidad clara.",
        "Responsabilidades separadas (interfaz, motor, acciones, proveedor IA), visibilidad cuidada y métodos estáticos con sentido (p. ej., fábricas desde la configuración).",
      ],
    },
    {
      id: "pruebas", nombre: "Pruebas y calidad", peso: 15,
      qué: "Cómo demuestras que funciona y que sigue funcionando.",
      niveles: [
        "Sin pruebas automáticas.",
        "Alguna prueba del camino feliz que el alumno no sabe explicar.",
        "Pruebas con pytest del camino feliz y de al menos 1 caso feo, en carpetas temporales (nunca sobre tus ficheros reales).",
        "Pruebas que cubren el camino feliz y 3 casos feos, ejecutadas en GitHub Actions y auditadas por el alumno (sabe explicar cada aserción).",
      ],
    },
    {
      id: "entrega", nombre: "Instalación, documentación y proceso", peso: 10,
      qué: "Que otra persona la instale y la use sin preguntarte nada.",
      niveles: [
        "Sin README o sin instrucciones para instalarla.",
        "README con pasos manuales (clonar, crear entorno, ejecutar el .py).",
        "Se instala con una orden (uv tool install / pipx install desde GitHub) y queda disponible como comando en cualquier carpeta; README con ejemplos.",
        "Se instala con una orden siguiendo el README; release v1.0 etiquetada con changelog; historial con ramas y PR legibles.",
      ],
    },
  ],
};

// Startup en grupo (solo presencial) · punto de seguimiento 1 (sesión 3,
// 3-11-2026): entrega corta de proceso, no una tarea de tres horas. Los mínimos
// deciden el apto y la puntuación dice cómo están las bases. Solo mira lo que se
// pide ese día (ficha, roles y reglas, idea y stack, entrevistas que haya,
// sprint 1); el resto del kit se desarrolla durante el sprint 1. Cuatro
// criterios miran el repo del equipo y uno, la aportación de cada persona.
export const RUBRICA_STARTUP_ARRANQUE: Rubrica = {
  id: "startup-arranque",
  titulo: "Rúbrica · Startup: punto de seguimiento 1",
  niveles: NIVELES,
  minimos: [
    { id: "acceso", texto: "El profesor puede ver el repositorio del equipo: es público o la cuenta aulaenlanube tiene acceso." },
    { id: "ficha", texto: "README.md con la ficha v1, modelo de ingresos con números incluido (coste al mes y clientes necesarios)." },
    { id: "aportacion", texto: "Hay al menos un commit tuyo, con tu cuenta de GitHub, en el repositorio del equipo." },
  ],
  criterios: [
    {
      id: "ficha", nombre: "Ficha v1 y modelo de ingresos", peso: 30,
      qué: "Qué problema resolvéis, para quién, y cómo se paga el producto.",
      niveles: [
        "No hay README o es la plantilla sin rellenar.",
        "Ficha con casillas vacías o un modelo de ingresos sin números («ya veremos»).",
        "Ficha completa: problema con una persona concreta, MVP de 3 funciones con lo que NO se hace, y cuentas del mantenimiento (coste al mes, lo que deja cada cliente y cuántos hacen falta).",
        "Además recoge lo aprendido en el pitch y las entrevistas (qué cambió desde la v0 y por qué) y nombra el mayor riesgo y cómo se va a comprobar.",
      ],
    },
    {
      id: "clientes", nombre: "Clientes de verdad: entrevistas", peso: 15,
      qué: "Lo que dicen las personas que sufren el problema, no lo que el equipo cree.",
      niveles: [
        "No hay entrevistas, o están inventadas.",
        "Solo opiniones sobre la idea («le gustaría usarla»), o entrevistas sin decir qué contó la persona.",
        "Al menos 2 entrevistas reales con a quién, qué contó de su experiencia y qué os sorprendió.",
        "3 o más, alguna a quien pagaría con lo que hoy le cuesta el problema, y una conclusión que cambia algo de la ficha.",
      ],
    },
    {
      id: "decisiones", nombre: "Idea y stack decididos", peso: 20,
      qué: "Por qué esta idea y con qué la vais a construir, por escrito.",
      niveles: [
        "Nada escrito sobre la idea ni sobre la tecnología.",
        "Se nombra el stack, sin alternativas ni motivos.",
        "Por qué esta idea y por qué este stack, cada uno con la alternativa descartada y el motivo.",
        "Además, lo que el stack os obliga a aprender (y quién lo aprende) y lo que NO se construye todavía.",
      ],
    },
    {
      id: "equipo", nombre: "Organización del equipo", peso: 15,
      qué: "Quién hace qué y cómo vais a trabajar a partir de hoy.",
      niveles: [
        "Ni roles por escrito ni tareas en GitHub.",
        "Roles repartidos, pero sin reglas de trabajo o sin tareas en GitHub.",
        "Roles y reglas por escrito, y las 3 primeras tareas del sprint 1 en Issues, cada una con su responsable.",
        "Además, cada tarea con otra persona que la revisa y un criterio de aceptación que se puede comprobar.",
      ],
    },
    {
      id: "aportacion", nombre: "Tu aportación de hoy", peso: 20,
      qué: "Lo que has hecho tú, visible en GitHub con tu cuenta. Este criterio es individual.",
      niveles: [
        "Ningún commit tuyo.",
        "Algún commit tuyo, pero sin contenido propio (un retoque, una línea).",
        "Una parte de la entrega hecha por ti y subida con tu cuenta: tu entrevista, tu rol, una pieza o una issue.",
        "Además, tu parte entró por una rama y un PR que revisó otra persona del equipo.",
      ],
    },
  ],
};

// Startup en grupo (solo presencial) · revisión de la fase 1 (lunes 14-12-2026):
// la versión 0.1, la primera que se puede ENSEÑAR. Se trabaja en las sesiones 4
// (lunes 30 nov) y 5 (jueves 3 dic; la semana del 7 hay puente y una sola clase) y se evalúa con una demo en vivo de 5 minutos por equipo
// más una defensa individual. Lo que manda es la demo: el recorrido principal
// funcionando de verdad, con datos que se guardan; capturas, vídeos o diseños no
// cuentan. Seis criterios son del equipo y uno, la parte de cada persona.
export const RUBRICA_STARTUP_DEMO: Rubrica = {
  id: "startup-demo",
  titulo: "Rúbrica · Startup: demo de la versión 0.1 (revisión fase 1)",
  niveles: NIVELES,
  minimos: [
    { id: "acceso", texto: "El profesor puede ver el repositorio del equipo: es público o la cuenta aulaenlanube tiene acceso." },
    { id: "demo", texto: "El 14 de diciembre el equipo enseña en vivo el producto funcionando, no capturas, vídeos ni diseños: como mínimo, el recorrido principal, de entrar a conseguir lo que el cliente viene a buscar." },
    { id: "explicacion", texto: "En el repo hay un docs/demo.md con el guion de la demo y la tabla de lo hecho, lo simulado y lo pendiente, y el README dice cómo arrancar el producto o dónde está publicado." },
    { id: "aportacion", texto: "Hay al menos un PR tuyo, abierto con tu cuenta, fusionado en main desde el 30 de noviembre." },
  ],
  criterios: [
    {
      id: "demo", nombre: "La demo: el recorrido funciona en vivo", peso: 25,
      qué: "Lo que se ve funcionar delante de todos, sin trampas.",
      niveles: [
        "No se enseña nada que funcione: capturas, diseños o pantallas sueltas sin conexión entre ellas.",
        "Se ve parte del recorrido, pero se rompe, se salta pasos o los datos están escritos a mano en el código.",
        "El recorrido principal funciona de punta a punta en vivo y lo que se crea queda guardado: se recarga la página y sigue ahí.",
        "Además, alguien de fuera del equipo (el profe u otro equipo) lo completa solo desde una URL pública con HTTPS, sin que nadie le diga dónde pulsar.",
      ],
    },
    {
      id: "alcance", nombre: "Lo prometido frente a lo hecho", peso: 10,
      qué: "Decir con claridad qué es real, qué es de mentira y qué falta.",
      niveles: [
        "No hay docs/demo.md, o no dice qué funciona.",
        "Hay una lista de lo hecho, pero calla lo simulado o lo que falta.",
        "Tabla honesta de las 3 funciones del MVP (hecho, simulado y cómo, o pendiente) que coincide con lo que se ve en la demo.",
        "Además, cada recorte tiene su decisión con fecha y motivo en docs/decisiones.md, y está escrito qué se hace primero en el siguiente sprint.",
      ],
    },
    {
      id: "tecnica", nombre: "Base técnica: código, datos y arranque", peso: 15,
      qué: "Que el producto no viva solo en el portátil de una persona.",
      niveles: [
        "No hay código propio del producto en el repo, o no arranca siguiendo el README.",
        "Arranca, pero con pasos que solo conoce una persona, con claves en el código, o el dibujo de la arquitectura no se parece al código.",
        "Cualquiera del equipo lo arranca desde cero siguiendo el README; .env.example sin claves reales; docs/arquitectura.md coincide con el código y la base de datos.",
        "Además, se publica con una orden o un script documentado (o solo, al fusionar en main) y los datos de la demo se cargan con un script, no a mano.",
      ],
    },
    {
      id: "calidad", nombre: "Calidad: nada roto llega a main", peso: 10,
      qué: "Cómo os aseguráis de que lo que entra funciona.",
      niveles: [
        "Todo se sube directo a main, sin revisión.",
        "Hay PR, pero se fusionan sin revisar o main se rompe a menudo.",
        "main protegida; cada PR lo revisa otra persona antes de fusionar, con comentarios reales, y la plantilla de PR trae la prueba manual del recorrido.",
        "Además, hay al menos una prueba automática del recorrido principal (o de su pieza más delicada) que GitHub Actions ejecuta en cada PR.",
      ],
    },
    {
      id: "clientes", nombre: "Validación: la 0.1 ante un cliente", peso: 10,
      qué: "Lo que pasa cuando alguien de fuera usa lo que habéis hecho.",
      niveles: [
        "Nadie de fuera del equipo ha usado el producto.",
        "Lo ha visto alguien de fuera, pero no queda escrito qué hizo ni qué dijo.",
        "Al menos un cliente potencial, de fuera del curso, ha usado la 0.1, y en docs/entrevistas/ queda qué hizo, dónde se atascó y qué dijo.",
        "Dos o más, alguno de los que pagarían, y la ficha v2 (README) recoge qué cambia por ello, también en el modelo de ingresos.",
      ],
    },
    {
      id: "presentacion", nombre: "La presentación: 5 minutos", peso: 10,
      qué: "Contar el producto como lo contaría una startup ante inversores.",
      niveles: [
        "No hay presentación preparada: se improvisa delante del ordenador.",
        "Se enseña el producto, pero sin contar el problema, o pasándose mucho del tiempo.",
        "En 5 minutos: el problema y el cliente, la demo en vivo, qué es real y qué falta, y el siguiente paso. Habla más de una persona.",
        "Además, da los números (coste al mes y clientes necesarios) y tiene un plan B si falla la red o el servidor.",
      ],
    },
    {
      id: "aportacion", nombre: "Tu parte y tu defensa", peso: 20,
      qué: "Lo que has hecho tú en estas dos semanas, y si lo sabes explicar. Este criterio es individual.",
      niveles: [
        "Ningún PR tuyo en estas dos semanas, o no sabes explicar qué hiciste.",
        "Commits o PR menores, o una parte que no sabes explicar sin leerla.",
        "Una pieza de la demo hecha por ti y entrada por un PR revisado; en la defensa explicas qué hace y por qué está hecha así.",
        "Además, respondes a preguntas sobre tu código («¿qué pasa si…?», «¿por qué no…?») y distingues qué hizo la IA y qué decidiste tú.",
      ],
    },
  ],
};

// Startup en grupo · variante «proyecto de videojuego» (Edu, 1-12-2026).
// La rúbrica general de la demo (startup-demo) está escrita para productos web:
// habla de URL pública con HTTPS, de sembrar una base de datos y de una prueba
// del recorrido en GitHub Actions. Hay equipos del curso cuya startup es un
// VIDEOJUEGO — unos lo montan en GameMaker, otros en Unity, otros en Godot o en
// su propio motor—, y tres descriptores les son inalcanzables o directamente
// falsos: publicar no consiste en subir un HTML a un servidor, no hay base de
// datos que sembrar, y lanzar un juego y jugarlo dentro de un runner de Actions
// no existe de forma razonable con una licencia de centro. Cobrarles por lo que
// su herramienta no deja hacer sería castigarles por el stack que eligieron.
//
// Esta variante es la MISMA rúbrica: los mismos siete criterios y los mismos
// pesos (25/10/15/10/10/10/20), con los descriptores adaptados a un juego. Se
// valora lo idéntico en espíritu: recorrido real, honestidad documental,
// arranque en cualquier máquina, control de lo que entra en main, jugadores de
// verdad, 5 minutos y la aportación individual. Lo que cambia es el cómo, y el
// Excelente de tres criterios, que pasa a pedir algo más difícil de fingir que
// lo que la herramienta no permite.
//
// Está escrita para que le sirva a CUALQUIER motor: donde dice «el editor» vale
// para GameMaker, Unity, Godot o lo que uséis; donde dice «ejecutable» vale un
// .exe, un .apk, un WebGL o un build de escritorio, lo que podáis repartir. La
// única norma es la del espíritu del curso: no se pide nada que vuestra
// herramienta o vuestra licencia no permita hacer, y lo que se pide, se enseña.
//
// Regla para el resto de equipos: si su producto tampoco es una web ni un juego,
// se valoran con startup-demo y el profesor traduce cada descriptor al
// equivalente de su stack, por escrito, antes del 13.
export const RUBRICA_STARTUP_DEMO_JUEGO: Rubrica = {
  id: "startup-demo-juego",
  titulo: "Rúbrica · Startup: demo de la versión 0.1 (proyecto de videojuego, cualquier motor)",
  niveles: NIVELES,
  minimos: [
    { id: "acceso", texto: "El profesor puede ver el repositorio del equipo: es público o la cuenta aulaenlanube tiene acceso." },
    { id: "demo", texto: "El 14 de diciembre el equipo enseña en vivo el juego funcionando en el aula, no capturas, vídeos ni diseños: desde que arranca hasta que se consigue lo que el jugador viene a buscar, con lo que se guarda, guardado." },
    { id: "explicacion", texto: "En el repo hay un docs/demo.md con el recorrido de la demo (qué se pulsa y en qué orden) y la tabla de lo hecho, lo simulado y lo pendiente, y el README dice qué hay que instalar y cómo se arranca el proyecto en una máquina limpia." },
    { id: "aportacion", texto: "Hay al menos un PR tuyo, abierto con tu cuenta, fusionado en main desde el 30 de noviembre." },
  ],
  criterios: [
    {
      // startup-demo pide en el Excelente «URL pública con HTTPS». En un juego
      // eso significa exportar y alojar fuera (itch.io, una web propia), y no es
      // lo que hace que un juego funcione ni lo que se puede pedir en dos semanas
      // con la licencia de un centro. El equivalente real y más exigente es que
      // otro lo juegue solo, sin que le digáis dónde pulsar.
      id: "demo", nombre: "La demo: el recorrido funciona en vivo", peso: 25,
      qué: "Lo que se ve funcionar delante de todos, sin trampas: del menú a conseguir lo que el jugador viene a buscar.",
      niveles: [
        "No se enseña nada jugable: capturas, diseños o pantallas sueltas sin conexión entre ellas.",
        "Se ve parte del recorrido, pero se rompe, faltan salas por las que prometéis pasar, o lo que debería guardarse no se guarda (saliste y ya no está).",
        "El recorrido principal funciona de punta a punta en vivo y lo que se crea queda guardado: el personaje se mueve y choca donde debe, la puerta y el diálogo hacen lo que dicen, y al volver a entrar sigue ahí. Todas las salas del recorrido están subidas y se accede a ellas desde el juego.",
        "Además, alguien de fuera del equipo (el profe u otro equipo) completa el recorrido entero sin que nadie le diga dónde pulsar, y el juego le resulta jugable a la primera: entiende qué hacer sin explicación oral.",
      ],
    },
    {
      id: "alcance", nombre: "Lo prometido frente a lo hecho", peso: 10,
      qué: "Decir con claridad qué es real, qué es de mentira y qué falta.",
      niveles: [
        "No hay docs/demo.md, o no dice qué funciona.",
        "Hay una lista de lo hecho, pero calla lo simulado o lo que falta, o hay casillas sin cerrar entre corchetes en el propio demo.md.",
        "Tabla honesta de las 3 funciones del MVP (hecho, simulado y cómo, o pendiente) que coincide con lo que se ve en la demo, sin corchetes ni huecos, y las 3 funciones se corresponden una a una con las del README.",
        "Además, cada recorte tiene su decisión nueva con fecha y motivo en docs/decisiones.md — y una decisión que se cambia NO se borra ni se reescribe: se añade la nueva diciendo que sustituye a la anterior — y está escrito el primer paso concreto del siguiente sprint.",
      ],
    },
    {
      // startup-demo pide en el Excelente «publicar con una orden o script» y
      // «datos de la demo cargados con un script». La primera mitad se sustituye
      // por entregar un ejecutable, que es lo que de verdad saca el juego del
      // portátil de una persona; la segunda no aplica (no hay base de datos que
      // sembrar) y no baja el nivel: se valora por lo que sí importa en un juego.
      id: "tecnica", nombre: "Base técnica: código, datos y arranque", peso: 15,
      qué: "Que el juego no viva solo en el portátil de una persona.",
      niveles: [
        "No hay código propio del juego en el repo, o no arranca siguiendo el README.",
        "Arranca, pero con pasos que solo conoce una persona, con claves en el código, o el dibujo de la arquitectura no se parece al proyecto (escenas, salas u objetos que están en el editor pero no en el documento, o al revés).",
        "Cualquiera del equipo lo abre y arranca una partida siguiendo el README, con la versión del motor puesta por escrito (GameMaker, Unity, Godot o el que sea); .env.example sin claves reales; docs/arquitectura.md coincide con las escenas, salas y objetos del proyecto.",
        "Además, entregáis un ejecutable generado desde main, con su versión y su fecha en el README, de modo que se pueda jugar sin abrir el editor: .exe, .apk, WebGL o lo que vuestro motor permita repartir. Lo que no se pide en ningún caso: compilar por línea de comandos ni publicar en una URL con HTTPS, porque en este stack no aplican o la licencia del centro no los cubre. Y los datos de la demo — textos, niveles y objetos colocados en la escena— salen de ficheros del proyecto, no de valores escritos a mano dentro de un Create, un Start o un Awake.",
      ],
    },
    {
      // El Excelente general pide una prueba automática del recorrido en Actions.
      // Con un juego no hay forma razonable de lanzarlo y jugarlo dentro de un
      // runner con licencia de centro, en ningún motor: es inalcanzable, así que
      // el 100 % se gana con algo más difícil de fingir que un test: que otra
      // persona, en el mismo commit, reproduzca la partida y no aparezca un fallo.
      id: "calidad", nombre: "Calidad: nada roto llega a main", peso: 10,
      qué: "Cómo os aseguráis de que lo que entra funciona.",
      niveles: [
        "Todo se sube directo a main, sin revisión.",
        "Hay PR, pero se fusionan sin revisar, o los fusionan sus propios autores, o main se rompe a menudo.",
        "main protegida; cada PR lo revisa otra persona antes de fusionar, con comentarios reales, y la plantilla de PR trae la prueba manual del recorrido, hecha y firmada por quien revisa.",
        "Además, otra persona del equipo, que no escribió el código, reproduce el recorrido completo sobre el commit fusionado y no aparece ningún fallo: queda registrado en el PR con fecha, commit y nombre de quien lo probó. No se pide una Action que juegue al juego: no existe forma razonable de hacerla con una licencia de centro, en ningún motor.",
      ],
    },
    {
      id: "clientes", nombre: "Validación: la 0.1 ante un jugador", peso: 10,
      qué: "Lo que pasa cuando alguien de fuera usa lo que habéis hecho.",
      niveles: [
        "Nadie de fuera del equipo ha jugado.",
        "Lo ha visto alguien de fuera, pero no queda escrito qué hizo ni qué dijo.",
        "Al menos un jugador potencial, de fuera del curso, ha probado la 0.1 —con el ejecutable o en vuestra máquina— y en docs/entrevistas/ queda qué hizo, dónde se atascó y qué dijo.",
        "Dos o más, alguno de los que pagaría por él, y la ficha v2 (README) recoge qué cambia por ello, también en el modelo de ingresos.",
      ],
    },
    {
      id: "presentacion", nombre: "La presentación: 5 minutos", peso: 10,
      qué: "Contar el producto como lo contaría una startup ante inversores.",
      niveles: [
        "No hay presentación preparada: se improvisa delante del ordenador.",
        "Se enseña el juego, pero sin contar el problema ni para quién es, o pasándose mucho del tiempo.",
        "En 5 minutos: el problema y el jugador, la demo en vivo, qué es real y qué falta, y el siguiente paso. Habla más de una persona.",
        "Además, da los números (precio, coste al mes, copias o jugadores necesarios) y tiene un plan B si falla lo que en un juego de sobremesa puede fallar: un segundo portátil con el repo clonado o el ejecutable en un USB.",
      ],
    },
    {
      // Como startup-demo, con una exigencia añadida en el nivel 2 que aquí es
      // decisiva: en un videojuego el editor monta buena parte del andamiaje —
      // en GameMaker, en Unity o en Godot— y una IA escribe los scripts, así que
      // distinguir qué hizo cada cual no es un detalle, es la mitad de la nota.
      id: "aportacion", nombre: "Tu parte y tu defensa", peso: 20,
      qué: "Lo que has hecho tú en estas dos semanas, y si lo sabes explicar. Este criterio es individual.",
      niveles: [
        "Ningún PR tuyo en estas dos semanas, o no sabes explicar qué hiciste.",
        "Commits o PR menores, o una parte que no sabes explicar sin leerla.",
        "Una pieza de la demo hecha por ti y entrada por un PR revisado —con la sección «Qué hizo el agente y qué decidí yo» de la plantilla rellena—, y en la defensa explicas qué hace y por qué está hecha así. Un PR fusionado sin revisión visible cuenta como nivel 1 en este criterio.",
        "Además, respondes a preguntas sobre tu código («¿qué pasa si…?», «¿por qué no…?») línea a línea, y distingues qué hizo la IA, qué decidiste tú y qué habrías hecho distinto.",
      ],
    },
  ],
};

export const RUBRICAS: Record<string, Rubrica> = {
  [RUBRICA_WEB_MARCA.id]: RUBRICA_WEB_MARCA,
  [RUBRICA_CLI.id]: RUBRICA_CLI,
  [RUBRICA_STARTUP_ARRANQUE.id]: RUBRICA_STARTUP_ARRANQUE,
  [RUBRICA_STARTUP_DEMO.id]: RUBRICA_STARTUP_DEMO,
  [RUBRICA_STARTUP_DEMO_JUEGO.id]: RUBRICA_STARTUP_DEMO_JUEGO,
};

/** Valoración de un criterio: nivel elegido (índice en Rubrica.niveles) y comentario opcional. */
export type ValoracionCriterio = { n: number; c?: string };
export type Valoraciones = Record<string, ValoracionCriterio>;
export type Minimos = Record<string, boolean>;

export type ResultadoNota = {
  /** Puntuación de la rúbrica sobre 10 (2 decimales). null si falta algún criterio por valorar. */
  puntuacion: number | null;
  /** Criterios aún sin nivel. */
  pendientes: string[];
  /** Requisitos mínimos no cumplidos (o sin marcar). */
  minimosFallidos: string[];
  /** true si falla algún requisito mínimo: el proyecto no se evalúa (NE). */
  noEvaluable: boolean;
};

/**
 * Calcula la nota de una rúbrica: Σ peso·pct(nivel) / 10, sobre 10.
 * Los requisitos mínimos son la puerta de entrada: si alguno falla, el
 * proyecto queda como «no evaluable» (NE) aunque se conserve la puntuación
 * para enseñar al alumno cuánto sacaría al arreglarlo.
 */
export function calcularNota(r: Rubrica, valoraciones: Valoraciones, minimos: Minimos): ResultadoNota {
  let total = 0;
  const pendientes: string[] = [];
  for (const c of r.criterios) {
    const v = valoraciones[c.id];
    const nivel = v && Number.isInteger(v.n) ? r.niveles[v.n] : undefined;
    if (!nivel) { pendientes.push(c.id); continue; }
    total += c.peso * nivel.pct;
  }
  const minimosFallidos = r.minimos.filter((m) => minimos[m.id] !== true).map((m) => m.id);
  const puntuacion = pendientes.length ? null : Math.round(total / 10) / 100;
  return { puntuacion, pendientes, minimosFallidos, noEvaluable: minimosFallidos.length > 0 };
}

/** «7,35» — formato español para notas. */
export function formatoNota(n: number | null | undefined): string {
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return n.toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
