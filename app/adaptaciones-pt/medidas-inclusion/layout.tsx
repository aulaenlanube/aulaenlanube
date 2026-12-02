import { Fredoka, Nunito } from "next/font/google";
import Animaciones from "@/app/programacion-ia/_video/Animaciones";
import ModoVideo from "@/app/programacion-ia/_video/ModoVideo";
import "./_estilo/estilo.css";

// Medidas de nivel III y IV: página para el equipo docente que también se graba
// en vídeo. Tiene su propio mundo visual, el de los personajes del estudio de
// shorts (estilo «divulgación animada»): ver _estilo/estilo.css. Con `?video`
// no queda nada fijo encima y las figuras [data-anim] se animan al entrar en
// pantalla (docs/paginas-para-video.md).

const titulo = Fredoka({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--da-titulo", display: "swap" });
const texto = Nunito({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800", "900"], variable: "--da-texto", display: "swap" });

export default function MedidasLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${titulo.variable} ${texto.variable} da-mundo`}>
      <ModoVideo />
      <Animaciones />
      {children}
    </div>
  );
}
