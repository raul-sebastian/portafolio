import type { Perfil } from "./tipos";

export const perfil: Perfil = {
  nombre: "Raúl García",
  rol: "Desarrollador Full-Stack enfocado en Backend",
  disponibilidad: "Disponible para puestos Junior",
  resumen:
    "Construyo aplicaciones web con Next.js, Prisma y PostgreSQL. Mi proyecto principal es un sistema web de expediente clínico con autenticación y control de acceso por rol y por área. Aquí puedes explorar cómo está hecho.",
  busco: "Puesto Junior, Full-Stack o Backend",
  stackPrincipal: "Next.js · TypeScript · Prisma · PostgreSQL",
  formacion: "Ingeniería en Computación, Centro Universitario UAEM Tianguistenco. Titulación esperada: 2027",
  ubicacion: "Estado de México · Remoto (preferente) o presencial · Abierto a reubicación",
  // Dirección pública actual (Cloudflare Pages). Cámbiala cuando conectes tu dominio.
  sitio: "https://raul-garcia-dev.pages.dev",
  contacto: {
    // Cámbialo por hola@raulgarcia.dev cuando tengas el dominio.
    correo: "raul.sebastian.dev@gmail.com",
    github: "https://github.com/raul-sebastian",
    // Quita las barras cuando tengas la URL de tu LinkedIn:
    // linkedin: "https://www.linkedin.com/in/...",
    // Fuente editable en cv/cv-es.html (versión pública: sin teléfono ni nombre de la clínica).
    cv: "/cv/raul-garcia-cv-es.pdf",
  },
};
