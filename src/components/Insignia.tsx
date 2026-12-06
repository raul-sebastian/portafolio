import { esPendiente } from "@/content/pendiente";
import type { Estado, Pendiente } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { MarcaPendiente } from "./Txt";

const estilos: Record<Estado, { borde: string; texto: string; punto: string }> = {
  "en-linea": { borde: "border-accion/40", texto: "text-accion", punto: "bg-accion" },
  "en-desarrollo": { borde: "border-aviso-borde", texto: "text-aviso", punto: "bg-aviso" },
  "en-pausa": { borde: "border-borde-fuerte", texto: "text-tenue", punto: "bg-tenue" },
  demo: { borde: "border-borde-fuerte", texto: "text-suave", punto: "bg-accion" },
  terminado: { borde: "border-borde-fuerte", texto: "text-suave", punto: "bg-suave" },
};

export function Insignia({ estado, idioma }: { estado: Estado | Pendiente; idioma: Idioma }) {
  if (esPendiente(estado)) return <MarcaPendiente nota={estado.nota} />;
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
