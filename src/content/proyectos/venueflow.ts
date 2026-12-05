import type { Proyecto } from "../tipos";

export const venueFlow: Proyecto = {
  slug: "venueflow",
  nombre: "VenueFlow",
  estado: "terminado",
  resumen:
    "Prototipo web universitario para reservar espacios, organizar eventos y registrar la asistencia con códigos QR.",
  periodo: "2026 · proyecto universitario",
  rol: "Desarrollo individual: interfaz, lógica de negocio y modelo de datos",
  stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
  caso: {
    problema:
      "Al reservar una sala hay que saber si está libre y si tiene espacio para el grupo. En un evento también hay que controlar el cupo y distinguir a las personas registradas de las que ya llegaron.",
    responsabilidad:
      "Construí un catálogo de espacios, el flujo de reservaciones, el registro de asistentes y el check-in. Agregué un recomendador que filtra por capacidad, presupuesto y disponibilidad, sin depender de un servicio de IA.",
    arquitectura: [
      {
        id: "reservaciones",
        etiqueta: "Disponibilidad de espacios",
        tecnologia: "Next.js · Prisma",
        responsabilidad: "Valida las fechas, la capacidad del espacio y los traslapes con reservas activas.",
        decision:
          "La validación se hace en el servidor. Una reserva que termina justo cuando empieza otra no cuenta como traslape.",
        evidencia: [
          {
            tipo: "arbol",
            titulo: "Flujo de reservación",
            lineas: [
              "Elegir espacio, horario y número de personas",
              "→ Comprobar fechas, capacidad y reservas activas",
              "→ Si pasa la validación, guardar la reserva",
            ],
          },
        ],
      },
      {
        id: "asistencia",
        etiqueta: "Registro y check-in",
        tecnologia: "PostgreSQL · QR",
        responsabilidad: "Relaciona cada asistente con su evento y registra la llegada mediante un enlace individual.",
        decision:
          "El QR representa un enlace de check-in. El estado de asistencia se guarda en PostgreSQL, separado del registro al evento.",
        evidencia: [
          {
            tipo: "arbol",
            titulo: "Flujo de asistencia",
            lineas: [
              "Evento → registro de asistente",
              "Registro → enlace individual representado como QR",
              "Check-in → guardar estado y hora de llegada",
            ],
          },
        ],
      },
    ],
    retos: [
      {
        titulo: "Distinguir horarios contiguos de horarios traslapados",
        detalle:
          "La validación compara el inicio y el fin de cada reserva. Dos turnos que se tocan en el límite se pueden usar sin dejar un hueco artificial.",
      },
    ],
    pruebas:
      "Un checklist de pruebas manuales en el repositorio cubre crear una reserva, intentar otra en un horario traslapado y registrar la llegada de un asistente con su enlace de check-in. Todavía no tiene pruebas automatizadas.",
    aprendizajes: [
      "Separar el registro de la llegada permite saber quién tiene un lugar reservado y quién ya asistió.",
    ],
  },
};
