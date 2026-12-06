import Link from "next/link";
import { habilidades, proyectos } from "@/content";
import type { Uso } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Etiqueta } from "./Etiqueta";
import { Txt } from "./Txt";

const chip =
  "inline-flex min-h-9 items-center gap-1 rounded-md border border-borde px-2.5 font-mono text-[0.8125rem] text-suave hover:border-accion hover:text-accion";

/** Etiqueta con el proyecto donde se usó la tecnología; lleva al componente, al caso o al sitio publicado. */
function EtiquetaUso({ uso, idioma }: { uso: Uso; idioma: Idioma }) {
  const p = proyectos.find((x) => x.slug === uso.proyecto)!;
  const nombre = <Txt t={p.nombreCorto ?? p.nombre} idioma={idioma} />;
  if (p.caso) {
    const ancla = uso.componente ? `#componente-${uso.componente}` : "";
    return (
      <Link href={`/${idioma}/proyectos/${p.slug}/${ancla}`} className={chip}>
        {nombre}
      </Link>
    );
  }
  return (
    <a href={p.enlaces![0].href} className={chip}>
      {nombre}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Habilidades({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma).habilidades;
  return (
    <section id="habilidades" className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-6 py-16">
      <div className="flex flex-col gap-3">
        <Etiqueta>{t.eyebrow}</Etiqueta>
        <h2 className="text-[clamp(1.625rem,3.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.015em]">{t.titulo}</h2>
        <p className="max-w-[65ch] text-suave">{t.ayuda}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {habilidades.map((g, i) => (
          <section key={i} className="flex flex-col gap-1 rounded-2xl border border-borde bg-superficie p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-accion">
              <Txt t={g.titulo} idioma={idioma} />
            </h3>
            <ul className="m-0 flex list-none flex-col p-0">
              {g.habilidades.map((h) => (
                <li
                  key={h.nombre}
                  className="flex flex-col gap-2 border-b border-borde py-3.5 last:border-b-0"
                >
                  <span className="font-medium text-texto">{h.nombre}</span>
                  <span className="flex flex-wrap gap-2">
                    {h.usos.map((u) => (
                      <EtiquetaUso key={`${u.proyecto}-${u.componente ?? ""}`} uso={u} idioma={idioma} />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
