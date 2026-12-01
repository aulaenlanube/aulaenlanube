import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SelectorIdioma from "@/app/materiales/_cliente/selector-idioma";
import { scriptIdioma } from "@/app/materiales/_idioma";
import Guia from "./guia";

// ════════════════════════════════════════════════════════════════════════════
// Medidas de respuesta educativa de nivel III y IV (Comunitat Valenciana), para
// el equipo docente del IES Dr. Lluís Simarro. Bilingüe: valenciano (por
// defecto, el idioma del vídeo) y castellano; el contenido está en guia.tsx y
// se pinta una vez por idioma (patrón de app/materiales/_idioma.ts).
//
// Es una página para vídeo (docs/paginas-para-video.md): se graba con
// `?video&idioma=valencia` (o `&idioma=castellano`). El reparto de personajes
// del estudio de shorts está en escenas.tsx.
// ════════════════════════════════════════════════════════════════════════════

const TITOLS = {
  ca: "Mesures d'inclusió de nivell III i IV — IES Simarro · Aula en la Nube",
  es: "Medidas de inclusión de nivel III y IV — IES Simarro · Aula en la Nube",
};

export const metadata: Metadata = {
  title: TITOLS.es,
  description:
    "Guía bilingüe para el equipo docente de secundaria: qué medidas de nivel III y IV prevé la Orden 20/2019 de la Comunitat Valenciana, quién las decide y cómo se aplican en el aula, paso a paso.",
};

const CONTENIDOR = "medidas-inclusion";

export default function MedidasInclusion() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <div id={CONTENIDOR} data-idioma="ca" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: scriptIdioma(CONTENIDOR) }} />
        <div className="sem-solo-web mb-4 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { title: "Adaptaciones PT", path: "/adaptaciones-pt/" },
              { title: "Medidas de nivel III y IV", path: "/adaptaciones-pt/medidas-inclusion/" },
            ]}
          />
          <SelectorIdioma objectiu={CONTENIDOR} titols={TITOLS} />
        </div>
        <Guia l="ca" />
        <Guia l="es" />
      </div>
    </div>
  );
}
