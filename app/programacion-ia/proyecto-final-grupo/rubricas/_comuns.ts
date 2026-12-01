// Común de las tres rúbricas de la demo del 14 de diciembre (página /rubricas/):
// la general, la de videojuego y, en el futuro, la de cualquier stack al que el
// descriptor web no le aplique. Las rúbricas viven en lib/campus/rubricas.ts;
// aquí solo se elige, se filtra y se cambia el texto según cuál se mire, para no
// duplicar descriptores en dos ficheros.

import {
  RUBRICA_STARTUP_DEMO,
  RUBRICA_STARTUP_DEMO_JUEGO,
  type Rubrica,
} from "@/lib/campus/rubricas";

export type VarianteId = "web" | "juego";

export type Variante = {
  id: VarianteId;
  /** Cómo se llama la pestaña y a qué equipo le toca. */
  nombre: string;
  para: string;
  /** id real en el campus (lo que lleva la columna `rubrica` de la entrega). */
  rúbricaId: string;
  r: Rubrica;
  /** Claves de los criterios que en esta variante se comprueban distinto. */
  adaptados: string[];
};

export const VARIANTES: Record<VarianteId, Variante> = {
  web: {
    id: "web",
    nombre: "Producto web",
    para: "Web con servidor y base de datos: la rúbrica tal cual se escribió.",
    rúbricaId: RUBRICA_STARTUP_DEMO.id,
    r: RUBRICA_STARTUP_DEMO,
    adaptados: [],
  },
  juego: {
    id: "juego",
    nombre: "Videojuego",
    para: "Vale para GameMaker, Unity, Godot o el motor que use el equipo. Mismos criterios y mismos pesos; cambiados los descriptores que en un juego no se pueden cumplir así.",
    rúbricaId: RUBRICA_STARTUP_DEMO_JUEGO.id,
    r: RUBRICA_STARTUP_DEMO_JUEGO,
    adaptados: ["demo", "tecnica", "calidad", "clientes"],
  },
};

export const LISTA_VARIANTES: Variante[] = [VARIANTES.web, VARIANTES.juego];

/** Clave del fragmento de URL (`#juego`) → variante; `null` si no trae ninguna. */
export function varianteDe(clave: string | undefined | null): Variante | null {
  return clave && clave in VARIANTES ? VARIANTES[clave as VarianteId] : null;
}

/** Las dos, en el orden en que se muestran (primero la general). */
export const EN_ORDEN: VarianteId[] = ["web", "juego"];

/**
 * Qué ha cambiado respecto a la rúbrica general, en una frase por criterio.
 * Sirve para que el equipo vea en un vistazo dónde se le pide otra cosa — y para
 * que quede claro que el nivel de exigencia no baja: cambia el HOW.
 */
export const POR_QUE_ADAPTADO: Record<string, string> = {
  demo:
    "El general termina en «URL pública con HTTPS». Un juego se publica exportándolo y alojándolo fuera, que no es lo que hace que un juego funcione ni algo que se pueda exigir con la licencia del centro: el Excelente pide que otro lo juegue entero sin que le digáis dónde pulsar.",
  tecnica:
    "El general termina en «publicar con una orden o script» y «datos cargados con un script». Aquí no hay base de datos que sembrar, y compilar por línea de comandos no está al alcance de todas las licencias: el Excelente pide un ejecutable generado desde main, lo que sea que vuestro motor permita repartir, para que el juego salga del portátil de una persona.",
  calidad:
    "El general termina en «prueba automática del recorrido en Actions». Ningún motor permite lanzar el juego y jugarlo dentro de un runner con licencia de centro: el Excelente pide que otra persona que no escribió el código reproduzca la partida en el commit fusionado, sin un solo fallo, y quede firmado en el PR.",
  clientes:
    "El general habla de «cliente potencial»; en un juego el cliente es el jugador, y el cuello no es encontrarlo sino poder entregarle algo que arranque: de ahí que cuente el ejecutable.",
};

/** Los mínimos: qué significa cada uno cuando el producto es un juego (no cambian
 * los mínimos, cambia lo que hay que enseñar). */
export const MINIMOS_COMMENTS: Record<string, string> = {
  acceso: "Idéntico en todas las variantes.",
  demo: "En un juego, «en vivo» es en el aula, sobre vuestra máquina o el ejecutable: no vale un vídeo de la partida.",
  explicacion: "El mismo documento (docs/demo.md) con el recorrido escrito en vez de la URL de publicación.",
  aportacion: "Idéntico en todas las variantes: un PR tuyo, fusionado desde el 30 de noviembre.",
};

/** Los cuatro hitos de las dos semanas, por si se quieren listar en la página. */
export const HITOS = [
  { titulo: "Entrega", fecha: "Domingo 13 dic · 23:59", puntos: ["Repo del equipo y URL en el campus", "docs/demo.md al día"] },
  { titulo: "Revisión fase 1", fecha: "Lunes 14 dic", puntos: ["Demo de 5 minutos por equipo", "Defensa individual de tu parte"] },
];
