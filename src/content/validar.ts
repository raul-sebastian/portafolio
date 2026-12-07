import { existsSync } from "node:fs";
import { join } from "node:path";
import { idiomasPublicados } from "../i18n/config";
import { esPendiente } from "./pendiente";
import type { GrupoHabilidades, Legal, Perfil, Proyecto, Servicios, SobreMi, Texto, Tienda } from "./tipos";

export interface Contenido {
  perfil: Perfil;
  proyectos: Proyecto[];
  habilidades: GrupoHabilidades[];
  servicios: Servicios;
  sobreMi: SobreMi;
  tienda: Tienda;
  legal: Legal;
}

export interface ResultadoValidacion {
  /** Errores de estructura: siempre detienen el build. */
  errores: string[];
  /** Datos marcados con pendiente(): detienen el build de producción. */
  pendientes: { ruta: string; nota: string }[];
  /** Pendientes de productos en borrador: no se publican, así que no frenan el build. */
  borradores: { ruta: string; nota: string }[];
}

const formatoId = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function validarContenido({ perfil, proyectos, habilidades, servicios, sobreMi, tienda, legal }: Contenido): ResultadoValidacion {
  const errores: string[] = [];
  const pendientes: ResultadoValidacion["pendientes"] = [];
  const borradores: ResultadoValidacion["borradores"] = [];

  // 1. Todo lo marcado como pendiente, en cualquier nivel.
  const recorrer = (valor: unknown, ruta: string, lista = pendientes) => {
    if (esPendiente(valor)) {
      lista.push({ ruta, nota: valor.nota });
    } else if (Array.isArray(valor)) {
      valor.forEach((v, i) => {
        const id = typeof v === "object" && v !== null && "id" in v ? String(v.id) : i;
        recorrer(v, `${ruta}[${id}]`, lista);
      });
    } else if (typeof valor === "object" && valor !== null) {
      for (const [clave, v] of Object.entries(valor)) recorrer(v, `${ruta}.${clave}`, lista);
    }
  };
  recorrer(perfil, "perfil");
  proyectos.forEach((p) => recorrer(p, `proyectos[${p.slug}]`));
  habilidades.forEach((g, i) => recorrer(g, `habilidades[${i}]`));
  recorrer(servicios, "servicios");
  recorrer(sobreMi, "sobreMi");
  recorrer({ ...tienda, productos: [] }, "tienda");
  recorrer(legal, "legal");
  for (const p of tienda.productos) recorrer(p, `tienda[${p.slug}]`, p.estado === "borrador" ? borradores : pendientes);

  // 2. Proyectos: slugs, destacado, componentes.
  const slugs = new Set<string>();
  for (const p of proyectos) {
    if (!formatoId.test(p.slug)) errores.push(`El slug «${p.slug}» debe ir en minúsculas y con guiones.`);
    if (slugs.has(p.slug)) errores.push(`El slug «${p.slug}» está repetido.`);
    slugs.add(p.slug);

    for (const enlace of p.enlaces ?? []) {
      if (!/^(https:\/\/|\/)/.test(enlace.href)) {
        errores.push(`proyectos[${p.slug}]: el enlace «${enlace.href}» debe empezar con https:// o /.`);
      }
    }

    if (p.video) {
      for (const [campo, ruta] of [["src", p.video.src], ["poster", p.video.poster], ["subtitulos", p.video.subtitulos]] as const) {
        if (ruta === undefined) continue;
        if (!/^(https:\/\/|\/)/.test(ruta)) errores.push(`proyectos[${p.slug}].video.${campo} debe empezar con https:// o /.`);
        else if (ruta.startsWith("/") && !existsSync(join(process.cwd(), "public", ruta))) {
          errores.push(`proyectos[${p.slug}].video.${campo} apunta a «${ruta}», pero ese archivo no está en public/.`);
        }
      }
      if (!p.caso) errores.push(`proyectos[${p.slug}]: el video solo se muestra en el caso de estudio, y este proyecto no tiene.`);
    }

    const ids = new Set<string>();
    for (const c of p.caso?.arquitectura ?? []) {
      if (!formatoId.test(c.id)) errores.push(`proyectos[${p.slug}]: el id «${c.id}» debe ir en minúsculas y con guiones.`);
      if (ids.has(c.id)) errores.push(`proyectos[${p.slug}]: el componente «${c.id}» está repetido.`);
      ids.add(c.id);
      if (c.evidencia.length === 0) {
        errores.push(`proyectos[${p.slug}].${c.id}: un componente sin evidencia no se publica.`);
      }
    }

    for (const d of p.destacados ?? []) {
      if (!ids.has(d.componente)) {
        errores.push(`proyectos[${p.slug}]: un destacado apunta al componente «${d.componente}», que no existe.`);
      }
    }
  }

  const destacados = proyectos.filter((p) => p.destacado);
  if (destacados.length !== 1) errores.push(`Debe haber exactamente un proyecto destacado (hay ${destacados.length}).`);
  if (destacados[0] && !destacados[0].caso) errores.push("El proyecto destacado necesita un caso de estudio.");

  // 3. Habilidades: cada uso apunta a un proyecto real. Con componente, ese componente debe existir;
  //    sin componente, la tecnología debe estar en el stack del proyecto.
  for (const h of habilidades.flatMap((g) => g.habilidades)) {
    if (h.usos.length === 0) errores.push(`La habilidad «${h.nombre}» no dice dónde se usó.`);
    for (const uso of h.usos) {
      const p = proyectos.find((x) => x.slug === uso.proyecto);
      if (!p) {
        errores.push(`La habilidad «${h.nombre}» apunta al proyecto «${uso.proyecto}», que no existe.`);
      } else if (uso.componente) {
        if (!p.caso?.arquitectura.some((c) => c.id === uso.componente)) {
          errores.push(`La habilidad «${h.nombre}» apunta al componente «${uso.componente}», que no existe en «${p.slug}».`);
        }
      } else if (!esPendiente(p.stack) && !p.stack.includes(h.nombre)) {
        errores.push(`La habilidad «${h.nombre}» no está en el stack de «${p.slug}»: agrégala ahí o indica el componente.`);
      } else if (!p.caso && !p.enlaces?.length) {
        errores.push(`La habilidad «${h.nombre}» apunta a «${p.slug}», que no tiene caso de estudio ni enlace.`);
      }
    }
  }

  if (perfil.codigoSitio !== undefined && !perfil.codigoSitio.startsWith("https://")) {
    errores.push(`perfil.codigoSitio debe empezar con https:// («${perfil.codigoSitio}»).`);
  }

  // 4. Servicios: ids, precios y que la prueba sea un caso de estudio real.
  const idsServicio = new Set<string>();
  for (const l of servicios.lineas) {
    if (!formatoId.test(l.id)) errores.push(`servicios: el id «${l.id}» debe ir en minúsculas y con guiones.`);
    if (idsServicio.has(l.id)) errores.push(`servicios: el id «${l.id}» está repetido.`);
    idsServicio.add(l.id);
    if (!Number.isInteger(l.desde) || l.desde <= 0) errores.push(`servicios[${l.id}]: «desde» debe ser un número entero de pesos.`);
    if (l.prueba && !proyectos.some((p) => p.slug === l.prueba && p.caso)) {
      errores.push(`servicios[${l.id}]: la prueba apunta a «${l.prueba}», que no es un proyecto con caso de estudio.`);
    }
  }
  if (servicios.lineas.length === 0) errores.push("servicios: debe haber al menos una línea de servicio.");
  if (!Number.isInteger(servicios.mantenimiento.desde) || servicios.mantenimiento.desde <= 0) {
    errores.push("servicios.mantenimiento: «desde» debe ser un número entero de pesos.");
  }
  const { descuento, clientes } = servicios.fundadores;
  if (!(descuento > 0 && descuento <= 50)) errores.push("servicios.fundadores: el descuento debe estar entre 1 y 50 %.");
  if (!Number.isInteger(clientes) || clientes <= 0) errores.push("servicios.fundadores: «clientes» debe ser un entero positivo.");

  // 4b. Sobre mí: la imagen existe y la ruta marca dónde estoy hoy.
  if (!sobreMi.imagen.src.startsWith("/") || !existsSync(join(process.cwd(), "public", sobreMi.imagen.src))) {
    errores.push(`sobreMi.imagen apunta a «${sobreMi.imagen.src}», pero ese archivo no está en public/.`);
  }
  if (sobreMi.ruta.filter((e) => e.estado === "ahora").length !== 1) {
    errores.push("sobreMi.ruta: exactamente una etapa debe tener estado «ahora».");
  }

  // 4c. Tienda: cada producto con su precio, su enlace de compra y sus archivos.
  const slugsProducto = new Set<string>();
  const productosStripe = new Set<string>();
  if (!Number.isInteger(tienda.diasDescarga) || tienda.diasDescarga <= 0) errores.push("tienda.diasDescarga debe ser un entero positivo.");
  const hoy = new Date().toISOString().slice(0, 10);
  const enPublico = (ruta: string) => ruta.startsWith("/") && existsSync(join(process.cwd(), "public", ruta));
  for (const p of tienda.productos) {
    const r = `tienda[${p.slug}]`;
    if (!formatoId.test(p.slug)) errores.push(`${r}: el slug debe ir en minúsculas y con guiones.`);
    if (slugsProducto.has(p.slug)) errores.push(`${r}: el slug está repetido.`);
    if (p.slug === "gracias") errores.push(`${r}: «gracias» está reservado para la página después del pago.`);
    const { productoStripe, archivo, nombreDescarga } = p.entrega;
    if (typeof productoStripe === "string") {
      if (!/^prod_[A-Za-z0-9]+$/.test(productoStripe)) errores.push(`${r}.entrega: el producto de Stripe debe verse como prod_...`);
      if (productosStripe.has(productoStripe)) errores.push(`${r}.entrega: el producto de Stripe ${productoStripe} está repetido.`);
      productosStripe.add(productoStripe);
    }
    if (!/^[a-z0-9][a-z0-9._-]*(\/[a-z0-9][a-z0-9._-]*)*$/.test(archivo)) {
      errores.push(`${r}.entrega.archivo: usa minúsculas, números, puntos, guiones y «/» («${archivo}»).`);
    }
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.[a-z0-9]+$/.test(nombreDescarga)) {
      errores.push(`${r}.entrega.nombreDescarga: sin acentos ni espacios y con extensión («${nombreDescarga}»).`);
    }
    slugsProducto.add(p.slug);
    if (!Number.isInteger(p.precio) || p.precio <= 0) errores.push(`${r}: el precio debe ser un número entero de pesos.`);
    if (p.promocion) {
      const { precio, hasta } = p.promocion;
      if (!Number.isInteger(precio) || precio <= 0 || precio >= p.precio) {
        errores.push(`${r}: el precio de promoción debe ser un entero menor que el precio normal.`);
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(hasta) || Number.isNaN(Date.parse(hasta))) {
        errores.push(`${r}: la promoción debe terminar en una fecha AAAA-MM-DD («${hasta}»).`);
      } else if (hasta < hoy && p.estado === "disponible") {
        errores.push(`${r}: la promoción terminó el ${hasta}. Quítala de tienda.ts y cambia el precio en Stripe al normal.`);
      }
    }
    if (typeof p.compra === "string") {
      if (!p.compra.startsWith("https://buy.stripe.com/")) {
        errores.push(`${r}: el enlace de compra debe ser un Payment Link de Stripe (https://buy.stripe.com/...).`);
      } else if (p.compra.includes("/test_") && p.estado === "disponible") {
        errores.push(`${r}: el enlace de compra es de prueba (test_): no se publica un producto que no cobra de verdad.`);
      }
    }
    if (!Number.isInteger(p.reembolso.dias) || p.reembolso.dias < 0) errores.push(`${r}: los días de reembolso deben ser un entero.`);
    if (p.imagen && !enPublico(p.imagen.src)) errores.push(`${r}.imagen apunta a «${p.imagen.src}», pero ese archivo no está en public/.`);
    for (const [campo, ruta] of [["src", p.video?.src], ["poster", p.video?.poster], ["subtitulos", p.video?.subtitulos]] as const) {
      if (ruta === undefined) continue;
      if (!ruta.startsWith("https://") && !enPublico(ruta)) errores.push(`${r}.video.${campo} apunta a «${ruta}», pero ese archivo no está en public/.`);
    }
    if (p.incluye.length === 0) errores.push(`${r}: di qué incluye el producto.`);
  }

  // 4d. Legal: para vender hace falta saber quién vende y dónde notificarle.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(legal.actualizado) || Number.isNaN(Date.parse(legal.actualizado))) {
    errores.push(`legal.actualizado debe ser una fecha AAAA-MM-DD («${legal.actualizado}»).`);
  }
  for (const doc of [legal.privacidad, legal.terminos]) {
    if (doc.secciones.length === 0) errores.push("legal: el aviso de privacidad y los términos necesitan sus secciones.");
  }
  if (tienda.productos.some((p) => p.estado === "disponible")) {
    if (legal.responsable.trim().split(/\s+/).length < 3) errores.push("legal.responsable: para vender, pon tu nombre legal completo.");
    if (!/\b\d{5}\b/.test(legal.domicilio)) {
      errores.push("legal.domicilio: para vender, el domicilio debe estar completo, con código postal (lo pide la ley de protección al consumidor).");
    }
  }

  // 5. Contacto.
  const { correo, cv } = perfil.contacto;
  if (typeof correo === "string" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    errores.push(`El correo «${correo}» no parece válido.`);
  }
  if (typeof cv === "string" && cv.startsWith("/") && !existsSync(join(process.cwd(), "public", cv))) {
    errores.push(`El CV apunta a «${cv}», pero ese archivo no está en public/.`);
  }

  // 6. Si el inglés está publicado, cada texto necesita su traducción.
  if (idiomasPublicados.includes("en")) {
    const exigir = (t: Texto | undefined, ruta: string) => {
      if (typeof t === "string") errores.push(`${ruta}: falta la versión en inglés.`);
    };
    exigir(perfil.rol, "perfil.rol");
    exigir(perfil.disponibilidad, "perfil.disponibilidad");
    exigir(perfil.lema.linea1, "perfil.lema.linea1");
    exigir(perfil.lema.linea2, "perfil.lema.linea2");
    exigir(perfil.presentacion, "perfil.presentacion");
    exigir(perfil.bajada, "perfil.bajada");
    exigir(perfil.resumen, "perfil.resumen");
    exigir(perfil.busco, "perfil.busco");
    exigir(perfil.formacion, "perfil.formacion");
    exigir(perfil.ubicacion, "perfil.ubicacion");
    // En servicios, todo texto (menos los ids) necesita su versión en inglés.
    const exigirTodo = (valor: unknown, ruta: string) => {
      if (typeof valor === "string") errores.push(`${ruta}: falta la versión en inglés.`);
      else if (Array.isArray(valor)) valor.forEach((v, i) => exigirTodo(v, `${ruta}[${i}]`));
      else if (typeof valor === "object" && valor !== null && !("es" in valor)) {
        for (const [clave, v] of Object.entries(valor)) if (clave !== "id" && clave !== "prueba") exigirTodo(v, `${ruta}.${clave}`);
      }
    };
    exigirTodo(servicios, "servicios");
    exigirTodo({ ...sobreMi, imagen: { alt: sobreMi.imagen.alt }, ruta: sobreMi.ruta.map((e) => e.nombre) }, "sobreMi");
    exigirTodo({ privacidad: legal.privacidad, terminos: legal.terminos }, "legal");
    exigirTodo(
      {
        ...tienda,
        productos: tienda.productos
          .filter((p) => p.estado === "disponible")
          .map(({ slug, estado, compra, entrega, precio, promocion, imagen, video, reembolso, ...textos }) => ({
            ...textos,
            reembolso: reembolso.condiciones,
            imagen: imagen?.alt,
            video: video?.titulo,
          })),
      },
      "tienda",
    );
    for (const p of proyectos) {
      const r = `proyectos[${p.slug}]`;
      exigir(p.nombre, `${r}.nombre`);
      exigir(p.nombreCorto, `${r}.nombreCorto`);
      p.cifras?.forEach((c, i) => exigir(c.etiqueta, `${r}.cifras[${i}]`));
      p.destacados?.forEach((d, i) => exigir(d.texto, `${r}.destacados[${i}]`));
      exigir(p.resumen, `${r}.resumen`);
      exigir(p.periodo, `${r}.periodo`);
      exigir(p.rol, `${r}.rol`);
      exigir(p.video?.titulo, `${r}.video.titulo`);
      p.enlaces?.forEach((e, i) => exigir(e.etiqueta, `${r}.enlaces[${i}]`));
      if (!p.caso) continue;
      exigir(p.caso.problema, `${r}.problema`);
      exigir(p.caso.responsabilidad, `${r}.responsabilidad`);
      exigir(p.caso.pruebas, `${r}.pruebas`);
      if (Array.isArray(p.caso.retos)) {
        p.caso.retos.forEach((x, i) => {
          exigir(x.titulo, `${r}.retos[${i}].titulo`);
          exigir(x.detalle, `${r}.retos[${i}].detalle`);
        });
      }
      if (Array.isArray(p.caso.aprendizajes)) p.caso.aprendizajes.forEach((x, i) => exigir(x, `${r}.aprendizajes[${i}]`));
      for (const c of p.caso.arquitectura) {
        exigir(c.etiqueta, `${r}.${c.id}.etiqueta`);
        exigir(c.responsabilidad, `${r}.${c.id}.responsabilidad`);
        exigir(c.decision, `${r}.${c.id}.decision`);
        exigir(c.alternativas, `${r}.${c.id}.alternativas`);
        c.evidencia.forEach((e, i) => {
          if (!esPendiente(e)) exigir(e.titulo, `${r}.${c.id}.evidencia[${i}]`);
        });
      }
    }
    habilidades.forEach((g, i) => exigir(g.titulo, `habilidades[${i}].titulo`));
  }

  return { errores, pendientes, borradores };
}
