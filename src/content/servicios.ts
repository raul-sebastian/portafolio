import type { Servicios } from "./tipos";

// Página /servicios/: lo que ofrezco como freelance. Aquí cambias precios, condiciones y preguntas;
// el diseño está en src/app/[lang]/servicios/page.tsx.
// Precios en pesos mexicanos, como referencia: el precio final va por escrito en cada propuesta.
export const servicios: Servicios = {
  titulo: "Software hecho a la medida de tu negocio.",
  bajada: "Desde la página donde te encuentran tus clientes hasta el sistema con el que operas. Trabajas directo conmigo: quien diseña y programa.",
  resumen: [
    { etiqueta: "Primera llamada", valor: "Gratis, hasta 30 minutos" },
    { etiqueta: "Respuesta", valor: "En 1 a 2 días hábiles" },
    { etiqueta: "Garantía", valor: "30 días para corregir defectos" },
    { etiqueta: "Código y accesos", valor: "A tu nombre" },
  ],
  lineas: [
    {
      id: "presencia-digital",
      nombre: "Presencia digital",
      frase: "Que tus clientes te encuentren y sepan cómo contactarte.",
      para: "Panaderías, restaurantes, consultorios, comercios, profesionistas y marcas personales.",
      ejemplos: ["Landing pages", "Catálogos", "Portafolios", "Sitios para empresas"],
      desde: 4000,
    },
    {
      id: "sistemas-personalizados",
      nombre: "Sistemas personalizados",
      frase: "Deja el papel, el Excel y los mensajes sueltos: un sistema hecho para cómo trabajas.",
      para: "Clínicas, cibercafés, comercios, escuelas y organizaciones.",
      ejemplos: ["Inventarios", "Citas y reservas", "Expedientes", "Administración", "Automatización"],
      desde: 25000,
      prueba: "expediente-clinico",
    },
    {
      id: "productos-digitales",
      nombre: "Productos digitales",
      frase: "Convierte una idea en una primera versión que tus usuarios ya pueden probar.",
      para: "Emprendedores, startups y empresas que quieren lanzar algo nuevo.",
      ejemplos: ["MVP", "SaaS", "Integraciones de IA", "APIs"],
      desde: 40000,
    },
  ],
  notaPrecios:
    "Precios de referencia en pesos mexicanos. El precio final depende del alcance y te lo doy por escrito en la propuesta, antes de empezar.",
  fundadores: {
    descuento: 10,
    clientes: 5,
    detalle: "Para mis primeros cinco clientes, en el desarrollo del proyecto, si me autorizas por escrito a mostrarlo en mi portafolio (sin datos sensibles).",
    condiciones: "No es acumulable con otras promociones. No aplica a mantenimiento, hosting, dominio ni servicios de terceros.",
  },
  proceso: [
    {
      titulo: "Entiendo",
      detalle: "Me cuentas qué necesitas en una llamada gratis de hasta 30 minutos. Si el sistema es complejo, primero hacemos un análisis de requerimientos, con costo, para no cotizar a ciegas.",
    },
    {
      titulo: "Propongo",
      detalle: "Te envío por escrito qué incluye, qué no, el precio, las fechas y la forma de pago. La propuesta vale 15 días.",
    },
    {
      titulo: "Construyo",
      detalle: "Empiezo con el anticipo. Cada semana ves los avances en un enlace funcionando, no en capturas.",
    },
    {
      titulo: "Entrego",
      detalle: "Pruebas, capacitación, código y accesos a tu nombre. Incluye 30 días para corregir cualquier defecto sin costo.",
    },
  ],
  mantenimiento: {
    desde: 599,
    titulo: "Tu software, cuidado después de la entrega.",
    detalle: "El mantenimiento es opcional y se cotiza según el proyecto: no cuesta lo mismo cuidar una página que un sistema con datos de pacientes.",
    incluye: [
      "Actualizaciones de seguridad y de dependencias",
      "Revisión de que todo siga funcionando",
      "Respaldos, cuando el proyecto los necesita",
      "Cambios menores, dentro de las horas acordadas",
      "Respuesta en 1 a 2 días hábiles",
    ],
    modalidades: "Puedes contratarlo por mes, por 6 o por 12 meses. Pagando el año completo tienes 10 % de descuento.",
  },
  preguntas: [
    {
      pregunta: "¿Cuánto tarda un proyecto?",
      respuesta: "Como referencia: un sitio, de 1 a 3 semanas; un sistema, de 4 a 10 semanas; un producto nuevo, de 6 a 12 semanas. La propuesta trae las fechas exactas de tu proyecto.",
    },
    {
      pregunta: "¿Cómo son los pagos?",
      respuesta: "En sitios, 50 % para empezar y 50 % al entregar. En sistemas y productos, 40 % para empezar, 30 % en un avance acordado y 30 % al entregar.",
    },
    {
      pregunta: "¿De quién es el código?",
      respuesta: "Tuyo. Al liquidar te entrego el código y todos los accesos. El dominio y el hosting están a tu nombre desde el inicio, así nunca dependes de mí para seguir funcionando.",
    },
    {
      pregunta: "¿Qué pasa si quiero cambios?",
      respuesta: "La propuesta incluye dos rondas de ajustes al diseño. Las funciones nuevas que no estaban en lo acordado se cotizan aparte, antes de hacerlas.",
    },
    {
      pregunta: "¿Qué no incluye el precio?",
      respuesta: "El dominio, el hosting y el consumo de servicios externos (por ejemplo, de inteligencia artificial o de envío de mensajes). Los pagas tú directamente y quedan a tu nombre.",
    },
    {
      pregunta: "¿Trabajas con datos sensibles?",
      respuesta: "Sí. Mi proyecto principal es un expediente clínico, con permisos por rol y registro de cada cambio. En proyectos con datos médicos o financieros acordamos por escrito los requisitos de seguridad y privacidad antes de empezar.",
    },
    {
      pregunta: "¿Cuántos proyectos atiendes a la vez?",
      respuesta: "Uno o dos, según su tamaño. Prefiero tomar menos y cumplir las fechas.",
    },
  ],
  contacto: {
    titulo: "Cuéntame tu proyecto.",
    detalle: "Escríbeme y te respondo en 1 a 2 días hábiles con preguntas o con una fecha para la llamada. Para ayudarte mejor, cuéntame:",
    guia: ["A qué se dedica tu negocio", "Qué problema quieres resolver", "Para cuándo lo necesitas", "Un presupuesto aproximado, si ya lo tienes"],
  },
};
