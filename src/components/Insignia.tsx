import type { Estado } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const estilos: Record<Estado, { borde: string; texto: string; punto: string }> = {
  "en-linea": { borde: "border-menta/40", texto: "text-menta", punto: "bg-menta" },
  "en-desarrollo": { borde: "border-ambar-borde", texto: "text-ambar", punto: "bg-ambar" },
  "en-pausa": { borde: "border-borde-fuerte", texto: "text-tenue", punto: "bg-tenue" },
};

export function Insignia({ estado, idioma }: { estado: Estado; idioma: Idioma }) {
  const e = estilos[estado];
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[0.8125rem] ${e.borde} ${e.texto}`}
    >
      <span aria-hidden="true" className={`size-2 rounded-full ${e.punto}`} />
      {ui(idioma).estado[estado]}
    </span>
  );
}
