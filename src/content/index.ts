import { habilidades } from "./habilidades";
import { legal } from "./legal";
import { perfil } from "./perfil";
import { proyectos } from "./proyectos";
import { servicios } from "./servicios";
import { sobreMi } from "./sobre-mi";
import { tienda } from "./tienda";
import { validarContenido } from "./validar";

// Se valida al cargar: si algo está mal, `next dev` muestra el error y `next build` se detiene.
const { errores, pendientes } = validarContenido({ perfil, proyectos, habilidades, servicios, sobreMi, tienda, legal });

if (errores.length > 0) {
  throw new Error(`Contenido con errores:\n- ${errores.join("\n- ")}`);
}

const esProduccion = process.env.NODE_ENV === "production";
const permitirPendientes = process.env.PERMITIR_PENDIENTES === "1";

if (esProduccion && !permitirPendientes && pendientes.length > 0) {
  throw new Error(
    `No se publica con datos pendientes (${pendientes.length}). Corre «npm run revisar» para ver la lista.\n` +
      pendientes.map((p) => `- ${p.ruta}: ${p.nota}`).join("\n"),
  );
}

export { habilidades, legal, perfil, proyectos, servicios, sobreMi, tienda };
export const proyectoDestacado = proyectos.find((p) => p.destacado)!;
export const otrosProyectos = proyectos.filter((p) => !p.destacado);
export const proyectosConCaso = proyectos.filter((p) => p.caso);

// Los borradores solo se ven en `npm run dev`. Con al menos un producto visible, la tienda
// aparece en el menú, el sitemap y los datos para buscadores; sin ninguno, queda oculta.
export const productosVisibles = tienda.productos.filter((p) => p.estado === "disponible" || !esProduccion);
export const hayTienda = productosVisibles.length > 0;
