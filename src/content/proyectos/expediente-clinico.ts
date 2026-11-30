import { pendiente } from "../pendiente";
import type { Proyecto } from "../tipos";

// Proyecto principal. Todo es anónimo: sin nombre de la clínica, logos ni datos reales.
// Las evidencias deben venir de tu código real, revisadas y con datos ficticios.
export const expedienteClinico: Proyecto = {
  slug: "expediente-clinico",
  nombre: "Expediente clínico electrónico para una clínica privada",
  estado: "en-desarrollo",
  destacado: true,
  resumen:
    "Aplicación web para gestionar expedientes clínicos compartidos entre varias especialidades, con autenticación, control de acceso por roles y persistencia relacional. Todo lo que se muestra aquí usa datos ficticios.",
  periodo: pendiente("Mes y año de inicio, p. ej. «Agosto 2026 – actualidad»"),
  rol: pendiente("Tu rol real, p. ej. «Desarrollador único: análisis con el personal médico, diseño, desarrollo y pruebas»"),
  stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
  caso: {
    problema: pendiente(
      "¿Cómo se llevaban los expedientes antes y qué fallaba? ¿Qué necesitaban las especialidades que hoy resuelve el sistema?",
    ),
    responsabilidad: pendiente(
      "Qué hiciste tú: entrevistas con doctores, modelado, desarrollo, despliegue. Sé preciso, sin exagerar.",
    ),
    arquitectura: [
      {
        id: "interfaz",
        etiqueta: "Interfaz y rutas",
        tecnologia: "Next.js",
        responsabilidad: pendiente("Qué pantallas hay (recepción, pacientes, notas…) y cómo se organizan las rutas"),
        decision: pendiente("¿Qué se renderiza en el servidor y por qué?"),
        evidencia: [pendiente("Árbol de la carpeta app/ con los nombres reales de tus rutas")],
      },
      {
        id: "autenticacion",
        etiqueta: "Autenticación",
        tecnologia: "Sesión",
        responsabilidad: "Identifica al personal antes de mostrar cualquier pantalla clínica.",
        decision: pendiente("¿Cómo guardas la sesión (cookie, token, librería) y por qué elegiste eso?"),
        alternativas: pendiente("¿Qué otra opción consideraste y por qué la descartaste? Borra este campo si no hubo alternativa."),
        evidencia: [pendiente("Extracto del código que protege las rutas, sin secretos")],
      },
      {
        id: "autorizacion",
        etiqueta: "Control de acceso",
        tecnologia: "Roles y áreas",
        responsabilidad: "Decide qué puede ver y modificar cada persona según su rol y su área clínica.",
        decision: pendiente("¿Dónde vive la regla de permisos y cómo evitas que una pantalla se la salte?"),
        evidencia: [pendiente("La función o tabla de permisos, y una prueba que la compruebe")],
      },
      {
        id: "datos",
        etiqueta: "Acceso a datos",
        tecnologia: "Prisma",
        responsabilidad: "Todas las lecturas y escrituras a la base de datos pasan por Prisma.",
        decision: pendiente("¿Por qué Prisma y no SQL escrito a mano u otro ORM?"),
        evidencia: [pendiente("Lista real de prisma/migrations/")],
      },
      {
        id: "base-de-datos",
        etiqueta: "Modelo relacional",
        tecnologia: "PostgreSQL",
        responsabilidad: "Guarda pacientes, personal, áreas clínicas y expedientes, con sus relaciones.",
        decision: pendiente("¿Cómo modelaste el expediente compartido entre especialidades?"),
        evidencia: [pendiente("Extracto de prisma/schema.prisma con 2 o 3 modelos clave")],
      },
    ],
    retos: pendiente("Dos o tres problemas reales que resolviste: qué pasaba, qué intentaste y qué funcionó"),
    pruebas: pendiente("Cómo compruebas que funciona: pruebas automáticas, revisión de PR, pruebas con el personal"),
    aprendizajes: pendiente("Dos o tres cosas que harías distinto o que aprendiste"),
  },
};
