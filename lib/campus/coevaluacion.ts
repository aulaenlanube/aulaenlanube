// Valoración entre equipos de la startup (demo de la 0.1, 14-12-2026): la
// rúbrica con la que cada alumno valora, a título individual, a los OTROS
// equipos. Nada técnico: solo lo que cualquiera puede juzgar viendo la demo.
//
// Cómo se evita el «dieces para todos»: cada persona tiene una bolsa de
// PUNTOS_POR_EQUIPO × equipos que valora y tiene que gastarla EXACTA. Subir a un
// equipo obliga a bajar a otro, y tampoco sirve puntuar bajo a los demás para
// salir ganando. La media que reparte cada persona es siempre 14/20 (un 7).
//
// La API repite los ids y los números en public/campus-api/lib/coevaluacion.php
// (es quien valida de verdad): si cambias algo aquí, cámbialo también allí.

export const PUNTOS_MIN = 1;
export const PUNTOS_MAX = 5;
export const PUNTOS_POR_EQUIPO = 14;
export const COMENTARIO_MIN = 20;
/** Pesos (%) en la nota del equipo: la clase, el profesor (con esta misma rúbrica) y la rúbrica de la demo. */
export const PESO_CLASE = 10;
export const PESO_PROFE = 10;
export const PESO_RUBRICA = 100 - PESO_CLASE - PESO_PROFE;

export type CriterioClase = {
  id: string;
  nombre: string;
  que: string;
  /** Descriptor de cada puntuación, de 1 a 5. */
  niveles: [string, string, string, string, string];
};

export const CRITERIOS_CLASE: CriterioClase[] = [
  {
    id: "presentacion",
    nombre: "Cómo lo han contado",
    que: "Se les entiende, hablan con seguridad y se reparten la palabra.",
    niveles: [
      "Cuesta seguirlos: leen o improvisan, y al acabar no sabes qué es.",
      "Se entiende a ratos: va a trompicones o habla casi siempre la misma persona.",
      "Se entiende qué es y para quién. Correctos, sin más.",
      "Claros y seguros: hablan varias personas, con buen ritmo y dentro del tiempo.",
      "Enganchan de principio a fin y responden bien. Podrías explicarlo tú después.",
    ],
  },
  {
    id: "medios",
    nombre: "Cómo lo han enseñado",
    que: "La demo, las diapositivas, la pantalla: los medios que usan para que lo veas.",
    niveles: [
      "Casi todo son palabras, o lo que enseñan no se ve.",
      "Enseñan algo, pero cuesta seguirlo: letra pequeña, saltos, pantallas sin explicar.",
      "La demo y el apoyo acompañan bien lo que cuentan.",
      "Todo preparado: se ve desde el fondo y cada cosa sale en su momento.",
      "Lo que enseñan hace que lo entiendas mucho mejor, y si algo falla tienen un plan B.",
    ],
  },
  {
    id: "idea",
    nombre: "La idea",
    que: "El problema que resuelve, a quién le pasa y qué la hace distinta.",
    niveles: [
      "No ves qué problema resuelve ni para quién.",
      "Hay una necesidad, pero es pequeña o ya está bien resuelta.",
      "Tiene sentido y sabes a quién le serviría.",
      "Necesidad real, y algo que la diferencia de lo que ya existe.",
      "De las que piensas «¿cómo no existe ya?»: problema claro, gente a la que le pasa y solución distinta.",
    ],
  },
  {
    id: "compra",
    nombre: "¿Lo comprarías?",
    que: "Ponte en la piel de alguien a quien ese producto le interesa, aunque a ti no te haga falta.",
    niveles: [
      "No lo usarías ni gratis.",
      "Lo probarías gratis; pagar, no.",
      "Lo usarías gratis, y pagarías si mejorara en algo concreto.",
      "Pagarías lo que piden.",
      "Lo comprarías hoy y se lo recomendarías a alguien.",
    ],
  },
];

export const MAX_POR_EQUIPO = CRITERIOS_CLASE.length * PUNTOS_MAX;

// ── Tipos de la API (coeval.* y prof.coeval.*) ───────────────────────────────

/** {equipo: {criterio: 1-5}} */
export type PuntosClase = Record<string, Record<string, number>>;

export type RepartoEquipo = {
  /** {alumno: nota}; null si nadie ha propuesto todavía. */
  notas: Record<string, number> | null;
  version: number;
  propuesto_por: number | null;
  aceptan: number[];
  acordado: boolean;
};

export type MiembroEquipo = { id: number; nombre: string; apellidos: string };

/** Solo llega con el resultado del equipo publicado. */
export type ResultadoClase = {
  nota_rubrica: number;
  nota_clase: number;
  nota_profe: number | null;
  profe: Record<string, number> | null;
  profe_comentario: string;
  nota_final: number;
  votos: number;
  medias: Record<string, number>;
  comentarios: string[];
  publicada_at: string;
  miembros: MiembroEquipo[];
  /** nota_final × miembros: lo que el equipo se reparte. */
  bote: number;
  reparto: RepartoEquipo;
};

export type EstadoClase = {
  abierta: boolean;
  yo_id: number;
  mi_equipo: { id: number; nombre: string } | null;
  /** Los equipos que me toca valorar. */
  equipos: { id: number; nombre: string; descripcion: string }[];
  bolsa: number;
  mi_voto: { puntos: PuntosClase; comentarios: Record<string, string>; enviada: boolean; al_dia: boolean; updated_at: string } | null;
  resultado: ResultadoClase | null;
};

export type EstadoVoto = "sin" | "borrador" | "desactualizada" | "enviada";

export type ProfClase = {
  abierta: boolean;
  equipos: {
    id: number;
    nombre: string;
    miembros: MiembroEquipo[];
    presenta: boolean;
    votos: number;
    medias: Record<string, number>;
    nota_clase: number | null;
    /** Valoración del profesor: puntos por criterio, comentario y nota sobre 10. */
    profe: Record<string, number> | null;
    profe_comentario: string;
    nota_profe: number | null;
    nota_rubrica: number | null;
    /** Media de las notas de la demo ya corregidas en el campus, si las hay. */
    rubrica_sugerida: number | null;
    nota_final: number | null;
    publicada: boolean;
    bote: number | null;
    reparto: RepartoEquipo;
  }[];
  votantes: {
    id: number;
    nombre: string;
    apellidos: string;
    equipo_id: number;
    estado: EstadoVoto;
    puntos: PuntosClase;
    comentarios: Record<string, string>;
    updated_at: string | null;
  }[];
};
