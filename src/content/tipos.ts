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

/** Una cifra verificable del repositorio, p. ej. { valor: "44", etiqueta: "migraciones" }. */
export interface Cifra {
  valor: string;
  etiqueta: Texto;
}

/** Un punto fuerte del proyecto que lleva al componente donde se explica. */
export interface Destacado {
  texto: Texto;
  componente: string;
}

export interface Video {
  /** Ruta dentro de public/ (p. ej. "/video/expediente.mp4") o URL https. El build comprueba las rutas locales. */
  src: string;
  /** Imagen que se ve antes de reproducir (misma regla que src). */
  poster?: string;
  /** Qué muestra el video, en una frase; también es su nombre accesible. */
  titulo: Texto;
  /** Subtítulos en formato WebVTT (misma regla que src). Recomendado: el video sin sonido también se entiende. */
  subtitulos?: string;
}

export interface Enlace {
  etiqueta: Texto;
  href: string;
}

export interface Proyecto {
  /** Parte de la URL: /es/proyectos/<slug>/ */
  slug: string;
  nombre: Texto;
  /** Nombre breve para etiquetas pequeñas (habilidades). Si falta, se usa `nombre`. */
  nombreCorto?: Texto;
  /** Si aún no se sabe, márcalo con pendiente(): no se publica un estado inventado. */
  estado: Estado | Pendiente;
  /** Exactamente un proyecto debe ser el destacado. */
  destacado?: boolean;
  resumen: Texto;
  periodo: Texto;
  rol: Texto;
  stack: string[] | Pendiente;
  enlaces?: Enlace[];
  /** Cifras para la vista previa de la portada (solo el proyecto destacado). */
  cifras?: Cifra[];
  /** Puntos fuertes para la vista previa de la portada; cada uno apunta a un componente. */
  destacados?: Destacado[];
  /** Sin caso de estudio, el proyecto aparece como tarjeta sin página propia. */
  caso?: CasoDeEstudio;
  /** Video demostrativo del caso. Solo aparece si existe: no se publica un espacio vacío. */
  video?: Video;
}

/** Dónde se usó una tecnología. Con `componente`, el enlace abre esa parte del caso de estudio. */
export interface Uso {
  proyecto: string;
  componente?: string;
}

export interface Habilidad {
  nombre: string;
  /** Debe apuntar a proyectos y componentes reales; si no existen, el build falla. */
  usos: Uso[];
}

export interface GrupoHabilidades {
  titulo: Texto;
  habilidades: Habilidad[];
}

export interface Perfil {
  nombre: string;
  rol: Texto;
  disponibilidad: Texto;
  /** Título de la portada en dos tiempos: lo que haces y lo que te distingue. */
  lema: { linea1: Texto; linea2: Texto };
  /** Primera frase bajo el título: quién eres, en una línea. */
  presentacion: Texto;
  /** Frase corta bajo el título de la portada: qué haces, en una o dos líneas. */
  bajada: Texto;
  /** También es la descripción para buscadores. */
  resumen: Texto;
  busco: Texto;
  stackPrincipal: string;
  formacion: Texto;
  ubicacion: Texto;
  /** URL pública definitiva; se usa en el sitemap y en las etiquetas para buscadores. */
  sitio: string;
  /** Repositorio público con el código de este sitio; se enlaza en el pie de página. */
  codigoSitio?: string;
  contacto: {
    correo: string | Pendiente;
    github: string | Pendiente;
    linkedin?: string | Pendiente;
    /** Ruta dentro de public/, p. ej. "/cv/raul-garcia-cv-es.pdf". El build comprueba que exista. */
    cv: string | Pendiente;
  };
}

/** Una línea de servicio de la página /servicios/. */
export interface LineaServicio {
  /** Minúsculas y guiones; también es el ancla (#servicio-<id>). */
  id: string;
  nombre: Texto;
  /** Lo que gana el cliente, en una frase. */
  frase: Texto;
  /** Para quién es. */
  para: Texto;
  ejemplos: Texto[];
  /** Precio de referencia en pesos mexicanos («desde»). */
  desde: number;
  /** Proyecto real que sirve de prueba (slug de un proyecto con caso de estudio). */
  prueba?: string;
}

export interface PasoServicio {
  titulo: Texto;
  detalle: Texto;
}

export interface PreguntaServicio {
  pregunta: Texto;
  respuesta: Texto;
}

