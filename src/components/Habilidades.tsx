import Link from "next/link";
import { habilidades, proyectos } from "@/content";
import type { Uso } from "@/content/tipos";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { titulo2 } from "./estilos";
import { Nivel } from "./Nivel";
import { Txt } from "./Txt";

const chip =
  "inline-flex min-h-9 items-center gap-1 rounded-md border border-borde px-2.5 font-mono text-[0.8125rem] text-suave hover:border-enlace hover:text-enlace";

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

export function Habilidades({ idioma, nivel }: { idioma: Idioma; nivel?: number }) {
  const t = ui(idioma).habilidades;
  return (
    <section id="habilidades" className="flex scroll-mt-6 flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Nivel n={nivel}>{t.eyebrow}</Nivel>
        <h2 className={`${titulo2} mt-1`}>{t.titulo}</h2>
        <p className="m-0 max-w-[62ch] text-[1.0625rem] text-suave">{t.ayuda}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {habilidades.map((g, i) => (
          <section key={i} className="flex flex-col gap-1 rounded-2xl border border-borde bg-superficie p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-enlace">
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
