// Crea la entrega de la demo de la startup (presencial, 14-12-2026). Idempotente:
// si ya existe una con el mismo título, no la toca.
//   node tools/campus/crear-entrega-demo.mjs [--local]
import { ahora, conectar, destino } from "./_bd.mjs";

const TITULO = "Entrega 4 · Startup: demo de la versión 0.1 (repo del equipo)";
const INSTRUCCIONES = `La versión 0.1 de vuestra startup, la que enseñáis en la demo. Se corrige lo que haya en la rama main del repositorio.

ES UNA ENTREGA POR EQUIPOS
· Basta con que la entregue UNA persona: queda guardada para todos y cualquiera puede actualizarla mientras siga abierta.
· Entregad el repositorio del equipo y, si la 0.1 está publicada, su URL. Si es un videojuego, la URL es donde se descarga o se juega (si la tenéis).
· El repositorio puede ser privado: entonces, ANTES de entregar, invitad a la cuenta aulaenlanube (en el repo: Settings → Collaborators and teams → Add people, rol Read).
· En «Tu rol y tu aportación», cada uno puede poner su issue y su PR, con su número. Ayuda a corregir tu parte.

MÍNIMOS (si falla uno, la entrega queda sin evaluar)
· El profesor puede ver el repositorio.
· El equipo enseña la demo en vivo.
· docs/demo.md, con el recorrido y la tabla de lo hecho, lo simulado y lo pendiente, y un README que dice cómo se arranca.
· Al menos un PR tuyo, abierto con tu cuenta y fusionado en main desde el 30 de noviembre.

CÓMO SE CALCULA LA NOTA DEL EQUIPO
· 80 %: la rúbrica de la demo (está aquí abajo; los videojuegos, con su variante).
· 10 %: lo que os valora la clase. Cada persona valora a los demás equipos, nunca al suyo, en la pestaña «Valorar equipos».
· 10 %: lo que os valora el profesor, con esa misma rúbrica de la clase.
Después, el equipo se reparte la nota como crea más justo, también en «Valorar equipos».

Las rúbricas: https://aulaenlanube.com/programacion-ia/proyecto-final-grupo/rubricas/`;

const db = await conectar();
try {
  const [[ya]] = await db.query("SELECT id FROM app_campus_entregas WHERE curso = 'presencial' AND titulo = ?", [TITULO]);
  if (ya) console.log(`Ya existe (id ${ya.id}) en la ${destino()}: no se toca.`);
  else {
    const [r] = await db.query(
      `INSERT INTO app_campus_entregas (curso, proyecto, sesion, titulo, instrucciones, tipo, rubrica, fecha_limite, abierta, visible, en_equipo, orden, created_at)
       VALUES ('presencial', 'startup', 's05', ?, ?, 'github', 'startup-demo', NULL, 1, 1, 1, 40, ?)`,
      [TITULO, INSTRUCCIONES, ahora()],
    );
    console.log(`✓ Entrega creada (id ${r.insertId}) en la ${destino()}`);
  }
} finally {
  await db.end();
}