/** Contenido comercial de la página /servicios/: precios, condiciones y preguntas. */
export interface Servicios {
  titulo: Texto;
  bajada: Texto;
  /** Franja de confianza bajo el título: lo que el cliente quiere saber antes de escribir. */
  resumen: { etiqueta: Texto; valor: Texto }[];
  lineas: LineaServicio[];
  /** Aclaración bajo los precios. */
  notaPrecios: Texto;
  fundadores: { descuento: number; clientes: number; detalle: Texto; condiciones: Texto };
  proceso: PasoServicio[];
  mantenimiento: { desde: number; titulo: Texto; detalle: Texto; incluye: Texto[]; modalidades: Texto };
  preguntas: PreguntaServicio[];
  /** Cierre de la página: qué escribir en el correo. */
  contacto: { titulo: Texto; detalle: Texto; guia: Texto[] };
}

/** Una etapa de la ruta profesional en «Sobre mí». */
export interface EtapaRuta {
  nombre: Texto;
  /** hecho: ya la recorrí · ahora: en la que estoy · despues: lo que sigue. */
  estado: "hecho" | "ahora" | "despues";
}

/** Página /sobre-mi/: la historia en primera persona. */
export interface SobreMi {
  saludo: Texto;
  titulo: Texto;
  parrafos: Texto[];
  ruta: EtapaRuta[];
  cierre: Texto;
  /** Imagen que acompaña la historia (hoy, el personaje). Ruta dentro de public/. */
  imagen: { src: string; alt: Texto; ancho: number; alto: number };
}

/** Imagen dentro de public/. El build comprueba que exista. */
export interface Imagen {
  src: string;
  alt: Texto;
  ancho: number;
  alto: number;
}

/** Un producto digital de la tienda. */
export interface Producto {
  /** Parte de la URL: /es/tienda/<slug>/ */
  slug: string;
  /**
   * borrador: solo se ve en `npm run dev`; sus pendientes no frenan el build.
   * disponible: se publica, y la tienda aparece en el menú, el sitemap y Google.
   */
  estado: "borrador" | "disponible";
  nombre: Texto;
  /** Qué resuelve, en una frase: tarjeta de la tienda y descripción para buscadores. */
  frase: Texto;
  descripcion: Texto[];
  para: Texto[];
  incluye: Texto[];
  formato: Texto;
  requisitos: Texto;
  /** Precio final en pesos mexicanos: el mismo que cobra Stripe. */
  precio: number;
  /** Precio de lanzamiento. Al pasar la fecha, el build falla hasta que la quites (y cambies el precio en Stripe). */
  promocion?: { precio: number; /** Último día, AAAA-MM-DD. */ hasta: string };
  /** Payment Link de Stripe (https://buy.stripe.com/...). Uno de prueba (test_) solo vale en borrador. */
  compra: string | Pendiente;
  /** Qué se entrega después del pago. Lo usan las funciones de functions/api/. */
  entrega: {
    /** Id del producto en Stripe (prod_...): se compara con lo que de verdad se pagó. */
    productoStripe: string | Pendiente;
    /** Ruta del archivo dentro del almacén privado R2 (no está en public/), p. ej. "finanzas/v1.xlsx". */
    archivo: string;
    /** Nombre con el que se descarga: letras sin acentos, números, puntos y guiones. */
    nombreDescarga: string;
  };
  reembolso: { dias: number; condiciones: Texto };
  licencia: Texto;
  /** Aviso visible, p. ej. «no es asesoría financiera». */
  aviso?: Texto;
  imagen?: Imagen;
  video?: Video;
  preguntas: PreguntaServicio[];
}

/** Página /tienda/. Sin productos disponibles no aparece en el menú ni en el sitemap. */
export interface Tienda {
  titulo: Texto;
  bajada: Texto;
  /** Aclaración junto a cada precio: moneda, pago único, cómo se paga. */
  notaPrecio: Texto;
  /** Lo que se ve en /tienda/ mientras no hay productos disponibles (la página no se indexa). */
  vacia: Texto;
  /** Días que funciona el enlace de descarga después de pagar. */
  diasDescarga: number;
  productos: Producto[];
}

/** Una sección de un documento legal. Marcas que se rellenan solas: {responsable}, {domicilio}, {correo}, {dias}. */
export interface SeccionLegal {
  titulo: Texto;
  parrafos: Texto[];
}

export interface DocumentoLegal {
  titulo: Texto;
  intro: Texto;
  secciones: SeccionLegal[];
}

/** Aviso de privacidad y términos de venta (/privacidad/ y /terminos/). */
export interface Legal {
  /** Nombre legal completo, como en la identificación oficial. */
  responsable: string;
  /** Domicilio para notificaciones. Para vender debe estar completo, con código postal. */
  domicilio: string;
  /** Fecha de la última actualización, AAAA-MM-DD. */
  actualizado: string;
  privacidad: DocumentoLegal;
  terminos: DocumentoLegal;
}
