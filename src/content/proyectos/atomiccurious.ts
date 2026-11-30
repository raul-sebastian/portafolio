import { pendiente } from "../pendiente";
import type { Proyecto } from "../tipos";

export const atomicCurious: Proyecto = {
  slug: "atomiccurious",
  nombre: "AtomicCurious",
  // Cambia a "en-pausa" o "en-desarrollo" según su estado real.
  estado: "en-linea",
  resumen: "Sitio de divulgación científica que diseñé, desarrollé y publiqué por mi cuenta.",
  periodo: pendiente("Año en que lo publicaste"),
  rol: "Proyecto personal",
  stack: pendiente("Tecnologías con las que está hecho"),
  enlaces: [{ etiqueta: "Visitar atomiccurious.com", href: "https://atomiccurious.com" }],
};
