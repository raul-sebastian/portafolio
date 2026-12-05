import type { ReactNode } from "react";
import { esPendiente } from "@/content/pendiente";
import type { Componente, Evidencia } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { MarcaPendiente, Txt } from "./Txt";

function Subtitulo({ children }: { children: ReactNode }) {
  return <h4 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-menta">{children}</h4>;
}

export function PanelComponente({ c, idioma }: { c: Componente; idioma: Idioma }) {
  const t = ui(idioma).proyecto;
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(17rem,100%),1fr))] gap-7">
      <div className="flex flex-col gap-2">
        <Subtitulo>{t.responsabilidadComp}</Subtitulo>
        <p className="text-[#d5ddea]">
          <Txt t={c.responsabilidad} idioma={idioma} />
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Subtitulo>{t.decision}</Subtitulo>
        <p className="text-[#d5ddea]">
          <Txt t={c.decision} idioma={idioma} />
        </p>
        {c.alternativas !== undefined && (
          <>
            <div className="pt-2">
              <Subtitulo>{t.alternativas}</Subtitulo>
            </div>
            <p className="text-[#d5ddea]">
              <Txt t={c.alternativas} idioma={idioma} />
            </p>
          </>
        )}
      </div>
      {/* La evidencia (esquemas o código) necesita ancho: ocupa toda la fila. */}
      <div className="col-span-full flex min-w-0 flex-col gap-3">
        <Subtitulo>{t.evidencia}</Subtitulo>
        {c.evidencia.map((e, i) => (
          <BloqueEvidencia key={i} e={e} idioma={idioma} />
        ))}
      </div>
    </div>
  );
}

function BloqueEvidencia({ e, idioma }: { e: Evidencia; idioma: Idioma }) {
  if (esPendiente(e)) return <MarcaPendiente nota={e.nota} />;

  if (e.tipo === "enlace") {
    return (
      <a href={e.href} className="inline-flex min-h-11 items-center font-medium text-menta hover:text-menta-claro">
        <Txt t={e.titulo} idioma={idioma} />
      </a>
    );
  }

  const lineas = e.tipo === "codigo" ? e.codigo.replace(/^\n+|\s+$/g, "").split("\n") : e.lineas;
  return (
    <figure className="m-0 flex min-w-0 flex-col gap-2">
      <figcaption className="text-sm text-suave">
        <Txt t={e.titulo} idioma={idioma} />
        {e.tipo === "codigo" && e.fuente && <span className="ml-2 font-mono text-xs text-tenue">{e.fuente}</span>}
      </figcaption>
      <pre className="m-0 overflow-x-auto rounded-lg border border-borde bg-fondo px-4 py-3.5 font-mono text-[0.8125rem] leading-[1.7] text-[#c9d4e5]">
        <code>{lineas.join("\n")}</code>
      </pre>
    </figure>
  );
}
