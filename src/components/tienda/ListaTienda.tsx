import Link from "next/link";
import { Banda } from "@/components/Banda";
import { Etiqueta } from "@/components/Etiqueta";
import { Txt } from "@/components/Txt";
import { productosVisibles, tienda } from "@/content";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Precio } from "./Precio";

/** /tienda/: los productos visibles. Sin ninguno, solo el aviso de que el primero viene en camino. */
export function ListaTienda({ idioma }: { idioma: Idioma }) {
  const t = ui(idioma).tienda;
  return (
    <>
      <Banda tono="n0" className="flex flex-col gap-6 pb-16 pt-10 sm:pt-14">
        <Etiqueta>{t.eyebrow}</Etiqueta>
        <h1 className="m-0 max-w-[18ch] text-[clamp(2.5rem,6.4vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [font-stretch:120%]">
          <Txt t={tienda.titulo} idioma={idioma} />
        </h1>
        <p className="m-0 max-w-[58ch] text-[1.125rem] leading-relaxed text-suave">
          <Txt t={tienda.bajada} idioma={idioma} />
        </p>
      </Banda>
      <Banda tono="n1" className="flex flex-1 flex-col gap-6 py-16">
        {productosVisibles.length === 0 ? (
          <p className="m-0 max-w-[52ch] border-t-2 border-texto pt-6 text-[1.125rem]">
            <span className="mr-3 font-mono text-xs uppercase tracking-[0.06em] text-senal">{t.pronto}</span>
            <Txt t={tienda.vacia} idioma={idioma} />
          </p>
        ) : (
          <ul className="m-0 grid list-none border-t-2 border-texto p-0 lg:grid-cols-2">
            {productosVisibles.map((p) => (
              <li key={p.slug} className="flex flex-col gap-4 border-b border-borde py-8 lg:pr-10 lg:even:border-l lg:even:pl-10">
                <h2 className="m-0 text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] [font-stretch:115%]">
                  <Txt t={p.nombre} idioma={idioma} />
                </h2>
                <p className="m-0 max-w-[52ch] text-[1.0625rem] text-suave">
                  <Txt t={p.frase} idioma={idioma} />
                </p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-2">
                  <Precio p={p} idioma={idioma} />
                  <Link
                    href={`/${idioma}/tienda/${p.slug}/`}
                    className="inline-flex min-h-12 items-center gap-2 border border-borde-fuerte px-6 font-semibold hover:border-texto"
                  >
                    {t.ver}
                    <span className="sr-only">
                      : <Txt t={p.nombre} idioma={idioma} />
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Banda>
    </>
  );
}
