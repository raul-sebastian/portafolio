import type { CasoDeEstudio } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Explorador } from "./Explorador";
import { PanelComponente } from "./PanelComponente";
import { Txt } from "./Txt";

/** Prepara en el servidor los paneles de cada componente y se los pasa al explorador interactivo. */
export function ExploradorProyecto({ caso, idioma }: { caso: CasoDeEstudio; idioma: Idioma }) {
  const t = ui(idioma).proyecto;
  const nodos = caso.arquitectura.map((c) => ({
    id: c.id,
    tecnologia: c.tecnologia,
    etiqueta: <Txt t={c.etiqueta} idioma={idioma} />,
    panel: <PanelComponente c={c} idioma={idioma} />,
  }));
  return <Explorador nodos={nodos} titulo={t.arquitectura} ayuda={t.arquitecturaAyuda} />;
}
