// npm run revisar → lista lo que falta antes de poder publicar.
import { habilidades } from "../src/content/habilidades";
import { legal } from "../src/content/legal";
import { perfil } from "../src/content/perfil";
import { proyectos } from "../src/content/proyectos";
import { servicios } from "../src/content/servicios";
import { sobreMi } from "../src/content/sobre-mi";
import { tienda } from "../src/content/tienda";
import { validarContenido } from "../src/content/validar";

const { errores, pendientes, borradores } = validarContenido({ perfil, proyectos, habilidades, servicios, sobreMi, tienda, legal });

if (errores.length > 0) {
  console.log(`\nErrores (${errores.length}):`);
  for (const e of errores) console.log(`  ✗ ${e}`);
}

if (pendientes.length > 0) {
  console.log(`\nPendientes (${pendientes.length}):`);
  for (const p of pendientes) console.log(`  · ${p.ruta}\n      ${p.nota}`);
}

// Informativo: los borradores no se publican, así que no impiden el build.
if (borradores.length > 0) {
  console.log(`\nBorradores de la tienda, aún sin publicar (${borradores.length}):`);
  for (const p of borradores) console.log(`  ○ ${p.ruta}\n      ${p.nota}`);
}

if (errores.length === 0 && pendientes.length === 0) {
  console.log("\nTodo listo para publicar: npm run build");
} else {
  console.log("");
  process.exit(1);
}
