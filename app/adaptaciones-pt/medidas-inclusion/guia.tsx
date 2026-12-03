import Link from "@/components/Link";
import { Aviso, Bloque, Checklist, DosColumnas, Ejemplo, Ficha, Pasos, Pildora, TablaResumen, Tarjeta } from "./_ui";
import { FiguraAnioPAP, FiguraCircuito, FiguraDesfase, FiguraDocenciaCompartida, FiguraNiveles, FiguraPDC } from "./figuras";
import {
  EscenaACIS,
  EscenaAcogida,
  EscenaApoyoDentro,
  EscenaAutorregistro,
  EscenaBachillerato,
  EscenaCierre,
  EscenaEquipo,
  EscenaExamen,
  EscenaMedios,
  EscenaRefuerzo,
  EscenaReto,
  EscenaTresNiveles,
  type L,
} from "./escenas";

// ════════════════════════════════════════════════════════════════════════════
// La guía entera en un idioma. page.tsx la pinta dos veces (valenciano y
// castellano) y el selector decide cuál se ve. Cada texto va en pareja
// t("castellano", "valencià"): si cambias uno, cambia el otro.
// Fuente: Orden 20/2019 (DOGV, texto bilingüe); cada medida cita su artículo.
// ════════════════════════════════════════════════════════════════════════════

const enlace = "da-enlace";

