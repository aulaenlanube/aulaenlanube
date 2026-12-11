/**
 * Los prompts con los que se construyó en directo «Diseña tu actividad 0-3»
 * (última sesión, 09-12-2026), en orden y tal como se escribieron: no se
 * corrigen las erratas, porque lo que se enseña es que bastan mensajes normales.
 */
export type TipoPrompt = "inicio" | "respuesta" | "idioma" | "seccion" | "aspecto" | "correccion";

export const TIPOS: Record<TipoPrompt, string> = {
  inicio: "Petición inicial",
  respuesta: "Respuesta a Claude",
  idioma: "Idioma",
  seccion: "Nueva sección",
  aspecto: "Aspecto",
  correccion: "Corrección",
};

export type PromptHistorial = {
  /** Rótulo corto para la tira de la caja cerrada. */
  corto: string;
  titulo: string;
  tipo: TipoPrompt;
  texto: string;
  nota?: string;
};

export const HISTORIAL_0_3: PromptHistorial[] = [
  {
    corto: "La idea",
    titulo: "Qué queremos construir",
    tipo: "inicio",
    texto:
      "Soy docente de la comunidad valencia, modulo didáctica de la educación infantil, modalidad semipresencial, ciclo formativo superior de educación infantil\nQuiero una herramienta donde el alumnado propone actividades adaptadas al primer ciclo de educación infantil, busca la normativa actualizada y genera un plan con los diferentes elementos que debe tener una actividad propuesta por cada alumno. Además puedes hacerme preguntas que consideres relevantes para tener una herramienta más completa, luego valido y plan y seguimos",
    nota: "Quién eres, para quién es la herramienta y qué debe hacer. Y le pide a Claude que pregunte antes de empezar.",
  },
  {
    corto: "Tú decides",
    titulo: "Respuesta a sus preguntas",
    tipo: "respuesta",
    texto: "hazlo todo de la forma que consideres mejor",
    nota: "Respuesta a las preguntas que Claude planteó tras el primer prompt.",
  },
  {
    corto: "Valenciano",
    titulo: "También en valenciano",
    tipo: "idioma",
    texto: "Sí, en valenciano",
    nota: "Para tener también la herramienta en valenciano, con selector castellano / valenciano.",
  },
  {
    corto: "Ejemplos",
    titulo: "Ejemplos por edades, con animaciones",
    tipo: "seccion",
    texto:
      "Cuando termines quiero que generes una sección en la herramienta con ejemplos de ejercicios que puedan ser de utilidad, y que estén organizados por bloques de edad. Para que sea todo más visual quiero que generes objetos svg complejos con animaciones que sean útiles para entenderlo todo mejor. Utiliza agentes en paralelo para ir más rápido.",
    nota: "Sección de ejemplos por edades con animaciones.",
  },
  {
    corto: "Claro/oscuro",
    titulo: "Modo claro y oscuro",
    tipo: "aspecto",
    texto: "quiero ahora que tenga modo claro y oscuro",
  },
  {
    corto: "Fichas",
    titulo: "Las fichas de cada ejemplo",
    tipo: "seccion",
    texto: "ahora quiero que de los ejemplos, diseñes y completes las fichas correspondientes",
  },
  {
    corto: "Tests",
    titulo: "Un test de autoevaluación por actividad",
    tipo: "seccion",
    texto: "quiero que de cada actividad diseñada pongas un test de autoevaluación con 5 preguntas por actividad",
    nota: "Enviado mientras Claude completaba las fichas.",
  },
  {
    corto: "Corrección",
    titulo: "La edad de la cesta de los tesoros",
    tipo: "correccion",
    texto: "El la actividad la cesta de los tesoros, la edad debe ser entre 1 y 6 meses",
  },
  {
    corto: "Vídeos",
    titulo: "Vídeos de YouTube dentro de la web",
    tipo: "seccion",
    texto:
      "Quiero que incluyas una sección de videos con enlaces a youtube, de videos relacionados con las actividades, quiero que sean visibles desde dentro de la propia web",
    nota: "Si la herramienta se abre en el visor de Claude, los vídeos se abren en YouTube; incrustados se ven si la herramienta se aloja en Aules u otra web.",
  },
];
