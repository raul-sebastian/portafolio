// Modelo de contenido del portafolio.
// Regla del sitio: toda afirmación técnica apunta a su evidencia.

/** Marca un dato que todavía falta. En desarrollo se ve en ámbar; `npm run build` falla mientras exista. */
export interface Pendiente {
  readonly __pendiente: true;
  readonly nota: string;
}

/** Texto en español (string) o en ambos idiomas. */
export type Texto = string | { es: string; en: string } | Pendiente;

export type Estado = "en-desarrollo" | "en-linea" | "en-pausa" | "demo" | "terminado";

export type Evidencia =
  | {
      tipo: "codigo";
      titulo: Texto;
      /** Ruta de origen, p. ej. "prisma/schema.prisma (extracto)". */
      fuente?: string;
      codigo: string;
    }
  | { tipo: "arbol"; titulo: Texto; lineas: string[] }
  | { tipo: "enlace"; titulo: Texto; href: string }
  | Pendiente;

export interface Componente {
  /** Identificador en minúsculas y guiones; se usa en los enlaces de habilidades. */
  id: string;
  etiqueta: Texto;
  tecnologia: string;
  responsabilidad: Texto;
  decision: Texto;
  alternativas?: Texto;
  evidencia: Evidencia[];
}

export interface Reto {
  titulo: Texto;
  detalle: Texto;
}

export interface CasoDeEstudio {
  problema: Texto;
  responsabilidad: Texto;
  arquitectura: Componente[];
  retos: Reto[] | Pendiente;
  pruebas: Texto;
  aprendizajes: Texto[] | Pendiente;
}

export interface Enlace {
  etiqueta: Texto;
  href: string;
}

export interface Proyecto {
  /** Parte de la URL: /es/proyectos/<slug>/ */
  slug: string;
  nombre: Texto;
  /** Si aún no se sabe, márcalo con pendiente(): no se publica un estado inventado. */
  estado: Estado | Pendiente;
  /** Exactamente un proyecto debe ser el destacado. */
  destacado?: boolean;
  resumen: Texto;
  periodo: Texto;
  rol: Texto;
  stack: string[] | Pendiente;
  enlaces?: Enlace[];
  /** Sin caso de estudio, el proyecto aparece como tarjeta sin página propia. */
  caso?: CasoDeEstudio;
}

export interface Habilidad {
  nombre: string;
  contexto: Texto;
  enlaceTexto: Texto;
  /** Debe apuntar a un componente real; si no existe, el build falla. */
  referencia: { proyecto: string; componente: string };
}

export interface Perfil {
  nombre: string;
  rol: Texto;
  disponibilidad: Texto;
  resumen: Texto;
  busco: Texto;
  stackPrincipal: string;
  formacion: Texto;
  ubicacion: Texto;
  /** URL pública definitiva; se usa en el sitemap y en las etiquetas para buscadores. */
  sitio: string;
  contacto: {
    correo: string | Pendiente;
    github: string | Pendiente;
    linkedin?: string | Pendiente;
    /** Ruta dentro de public/, p. ej. "/cv/raul-garcia-cv-es.pdf". El build comprueba que exista. */
    cv: string | Pendiente;
  };
}