export default function Guia({ l }: { l: L }) {
  const t = <T,>(es: T, ca: T): T => (l === "es" ? es : ca);

  return (
    <div className={l === "ca" ? "solo-ca" : "solo-es"} lang={l}>
      {/* ── Portada ─────────────────────────────────────────────────────── */}
      <section data-bloque className="da-bloque !mt-0">
        <div className="da-cabecera">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/branding/simarro/logo-simarro.webp" alt="IES Dr. Lluís Simarro · Xàtiva" width={300} height={120} className="h-auto w-[300px]" />
          <div>
            <p className="da-ft" style={{ fontWeight: 600, fontSize: 19 }}>
              {t("Documento para el equipo docente", "Document per a l'equip docent")}
            </p>
            <p>{t("Departamento de Orientación · Pedagogía Terapéutica", "Departament d'Orientació · Pedagogia Terapèutica")}</p>
            <p>{t("Curso 2026-2027", "Curs 2026-2027")}</p>
          </div>
        </div>
        <div className="mt-9">
          <Pildora c="#ff2d95">{t("Inclusión · ESO y Bachillerato · Orden 20/2019", "Inclusió · ESO i Batxillerat · Ordre 20/2019")}</Pildora>
        </div>
        <h1 className="da-h1 mt-5">{t("Medidas de nivel III y IV", "Mesures de nivell III i IV")}</h1>
        <p className="da-entradilla mt-5" style={{ fontSize: 22 }}>
          {t("Qué medidas podemos aplicar, quién las decide y ", "Quines mesures podem aplicar, qui les decideix i ")}
          <span style={{ color: "#ffd23f" }}>{t("cómo se llevan al aula mañana", "com es porten a l'aula demà")}</span>.
        </p>
      </section>

      <section data-bloque className="da-bloque !mt-12">
        <EscenaEquipo l={l} />
      </section>

      {/* ── El mapa ─────────────────────────────────────────────────────── */}
      <Bloque
        etiqueta={t("El mapa", "El mapa")}
        titulo={t("Cuatro niveles que se suman", "Quatre nivells que se sumen")}
        entradilla={t(
          "Decreto 104/2018. El III y el IV, cuando lo que hacemos para todos aún deja barreras.",
          "Decret 104/2018. El III i el IV, quan el que fem per a tots encara deixa barreres.",
        )}
      >
        <FiguraNiveles l={l} />
      </Bloque>

      <Bloque etiqueta={t("El mapa", "El mapa")} titulo={t("¿Qué cambia del III al IV?", "Què canvia del III al IV?")}>
        <DosColumnas
          centro={t("y luego", "i després")}
          a={{
            antetitulo: t("Nivel III", "Nivell III"),
            titulo: t("Respuesta diferenciada", "Resposta diferenciada"),
            tono: "ambar",
            puntos: [
              t("Para un alumno o un grupo concreto, en lo curricular o en la participación.", "Per a un alumne o un grup concret, en el currículum o en la participació."),
              t("Con los recursos ordinarios del centro: el profesorado del grupo.", "Amb els recursos ordinaris del centre: el professorat del grup."),
              t(
                "La mayoría las decide el equipo docente; el enriquecimiento y los programas (PDC…) piden su propio informe.",
                "La majoria les decideix l'equip docent; l'enriquiment i els programes (PDC…) demanen el seu propi informe.",
              ),
            ],
          }}
          b={{
            antetitulo: t("Nivel IV", "Nivell IV"),
            titulo: t("Respuesta extraordinaria", "Resposta extraordinària"),
            tono: "morado",
            puntos: [
              t("Ajustes significativos en el currículo, la organización o los recursos.", "Ajustos significatius en el currículum, l'organització o els recursos."),
              t(
                "Con apoyos especializados: PT, AL, educadora, fisio, intérprete, medios singulares.",
                "Amb suports especialitzats: PT, AL, educadora, fisio, intèrpret, mitjans singulars.",
              ),
              t(
                "La mayoría pide informe sociopsicopedagógico; con apoyo especializado, además, PAP.",
                "La majoria demana informe sociopsicopedagògic; amb suport especialitzat, a més, PAP.",
              ),
            ],
          }}
        />
      </Bloque>

      <Bloque
        etiqueta={t("El mapa", "El mapa")}
        titulo={t("El circuito de una medida", "El circuit d'una mesura")}
        entradilla={t(
          "Antes de pedir nada extraordinario, se prueba y se anota lo ordinario. Después, cada paso tiene un responsable.",
          "Abans de demanar res d'extraordinari, es prova i s'anota l'ordinari. Després, cada pas té un responsable.",
        )}
      >
        <FiguraCircuito l={l} />
      </Bloque>

      {/* ════════════════════ NIVEL III ════════════════════ */}

      <Aviso titulo={t("Nivel III: lo que hace el equipo docente", "Nivell III: el que fa l'equip docent")} tono="ambar">
        <p>
          {t(
            "Las siete medidas principales dependen sobre todo de nosotros: cómo programamos, cómo hacemos accesible el aula, cómo reforzamos, cómo ampliamos, cómo acogemos y cómo acompañamos. En cada una: ",
            "Les set mesures principals depenen sobretot de nosaltres: com programem, com fem accessible l'aula, com reforcem, com ampliem, com acollim i com acompanyem. En cadascuna: ",
          )}
          <b>{t("qué es, para quién, quién decide y cómo se hace en clase", "què és, per a qui, qui decideix i com es fa a classe")}</b>.
        </p>
      </Aviso>

      {/* III.1 · Adecuación personalizada */}
      <Bloque
        etiqueta={t("Nivel III · 1", "Nivell III · 1")}
        titulo={t("Adecuar la programación", "Adequar la programació")}
        entradilla={t(
          "Programar la unidad para que todo el grupo pueda entrar en ella, cada uno desde donde está.",
          "Programar la unitat perquè tot el grup hi puga entrar, cadascú des d'on està.",
        )}
        junto={<EscenaTresNiveles l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="III"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t(
                "Adecuación personalizada de las programaciones (art. 14). Es nivel II para el grupo y nivel III para quien necesita algo distinto.",
                "Adequació personalitzada de les programacions (art. 14). És nivell II per al grup i nivell III per a qui necessita una cosa diferent.",
              ),
            },
            {
              t: t("Para quién", "Per a qui"),
              d: t("Para el alumnado del grupo que necesita una respuesta diferenciada.", "Per a l'alumnat del grup que necessita una resposta diferenciada."),
            },
            {
              t: t("Quién", "Qui"),
              d: t(
                "El equipo docente, coordinado por la tutoría, con el PT y el asesoramiento de orientación.",
                "L'equip docent, coordinat per la tutoria, amb el PT i l'assessorament d'orientació.",
              ),
            },
            { t: t("Papeles", "Papers"), d: t("Ninguno extraordinario: queda en la programación de aula.", "Cap d'extraordinari: queda en la programació d'aula.") },
          ]}
        />
      </Bloque>

      <Bloque etiqueta={t("Nivel III · 1", "Nivell III · 1")} titulo={t("Una unidad en tres alturas: cómo", "Una unitat en tres altures: com")}>
        <Pasos
          nivel="III"
          pasos={[
            {
              t: t("Marca lo esencial", "Marca l'essencial"),
              d: t(
                "De los criterios de la unidad, elige los dos o tres que todo el grupo debe lograr.",
                "Dels criteris de la unitat, tria els dos o tres que tot el grup ha d'aconseguir.",
              ),
            },
            {
              t: t("Diseña la tarea en tres alturas", "Dissenya la tasca en tres altures"),
              d: t(
                "Esencial, la de la unidad y la de ampliación, sobre el mismo contexto y el mismo producto final.",
                "Essencial, la de la unitat i la d'ampliació, sobre el mateix context i el mateix producte final.",
              ),
            },
            {
              t: t("Varía cómo se presenta", "Varia com es presenta"),
              d: t(
                "Explicación oral, esquema visual, ejemplo resuelto y material manipulable o digital (DUA).",
                "Explicació oral, esquema visual, exemple resolt i material manipulable o digital (DUA).",
              ),
            },
            {
              t: t("Varía cómo responden", "Varia com responen"),
              d: t(
                "Por escrito, oral, con un esquema, un vídeo corto o un mapa: el criterio es el mismo.",
                "Per escrit, oralment, amb un esquema, un vídeo curt o un mapa: el criteri és el mateix.",
              ),
            },
            {
              t: t("Agrupa para que se ayuden", "Agrupa perquè s'ajuden"),
              d: t(
                "Grupos heterogéneos con roles: así la ayuda entre iguales forma parte del diseño.",
                "Grups heterogenis amb rols: així l'ajuda entre iguals forma part del disseny.",
              ),
            },
            {
              t: t("Evalúa con el mismo criterio", "Avalua amb el mateix criteri"),
              d: t(
                "Rúbrica con los mismos criterios para todos; cambia el andamiaje, no lo que se evalúa.",
                "Rúbrica amb els mateixos criteris per a tots; canvia la bastida, no el que s'avalua.",
              ),
            },
          ]}
        />
      </Bloque>

      {/* III.2 · Accesibilidad con medios comunes */}
      <Bloque
        etiqueta={t("Nivel III · 2", "Nivell III · 2")}
        titulo={t("Aula y examen accesibles", "Aula i examen accessibles")}
        entradilla={t(
          "Quitar la barrera sin tocar el objetivo: es la medida más rápida y la que más se olvida.",
          "Llevar la barrera sense tocar l'objectiu: és la mesura més ràpida i la que més s'oblida.",
        )}
        junto={<EscenaExamen l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="III"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t(
                "Accesibilidad personalizada con medios comunes (art. 11.1): espacio, luz, sonido, señalización y materiales en formato accesible.",
                "Accessibilitat personalitzada amb mitjans comuns (art. 11.1): espai, llum, so, senyalització i materials en format accessible.",
              ),
            },
            {
              t: t("Para quién", "Per a qui"),
              d: t(
                "Para quien tiene una barrera de acceso (atención, lectura, visión, audición, movilidad).",
                "Per a qui té una barrera d'accés (atenció, lectura, visió, audició, mobilitat).",
              ),
            },
            {
              t: t("Quién", "Qui"),
              d: t(
                "El equipo educativo, coordinado por la tutoría; orientación asesora si hace falta.",
                "L'equip educatiu, coordinat per la tutoria; orientació assessora si cal.",
              ),
            },
            {
              t: t("Límite", "Límit"),
              d: t(
                "Si necesita sistemas de comunicación, materiales singulares o personal especializado, ya es nivel IV.",
                "Si necessita sistemes de comunicació, materials singulars o personal especialitzat, ja és nivell IV.",
              ),
            },
          ]}
        />
      </Bloque>

      <Bloque etiqueta={t("Nivel III · 2", "Nivell III · 2")} titulo={t("Accesibilidad: qué hacer mañana", "Accessibilitat: què fer demà")}>
        <Pasos
          nivel="III"
          pasos={[
            {
              t: t("Sitio en el aula", "Lloc a l'aula"),
              d: t(
                "Cerca de la docente y lejos de la puerta y la ventana; con buena vista de la pizarra.",
                "Prop de la docent i lluny de la porta i la finestra; amb bona vista de la pissarra.",
              ),
            },
            {
              t: t("Agenda a la vista", "Agenda a la vista"),
              d: t(
                "Los pasos de la sesión escritos en la pizarra y tachados al acabar cada uno.",
                "Els passos de la sessió escrits a la pissarra i ratllats en acabar cadascun.",
              ),
            },
            {
              t: t("Enunciados partidos", "Enunciats partits"),
              d: t("Una pregunta, una acción: «1a. Lee la tabla. 1b. ¿Cuál es menor?».", "Una pregunta, una acció: «1a. Llig la taula. 1b. Quina és menor?»."),
            },
            {
              t: t("Formato que se lee", "Format que es llig"),
              d: t(
                "Letra de 14 o más, interlineado amplio, sin columnas apretadas y con apoyo visual.",
                "Lletra de 14 o més, interlineat ampli, sense columnes atapeïdes i amb suport visual.",
              ),
            },
            {
              t: t("Tiempo y lectura", "Temps i lectura"),
              d: t(
                "Más tiempo, el examen en dos partes o la lectura en voz alta del enunciado.",
                "Més temps, l'examen en dues parts o la lectura en veu alta de l'enunciat.",
              ),
            },
            {
              t: t("Mismos criterios", "Mateixos criteris"),
              d: t(
                "Todo esto cambia la forma, no lo que se evalúa: no hace falta informe para aplicarlo.",
                "Tot això canvia la forma, no el que s'avalua: no cal informe per a aplicar-ho.",
              ),
            },
          ]}
        />
      </Bloque>

      {/* III.3 · Refuerzo pedagógico */}
      <Bloque
        etiqueta={t("Nivel III · 3", "Nivell III · 3")}
        titulo={t("Refuerzo pedagógico", "Reforç pedagògic")}
        entradilla={t(
          "Más ayuda con los recursos ordinarios del centro, a ser posible dentro de la clase.",
          "Més ajuda amb els recursos ordinaris del centre, si pot ser dins de la classe.",
        )}
        junto={<EscenaRefuerzo l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="III"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t("Adecuar la metodología y la organización con apoyos ordinarios (art. 15).", "Adequar la metodologia i l'organització amb suports ordinaris (art. 15)."),
            },
            {
              t: t("Para quién", "Per a qui"),
              d: t(
                "Dificultades en una materia, materias pendientes, quien repite y quien se incorpora tarde a un curso inferior.",
                "Dificultats en una matèria, matèries pendents, qui repeteix i qui s'incorpora tard a un curs inferior.",
              ),
            },
            {
              t: t("Quién", "Qui"),
              d: t(
                "Lo propone el equipo docente tras la evaluación inicial y cada trimestre; jefatura organiza las horas.",
                "El proposa l'equip docent després de l'avaluació inicial i cada trimestre; la prefectura d'estudis organitza les hores.",
              ),
            },
            {
              t: t("Papeles", "Papers"),
              d: t(
                "Plan específico de refuerzo si repite o se ha incorporado tarde a un curso inferior.",
                "Pla específic de reforç si repeteix o s'ha incorporat tard a un curs inferior.",
              ),
            },
          ]}
        />
      </Bloque>

      <Bloque etiqueta={t("Nivel III · 3", "Nivell III · 3")} titulo={t("Refuerzo: cómo organizarlo", "Reforç: com organitzar-lo")}>
        <Pasos
          nivel="III"
          pasos={[
            {
              t: t("Decide en la evaluación inicial", "Decideix en l'avaluació inicial"),
              d: t(
                "Quién lo necesita, en qué materia y con qué objetivo concreto (no «que apruebe»).",
                "Qui el necessita, en quina matèria i amb quin objectiu concret (no «que aprove»).",
              ),
            },
            {
              t: t("Dentro del aula, mejor", "Dins de l'aula, millor"),
              d: t(
                "Docencia compartida o desdobles en grupos heterogéneos: así no pierde la clase de su grupo.",
                "Docència compartida o desdoblaments en grups heterogenis: així no perd la classe del seu grup.",
              ),
            },
            {
              t: t("El segundo docente, con tarea", "El segon docent, amb tasca"),
              d: t(
                "Sabe qué toca hoy y a quién atiende: dos minutos de coordinación antes de entrar.",
                "Sap què toca hui i qui atén: dos minuts de coordinació abans d'entrar.",
              ),
            },
            {
              t: t("Material del grupo, con andamio", "Material del grup, amb bastida"),
              d: t(
                "Ejemplo resuelto, plantilla o pasos guiados sobre la misma tarea que hace el resto.",
                "Exemple resolt, plantilla o passos guiats sobre la mateixa tasca que fa la resta.",
              ),
            },
            {
              t: t("Plan si repite", "Pla si repeteix"),
              d: t(
                "Para quien permanece un año más: plan específico de refuerzo con sus dificultades del curso anterior.",
                "Per a qui roman un any més: pla específic de reforç amb les seues dificultats del curs anterior.",
              ),
            },
            {
              t: t("Revisa cada trimestre", "Revisa cada trimestre"),
              d: t(
                "El equipo docente valora resultados y decide seguir, cambiar o retirar el refuerzo.",
                "L'equip docent valora els resultats i decideix continuar, canviar o retirar el reforç.",
              ),
            },
          ]}
        />
      </Bloque>

      {/* III.4 · Enriquecimiento curricular */}
      <Bloque
        etiqueta={t("Nivel III · 4", "Nivell III · 4")}
        titulo={t("Enriquecimiento curricular", "Enriquiment curricular")}
        entradilla={t("Para las altas capacidades: ir más hondo, no hacer más de lo mismo.", "Per a les altes capacitats: anar més a fons, no fer més del mateix.")}
        junto={<EscenaReto l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="III"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t(
                "Ampliar objetivos y contenidos, flexibilizar la evaluación y usar otra metodología (art. 16).",
                "Ampliar objectius i continguts, flexibilitzar l'avaluació i usar una altra metodologia (art. 16).",
              ),
            },
            {
              t: t("Para quién", "Per a qui"),
              d: t("Alumnado con altas capacidades identificado por orientación.", "Alumnat amb altes capacitats identificat per orientació."),
            },
            {
              t: t("Quién", "Qui"),
              d: t(
                "El equipo docente, coordinado por la tutoría y asesorado por orientación, con el alumno y la familia.",
                "L'equip docent, coordinat per la tutoria i assessorat per orientació, amb l'alumne i la família.",
              ),
            },
            {
              t: t("Papeles", "Papers"),
              d: t("Informe sociopsicopedagógico y autorización de la dirección. PAP, si intervienen especialistas o agentes externos.", "Informe sociopsicopedagògic i autorització de la direcció. PAP, si hi intervenen especialistes o agents externs."),
            },
          ]}
        />
      </Bloque>

      <Bloque etiqueta={t("Nivel III · 4", "Nivell III · 4")} titulo={t("Enriquecer: cómo se hace", "Enriquir: com es fa")}>
        <Pasos
          nivel="III"
          pasos={[
            {
              t: t("Compacta lo que ya domina", "Compacta el que ja domina"),
              d: t(
                "Una prueba rápida al empezar la unidad: lo que ya sabe no lo repite.",
                "Una prova ràpida en començar la unitat: el que ja sap no ho repeteix.",
              ),
            },
            {
              t: t("Tarjeta de reto", "Targeta de repte"),
              d: t(
                "Una pregunta abierta de la misma unidad que pida investigar, crear o argumentar.",
                "Una pregunta oberta de la mateixa unitat que demane investigar, crear o argumentar.",
              ),
            },
            {
              t: t("Con producto y público", "Amb producte i públic"),
              d: t(
                "Lo presenta al grupo o lo deja como recurso de clase: su ampliación suma a todos.",
                "Ho presenta al grup o ho deixa com a recurs de classe: la seua ampliació suma a tots.",
              ),
            },
            {
              t: t("Evalúa la profundidad", "Avalua la profunditat"),
              d: t(
                "Rúbrica con criterios de ampliación (rigor, originalidad, transferencia), no más ejercicios.",
                "Rúbrica amb criteris d'ampliació (rigor, originalitat, transferència), no més exercicis.",
              ),
            },
            {
              t: t("Grupos de interés", "Grups d'interés"),
              d: t(
                "En momentos concretos, con otros alumnos de altas capacidades o de otros grupos.",
                "En moments concrets, amb altres alumnes d'altes capacitats o d'altres grups.",
              ),
            },
            {
              t: t("Escucha sus intereses", "Escolta els seus interessos"),
              d: t(
                "Los proyectos salen de lo que le apasiona; la familia y el entorno también pueden aportar.",
                "Els projectes ixen del que l'apassiona; la família i l'entorn també hi poden aportar.",
              ),
            },
          ]}
        />
      </Bloque>

      {/* III.5 · Recién llegados */}
      <Bloque
        etiqueta={t("Nivel III · 5", "Nivell III · 5")}
        titulo={t("Alumnado recién llegado", "Alumnat nouvingut")}
        entradilla={t(
          "Programas intensivos de las lenguas oficiales, sin sacarlo de su grupo la mayor parte del horario.",
          "Programes intensius de les llengües oficials, sense traure'l del seu grup la major part de l'horari.",
        )}
        junto={<EscenaAcogida l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="III"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t(
                "Actuaciones y programas de enseñanza intensiva de las lenguas oficiales (art. 17).",
                "Actuacions i programes d'ensenyament intensiu de les llengües oficials (art. 17).",
              ),
            },
            {
              t: t("Para quién", "Per a qui"),
              d: t(
                "Alumnado recién llegado cuya competencia en castellano o valenciano aún no le sirve para aprender.",
                "Alumnat nouvingut amb una competència en valencià o castellà que encara no li serveix per a aprendre.",
              ),
            },
            {
              t: t("Cómo", "Com"),
              d: t(
                "En grupo y simultáneo a su grupo de referencia, con quien comparte casi todo el horario.",
                "En grup i simultani al seu grup de referència, amb qui comparteix quasi tot l'horari.",
              ),
            },
            {
              t: t("Evaluación", "Avaluació"),
              d: t(
                "Puede no evaluarse una materia el trimestre de llegada y el siguiente, si lo aconseja la lengua (art. 17.5).",
                "Pot no avaluar-se una matèria el trimestre d'arribada i el següent, si ho aconsella la llengua (art. 17.5).",
              ),
            },
          ]}
        />
      </Bloque>

      <Bloque etiqueta={t("Nivel III · 5", "Nivell III · 5")} titulo={t("Acogida: las primeras semanas", "Acollida: les primeres setmanes")}>
        <Pasos
          nivel="III"
          pasos={[
            {
              t: t("Un compañero acompañante", "Un company acompanyant"),
              d: t(
                "Le enseña el centro, los horarios y las rutinas durante las primeras semanas.",
                "Li ensenya el centre, els horaris i les rutines durant les primeres setmanes.",
              ),
            },
            {
              t: t("Vocabulario esencial por materia", "Vocabulari essencial per matèria"),
              d: t(
                "Diez palabras clave por unidad, con imagen, en las dos lenguas oficiales.",
                "Deu paraules clau per unitat, amb imatge, en les dues llengües oficials.",
              ),
            },
            {
              t: t("Apoyo visual siempre", "Suport visual sempre"),
              d: t(
                "Esquemas, pictogramas y ejemplos: se entiende la tarea antes que el texto.",
                "Esquemes, pictogrames i exemples: s'entén la tasca abans que el text.",
              ),
            },
            {
              t: t("Tareas de lengua y contenido", "Tasques de llengua i contingut"),
              d: t("La misma actividad del grupo, con frases modelo para completar.", "La mateixa activitat del grup, amb frases model per a completar."),
            },
            {
              t: t("Su lengua, un recurso", "La seua llengua, un recurs"),
              d: t(
                "Puede tomar notas o empezar en su lengua; un traductor ayuda a arrancar, no sustituye.",
                "Pot prendre notes o començar en la seua llengua; un traductor ajuda a arrancar, no substituïx.",
              ),
            },
            {
              t: t("Si hace falta, curso inferior", "Si cal, curs inferior"),
              d: t(
                "Con dos o más cursos de desfase, puede ir de forma transitoria a un curso inferior (art. 31).",
                "Amb dos o més cursos de desfasament, pot anar de manera transitòria a un curs inferior (art. 31).",
              ),
            },
          ]}
        />
      </Bloque>

      {/* III.6 · Programas grupales */}
      <Bloque
        etiqueta={t("Nivel III · 6", "Nivell III · 6")}
        titulo={t("Programas en grupo reducido", "Programes en grup reduït")}
        entradilla={t(
          "Cuando lo que necesita un alumno es otra organización del curso entero.",
          "Quan el que necessita un alumne és una altra organització del curs sencer.",
        )}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-6">
            <Tarjeta titulo={t("Diversificación curricular (PDC)", "Diversificació curricular (PDC)")} tono="ambar" antetitulo={t("3.º y 4.º ESO", "3r i 4t ESO")}>
              {t(
                "Currículo por ámbitos, en grupo reducido, orientado al título de la ESO. Con la LOMLOE ocupa el lugar del antiguo PMAR y del PR4 (art. 18 del Decreto 107/2022). Pide informe de idoneidad, con la conformidad de la familia.",
                "Currículum per àmbits, en grup reduït, orientat al títol de l'ESO. Amb la LOMLOE ocupa el lloc de l'antic PMAR i del PR4 (art. 18 del Decret 107/2022). Demana informe d'idoneïtat, amb la conformitat de la família.",
              )}
            </Tarjeta>
            <Tarjeta titulo={t("Aula compartida (PAC)", "Aula compartida (PAC)")} tono="ambar" antetitulo={t("ESO · riesgo de abandono", "ESO · risc d'abandonament")}>
              {t(
                "Para alumnado con absentismo, conductas disruptivas o riesgo de exclusión. Refuerza competencias clave y la vinculación al centro (art. 19 del Decreto 107/2022). También pide informe de idoneidad.",
                "Per a alumnat amb absentisme, conductes disruptives o risc d'exclusió. Reforça competències clau i la vinculació al centre (art. 19 del Decret 107/2022). També demana informe d'idoneïtat.",
              )}
            </Tarjeta>
          </div>
          <div className="min-w-0">
            <FiguraPDC l={l} />
          </div>
        </div>
      </Bloque>

      <Bloque etiqueta={t("Nivel III · 6", "Nivell III · 6")} titulo={t("PDC: qué hace el profesorado de materia", "PDC: què fa el professorat de matèria")}>
        <Pasos
          nivel="III"
          pasos={[
            {
              t: t("Proponer a tiempo", "Proposar a temps"),
              d: t(
                "El equipo docente lo propone en la evaluación, con el informe de idoneidad y la conformidad de la familia.",
                "L'equip docent el proposa en l'avaluació, amb l'informe d'idoneïtat i la conformitat de la família.",
              ),
            },
            {
              t: t("Ámbitos con sentido", "Àmbits amb sentit"),
              d: t("Proyectos que unen las materias del ámbito: un mismo producto, varias materias.", "Projectes que uneixen les matèries de l'àmbit: un mateix producte, diverses matèries."),
            },
            {
              t: t("En su grupo, uno más", "En el seu grup, un més"),
              d: t(
                "En las materias comunes, el alumnado del PDC participa como el resto: mismas tareas, con andamio.",
                "En les matèries comunes, l'alumnat del PDC participa com la resta: mateixes tasques, amb bastida.",
              ),
            },
            {
              t: t("Evaluación formativa", "Avaluació formativa"),
              d: t("Pocas pruebas largas y muchas tareas cortas con retroalimentación.", "Poques proves llargues i moltes tasques curtes amb retroacció."),
            },
          ]}
        />
      </Bloque>

      {/* III.7 · Participación */}
      <Bloque
        etiqueta={t("Nivel III · 7", "Nivell III · 7")}
        titulo={t("Medidas para la participación", "Mesures per a la participació")}
        entradilla={t(
          "Para lo emocional, la conducta y la convivencia, sin esperar a que sea grave.",
          "Per a l'emocional, la conducta i la convivència, sense esperar que siga greu.",
        )}
        junto={<EscenaAutorregistro l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="III"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t("Medidas personalizadas para la participación de nivel III (art. 38.3).", "Mesures personalitzades per a la participació de nivell III (art. 38.3)."),
            },
            {
              t: t("Incluye", "Inclou"),
              d: t(
                "Autorregulación y emociones, habilidades sociales, acciones ante acoso y acompañamiento al alumno y la familia.",
                "Autoregulació i emocions, habilitats socials, accions davant l'assetjament i acompanyament a l'alumne i la família.",
              ),
            },
            {
              t: t("Quién", "Qui"),
              d: t("El equipo educativo, coordinado por la tutoría, con orientación.", "L'equip educatiu, coordinat per la tutoria, amb orientació."),
            },
            {
              t: t("Obligación", "Obligació"),
              d: t(
                "Notificar cualquier posible desprotección de un menor detectada en el centro.",
                "Notificar qualsevol possible desprotecció d'un menor detectada al centre.",
              ),
            },
          ]}
        />
      </Bloque>

      <Bloque etiqueta={t("Nivel III · 7", "Nivell III · 7")} titulo={t("Participación: cómo se hace", "Participació: com es fa")}>
        <Pasos
          nivel="III"
          pasos={[
            {
              t: t("Autorregistro con semáforo", "Autoregistre amb semàfor"),
              d: t(
                "Al final de cada clase, el alumno marca cómo ha ido; el tutor lo revisa cinco minutos al día.",
                "Al final de cada classe, l'alumne marca com ha anat; el tutor ho revisa cinc minuts al dia.",
              ),
            },
            {
              t: t("Una señal pactada", "Un senyal pactat"),
              d: t(
                "Un gesto o una tarjeta para pedir una pausa sin interrumpir ni dar explicaciones.",
                "Un gest o una targeta per a demanar una pausa sense interrompre ni donar explicacions.",
              ),
            },
            {
              t: t("Rincón o pausa breve", "Racó o pausa breu"),
              d: t(
                "Dos o tres minutos para calmarse, con una tarea al volver: no es un castigo.",
                "Dos o tres minuts per a calmar-se, amb una tasca en tornar: no és un càstig.",
              ),
            },
            {
              t: t("Alumnado mediador", "Alumnat mediador"),
              d: t(
                "Compañeros formados que acompañan en el patio y en los conflictos pequeños.",
                "Companys formats que acompanyen al pati i en els conflictes xicotets.",
              ),
            },
            {
              t: t("Tutoría individual", "Tutoria individual"),
              d: t(
                "Diez minutos a la semana: qué ha ido bien, qué cuesta y un objetivo para la siguiente.",
                "Deu minuts a la setmana: què ha anat bé, què costa i un objectiu per a la següent.",
              ),
            },
            {
              t: t("Familia al lado", "Família al costat"),
              d: t(
                "Un mismo mensaje en casa y en el centro: las mismas palabras y el mismo semáforo.",
                "Un mateix missatge a casa i al centre: les mateixes paraules i el mateix semàfor.",
              ),
            },
          ]}
        />
      </Bloque>

      {/* ════════════════════ NIVEL IV ════════════════════ */}

      <Aviso titulo={t("Nivel IV: apoyos especializados", "Nivell IV: suports especialitzats")} tono="morado">
        <p>
          {t(
            "Aquí entran los apoyos especializados y los ajustes significativos. La mayoría de las medidas piden ",
            "Ací entren els suports especialitzats i els ajustos significatius. La majoria de les mesures demanen ",
          )}
          <b>{t("evaluación sociopsicopedagógica", "avaluació sociopsicopedagògica")}</b>
          {t(" (art. 5.3). El ", " (art. 5.3). El ")}
          <b>{t("Plan de actuación personalizado", "Pla d'actuació personalitzat")}</b>
          {t(
            " es obligatorio con apoyo especializado, si hay que coordinarse con agentes externos y en los programas de conducta grave, violencia o salud mental (art. 8.2).",
            " és obligatori amb suport especialitzat, si cal coordinar-se amb agents externs i en els programes de conducta greu, violència o salut mental (art. 8.2).",
          )}
        </p>
      </Aviso>

      {/* IV.1 · ACIS */}
      <Bloque
        etiqueta={t("Nivel IV · 1", "Nivell IV · 1")}
        titulo={t("ACIS: adaptación significativa", "ACIS: adaptació significativa")}
        entradilla={t(
          "Cambiar el referente de evaluación de una materia, sin sacar al alumno de su unidad.",
          "Canviar el referent d'avaluació d'una matèria, sense traure l'alumne de la seua unitat.",
        )}
        junto={<EscenaACIS l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="IV"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t(
                "Una adaptación de objetivos, contenidos y criterios de una o varias materias (art. 20).",
                "Una adaptació d'objectius, continguts i criteris d'una o diverses matèries (art. 20).",
              ),
            },
            {
              t: t("Para quién", "Per a qui"),
              d: t(
                "Alumnado con NEE con un desfase competencial de dos o más cursos (y, excepcionalmente, otras NEAE).",
                "Alumnat amb NEE amb un desfasament competencial de dos o més cursos (i, excepcionalment, altres NESE).",
              ),
            },
            {
              t: t("Cómo se pide", "Com es demana"),
              d: t(
                "Tutoría, a propuesta del equipo, solicita la evaluación; con informe favorable autoriza la dirección.",
                "La tutoria, a proposta de l'equip, sol·licita l'avaluació; amb informe favorable autoritza la direcció.",
              ),
            },
            {
              t: t("Quién la hace", "Qui la fa"),
              d: t(
                "El profesorado de la materia, a partir de las unidades del grupo, con el PT.",
                "El professorat de la matèria, a partir de les unitats del grup, amb el PT.",
              ),
            },
          ]}
        />
      </Bloque>

      <Bloque etiqueta={t("Nivel IV · 1", "Nivell IV · 1")} titulo={t("El desfase que justifica la ACIS", "El desfasament que justifica l'ACIS")}>
        <FiguraDesfase l={l} />
      </Bloque>

      <Bloque etiqueta={t("Nivel IV · 1", "Nivell IV · 1")} titulo={t("ACIS: de la unidad del grupo a la suya", "ACIS: de la unitat del grup a la seua")}>
        <Pasos
          nivel="IV"
          pasos={[
            {
              t: t("Parte de la unidad del grupo", "Parteix de la unitat del grup"),
              d: t("Mismo tema, mismo contexto y, si se puede, el mismo producto final.", "Mateix tema, mateix context i, si es pot, el mateix producte final."),
            },
            {
              t: t("Busca su peldaño", "Busca el seu esglaó"),
              d: t(
                "Con el PT, localiza en el currículo de su nivel los criterios conectados con ese tema.",
                "Amb el PT, localitza en el currículum del seu nivell els criteris connectats amb eixe tema.",
              ),
            },
            {
              t: t("Escribe pocos criterios", "Escriu pocs criteris"),
              d: t(
                "Tres o cuatro criterios evaluables, redactados para que se puedan observar.",
                "Tres o quatre criteris avaluables, redactats perquè es puguen observar.",
              ),
            },
            {
              t: t("Adapta la tarea, no el aula", "Adapta la tasca, no l'aula"),
              d: t(
                "La ficha del grupo con otro nivel de exigencia; el PT prepara el andamio con la docente.",
                "La fitxa del grup amb un altre nivell d'exigència; el PT prepara la bastida amb la docent.",
              ),
            },
            {
              t: t("Evalúa con sus criterios", "Avalua amb els seus criteris"),
              d: t(
                "Nota en la misma escala; en actas y expediente figura «ACIS» en esa materia.",
                "Nota en la mateixa escala; en actes i expedient hi figura «ACIS» en eixa matèria.",
              ),
            },
            {
              t: t("Revísala cada curso", "Revisa-la cada curs"),
              d: t(
                "Se actualiza al empezar el curso y se sigue en cada evaluación. Si logra las competencias, titula.",
                "S'actualitza en començar el curs i se segueix en cada avaluació. Si aconsegueix les competències, titula.",
              ),
            },
          ]}
        />
        <Ejemplo titulo={t("En 3.º B, con Nico", "En 3r B, amb Nico")}>
          {t(
            "El grupo trabaja temperaturas con números enteros. Nico, con ACIS de referente 5.º de Primaria, ordena y suma temperaturas con un termómetro dibujado. Mismo contexto, otro peldaño. Ejemplos de este escalado en el ",
            "El grup treballa temperatures amb nombres enters. Nico, amb ACIS de referent 5é de Primària, ordena i suma temperatures amb un termòmetre dibuixat. Mateix context, un altre esglaó. Exemples d'aquest escalat en el ",
          )}
          <Link href="/adaptaciones-pt/2eso/matematicas/01-temperaturas/" className={enlace}>
            {t("banco de adaptaciones de 2.º ESO", "banc d'adaptacions de 2n ESO")}
          </Link>
          .
        </Ejemplo>
      </Bloque>

      {/* IV.2 · Medios específicos */}
      <Bloque
        etiqueta={t("Nivel IV · 2", "Nivell IV · 2")}
        titulo={t("Medios singulares", "Mitjans singulars")}
        entradilla={t(
          "Cuando los medios comunes no bastan: comunicación, materiales y personal especializado.",
          "Quan els mitjans comuns no són prou: comunicació, materials i personal especialitzat.",
        )}
        junto={<EscenaMedios l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="IV"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t(
                "Accesibilidad personalizada con medios específicos o singulares (art. 11.2).",
                "Accessibilitat personalitzada amb mitjans específics o singulars (art. 11.2).",
              ),
            },
            {
              t: t("Incluye", "Inclou"),
              d: t(
                "Comunicación aumentativa, productos de apoyo, profesionales y cambios de espacio y tiempo.",
                "Comunicació augmentativa, productes de suport, professionals i canvis d'espai i temps.",
              ),
            },
            {
              t: t("Cómo se pide", "Com es demana"),
              d: t(
                "Tutoría solicita la evaluación; el informe propone los medios; la dirección pide los productos a Conselleria.",
                "La tutoria sol·licita l'avaluació; l'informe proposa els mitjans; la direcció demana els productes a Conselleria.",
              ),
            },
            {
              t: t("En el aula", "A l'aula"),
              d: (
                <>
                  {t("Pictogramas, comunicador, emisora FM, intérprete de LSE. Ejemplos: ", "Pictogrames, comunicador, emissora FM, intèrpret de LSE. Exemples: ")}
                  <Link href="/adaptaciones-pt/tea/" className={enlace}>
                    {t("historias sociales TEA", "històries socials TEA")}
                  </Link>
                  .
                </>
              ),
            },
          ]}
        />

      </Bloque>

      {/* IV.3 · Apoyos especializados */}
      <Bloque
        etiqueta={t("Nivel IV · 3", "Nivell IV · 3")}
        titulo={t("Apoyo de PT y AL", "Suport de PT i AL")}
        entradilla={t(
          "Programas personalizados con apoyos especializados, preferentemente dentro del grupo.",
          "Programes personalitzats amb suports especialitzats, preferentment dins del grup.",
        )}
        junto={<EscenaApoyoDentro l={l} />}
        anchoJunto={600}
      >
        <Ficha
          nivel="IV"
          filas={[
            {
              t: t("Qué es", "Què és"),
              d: t("Programas que comportan apoyos personales especializados (arts. 21, 40-42).", "Programes que comporten suports personals especialitzats (arts. 21, 40-42)."),
            },
            {
              t: t("Dónde", "On"),
              d: t(
                "Preferentemente con su grupo; fuera solo si hace falta algo muy específico, con criterios inclusivos.",
                "Preferentment amb el seu grup; fora només si cal alguna cosa molt específica, amb criteris inclusius.",
              ),
            },
            {
              t: t("Quién", "Qui"),
              d: t(
                "PT y AL según el PAP; la comunicación y el habla, AL; la lectoescritura, también PT.",
                "PT i AL segons el PAP; la comunicació i la parla, AL; la lectoescriptura, també PT.",
              ),
            },
            {
              t: t("Coordinación", "Coordinació"),
              d: t(
                "Estrecha con la docente de cada materia: planificar juntos y que lo aprendido se transfiera.",
                "Estreta amb la docent de cada matèria: planificar junts i que el que s'aprén es transferisca.",
              ),
            },
          ]}
        />
      </Bloque>

      <Bloque
        etiqueta={t("Nivel IV · 3", "Nivell IV · 3")}
        titulo={t("Seis maneras de compartir el aula", "Sis maneres de compartir l'aula")}
        entradilla={t(
          "A es la docente de la materia y B el PT. No hay una mejor: se elige según la tarea del día.",
          "A és la docent de la matèria i B el PT. No n'hi ha una de millor: es tria segons la tasca del dia.",
        )}
      >
        <FiguraDocenciaCompartida l={l} />
      </Bloque>

      <Bloque etiqueta={t("Nivel IV · 3", "Nivell IV · 3")} titulo={t("Coordinación PT y docente: rutina", "Coordinació PT i docent: rutina")}>
        <Pasos
          nivel="IV"
          pasos={[
            {
              t: t("Quince minutos a la semana", "Quinze minuts a la setmana"),
              d: t("Docente y PT miran juntos la unidad de la semana siguiente.", "Docent i PT miren junts la unitat de la setmana següent."),
            },
            {
              t: t("Reparto claro", "Repartiment clar"),
              d: t(
                "Quién explica, quién apoya, qué modelo de docencia compartida y qué material adaptado.",
                "Qui explica, qui fa el suport, quin model de docència compartida i quin material adaptat.",
              ),
            },
            {
              t: t("Material listo antes", "Material llest abans"),
              d: t(
                "El PT adapta sobre la ficha del grupo; la docente comprueba que el criterio se mantiene.",
                "El PT adapta sobre la fitxa del grup; la docent comprova que el criteri es manté.",
              ),
            },
            {
              t: t("Registro corto", "Registre curt"),
              d: t(
                "Tras cada sesión, una línea: qué ha funcionado y qué cambiar. Alimenta el PAP.",
                "Després de cada sessió, una línia: què ha funcionat i què canviar. Alimenta el PAP.",
              ),
            },
            {
              t: t("Informe trimestral conjunto", "Informe trimestral conjunt"),
              d: t(
                "PT y tutoría hacen un informe por alumno con lo trabajado y el progreso (art. 41.8).",
                "PT i tutoria fan un informe per alumne amb el que s'ha treballat i el progrés (art. 41.8).",
              ),
            },
            {
              t: t("Con la familia", "Amb la família"),
              d: t(
                "El PT acompaña a la tutoría en las reuniones: objetivos, progreso y qué hacer en casa.",
                "El PT acompanya la tutoria en les reunions: objectius, progrés i què fer a casa.",
              ),
            },
          ]}
        />
      </Bloque>

      {/* IV.4 · Participación nivel IV */}
      <Bloque
        etiqueta={t("Nivel IV · 4", "Nivell IV · 4")}
        titulo={t("Participación con apoyos especializados", "Participació amb suports especialitzats")}
        entradilla={t(
          "Cuando lo emocional o la conducta necesitan más que el aula y la tutoría (art. 38.4).",
          "Quan l'emocional o la conducta necessiten més que l'aula i la tutoria (art. 38.4).",
        )}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Tarjeta titulo={t("Conducta grave", "Conducta greu")} tono="morado" antetitulo={t("Programa específico", "Programa específic")}>
            {t(
              "Para alteraciones graves de conducta, dentro del protocolo de convivencia: plan de apoyo conductual con orientación, PT y, si hace falta, agentes externos.",
              "Per a alteracions greus de conducta, dins del protocol de convivència: pla de suport conductual amb orientació, PT i, si cal, agents externs.",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("Violencia o desprotección", "Violència o desprotecció")} tono="morado" antetitulo={t("Acompañamiento", "Acompanyament")}>
            {t(
              "Acciones con apoyos especializados para el alumno, el grupo implicado y las familias, coordinadas con los servicios sociales.",
              "Accions amb suports especialitzats per a l'alumne, el grup implicat i les famílies, coordinades amb els serveis socials.",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("Salud mental grave", "Salut mental greu")} tono="morado" antetitulo={t("Plan terapéutico", "Pla terapèutic")}>
            {t(
              "Coordinado con salud mental: el centro adapta horarios, tareas y evaluación y prepara el regreso al aula.",
              "Coordinat amb salut mental: el centre adapta horaris, tasques i avaluació i prepara la tornada a l'aula.",
            )}
          </Tarjeta>
        </div>
        <Ejemplo titulo={t("En el aula, lo que sí depende de nosotros", "A l'aula, el que sí que depén de nosaltres")}>
          {t(
            "Anticipar los cambios, una persona de referencia, un lugar seguro pactado, un mismo lenguaje en todo el equipo y registrar los episodios con hora, desencadenante y respuesta.",
            "Anticipar els canvis, una persona de referència, un lloc segur pactat, un mateix llenguatge en tot l'equip i registrar els episodis amb hora, desencadenant i resposta.",
          )}
        </Ejemplo>
      </Bloque>

      {/* IV.5 · Flexibilizaciones */}
      <Bloque
        etiqueta={t("Nivel IV · 5", "Nivell IV · 5")}
        titulo={t("Flexibilizar la etapa", "Flexibilitzar l'etapa")}
        entradilla={t("Medidas de tiempo y de calificación. En un IES, estas son las que más salen.", "Mesures de temps i de qualificació. En un IES, aquestes són les que més ixen.")}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Tarjeta titulo={t("Prórroga en la ESO", "Pròrroga en l'ESO")} tono="morado" antetitulo="NEE · art. 34">
            {t(
              "Un año más de escolarización cuando ya ha agotado la repetición. Lo resuelve la dirección territorial.",
              "Un any més d'escolarització quan ja ha esgotat la repetició. Ho resol la direcció territorial.",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("Exención en Bachillerato", "Exempció en Batxillerat")} tono="morado" antetitulo="NEE · art. 22">
            {t(
              "No se califica una materia, pero el alumno asiste y se le adapta. Sigue la normativa de evaluación.",
              "No es qualifica una matèria, però l'alumne hi assisteix i se li adapta. Segueix la normativa d'avaluació.",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("Fraccionar el Bachillerato", "Fraccionar el Batxillerat")} tono="morado" antetitulo="NEE · art. 35">
            {t(
              "Las materias de un curso, en dos años. Lo pide la familia y lo autoriza la dirección con informes favorables.",
              "Les matèries d'un curs, en dos anys. Ho demana la família i ho autoritza la direcció amb informes favorables.",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("Adelantar curso", "Avançar curs")} tono="morado" antetitulo={t("Altas capacidades · art. 37", "Altes capacitats · art. 37")}>
            {t(
              "Flexibilización de la etapa. El centro la tramita antes de 15 días hábiles desde que se publican las vacantes; resuelve la dirección territorial.",
              "Flexibilització de l'etapa. El centre la tramita abans de 15 dies hàbils des que es publiquen les vacants; resol la direcció territorial.",
            )}
          </Tarjeta>
        </div>
      </Bloque>

      <Bloque
        etiqueta={t("Nivel IV · 5", "Nivell IV · 5")}
        titulo={t("Exento de nota, no de clase", "Exempt de nota, no de classe")}
        junto={<EscenaBachillerato l={l} />}
        anchoJunto={600}
      >
        <Pasos
          nivel="IV"
          columnas={1}
          pasos={[
            {
              t: t("Asiste y participa", "Assisteix i participa"),
              d: t("La exención de calificación no exime de cursar la materia (art. 22.2).", "L'exempció de qualificació no eximeix de cursar la matèria (art. 22.2)."),
            },
            {
              t: t("Adaptaciones de acceso", "Adaptacions d'accés"),
              d: t("Las que necesite para participar al máximo: formatos, tiempos, medios.", "Les que necessite per a participar al màxim: formats, temps, mitjans."),
            },
            {
              t: t("Tareas con sentido", "Tasques amb sentit"),
              d: t("Las del grupo, ajustadas: aprende con los demás aunque no haya nota.", "Les del grup, ajustades: aprén amb els altres encara que no hi haja nota."),
            },
          ]}
        />
      </Bloque>

      {/* ════════════════════ EL PAP ════════════════════ */}

      <Bloque
        etiqueta={t("El documento", "El document")}
        titulo={t("Qué conviene que lleve el PAP", "Què convé que porte el PAP")}
        entradilla={t(
          "Es un documento breve y práctico, con el modelo de la Conselleria (art. 8.3). Lo redacta el equipo docente, coordinado por la tutoría (art. 9.1). Esta lista ayuda a no olvidar nada.",
          "És un document breu i pràctic, amb el model de la Conselleria (art. 8.3). El redacta l'equip docent, coordinat per la tutoria (art. 9.1). Aquesta llista ajuda a no oblidar res.",
        )}
      >
        <Checklist
          items={[
            { texto: t("Datos y agentes", "Dades i agents"), detalle: t("Alumno, familia y quién interviene (también externos).", "Alumne, família i qui hi intervé (també externs).") },
            {
              texto: t("Necesidades, barreras y fortalezas", "Necessitats, barreres i fortaleses"),
              detalle: t("En el acceso, la participación y el aprendizaje.", "En l'accés, la participació i l'aprenentatge."),
            },
            {
              texto: t("Lo ya probado y sus resultados", "El que ja s'ha provat i els resultats"),
              detalle: t("Las medidas anteriores y qué ha pasado.", "Les mesures anteriors i què ha passat."),
            },
            { texto: t("Medidas del curso", "Mesures del curs"), detalle: t("Con objetivos, quién apoya y cuándo se retiran.", "Amb objectius, qui hi dona suport i quan es retiren.") },
            { texto: t("Horario y tareas del PT y AL", "Horari i tasques del PT i AL"), detalle: t("Según la intensidad del informe.", "Segons la intensitat de l'informe.") },
            {
              texto: t("Coordinación y familia", "Coordinació i família"),
              detalle: t("Reuniones, agentes externos y pautas para casa.", "Reunions, agents externs i pautes per a casa."),
            },
            {
              texto: t("Transiciones e itinerario", "Transicions i itinerari"),
              detalle: t("Cambio de etapa y, al acabar la ESO, hacia dónde.", "Canvi d'etapa i, en acabar l'ESO, cap a on."),
            },
            {
              texto: t("Seguimiento y propuesta", "Seguiment i proposta"),
              detalle: t("Revisión de cada medida y propuesta del curso siguiente.", "Revisió de cada mesura i proposta del curs següent."),
            },
          ]}
        />
      </Bloque>

      <Bloque
        etiqueta={t("El documento", "El document")}
        titulo={t("El PAP a lo largo del curso", "El PAP al llarg del curs")}
        entradilla={t("Es anual y vivo: se revisa en cada sesión de evaluación (art. 9).", "És anual i viu: es revisa en cada sessió d'avaluació (art. 9).")}
      >
        <FiguraAnioPAP l={l} />
      </Bloque>

      {/* ════════════════════ ERRORES Y RESUMEN ════════════════════ */}

      <Bloque etiqueta={t("Para no equivocarnos", "Per a no equivocar-nos")} titulo={t("Cinco ideas que hay que desmontar", "Cinc idees que cal desmuntar")}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Tarjeta titulo={t("«ACIS es darle fichas de otro curso»", "«ACIS és donar-li fitxes d'un altre curs»")} tono="rosa">
            {t(
              "Se hace desde las unidades de su grupo y la evalúa el profesorado de la materia (art. 20.4).",
              "Es fa des de les unitats del seu grup i l'avalua el professorat de la matèria (art. 20.4).",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("«Adaptar el examen es bajar el nivel»", "«Adaptar l'examen és baixar el nivell»")} tono="rosa">
            {t(
              "Más tiempo o enunciados partidos son acceso: el criterio de evaluación no cambia (art. 11).",
              "Més temps o enunciats partits són accés: el criteri d'avaluació no canvia (art. 11).",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("«El PT se lo lleva a su aula»", "«El PT se l'emporta a la seua aula»")} tono="rosa">
            {t(
              "El apoyo va preferentemente dentro del grupo; fuera, solo si hace falta (art. 40.2).",
              "El suport va preferentment dins del grup; fora, només si cal (art. 40.2).",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("«Con ACIS no titula»", "«Amb ACIS no titula»")} tono="rosa">
            {t(
              "Si logra las competencias y los objetivos de la etapa, obtiene el título de la ESO (art. 20.8).",
              "Si aconsegueix les competències i els objectius de l'etapa, obté el títol de l'ESO (art. 20.8).",
            )}
          </Tarjeta>
          <Tarjeta titulo={t("«Una medida es para siempre»", "«Una mesura és per a sempre»")} tono="rosa" className="md:col-span-2">
            {t(
              "Se revisa cada trimestre y, si está en el PAP, se retira según sus criterios (arts. 9.2 y 9.3).",
              "Es revisa cada trimestre i, si és en el PAP, es retira segons els seus criteris (arts. 9.2 i 9.3).",
            )}
          </Tarjeta>
        </div>
      </Bloque>

      <Bloque etiqueta={t("Resumen", "Resum")} titulo={t("Las medidas principales en una tabla", "Les mesures principals en una taula")}>
        <TablaResumen
          cab={t(["Medida", "Nivel", "¿Informe?", "¿PAP?", "Decide o autoriza"], ["Mesura", "Nivell", "Informe?", "PAP?", "Decideix o autoritza"])}
          filas={[
            { medida: t("Adecuar la programación", "Adequar la programació"), nivel: "III", informe: "No", pap: "No", decide: t("Equipo docente", "Equip docent") },
            { medida: t("Accesibilidad con medios comunes", "Accessibilitat amb mitjans comuns"), nivel: "III", informe: "No", pap: "No", decide: t("Equipo educativo", "Equip educatiu") },
            {
              medida: t("Refuerzo pedagógico", "Reforç pedagògic"),
              nivel: "III",
              informe: "No",
              pap: t("No (plan de refuerzo)", "No (pla de reforç)"),
              decide: t("Equipo docente y jefatura", "Equip docent i prefectura"),
            },
            { medida: t("Enriquecimiento curricular", "Enriquiment curricular"), nivel: "III", informe: "Sí", pap: t("Según el caso", "Segons el cas"), decide: t("Dirección", "Direcció") },
            {
              medida: t("Programa intensivo de lenguas", "Programa intensiu de llengües"),
              nivel: "III",
              informe: "No",
              pap: "No",
              decide: t("Centro (proyecto lingüístico)", "Centre (projecte lingüístic)"),
            },
            { medida: t("PDC y aula compartida", "PDC i aula compartida"), nivel: "III", informe: t("De idoneidad", "D'idoneïtat"), pap: "No", decide: t("Equipo, familia y dirección", "Equip, família i direcció") },
            { medida: t("Participación (nivel III)", "Participació (nivell III)"), nivel: "III", informe: "No", pap: t("Según el caso", "Segons el cas"), decide: t("Equipo educativo", "Equip educatiu") },
            { medida: "ACIS", nivel: "IV", informe: "Sí", pap: t("Según el caso", "Segons el cas"), decide: t("Dirección", "Direcció") },
            {
              medida: t("Medios específicos o singulares", "Mitjans específics o singulars"),
              nivel: "IV",
              informe: "Sí",
              pap: t("Según el caso", "Segons el cas"),
              decide: t("Dirección (y Conselleria)", "Direcció (i Conselleria)"),
            },
            { medida: t("Apoyo de PT y AL", "Suport de PT i AL"), nivel: "IV", informe: "Sí", pap: "Sí", decide: t("Jefatura, según el PAP", "Prefectura, segons el PAP") },
            { medida: t("Participación (nivel IV)", "Participació (nivell IV)"), nivel: "IV", informe: t("Según el caso", "Segons el cas"), pap: "Sí", decide: t("Según el protocolo", "Segons el protocol") },
            {
              medida: t("Prórroga y flexibilizaciones", "Pròrroga i flexibilitzacions"),
              nivel: "IV",
              informe: "Sí",
              pap: "—",
              decide: t("Dirección o territorial", "Direcció o territorial"),
            },
          ]}
        />
      </Bloque>

      <section data-bloque className="da-bloque">
        <EscenaCierre l={l} />
      </section>

      <section className="da-panel da-panel--hondo mt-16 max-w-[1100px]" style={{ fontSize: 16, lineHeight: 1.55, color: "#c9bdf5" }}>
        <h2 className="da-ft" style={{ fontSize: 22, fontWeight: 600, color: "#fff" }}>
          {t("Normativa", "Normativa")}
        </h2>
        <p className="mt-2">
          {t(
            "Decreto 104/2018, de 27 de julio, del Consell (principios de equidad e inclusión), art. 14 · Orden 20/2019, de 30 de abril, por la que se regula la organización de la respuesta educativa para la inclusión del alumnado (arts. 5-11, 14-22, 34-38 y 40-42), modificada por la Orden 10/2023 (informe, PAP y plazos) · Decreto 107/2022, de 5 de agosto (ESO), modificado por el Decreto 66/2024, arts. 18 y 19, para la diversificación curricular y el aula compartida · Orden 19/2023, que los desarrolla · Resolución de 23 de diciembre de 2021, sobre la detección de necesidades y el PAP · Instrucciones de inicio del curso 2026-2027 (Resolución de 15 de julio de 2026).",
            "Decret 104/2018, de 27 de juliol, del Consell (principis d'equitat i inclusió), art. 14 · Ordre 20/2019, de 30 d'abril, per la qual es regula l'organització de la resposta educativa per a la inclusió de l'alumnat (arts. 5-11, 14-22, 34-38 i 40-42), modificada per l'Ordre 10/2023 (informe, PAP i terminis) · Decret 107/2022, de 5 d'agost (ESO), modificat pel Decret 66/2024, arts. 18 i 19, per a la diversificació curricular i l'aula compartida · Ordre 19/2023, que els desplega · Resolució de 23 de desembre de 2021, sobre la detecció de necessitats i el PAP · Instruccions d'inici del curs 2026-2027 (Resolució de 15 de juliol de 2026).",
          )}
        </p>
        <p className="mt-2">
          {t(
            "Los procedimientos y plazos concretos de cada curso se completan con las instrucciones de inicio de curso de la Conselleria: compruébalas antes de tramitar una medida.",
            "Els procediments i terminis concrets de cada curs es completen amb les instruccions d'inici de curs de la Conselleria: comprova-les abans de tramitar una mesura.",
          )}
        </p>
      </section>
    </div>
  );
}
