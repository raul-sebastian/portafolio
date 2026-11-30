import type { Habilidad } from "./tipos";

// Solo entra una tecnología si apunta a un componente real de un proyecto.
// Si la referencia no existe, `npm run build` falla.
export const habilidades: Habilidad[] = [
  {
    nombre: "PostgreSQL",
    contexto: "Modelado relacional del expediente y de las áreas clínicas",
    enlaceTexto: "Ver el modelo de datos",
    referencia: { proyecto: "expediente-clinico", componente: "base-de-datos" },
  },
  {
    nombre: "Prisma",
    contexto: "Acceso a datos y migraciones",
    enlaceTexto: "Ver el acceso a datos",
    referencia: { proyecto: "expediente-clinico", componente: "datos" },
  },
  {
    nombre: "Next.js",
    contexto: "Rutas y pantallas del sistema",
    enlaceTexto: "Ver la estructura de rutas",
    referencia: { proyecto: "expediente-clinico", componente: "interfaz" },
  },
  {
    nombre: "Autenticación",
    contexto: "Sesiones del personal y protección de rutas",
    enlaceTexto: "Ver la autenticación",
    referencia: { proyecto: "expediente-clinico", componente: "autenticacion" },
  },
  {
    nombre: "Autorización",
    contexto: "Restricciones de acceso por rol y por área",
    enlaceTexto: "Ver las reglas de acceso",
    referencia: { proyecto: "expediente-clinico", componente: "autorizacion" },
  },
];
