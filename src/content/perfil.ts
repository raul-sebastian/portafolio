import { pendiente } from "./pendiente";
import type { Perfil } from "./tipos";

export const perfil: Perfil = {
  nombre: "Raúl García",
  rol: "Desarrollador Full-Stack enfocado en Backend",
  disponibilidad: "Disponible para puestos Junior",
  resumen:
    "Construyo aplicaciones web con Next.js, Prisma y PostgreSQL. Mi proyecto principal es un expediente clínico electrónico con autenticación y control de acceso por roles. Aquí puedes explorar cómo está hecho.",
  busco: "Puesto Junior, Full-Stack o Backend",
  stackPrincipal: "Next.js · TypeScript · Prisma · PostgreSQL",
  formacion: pendiente("Ingeniería en Computación (en curso) y nombre de tu universidad"),
  ubicacion: pendiente("Ciudad, estado y modalidad: remoto, híbrido o presencial"),
  // Cámbialo si compras otro dominio.
  sitio: "https://raulgarcia.dev",
  contacto: {
    correo: pendiente("Correo profesional, p. ej. hola@raulgarcia.dev"),
    github: pendiente("URL de tu perfil de GitHub, ya con los repositorios que quieras mostrar"),
    linkedin: pendiente("URL de tu LinkedIn, o borra esta línea si aún no está listo"),
    cv: pendiente("Coloca tu CV en public/cv/ y escribe aquí su ruta, p. ej. /cv/raul-garcia-cv-es.pdf"),
  },
};
