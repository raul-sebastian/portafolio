import { esPendiente } from "@/content/pendiente";
import type { Texto } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";

/** Texto ya resuelto al idioma; un pendiente devuelve cadena vacía (útil para metadatos). */
export function textoPlano(t: Texto | undefined, idioma: Idioma): string {
  if (t === undefined || esPendiente(t)) return "";
  if (typeof t === "string") return t;
  return t[idioma];
}

/** Pinta un texto del contenido. Un pendiente se ve como un aviso ámbar para que no pase desapercibido. */
export function Txt({ t, idioma }: { t: Texto; idioma: Idioma }) {
  if (esPendiente(t)) return <MarcaPendiente nota={t.nota} />;
  return <>{typeof t === "string" ? t : t[idioma]}</>;
}

export function MarcaPendiente({ nota }: { nota: string }) {
  return (
    <span className="inline-block rounded-md border border-dashed border-ambar-borde bg-ambar-fondo px-2 py-0.5 font-mono text-[0.8125rem] leading-relaxed text-ambar">
      Pendiente: {nota}
    </span>
  );
}
