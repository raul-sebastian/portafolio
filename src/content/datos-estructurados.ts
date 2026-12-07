import { textoPlano } from "@/components/Txt";
import type { Idioma } from "@/i18n/config";
import { esPendiente } from "./pendiente";
import { habilidades, perfil, productosVisibles, proyectos, servicios } from "./index";
import type { Producto, Proyecto } from "./tipos";

// Datos estructurados (schema.org, JSON-LD) para buscadores y asistentes de IA.
// Todo sale del mismo contenido que se ve en la página: no se escribe nada dos veces.

const idPersona = `${perfil.sitio}/#persona`;
const pagina = (idioma: Idioma, ruta = "") => `${perfil.sitio}/${idioma}/${ruta}`;

/** Lo que el sitio sabe hacer de mí: va en todas las páginas. */
export function datosPersona(idioma: Idioma) {
  const { correo, github, linkedin } = perfil.contacto;
  const perfiles = [github, linkedin].filter((x): x is string => typeof x === "string");
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": idPersona,
      name: perfil.nombre,
      url: pagina(idioma),
      jobTitle: textoPlano(perfil.rol, idioma),
      description: textoPlano(perfil.resumen, idioma),
      ...(esPendiente(correo) ? {} : { email: `mailto:${correo}` }),
      sameAs: perfiles,
      knowsAbout: habilidades.flatMap((g) => g.habilidades.map((h) => h.nombre)),
      address: { "@type": "PostalAddress", addressRegion: "Estado de México", addressCountry: "MX" },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${perfil.sitio}/#sitio`,
      url: pagina(idioma),
      name: perfil.nombre,
      inLanguage: idioma,
      author: { "@id": idPersona },
    },
  ];
}

/** Página de servicios: cada línea con su precio de referencia y las preguntas frecuentes. */
export function datosServicios(idioma: Idioma) {
  return [
    ...servicios.lineas.map((l) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: textoPlano(l.nombre, idioma),
      description: textoPlano(l.frase, idioma),
      url: pagina(idioma, `servicios/#servicio-${l.id}`),
      provider: { "@id": idPersona },
      areaServed: { "@type": "Country", name: "México" },
      audience: { "@type": "Audience", audienceType: textoPlano(l.para, idioma) },
      offers: {
        "@type": "Offer",
        priceSpecification: { "@type": "PriceSpecification", minPrice: l.desde, priceCurrency: "MXN" },
      },
    })),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: servicios.preguntas.map((q) => ({
        "@type": "Question",
        name: textoPlano(q.pregunta, idioma),
        acceptedAnswer: { "@type": "Answer", text: textoPlano(q.respuesta, idioma) },
      })),
    },
  ];
}

/** Caso de estudio: un trabajo con su autor y sus tecnologías. */
export function datosCaso(p: Proyecto, idioma: Idioma) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: textoPlano(p.nombre, idioma),
    description: textoPlano(p.resumen, idioma),
    url: pagina(idioma, `proyectos/${p.slug}/`),
    author: { "@id": idPersona },
    inLanguage: idioma,
    ...(esPendiente(p.stack) ? {} : { keywords: p.stack.join(", ") }),
  };
}

/** Producto de la tienda: lo que es, cuánto cuesta y quién lo vende. */
export function datosProducto(p: Producto, idioma: Idioma) {
  const url = pagina(idioma, `tienda/${p.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: textoPlano(p.nombre, idioma),
    description: textoPlano(p.frase, idioma),
    url,
    ...(p.imagen ? { image: `${perfil.sitio}${p.imagen.src}` } : {}),
    brand: { "@type": "Brand", name: perfil.nombre },
    offers: {
      "@type": "Offer",
      url,
      price: p.promocion?.precio ?? p.precio,
      priceCurrency: "MXN",
      ...(p.promocion ? { priceValidUntil: p.promocion.hasta } : {}),
      availability: "https://schema.org/InStock",
      seller: { "@id": idPersona },
    },
  };
}

/** Texto de /llms.txt (formato de llmstxt.org): un resumen en Markdown para asistentes de IA. */
export function textoLlms(idioma: Idioma): string {
  const tx = (t: Parameters<typeof textoPlano>[0]) => textoPlano(t, idioma);
  const precio = (n: number) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);
  const { correo, github, linkedin, cv } = perfil.contacto;
  const lineas: string[] = [
    `# ${perfil.nombre}`,
    "",
    `> ${tx(perfil.rol)}. ${tx(perfil.resumen)}`,
    "",
    `- Busco: ${tx(perfil.busco)}`,
    `- Disponibilidad: ${tx(perfil.disponibilidad)}`,
    `- Stack principal: ${perfil.stackPrincipal}`,
    `- Formación: ${tx(perfil.formacion)}`,
    `- Ubicación y modalidad: ${tx(perfil.ubicacion)}`,
    "",
    "## Para reclutadores",
    "",
    `- [Contratación](${pagina(idioma, "contratacion/")}): proyecto principal, pruebas, tecnologías y contacto.`,
    ...(typeof cv === "string" ? [`- [CV en PDF](${perfil.sitio}${cv})`] : []),
    "",
    "## Proyectos",
    "",
    ...proyectos.map((p) => {
      const enlace = p.caso ? pagina(idioma, `proyectos/${p.slug}/`) : p.enlaces?.[0]?.href;
      const nombre = tx(p.nombre);
      return `- ${enlace ? `[${nombre}](${enlace})` : nombre}: ${tx(p.resumen)}`;
    }),
    "",
    "## Servicios freelance",
    "",
    `- [Servicios](${pagina(idioma, "servicios/")}): ${tx(servicios.titulo)} ${tx(servicios.notaPrecios)}`,
    ...servicios.lineas.map((l) => `- ${tx(l.nombre)}: ${tx(l.frase)} Desde ${precio(l.desde)} MXN.`),
    `- Mantenimiento opcional: desde ${precio(servicios.mantenimiento.desde)} MXN al mes.`,
    "",
    ...(productosVisibles.length > 0
      ? [
          "## Tienda",
          "",
          ...productosVisibles.map(
            (p) => `- [${tx(p.nombre)}](${pagina(idioma, `tienda/${p.slug}/`)}): ${tx(p.frase)} ${precio(p.promocion?.precio ?? p.precio)} MXN.`,
          ),
          "",
        ]
      : []),
    "## Contacto",
    "",
    ...(typeof correo === "string" ? [`- Correo: ${correo}`] : []),
    ...(typeof github === "string" ? [`- [GitHub](${github})`] : []),
    ...(typeof linkedin === "string" ? [`- [LinkedIn](${linkedin})`] : []),
    `- [Página de contacto](${pagina(idioma, "contacto/")})`,
    "",
  ];
  return lineas.join("\n");
}
