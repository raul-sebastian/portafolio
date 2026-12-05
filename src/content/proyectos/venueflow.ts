import type { Proyecto } from "../tipos";

export const venueFlow: Proyecto = {
  slug: "venueflow",
  nombre: "VenueFlow",
  estado: "terminado",
  resumen:
    "Sistema web de reservación de espacios y gestión de eventos: valida que las reservas no se traslapen, controla el cupo y registra la asistencia con códigos QR.",
  periodo: "2026 · proyecto universitario",
  rol: "Proyecto individual",
  stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
  // Cuando el repositorio sea público, agrega su enlace:
  // enlaces: [{ etiqueta: "Ver repositorio", href: "https://github.com/..." }],
};
