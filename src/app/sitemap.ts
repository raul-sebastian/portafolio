import type { MetadataRoute } from "next";
import { hayTienda, perfil, productosVisibles, proyectosConCaso } from "@/content";
import { idiomasPublicados } from "@/i18n/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return idiomasPublicados.flatMap((lang) => [
    { url: `${perfil.sitio}/${lang}/` },
    { url: `${perfil.sitio}/${lang}/proyectos/` },
    { url: `${perfil.sitio}/${lang}/contratacion/` },
    { url: `${perfil.sitio}/${lang}/servicios/` },
    { url: `${perfil.sitio}/${lang}/sobre-mi/` },
    { url: `${perfil.sitio}/${lang}/contacto/` },
    { url: `${perfil.sitio}/${lang}/privacidad/` },
    ...proyectosConCaso.map((p) => ({ url: `${perfil.sitio}/${lang}/proyectos/${p.slug}/` })),
    ...(hayTienda ? [{ url: `${perfil.sitio}/${lang}/tienda/` }, { url: `${perfil.sitio}/${lang}/terminos/` }] : []),
    ...productosVisibles.map((p) => ({ url: `${perfil.sitio}/${lang}/tienda/${p.slug}/` })),
  ]);
}
