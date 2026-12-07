import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Todas las páginas del sitio, leídas del sitemap compilado: cada página nueva entra
 * sola en las pruebas. Devuelve rutas como «/es/servicios/».
 */
export function paginasDelSitio(): string[] {
  const sitemap = readFileSync(join(process.cwd(), "out", "sitemap.xml"), "utf8");
  return [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
}
