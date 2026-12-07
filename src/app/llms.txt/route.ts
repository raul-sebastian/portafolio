import { textoLlms } from "@/content/datos-estructurados";
import { idiomaPorDefecto } from "@/i18n/config";

// /llms.txt: resumen del sitio en Markdown para asistentes de IA (formato de llmstxt.org).
// Se arma al compilar con el mismo contenido de las páginas.
export const dynamic = "force-static";

export function GET() {
  return new Response(textoLlms(idiomaPorDefecto), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
