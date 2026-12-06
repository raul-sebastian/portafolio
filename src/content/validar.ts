import { existsSync } from "node:fs";
import { join } from "node:path";
import { idiomasPublicados } from "../i18n/config";
import { esPendiente } from "./pendiente";
import type { GrupoHabilidades, Perfil, Proyecto, Texto } from "./tipos";

export interface Contenido {
  perfil: Perfil;
  proyectos: Proyecto[];
  habilidades: GrupoHabilidades[];
}

export interface ResultadoValidacion {
  /** Errores de estructura: siempre detienen el build. */
  errores: string[];
  /** Datos marcados con pendiente(): detienen el build de producción. */
  pendientes: { ruta: string; nota: string }[];
}

const formatoId = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function validarContenido({ perfil, proyectos, habilidades }: Contenido): ResultadoValidacion {
  const errores: string[] = [];
  const pendientes: ResultadoValidacion["pendientes"] = [];

  // 1. Todo lo marcado como pendiente, en cualquier nivel.
  const recorrer = (valor: unknown, ruta: string) => {
    if (esPendiente(valor)) {
      pendientes.push({ ruta, nota: valor.nota });
    } else if (Array.isArray(valor)) {
      valor.forEach((v, i) => {
        const id = typeof v === "object" && v !== null && "id" in v ? String(v.id) : i;
        recorrer(v, `${ruta}[${id}]`);
      });
    } else if (typeof valor === "object" && valor !== null) {
      for (const [clave, v] of Object.entries(valor)) recorrer(v, `${ruta}.${clave}`);
    }
  };
  recorrer(perfil, "perfil");
  proyectos.forEach((p) => recorrer(p, `proyectos[${p.slug}]`));
  habilidades.forEach((g, i) => recorrer(g, `habilidades[${i}]`));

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

  // 4. Contacto.
  const { correo, cv } = perfil.contacto;
  if (typeof correo === "string" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    errores.push(`El correo «${correo}» no parece válido.`);
  }
  if (typeof cv === "string" && cv.startsWith("/") && !existsSync(join(process.cwd(), "public", cv))) {
    errores.push(`El CV apunta a «${cv}», pero ese archivo no está en public/.`);
  }

  // 5. Si el inglés está publicado, cada texto necesita su traducción.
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
    if (!/^\S{1,4}$/.test(perfil.marca.monograma)) errores.push("perfil.marca.monograma debe tener de 1 a 4 caracteres, sin espacios.");
    exigir(perfil.resumen, "perfil.resumen");
    exigir(perfil.busco, "perfil.busco");
    exigir(perfil.formacion, "perfil.formacion");
    exigir(perfil.ubicacion, "perfil.ubicacion");
    for (const p of proyectos) {
      const r = `proyectos[${p.slug}]`;
      exigir(p.nombre, `${r}.nombre`);
      exigir(p.nombreCorto, `${r}.nombreCorto`);
      p.cifras?.forEach((c, i) => exigir(c.etiqueta, `${r}.cifras[${i}]`));
      p.destacados?.forEach((d, i) => exigir(d.texto, `${r}.destacados[${i}]`));
      exigir(p.resumen, `${r}.resumen`);
      exigir(p.periodo, `${r}.periodo`);
      exigir(p.rol, `${r}.rol`);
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

  return { errores, pendientes };
}
