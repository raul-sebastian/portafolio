import type { Perfil } from "./tipos";

export const perfil: Perfil = {
  nombre: "Raúl Sebastián",
  rol: "Desarrollador Full-Stack enfocado en Backend",
  disponibilidad: "Disponible para puestos Junior",
  lema: { linea1: "Construyo lo que no se ve.", linea2: "Y lo explico." },
  presentacion: "Soy Raúl Sebastián, desarrollador full-stack enfocado en backend.",
  bajada: "Diseño y desarrollo aplicaciones web completas: desde la pantalla que usas hasta los datos que la sostienen.",
  resumen:
    "Debajo de cada pantalla hay sesiones, permisos y datos: eso es lo que diseño. Mi proyecto principal es un sistema web de expediente clínico; entra y te muestro cómo está hecho.",
  busco: "Puesto Junior, Full-Stack o Backend",
  stackPrincipal: "Next.js · TypeScript · Prisma · PostgreSQL",
  formacion: "Ingeniería en Computación, Centro Universitario UAEM Tianguistenco. Titulación esperada: 2027",
  ubicacion: "Estado de México · Remoto (preferente) o presencial · Abierto a reubicación",
  // Provisional hasta elegir el nombre de la marca.
  marca: { monograma: "rs" },
  // Dirección pública actual (Cloudflare Pages). Cámbiala cuando conectes tu dominio.
  sitio: "https://raul-garcia-dev.pages.dev",
  codigoSitio: "https://github.com/raul-sebastian/portafolio",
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
