import Link from "next/link";
import { habilidades } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Etiqueta } from "./Etiqueta";
import { Txt } from "./Txt";

export function Habilidades({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma).habilidades;
  return (
    <section id="habilidades" className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-6 py-16">
      <div className="flex flex-col gap-3">
        <Etiqueta>{t.eyebrow}</Etiqueta>
        <h2 className="text-[clamp(1.625rem,3.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.015em]">{t.titulo}</h2>
        <p className="max-w-[65ch] text-suave">{t.ayuda}</p>
      </div>
      <ul className="m-0 flex list-none flex-col border-t border-borde p-0">
        {habilidades.map((h) => (
          <li
            key={h.nombre}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(13.75rem,100%),1fr))] items-center gap-x-6 gap-y-1 border-b border-borde py-4"
          >
            <span className="font-mono font-medium text-texto">{h.nombre}</span>
            <span className="text-suave">
              <Txt t={h.contexto} idioma={idioma} />
            </span>
            <Link
              href={`/${idioma}/proyectos/${h.referencia.proyecto}/#componente-${h.referencia.componente}`}
              className="inline-flex min-h-11 items-center font-medium text-menta hover:text-menta-claro"
            >
              <Txt t={h.enlaceTexto} idioma={idioma} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
