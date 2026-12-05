import type { Idioma } from "./config";

// Textos fijos de la interfaz. El contenido (proyectos, perfil) vive en src/content.
const es = {
  nav: {
    proyecto: "Proyecto",
    habilidades: "Habilidades",
    otros: "Otros proyectos",
    contacto: "Contacto",
    principal: "Secciones",
  },
  inicio: {
    explorar: "Explorar el proyecto principal",
    descargarCv: "Descargar CV",
    busco: "Busco",
    stack: "Stack principal",
    formacion: "Formación",
    ubicacion: "Ubicación y modalidad",
  },
  proyecto: {
    principal: "Proyecto principal",
    verCaso: "Ver el caso de estudio completo",
    volver: "Volver al inicio",
    periodo: "Periodo",
    rol: "Mi rol",
    stack: "Tecnologías",
    problema: "El problema",
    responsabilidad: "De qué fui responsable",
    arquitectura: "Arquitectura",
    arquitecturaAyuda: "Elige un componente para ver qué hace, por qué lo construí así y la evidencia.",
    retos: "Retos reales",
    pruebas: "Cómo lo compruebo",
    aprendizajes: "Lo que aprendí",
    responsabilidadComp: "Responsabilidad",
    decision: "Decisión técnica",
    alternativas: "Alternativas que descarté",
    evidencia: "Evidencia",
    deslizar: "Desliza para ver todo →",
    otros: "Otros proyectos",
    abrir: "Abrir",
  },
  habilidades: {
    eyebrow: "Habilidades",
    titulo: "Tecnologías, con el lugar donde las usé",
    ayuda: "Cada fila lleva a la parte del proyecto donde se puede comprobar.",
  },
  contacto: {
    eyebrow: "Contacto",
    correo: "Correo",
    github: "GitHub",
    linkedin: "LinkedIn",
    cv: "CV",
  },
  estado: {
    "en-desarrollo": "En desarrollo",
    "en-linea": "En línea",
    "en-pausa": "En pausa",
    demo: "Demo funcional",
    terminado: "Terminado",
  },
  pendiente: "Pendiente",
  saltar: "Saltar al contenido",
} as const;

type Diccionario = { [K in keyof typeof es]: (typeof es)[K] extends string ? string : { [P in keyof (typeof es)[K]]: string } };

const en: Diccionario = {
  nav: {
    proyecto: "Project",
    habilidades: "Skills",
    otros: "Other projects",
    contacto: "Contact",
    principal: "Sections",
  },
  inicio: {
    explorar: "Explore the main project",
    descargarCv: "Download résumé",
    busco: "Looking for",
    stack: "Main stack",
    formacion: "Education",
    ubicacion: "Location and work mode",
  },
  proyecto: {
    principal: "Main project",
    verCaso: "Read the full case study",
    volver: "Back to home",
    periodo: "Timeline",
    rol: "My role",
    stack: "Technologies",
    problema: "The problem",
    responsabilidad: "What I was responsible for",
    arquitectura: "Architecture",
    arquitecturaAyuda: "Pick a component to see what it does, why I built it this way, and the evidence.",
    retos: "Real challenges",
    pruebas: "How I verify it",
    aprendizajes: "What I learned",
    responsabilidadComp: "Responsibility",
    decision: "Technical decision",
    alternativas: "Alternatives I ruled out",
    evidencia: "Evidence",
    deslizar: "Scroll to see more →",
    otros: "Other projects",
    abrir: "Open",
  },
  habilidades: {
    eyebrow: "Skills",
    titulo: "Technologies, and where I used them",
    ayuda: "Each row links to the part of the project where you can check it.",
  },
  contacto: {
    eyebrow: "Contact",
    correo: "Email",
    github: "GitHub",
    linkedin: "LinkedIn",
    cv: "Résumé",
  },
  estado: {
    "en-desarrollo": "In development",
    "en-linea": "Live",
    "en-pausa": "Paused",
    demo: "Working demo",
    terminado: "Completed",
  },
  pendiente: "Pending",
  saltar: "Skip to content",
};

export function ui(idioma: Idioma) {
  return idioma === "en" ? en : es;
}
