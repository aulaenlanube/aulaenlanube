import Animaciones from "@/app/programacion-ia/_video/Animaciones";
import ModoVideo from "@/app/programacion-ia/_video/ModoVideo";

// Medidas de nivel III y IV: página para el equipo docente que también se graba
// en vídeo. Con `?video` no queda nada fijo encima y las figuras [data-anim] se
// animan al entrar en pantalla (docs/paginas-para-video.md).
export default function MedidasLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ModoVideo />
      <Animaciones />
      {children}
    </>
  );
}
