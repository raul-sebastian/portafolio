import type { Proyecto } from "../tipos";

export const atomicCurious: Proyecto = {
  slug: "atomiccurious",
  nombre: "AtomicCurious",
  // Cambia a "en-pausa" o "en-desarrollo" según su estado real.
  estado: "en-linea",
  resumen:
    "Sitio bilingüe de divulgación científica con artículos, cuestionarios interactivos, newsletter y donaciones por Stripe. Lo diseñé, desarrollé y publiqué por mi cuenta.",
  periodo: "2025 – 2026 · publicado en 2026",
  rol: "Proyecto personal",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Resend", "Stripe"],
  enlaces: [{ etiqueta: "Visitar atomiccurious.com", href: "https://atomiccurious.com" }],
};
