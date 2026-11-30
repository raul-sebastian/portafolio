// PLANTILLA para un proyecto nuevo. No se publica.
// 1. Copia este archivo: cp src/content/proyectos/_plantilla.ts src/content/proyectos/mi-proyecto.ts
// 2. Cambia el nombre de la constante y rellena los campos.
// 3. Agrégalo a la lista en src/content/proyectos/index.ts.
// 4. Corre `npm run revisar` para ver qué falta.
// Si no tiene caso de estudio, borra `caso` y aparecerá solo como tarjeta.

import { pendiente } from "../pendiente";
import type { Proyecto } from "../tipos";

export const plantilla: Proyecto = {
  slug: "mi-proyecto",
  nombre: "Nombre del proyecto",
  estado: "en-desarrollo",
  resumen: pendiente("Una o dos frases: qué es y para quién"),
  periodo: pendiente("Mes y año"),
  rol: pendiente("Qué hiciste tú"),
  stack: ["Tecnología 1", "Tecnología 2"],
  enlaces: [
    // { etiqueta: "Ver demo", href: "https://..." },
    // { etiqueta: "Ver repositorio", href: "https://github.com/..." },
  ],
  caso: {
    problema: pendiente("Qué problema resuelve"),
    responsabilidad: pendiente("De qué fuiste responsable"),
    arquitectura: [
      {
        id: "componente",
        etiqueta: "Nombre del componente",
        tecnologia: "Tecnología",
        responsabilidad: pendiente("Qué hace"),
        decision: pendiente("Por qué lo construiste así"),
        evidencia: [
          // { tipo: "codigo", titulo: "Extracto", fuente: "ruta/archivo.ts", codigo: `...` },
          // { tipo: "arbol", titulo: "Estructura", lineas: ["src/", "  app/"] },
          // { tipo: "enlace", titulo: "Ver en GitHub", href: "https://github.com/..." },
          pendiente("Evidencia real"),
        ],
      },
    ],
    retos: [{ titulo: "Reto", detalle: pendiente("Qué pasó y cómo lo resolviste") }],
    pruebas: pendiente("Cómo lo compruebas"),
    aprendizajes: [pendiente("Qué aprendiste")],
  },
};
