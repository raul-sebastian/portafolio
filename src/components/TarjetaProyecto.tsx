import Link from "next/link";
import { esPendiente } from "@/content/pendiente";
import type { Proyecto } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Etiqueta } from "./Etiqueta";
import { Insignia } from "./Insignia";
import { MarcaPendiente, Txt } from "./Txt";

const enlace =
  "inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-senal";

/** Un proyecto en la lista: estado, de qué trata, con qué está hecho y a dónde ir. */
export function TarjetaProyecto({ p, idioma }: { p: Proyecto; idioma: Idioma }) {
  const t = ui(idioma).proyecto;
  return (
    <article className="flex flex-col gap-3 py-8">
      {p.destacado && <Etiqueta>{t.principal}</Etiqueta>}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="m-0 text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-tight tracking-[-0.02em] [font-stretch:115%]">
          <Txt t={p.nombre} idioma={idioma} />
        </h2>
        <Insignia estado={p.estado} idioma={idioma} />
      </div>
      <p className="m-0 max-w-[65ch] text-[1.0625rem] text-suave">
        <Txt t={p.resumen} idioma={idioma} />
      </p>
      <div className="font-mono text-[0.8125rem] text-tenue">
        {esPendiente(p.stack) ? <MarcaPendiente nota={p.stack.nota} /> : p.stack.join(" · ")}
      </div>
      <div className="flex flex-wrap gap-x-6">
        {p.caso && (
          <Link href={`/${idioma}/proyectos/${p.slug}/`} className={enlace}>
            {t.verCaso} →
          </Link>
        )}
        {p.enlaces?.map((e) => (
          <a key={e.href} href={e.href} className={enlace}>
            <Txt t={e.etiqueta} idioma={idioma} />
          </a>
        ))}
      </div>
    </article>
  );
}
