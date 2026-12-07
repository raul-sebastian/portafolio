import type { MetadataRoute } from "next";
import { perfil, proyectosConCaso } from "@/content";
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
    ...proyectosConCaso.map((p) => ({ url: `${perfil.sitio}/${lang}/proyectos/${p.slug}/` })),
  ]);
}
