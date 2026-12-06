import Link from "next/link";
import { Contacto } from "@/components/Contacto";
import { Etiqueta } from "@/components/Etiqueta";
import { Habilidades } from "@/components/Habilidades";
import { Insignia } from "@/components/Insignia";
import { MarcaPendiente, Txt } from "@/components/Txt";
import { otrosProyectos, perfil, proyectoDestacado } from "@/content";
import { esPendiente } from "@/content/pendiente";
import type { Idioma } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const titulo2 = "text-[clamp(1.625rem,3.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.015em]";

export default async function Inicio({ params }: { params: Promise<{ lang: string }> }) {
  const idioma = (await params).lang as Idioma;
  const t = ui(idioma);
  const p = proyectoDestacado;
  const { cv } = perfil.contacto;

  return (
    <>
      {/* Primera pantalla: quién es, qué busca y cómo contactarlo, en diez segundos. */}
      <section className="mx-auto flex w-full max-w-6xl flex-wrap items-end gap-12 px-6 pb-18 pt-14">
        <div className="flex min-w-0 flex-[999_1_32rem] flex-col gap-5">
          <div className="font-mono text-[0.8125rem] tracking-[0.04em] text-menta">
            <Txt t={perfil.disponibilidad} idioma={idioma} />
          </div>
          <h1 className="m-0 text-[clamp(2.75rem,7vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
            {perfil.nombre}
          </h1>
          <p className="m-0 text-[clamp(1.25rem,2.4vw,1.625rem)] font-medium leading-snug">
            <Txt t={perfil.rol} idioma={idioma} />
          </p>
          <p className="m-0 max-w-[58ch] text-[1.0625rem] text-suave">
            <Txt t={perfil.resumen} idioma={idioma} />
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#proyecto"
              className="inline-flex min-h-12 items-center rounded-lg bg-menta px-5 font-semibold text-[#06231a] hover:bg-menta-claro"
            >
              {t.inicio.explorar}
            </a>
            {!esPendiente(cv) && (
              <a
                href={cv}
                className="inline-flex min-h-12 items-center rounded-lg border border-borde-fuerte px-5 font-medium text-texto hover:border-menta"
              >
                {t.inicio.descargarCv}
              </a>
            )}
          </div>
        </div>

        <dl className="m-0 flex min-w-0 flex-[1_1_20rem] flex-col border-t border-borde text-[0.9375rem]">
          {[
            [t.inicio.stack, perfil.stackPrincipal],
            [t.inicio.formacion, <Txt key="f" t={perfil.formacion} idioma={idioma} />],
            [t.inicio.ubicacion, <Txt key="u" t={perfil.ubicacion} idioma={idioma} />],
          ].map(([nombre, valor]) => (
            <div key={String(nombre)} className="flex flex-col gap-0.5 border-b border-borde py-3.5">
              <dt className="font-mono text-xs uppercase tracking-[0.06em] text-tenue">{nombre}</dt>
              <dd className="m-0">{valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Vista previa del proyecto principal: cifras y puntos fuertes; el detalle vive en su caso de estudio. */}
      <section id="proyecto" className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-6 py-16">
        <div className="flex flex-col gap-3">
          <Etiqueta>{t.proyecto.principal}</Etiqueta>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <h2 className={titulo2}>
              <Txt t={p.nombre} idioma={idioma} />
            </h2>
            <Insignia estado={p.estado} idioma={idioma} />
          </div>
          <p className="max-w-[65ch] text-suave">
            <Txt t={p.resumen} idioma={idioma} />
          </p>
        </div>

        {p.cifras && p.cifras.length > 0 && (
          <div className="flex flex-col gap-3">
            <Etiqueta>{t.proyecto.cifras}</Etiqueta>
            <dl className="m-0 grid grid-cols-2 border-y border-borde sm:grid-cols-3 lg:grid-cols-5">
              {p.cifras.map((c) => (
                <div key={c.valor} className="flex flex-col-reverse gap-1 py-5 pr-4">
                  <dt className="text-[0.9375rem] text-suave">
                    <Txt t={c.etiqueta} idioma={idioma} />
                  </dt>
                  <dd className="m-0 font-mono text-[clamp(1.75rem,3.5vw,2.25rem)] font-medium leading-none text-texto">
                    {c.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {p.destacados && p.destacados.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(17rem,100%),1fr))] gap-4 p-0">
            {p.destacados.map((d) => {
              const c = p.caso?.arquitectura.find((x) => x.id === d.componente);
              return (
                <li key={d.componente}>
                  <Link
                    href={`/${idioma}/proyectos/${p.slug}/#componente-${d.componente}`}
                    className="group flex h-full flex-col gap-3 rounded-2xl border border-borde bg-superficie p-5 hover:border-menta sm:p-6"
                  >
                    {c && (
                      <span className="font-mono text-xs uppercase tracking-[0.08em] text-menta">
                        <Txt t={c.etiqueta} idioma={idioma} />
                      </span>
                    )}
                    <span className="text-texto">
                      <Txt t={d.texto} idioma={idioma} />
                    </span>
                    <span className="mt-auto text-[0.9375rem] font-medium text-suave group-hover:text-menta">
                      {t.proyecto.verComo} →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <Link
          href={`/${idioma}/proyectos/${p.slug}/`}
          className="inline-flex min-h-12 items-center self-start rounded-lg bg-menta px-5 font-semibold text-[#06231a] hover:bg-menta-claro"
        >
          {t.proyecto.verCaso} →
        </Link>
      </section>

      <Habilidades idioma={idioma} />

      {otrosProyectos.length > 0 && (
        <section id="otros" className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-16">
          <Etiqueta>{t.proyecto.otros}</Etiqueta>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),1fr))] gap-4 p-0">
            {otrosProyectos.map((o) => (
              <li key={o.slug} className="flex flex-col gap-3 rounded-2xl border border-borde bg-superficie p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="text-xl font-semibold">
                    <Txt t={o.nombre} idioma={idioma} />
                  </h3>
                  <Insignia estado={o.estado} idioma={idioma} />
                </div>
                <p className="text-suave">
                  <Txt t={o.resumen} idioma={idioma} />
                </p>
                <div className="font-mono text-[0.8125rem] text-tenue">
                  {esPendiente(o.stack) ? <MarcaPendiente nota={o.stack.nota} /> : o.stack.join(" · ")}
                </div>
                <div className="mt-auto flex flex-wrap gap-x-5">
                  {o.caso && (
                    <Link
                      href={`/${idioma}/proyectos/${o.slug}/`}
                      className="inline-flex min-h-11 items-center font-medium text-menta hover:text-menta-claro"
                    >
                      {t.proyecto.verCaso}
                    </Link>
                  )}
                  {o.enlaces?.map((e) => (
                    <a key={e.href} href={e.href} className="inline-flex min-h-11 items-center font-medium text-menta hover:text-menta-claro">
                      <Txt t={e.etiqueta} idioma={idioma} />
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Contacto idioma={idioma} />
    </>
  );
}
