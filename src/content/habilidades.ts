import type { GrupoHabilidades } from "./tipos";

// Solo entra una tecnología si apunta a un proyecto real donde se usó.
// Con `componente`, el enlace abre esa parte del caso de estudio.
// Si un proyecto o componente no existe, `npm run build` falla.
export const habilidades: GrupoHabilidades[] = [
  {
    titulo: "Backend y datos",
    habilidades: [
      {
        nombre: "PostgreSQL",
        usos: [
          { proyecto: "expediente-clinico", componente: "base-de-datos" },
          { proyecto: "venueflow", componente: "asistencia" },
        ],
      },
      {
        nombre: "Prisma",
        usos: [
          { proyecto: "expediente-clinico", componente: "datos" },
          { proyecto: "venueflow", componente: "reservaciones" },
        ],
      },
      {
        nombre: "Server Actions",
        usos: [{ proyecto: "expediente-clinico", componente: "interfaz" }],
      },
    ],
  },
  {
    titulo: "Seguridad",
    habilidades: [
      {
        nombre: "Autenticación",
        usos: [{ proyecto: "expediente-clinico", componente: "autenticacion" }],
      },
      {
        nombre: "Permisos por rol y área",
        usos: [{ proyecto: "expediente-clinico", componente: "autorizacion" }],
      },
      {
        nombre: "Bitácoras de auditoría",
        usos: [{ proyecto: "expediente-clinico", componente: "base-de-datos" }],
      },
    ],
  },
  {
    titulo: "Frontend",
    habilidades: [
      {
        nombre: "Next.js",
        usos: [
          { proyecto: "expediente-clinico", componente: "interfaz" },
          { proyecto: "venueflow" },
          { proyecto: "atomiccurious" },
        ],
      },
      {
        nombre: "TypeScript",
        usos: [{ proyecto: "expediente-clinico" }, { proyecto: "venueflow" }, { proyecto: "atomiccurious" }],
      },
      {
        nombre: "Tailwind CSS",
        usos: [{ proyecto: "expediente-clinico" }, { proyecto: "venueflow" }, { proyecto: "atomiccurious" }],
      },
    ],
  },
  {
    titulo: "Servicios y herramientas",
    habilidades: [
      {
        nombre: "GitHub Actions",
        usos: [{ proyecto: "expediente-clinico" }],
      },
      {
        nombre: "Stripe",
        usos: [{ proyecto: "atomiccurious" }],
      },
      {
        nombre: "Supabase",
        usos: [{ proyecto: "atomiccurious" }],
      },
      {
        nombre: "Resend",
        usos: [{ proyecto: "atomiccurious" }],
      },
    ],
  },
];
